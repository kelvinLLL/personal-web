/** Pure rules. No DOM, no clock, no Math.random: everything follows from the seed and the actions. */
import { clamp, EPSILON } from '../shared/core/math.js';
import { createRng } from '../shared/core/rng.js';
import { directionOf, drawSchedule, extendHistory, upcoming } from '../shared/systems/market.js';
import { createSession, emit, runSteps, takeEvents } from '../shared/systems/session.js';
import { buyLevel, newLevels, shopItems } from '../shared/systems/shop.js';
import { CONFIG } from './config.js';

export { takeEvents };

const START_SIZE = 1;
/** How finely the rest of a mania is scanned for its highest capacity. */
const HINDSIGHT_STEP = 0.25;

const variantOf = (state) => CONFIG.VARIANTS[state.variant];

/**
 * @param {{seed: number, variant: 'moving'|'fixed', goal?: number}} options goal: the simulation can lift it
 * @returns {object} a new session, waiting on the card of round 1
 */
export function createGame({ seed, variant, goal = CONFIG.goal }) {
  const state = {
    ...createSession({ seed, variant }),
    goal,
    rng: createRng(seed),
    screen: 'card',
    roundNumber: 0,
    bank: 0,
    levels: newLevels(CONFIG.VARIANTS[variant].upgrades),
    autoThreshold: CONFIG.auto.initial,
    pumping: false,
    size: START_SIZE,
    round: null,
    result: null,
  };
  openCard(state);
  return state;
}

function openCard(state) {
  state.roundNumber += 1;
  state.round = drawRound(state);
  state.size = START_SIZE;
  state.pumping = false;
  state.result = null;
  state.screen = 'card';
}

/** Draws the whole hidden schedule of a round up front, so no roll can depend on what the player does. */
function drawRound({ rng, roundNumber, variant: variantId }) {
  const variant = CONFIG.VARIANTS[variantId];
  const { capacity, phases } = CONFIG;
  const deviation = clamp(rng.normal(), -capacity.maxSigmas, roundNumber === 1 ? capacity.firstMaxSigmas : capacity.maxSigmas);
  const peak = capacity.median * Math.exp(capacity.sigma * deviation);
  const heatEnd = rng.range(...phases.heat.seconds);
  const plateauEnd = heatEnd + rng.range(...phases.plateau.seconds);
  const end = plateauEnd + rng.range(...phases.cool.seconds);
  const mania = variant.manias[(roundNumber - 1) % variant.manias.length];
  const round = {
    mania,
    price: CONFIG.basePrice,
    start: peak * capacity.startShare,
    peak,
    jitter: capacity.jitter,
    jitterOffset: rng.range(0, 2 * Math.PI),
    heatEnd,
    plateauEnd,
    end,
    drops: [],
    restocks: [],
    headlines: [],
    steps: 0,
    t: 0,
    sold: 0,
    nextSliceAt: 0,
    nextAutoAt: 0,
    indexHistory: [100 * capacity.startShare],
  };
  if (!variant.bubble) {
    const { gaugeFull, roundSeconds } = variant;
    return { ...round, start: gaugeFull, peak: gaugeFull, plateauEnd: Infinity, end: roundSeconds };
  }
  round.drops = drawDrops(rng, round);
  round.restocks = mania.restock ? drawRestocks(rng, end) : [];
  round.headlines = drawHeadlines(rng, round);
  return round;
}

function drawDrops(rng, { heatEnd, plateauEnd, end }) {
  const { phases, dropGap, firstDropAt } = CONFIG;
  const spans = [[phases.heat, firstDropAt, heatEnd], [phases.plateau, heatEnd, plateauEnd], [phases.cool, plateauEnd, end]];
  const drops = [];
  for (const [{ dropRate, dropSize }, from, until] of spans) {
    const meanWait = 1 / dropRate - dropGap;
    const next = (last) => Math.max(from, last + dropGap) - meanWait * Math.log(1 - rng.next());
    const first = next(drops.at(-1)?.at ?? -Infinity);
    drops.push(...drawSchedule({ first, next, until, draw: () => ({ fraction: rng.range(...dropSize) }) }));
  }
  return drops;
}

function drawRestocks(rng, end) {
  const wait = () => rng.range(...CONFIG.restock.every);
  return drawSchedule({ first: wait(), next: (last) => last + wait(), until: end });
}

function drawHeadlines(rng, { heatEnd, plateauEnd }) {
  const { headlines, headlineDelay } = CONFIG;
  return [['heat', 0], ['plateau', heatEnd], ['cool', plateauEnd]].map(([phase, phaseStart]) => ({
    phaseStart,
    delay: rng.range(...headlineDelay),
    text: rng.pick(headlines[phase]),
  }));
}

/**
 * True phase of the mania. For the rules, tests and log only: the player never sees it.
 * @returns {'heat'|'plateau'|'cool'}
 */
export function phaseAt(round, t) {
  if (t < round.heatEnd) return 'heat';
  return t < round.plateauEnd ? 'plateau' : 'cool';
}

/**
 * Hidden capacity at round time t: phase shape x plateau jitter x panic drops so far x restock dip.
 * @returns {number}
 */
export function capacityAt(round, t) {
  let capacity = shapeAt(round, t);
  for (const drop of round.drops) if (drop.at <= t + EPSILON) capacity *= 1 - drop.fraction;
  for (const { at } of round.restocks) capacity *= restockFactor(t - at);
  return capacity;
}

function shapeAt({ start, peak, heatEnd, plateauEnd, end, jitter, jitterOffset }, t) {
  if (t < heatEnd) return start + (peak - start) * (t / heatEnd);
  if (t < plateauEnd) {
    // The envelope is zero at both ends so the jitter joins the neighbouring phases without a jump.
    const envelope = Math.sin(Math.PI * ((t - heatEnd) / (plateauEnd - heatEnd)));
    return peak * (1 + jitter * envelope * Math.sin(5 * t + jitterOffset));
  }
  const fall = Math.min(1, (t - plateauEnd) / (end - plateauEnd));
  return peak * (1 - (1 - CONFIG.capacity.endShare) * fall ** 2);
}

function restockFactor(since) {
  const { drop, recover } = CONFIG.restock;
  if (since < -EPSILON || since >= recover) return 1;
  return 1 - drop * (1 - since / recover);
}

/** The market: capacity as a share of this mania's peak. Prices follow it. */
const heatAt = (round, t) => capacityAt(round, t) / round.peak;

/**
 * Moves game time forward in fixed steps. Time only runs while a round is being played.
 * @param {object} state
 * @param {number} dtSeconds
 */
export function advance(state, dtSeconds) {
  runSteps(state, dtSeconds, { stepSeconds: CONFIG.step, isRunning: ({ screen }) => screen === 'round', step: stepRound });
}

function stepRound(state) {
  const { round } = state;
  round.steps += 1;
  round.t = round.steps * CONFIG.step;
  recordIndex(round);

  if (state.pumping) state.size += pumpRate(state) * CONFIG.step;
  else state.size = Math.max(START_SIZE, state.size * (1 - round.mania.leakPerSecond * CONFIG.step));

  if (variantOf(state).bubble && rawStrain(state) >= 1) burst(state);
  else if (isManiaOver(state)) sellLeftover(state, {});
  else if (state.t >= CONFIG.sessionSeconds - EPSILON) sellLeftover(state, { timeUp: true });
  else autoSlice(state);
}

function recordIndex(round) {
  const { every, points } = CONFIG.market;
  if (round.steps % Math.round(every / CONFIG.step) !== 0) return;
  round.indexHistory = extendHistory(round.indexHistory, 100 * heatAt(round, round.t), points);
}

function isManiaOver(state) {
  const { round } = state;
  if (round.t >= round.end - EPSILON) return true;
  return variantOf(state).bubble && phaseAt(round, round.t) === 'cool' && heatAt(round, round.t) <= CONFIG.capacity.endShare;
}

const pumpRate = (state) => CONFIG.pumpRate * CONFIG.upgrades.pump.factor ** state.levels.pump;
const valueOf = (state, id) => CONFIG.upgrades[id].values[state.levels[id]];
const rawStrain = ({ size, round }) => size / capacityAt(round, round.t);
const strainOf = (state) => Math.min(1, rawStrain(state));

/** Price per unit at a given pressure. In a bubble it follows the market. */
function priceAt(state, strain) {
  const { bubble, priceBase, priceStrain } = variantOf(state);
  const { round, levels } = state;
  const heat = bubble ? heatAt(round, round.t) : 1;
  return round.price * heat * (priceBase + priceStrain * strain) * CONFIG.upgrades.fame.factor ** levels.fame;
}

const unitPrice = (state) => priceAt(state, strainOf(state));
const slackPrice = (state) => priceAt(state, 0);
const burstPrice = (state) => slackPrice(state) * valueOf(state, 'skin');

/** The starting unit is never for sale: selling out refills it, which would otherwise be free money. */
const sellable = (state) => Math.max(0, state.size - START_SIZE);
const sliceAmount = (state) => Math.min(CONFIG.sliceFraction * state.size, sellable(state));

function sell(state, amount, price, type, details) {
  const { round } = state;
  const money = amount * price;
  emit(state, type, {
    ...details, money, strain: strainOf(state), index: marketIndex(state), shudder: isShuddering(state), phase: phaseAt(round, round.t),
  });
  state.size -= amount;
  round.sold += money;
  state.bank += money;
}

function endIfGoalReached(state) {
  if (state.bank >= state.goal && state.screen === 'round') finishRound(state, {});
}

function slice(state, { auto }) {
  const amount = sliceAmount(state);
  if (amount <= 0 || state.round.t < state.round.nextSliceAt - EPSILON) return false;
  state.round.nextSliceAt = state.round.t + CONFIG.sliceCooldown;
  sell(state, amount, unitPrice(state), 'slice', { auto });
  endIfGoalReached(state);
  return true;
}

/** In a mania, selling everything is leaving it, also with nothing in hand. Without a bubble it is just a sale. */
function sellAll(state) {
  const hasStock = sellable(state) > 0;
  if (hasStock) sell(state, sellable(state), unitPrice(state), 'sellAll');
  if (variantOf(state).bubble) finishRound(state, { left: true, ...hindsight(state.round) });
  else endIfGoalReached(state);
  return hasStock || variantOf(state).bubble;
}

/**
 * What the player could not know when leaving: how much the market still rose if the top was ahead, or how far it had
 * fallen if the top was behind. Shown only after the round, to teach the signs.
 */
function hindsight(round) {
  const now = heatAt(round, round.t);
  let before = now;
  let after = now;
  for (let t = 0; t <= round.end; t += HINDSIGHT_STEP) {
    if (t < round.t) before = Math.max(before, heatAt(round, t));
    else after = Math.max(after, heatAt(round, t));
  }
  const isTopAhead = after > before;
  return { riseAfter: isTopAhead ? after / now - 1 : null, fallBefore: isTopAhead ? null : 1 - now / before };
}

function autoSlice(state) {
  const { round } = state;
  if (!state.levels.auto || rawStrain(state) <= state.autoThreshold || round.t < round.nextAutoAt - EPSILON) return;
  round.nextAutoAt = round.t + CONFIG.autoCooldown;
  slice(state, { auto: true });
}

function burst(state) {
  const lost = sellable(state) * (unitPrice(state) - burstPrice(state));
  sell(state, sellable(state), burstPrice(state), 'burst');
  finishRound(state, { burst: true, lost });
}

/** The mania or the session clock ran out with stock still in hand. */
function sellLeftover(state, outcome) {
  const price = variantOf(state).bubble ? slackPrice(state) * CONFIG.leftoverFactor : unitPrice(state);
  sell(state, sellable(state), price, 'leftover');
  finishRound(state, outcome);
}

function finishRound(state, outcome) {
  state.result = { sold: state.round.sold, burst: false, left: false, timeUp: false, seconds: state.round.t, ...outcome };
  emit(state, 'roundResult', { round: state.roundNumber, bank: state.bank, ...state.result });
  state.pumping = false;
  state.pendingSeconds = 0;
  const isOver = state.bank >= state.goal || state.t >= CONFIG.sessionSeconds - EPSILON;
  state.screen = isOver ? 'end' : 'shop';
}

function buy(state, { id }) {
  const bought = buyLevel(CONFIG.upgrades, state.levels, state.bank, id);
  if (!bought) return false;
  state.bank -= bought.cost;
  emit(state, 'buy', { round: state.roundNumber, ...bought });
  return true;
}

function setAuto(state, { value }) {
  state.autoThreshold = clamp(value, CONFIG.auto.min, CONFIG.auto.max);
  emit(state, 'setAuto', { value: state.autoThreshold });
}

/** Which actions each screen accepts; anything else is refused. An action that can be refused returns whether it was allowed. */
const ACTIONS = {
  card: {
    start: (state) => { state.screen = 'round'; },
  },
  round: {
    pump: (state, { on }) => { state.pumping = on; },
    slice: (state) => slice(state, { auto: false }),
    sellAll,
  },
  shop: {
    buy,
    setAuto,
    next: openCard,
  },
  end: {
    answer: (state, { again }) => { emit(state, 'answer', { again }); },
  },
};

/**
 * @param {object} state
 * @param {{type: string}} action start | pump{on} | slice | sellAll (leaves the mania) | setAuto{value} | buy{id} | next | answer{again}
 * @returns {boolean} whether the action was allowed; a refused action changes nothing
 */
export function act(state, action) {
  const handler = ACTIONS[state.screen][action.type];
  return Boolean(handler) && handler(state, action) !== false;
}

function marketIndex(state) {
  return variantOf(state).bubble ? 100 * heatAt(state.round, state.round.t) : null;
}

/** Compares the index with about one second ago. */
function indexTrend(state) {
  const change = marketIndex(state) - (state.round.indexHistory.at(-3) ?? state.round.indexHistory[0]);
  return directionOf(change, CONFIG.market.flatBelow);
}

const warningStarts = (state) => state.round.drops.map(({ at }) => at - valueOf(state, 'warning'));

function isShuddering(state) {
  const { t, drops } = state.round;
  return upcoming(drops, t, valueOf(state, 'warning')).length > 0;
}

function currentHeadline(state) {
  const { t, headlines } = state.round;
  const isOut = ({ phaseStart, delay }) => t >= phaseStart + (state.levels.news ? 0 : delay);
  return headlines.findLast(isOut)?.text ?? '';
}

function restockIn(state) {
  const { t, restocks } = state.round;
  const [next] = upcoming(restocks, t, CONFIG.restock.countdown);
  return next ? next.at - t : null;
}

/**
 * Exactly what is drawn on screen. The UI and the bots read this and nothing else.
 * @param {object} state
 * @returns {object}
 */
export function observable(state) {
  const { round, screen } = state;
  const { bubble } = variantOf(state);
  const price = unitPrice(state);
  return {
    screen,
    seed: state.seed,
    variant: state.variant,
    round: state.roundNumber,
    clockLeft: Math.max(0, CONFIG.sessionSeconds - state.t),
    mania: { id: round.mania.id, name: round.mania.name, twist: round.mania.twist },
    bank: state.bank,
    goal: state.goal,
    index: marketIndex(state),
    indexTrend: bubble ? indexTrend(state) : null,
    indexHistory: bubble ? round.indexHistory : [],
    size: state.size,
    strain: strainOf(state),
    unitPrice: price,
    sliceValue: sliceAmount(state) * price,
    sellAllValue: sellable(state) * price,
    burstValue: bubble ? sellable(state) * burstPrice(state) : null,
    shudder: isShuddering(state),
    recentShudders: bubble ? warningStarts(state).filter((at) => at <= round.t && at > round.t - CONFIG.recentWindow).length : 0,
    restockIn: restockIn(state),
    headline: currentHeadline(state),
    timeLeft: bubble ? null : round.end - round.t,
    autoThreshold: state.levels.auto ? state.autoThreshold : null,
    shop: screen === 'shop' ? shopItems(CONFIG.upgrades, state.levels, state.bank) : [],
    result: state.result,
    ended: screen === 'end',
    won: state.bank >= state.goal,
  };
}
