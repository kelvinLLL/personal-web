import { clamp } from '../shared/core/math.js';
import { createRng } from '../shared/core/rng.js';
import { directionOf, drawSchedule, extendHistory } from '../shared/systems/market.js';
import { createSession, emit, runSteps, takeEvents } from '../shared/systems/session.js';
import { buyLevel, newLevels, shopItems } from '../shared/systems/shop.js';
import { CONFIG, CROP_IDS, VARIANTS } from './config.js';

export { takeEvents };

const { crops: CROPS, market: MARKET, events: EVENTS, upgrades: UPGRADES } = CONFIG;
const EVENT_STREAM = 0x9e3779b9;

const toTenth = (value) => Math.round(value * 10) / 10;

/**
 * Creates a session. Prices and events draw from separate random streams, so a
 * seed gives the same market whatever the player does.
 * @param {{ seed: number, variant?: 'moving' | 'fixed', goal?: number }} options goal: the mortgage; the simulation can lift it
 */
export function createGame({ seed, variant = 'moving', goal = VARIANTS[variant].mortgage }) {
  const rules = VARIANTS[variant];
  return {
    ...createSession({ seed, variant }),
    rng: createRng(seed),
    cash: 0,
    mortgage: goal,
    plots: Array(CONFIG.startPlots).fill(null),
    barn: Object.fromEntries(CROP_IDS.map((id) => [id, []])),
    market: Object.fromEntries(CROP_IDS.map((id) => [id, newMarketRow(CROPS[id])])),
    /** Events not announced yet; `at` is when the announcement comes. */
    news: rules.pricesMove ? drawNews(createRng(seed ^ EVENT_STREAM)) : [],
    announcement: null,
    active: [],
    lastEvent: null,
    levels: newLevels(rules.upgrades),
    helper: { rule: CONFIG.helper.defaultRule, nextVisitAt: Infinity },
    autoSellPercent: CONFIG.autoSell.defaultPercent,
    result: null,
  };
}

/** Every event comes up once before any repeats, so no session is all bad luck. */
function drawNews(rng) {
  let bag = [];
  const draw = () => {
    if (bag.length === 0) bag = [...EVENTS.list];
    const [card] = bag.splice(rng.int(0, bag.length - 1), 1);
    return { ...card, size: rng.range(...EVENTS.size), pushTicks: rng.int(...EVENTS.pushTicks) };
  };
  return drawSchedule({
    first: toTenth(rng.range(...EVENTS.firstSeconds)),
    next: (at) => toTenth(at + rng.range(...EVENTS.gapSeconds)),
    // One step past the end, because the last step of a session still announces.
    until: CONFIG.sessionSeconds + CONFIG.stepSeconds,
    draw,
  });
}

/**
 * Advances the game. Time runs in fixed steps, so frame length never matters.
 * @param {object} state
 * @param {number} dtSeconds
 */
export function advance(state, dtSeconds) {
  runSteps(state, dtSeconds, { stepSeconds: CONFIG.stepSeconds, isRunning: ({ result }) => !result, step: runStep });
}

/**
 * Applies a player action.
 * @param {object} state
 * @param {{ type: string }} action plant, harvest, sell, buy, pay, setHelperRule or setAutoSell; after the end only answer{again}
 * @returns {boolean} whether the action was allowed
 */
export function act(state, action) {
  const handler = (state.result ? ACTIONS_AFTER_END : ACTIONS)[action.type];
  return Boolean(handler) && handler(state, action);
}

/**
 * Everything drawn on screen and nothing else. The UI and the bots read only this.
 * @param {object} state
 */
export function observable(state) {
  const used = barnUsed(state);
  return {
    seed: state.seed,
    variant: state.variant,
    t: state.t,
    timeLeft: toTenth(CONFIG.sessionSeconds - state.t),
    cash: state.cash,
    mortgage: state.mortgage,
    mortgageTotal: VARIANTS[state.variant].mortgage,
    plots: state.plots.map((plot) => observePlot(state, plot)),
    barn: {
      used,
      capacity: barnCapacity(state),
      stock: Object.fromEntries(CROP_IDS.map((id) => [id, observeStock(state, id)])),
    },
    market: CROP_IDS.map((id) => observeMarketRow(state, id)),
    announcement: observeAnnouncement(state),
    lastEvent: state.lastEvent && {
      name: state.lastEvent.name,
      crops: state.lastEvent.crops,
      direction: state.lastEvent.direction,
      startedAgo: toTenth(state.t - state.lastEvent.startedAt),
      sizeBand: visibleBand(state, state.lastEvent),
    },
    shop: shopItems(UPGRADES, state.levels, state.cash),
    helperRule: state.levels.helper ? state.helper.rule : null,
    autoSellPercent: state.levels.autoSell ? state.autoSellPercent : null,
    result: state.result,
    ended: state.result !== null,
    won: state.mortgage === 0,
  };
}

/**
 * What a press on a plot means right now.
 * @returns {object | null} an action for act()
 */
export function plotAction(observation, plot, crop) {
  const { status } = observation.plots[plot];
  if (status === 'ripe') return { type: 'harvest', plot };
  return status === 'empty' ? { type: 'plant', plot, crop } : null;
}

/**
 * The banner sentence for an announcement.
 * @param {{ name: string, crops: string[], direction: number, startsIn: number, sizeBand: number[] | null }} news
 */
export function describeNews({ name, crops, direction, startsIn, sizeBand }) {
  return `${Math.ceil(startsIn)} 秒后：${name}，${describeMove({ crops, direction, sizeBand })}`;
}

/** For example "番茄、南瓜看涨 50%-70%"; the size only with the forecast upgrade. */
export function describeMove({ crops, direction, sizeBand }) {
  const size = sizeBand ? ` ${sizeBand[0]}%-${sizeBand[1]}%` : '';
  return `${crops.map((id) => CROPS[id].name).join('、')}看${direction > 0 ? '涨' : '跌'}${size}`;
}

/**
 * One price tick.
 * @param {{ price: number, trend: number }} row
 * @param {{ usualPrice: number, noise: number, persistence: number }} crop
 * @param {number} noise standard normal draw
 * @param {number} push yuan added by running events
 */
export function nextPrice({ price, trend }, crop, noise, push) {
  const usual = crop.usualPrice;
  const nextTrend = trend * crop.persistence + noise * crop.noise * usual;
  let change = (usual - price) * MARKET.pull + nextTrend + push;
  if (change > 0) change *= clamp((MARKET.cap - price / usual) / (MARKET.cap - MARKET.softCapFrom), 0, 1);
  return { price: clamp(price + change, usual * MARKET.floor, usual * MARKET.cap), trend: nextTrend };
}

// --- one step --------------------------------------------------------------

function runStep(state) {
  state.t = toTenth(state.t);
  spoil(state);
  if (VARIANTS[state.variant].pricesMove) {
    if (state.steps % Math.round(MARKET.tickSeconds / CONFIG.stepSeconds) === 0) tickMarket(state);
    runNews(state);
  }
  if (state.levels.helper) runHelper(state);
  if (state.levels.autoSell) runAutoSell(state);
  if (state.t >= CONFIG.sessionSeconds) timeUp(state);
}

function spoil(state) {
  for (const id of CROP_IDS) {
    const stock = state.barn[id];
    while (stock.length && stock[0] <= state.t) {
      stock.shift();
      emit(state, 'spoil', { crop: id });
    }
  }
}

function tickMarket(state) {
  for (const id of CROP_IDS) {
    const row = state.market[id];
    const push = state.active.reduce((sum, event) => sum + (event.crops.includes(id) ? pushPerTick(event, CROPS[id]) : 0), 0);
    Object.assign(row, nextPrice(row, CROPS[id], state.rng.normal(), push));
    row.history = extendHistory(row.history, toTenth(row.price), MARKET.historyLength);
  }
  for (const event of state.active) event.ticksLeft -= 1;
  for (const event of state.active.filter((e) => e.ticksLeft === 0)) emit(state, 'eventEnd', { id: event.at, name: event.name });
  state.active = state.active.filter((event) => event.ticksLeft > 0);
}

/** Even pushes that, against the pull to the usual price, add up to the event size. */
function pushPerTick({ size, direction, pushTicks }, crop) {
  return (direction * size * crop.usualPrice * MARKET.pull) / (1 - (1 - MARKET.pull) ** pushTicks);
}

function runNews(state) {
  if (state.announcement && state.t >= state.announcement.startsAt) {
    const { startsAt, ...event } = state.announcement;
    state.active.push({ ...event, ticksLeft: event.pushTicks });
    state.lastEvent = { ...event, startedAt: state.t };
    state.announcement = null;
    emit(state, 'eventStart', { id: event.at, name: event.name, crops: event.crops, direction: event.direction, size: event.size });
  }
  if (!state.news.length || state.t < state.news[0].at) return;
  const event = state.news.shift();
  const countdown = state.levels.forecast ? EVENTS.forecastCountdownSeconds : EVENTS.countdownSeconds;
  state.announcement = { ...event, startsAt: toTenth(state.t + countdown) };
  emit(state, 'announce', { id: event.at, name: event.name, crops: event.crops, direction: event.direction, countdown });
}

function runHelper(state) {
  if (state.t < state.helper.nextVisitAt) return;
  state.helper.nextVisitAt = toTenth(state.t + CONFIG.helper.everySeconds);
  const ripe = barnUsed(state) < barnCapacity(state) ? state.plots.findIndex((plot) => plot && isRipe(state, plot)) : -1;
  if (ripe >= 0) harvest(state, { plot: ripe, by: 'helper' });
  const plot = ripe >= 0 ? ripe : state.plots.indexOf(null);
  if (plot >= 0) plant(state, { plot, crop: helperCrop(state), by: 'helper' });
}

function helperCrop({ helper, announcement }) {
  if (helper.rule !== 'follow') return helper.rule;
  return announcement?.direction > 0 ? announcement.crops[0] : 'wheat';
}

function runAutoSell(state) {
  for (const id of CROP_IDS) {
    if (state.barn[id].length && percentOfUsual(state, id) >= state.autoSellPercent) {
      sell(state, { crop: id, units: 'all', by: 'autoSell' });
    }
  }
}

function timeUp(state) {
  if (state.cash > 0) pay(state, { amount: 'all', by: 'timeUp' });
  if (!state.result) finish(state, false);
}

function finish(state, paidOff) {
  state.result = { paidOff, seconds: state.t };
  emit(state, 'end', { paidOff, stillOwed: state.mortgage, cash: state.cash });
}

// --- actions ---------------------------------------------------------------

const ACTIONS = { plant, harvest, sell, buy, pay, setHelperRule, setAutoSell };
const ACTIONS_AFTER_END = { answer };

function plant(state, { plot, crop, by = 'player' }) {
  if (state.plots[plot] !== null || !CROPS[crop]) return false;
  state.plots[plot] = { crop, plantedAt: state.t };
  emit(state, 'plant', { plot, crop, by });
  return true;
}

function harvest(state, { plot: index, by = 'player' }) {
  const plot = state.plots[index];
  if (!plot || !isRipe(state, plot) || barnUsed(state) >= barnCapacity(state)) return false;
  const { spoilSeconds } = CROPS[plot.crop];
  state.barn[plot.crop].push(spoilSeconds ? toTenth(state.t + spoilSeconds) : Infinity);
  state.plots[index] = null;
  emit(state, 'harvest', { plot: index, crop: plot.crop, by });
  return true;
}

function sell(state, { crop, units, by = 'player' }) {
  const stock = state.barn[crop];
  const count = units === 'all' ? stock?.length : units;
  if (!stock?.length || !(count >= 1 && count <= stock.length)) return false;
  const bonus = by === 'autoSell' ? CONFIG.autoSell.bonusPercent : 0;
  const earned = toTenth(saleValue(state, crop, count) * (1 + bonus / 100));
  stock.splice(0, count);
  state.cash = toTenth(state.cash + earned);
  emit(state, 'sell', { crop, units: count, price: quotedPrice(state, crop), percent: percentOfUsual(state, crop), earned, by });
  return true;
}

function buy(state, { id }) {
  const bought = buyLevel(UPGRADES, state.levels, state.cash, id);
  if (!bought) return false;
  state.cash = toTenth(state.cash - bought.cost);
  if (id === 'plots') state.plots.push(...Array(UPGRADES.plots.plotsPerLevel).fill(null));
  if (id === 'helper') state.helper.nextVisitAt = toTenth(state.t + CONFIG.helper.everySeconds);
  emit(state, 'buy', bought);
  return true;
}

function pay(state, { amount, by = 'player' }) {
  const paid = Math.min(amount === 'all' ? state.cash : amount, state.mortgage);
  if (!(paid > 0) || (amount !== 'all' && amount > state.cash)) return false;
  state.cash = toTenth(state.cash - paid);
  state.mortgage = toTenth(state.mortgage - paid);
  emit(state, 'pay', { amount: paid, stillOwed: state.mortgage, by });
  if (state.mortgage === 0) finish(state, true);
  return true;
}

function setHelperRule(state, { rule }) {
  if (!state.levels.helper || !VARIANTS[state.variant].helperRules.includes(rule)) return false;
  state.helper.rule = rule;
  emit(state, 'setHelperRule', { rule });
  return true;
}

function setAutoSell(state, { percent }) {
  const { minPercent, maxPercent } = CONFIG.autoSell;
  if (!state.levels.autoSell || !(percent >= minPercent && percent <= maxPercent)) return false;
  state.autoSellPercent = percent;
  emit(state, 'setAutoSell', { percent });
  return true;
}

function answer(state, { again }) {
  emit(state, 'answer', { question: '还想接着玩吗？', value: again ? '想' : '不想' });
  return true;
}

// --- reading the state -----------------------------------------------------

function newMarketRow({ usualPrice }) {
  return { price: usualPrice, trend: 0, history: Array(MARKET.historyLength).fill(usualPrice) };
}

const barnUsed = ({ barn }) => CROP_IDS.reduce((sum, id) => sum + barn[id].length, 0);
const barnCapacity = ({ levels }) => CONFIG.barnCapacity + levels.barn * UPGRADES.barn.capacityPerLevel;
const quotedPrice = ({ market }, id) => toTenth(market[id].price);
const percentOfUsual = (state, id) => Math.round((quotedPrice(state, id) / CROPS[id].usualPrice) * 100);
const saleValue = (state, id, units) => toTenth(quotedPrice(state, id) * units);
const isRipe = ({ t }, { crop, plantedAt }) => toTenth(t - plantedAt) >= CROPS[crop].growSeconds;

function observePlot(state, plot) {
  if (!plot) return { status: 'empty', crop: null, progress: 0 };
  const progress = Math.min(1, toTenth(state.t - plot.plantedAt) / CROPS[plot.crop].growSeconds);
  return { status: progress === 1 ? 'ripe' : 'growing', crop: plot.crop, progress };
}

function observeStock(state, id) {
  const stock = state.barn[id];
  return {
    count: stock.length,
    saleOne: stock.length ? quotedPrice(state, id) : 0,
    saleAll: saleValue(state, id, stock.length),
    spoilIn: CROPS[id].spoilSeconds ? stock.map((expiresAt) => toTenth(expiresAt - state.t)) : [],
  };
}

function observeMarketRow(state, id) {
  const { history } = state.market[id];
  const usual = CROPS[id].usualPrice;
  const change = (history.at(-1) - history.at(-2)) / usual;
  return {
    crop: id,
    price: quotedPrice(state, id),
    usual,
    percent: percentOfUsual(state, id),
    arrow: directionOf(change, MARKET.flatBelow),
    history,
  };
}

function observeAnnouncement(state) {
  if (!state.announcement) return null;
  const { name, crops, direction, startsAt } = state.announcement;
  return { name, crops, direction, startsIn: toTenth(startsAt - state.t), sizeBand: visibleBand(state, state.announcement) };
}

/** The size band in percent, which only the forecast upgrade shows. */
function visibleBand({ levels }, { size }) {
  return levels.forecast ? EVENTS.sizeBands.find(([, top]) => size < top).map((share) => Math.round(share * 100)) : null;
}
