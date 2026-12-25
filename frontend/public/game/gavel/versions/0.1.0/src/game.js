import { clamp, EPSILON, mean } from '../shared/core/math.js';
import { createRng } from '../shared/core/rng.js';
import { drawSchedule, upcoming } from '../shared/systems/market.js';
import { createSession, emit, runSteps, takeEvents } from '../shared/systems/session.js';
import { buyLevel, newLevels, shopItems } from '../shared/systems/shop.js';
import { CONFIG } from './config.js';

export { takeEvents };

/**
 * Create a session. The state is plain data plus its own rng; change it only through
 * `advance` and `act`, read it only through `observable`.
 * @param {{ seed: number, variant: 'moving' | 'fixed' }} options
 */
export function createGame({ seed, variant }) {
  const rules = CONFIG.VARIANTS[variant];
  const rng = createRng(seed);
  const [arrival, ...queue] = drawLots(rng);
  const totalEstimate = [arrival, ...queue].reduce((sum, lot) => sum + lot.estimate, 0);
  return {
    ...createSession({ seed, variant }),
    rng,
    phase: 'choose',
    arrival,
    queue,
    storeroom: [],
    ...drawTrend(rng, rules.trends),
    sold: 0,
    total: 0,
    debtTotal: Math.round((totalEstimate * rules.debtPerEstimate) / 100) * 100,
    wallet: 0,
    levels: newLevels(rules.upgrades),
    assistant: { ...CONFIG.assistantDefaults },
    auction: null,
    lastSale: null,
  };
}

function drawLots(rng) {
  const names = Object.keys(CONFIG.categories);
  return Array.from({ length: CONFIG.lotCount }, (_, i) => {
    const progress = i / (CONFIG.lotCount - 1);
    const shares = CONFIG.tiers.map((t) => t.early + (t.late - t.early) * progress);
    let roll = rng.next();
    const tier = CONFIG.tiers.find((_, k) => (roll -= shares[k]) < 0) ?? CONFIG.tiers.at(-1);
    const estimate = tier.round * rng.int(Math.ceil(tier.min / tier.round), Math.floor(tier.max / tier.round));
    return { id: i + 1, category: rng.pick(names), estimate };
  });
}

/** Draw the starting heats and the whole list of changes, so announcements are always true. */
function drawTrend(rng, trends) {
  const names = Object.keys(CONFIG.categories);
  const levels = Object.keys(CONFIG.heats);
  if (!trends) return { heat: Object.fromEntries(names.map((c) => [c, 'normal'])), changes: [] };

  const heat = Object.fromEntries(names.map((c) => [c, rng.pick(levels)]));
  const running = { ...heat };
  const gap = () => rng.int(CONFIG.trend.gapMin, CONFIG.trend.gapMax);
  let category = null;
  const draw = () => {
    category = rng.pick(names.filter((c) => c !== category));
    running[category] = rng.pick(levels.filter((h) => h !== running[category]));
    return { category, heat: running[category] };
  };
  return { heat, changes: drawSchedule({ first: gap(), next: (at) => at + gap(), until: CONFIG.lotCount, draw }) };
}

/**
 * Move time forward. Rules run on a fixed tick, so the frame rate never changes the outcome.
 * @param {object} state
 * @param {number} dtSeconds
 */
export function advance(state, dtSeconds) {
  runSteps(state, dtSeconds, {
    stepSeconds: CONFIG.tick,
    isRunning: ({ phase }) => phase !== 'ended',
    step: ({ phase }) => { if (phase === 'auction') stepAuction(state, CONFIG.tick * state.auction.speed); },
  });
}

/** Which actions each phase accepts. */
const ACTIONS = {
  choose: { auction: startAuction, store: storeArrival, buy: buyUpgrade, assistant: setAssistant },
  auction: { slam },
  ended: { answer },
};

/**
 * Apply a player action. Returns false and changes nothing when the action is not allowed now.
 * @param {object} state
 * @param {{type:'auction',lotId:number}|{type:'store'}|{type:'buy',id:string}|{type:'assistant',threshold:number,percent:number}|{type:'slam'}|{type:'answer',again:boolean}} action
 * @returns {boolean}
 */
export function act(state, action) {
  const handler = ACTIONS[state.phase][action.type];
  return Boolean(handler) && handler(state, action);
}

function storeArrival(state) {
  if (!canStore(state)) return false;
  const lot = state.arrival;
  state.storeroom.push(lot);
  state.arrival = state.queue.shift() ?? null;
  emitLot(state, 'store', lot);
  return true;
}

function startAuction(state, { lotId }) {
  const lot = [state.arrival, ...state.storeroom].find((l) => l?.id === lotId);
  if (!lot) return false;
  if (lot === state.arrival) {
    state.arrival = state.queue.shift() ?? null;
  } else {
    state.storeroom = state.storeroom.filter((l) => l !== lot);
    emitLot(state, 'take', lot);
  }
  state.auction = openAuction(state, lot);
  state.phase = 'auction';
  return true;
}

function buyUpgrade(state, { id }) {
  const bought = buyLevel(CONFIG.upgrades, state.levels, state.wallet, id);
  if (!bought) return false;
  state.wallet -= bought.cost;
  emit(state, 'buy', bought);
  return true;
}

function setAssistant(state, { threshold, percent }) {
  const { min, max } = CONFIG.assistantPercent;
  const valid = CONFIG.assistantThresholds.includes(threshold) && percent >= min && percent <= max;
  if (!state.levels.assistant || !valid) return false;
  state.assistant = { threshold, percent };
  emit(state, 'assistant', { threshold, percent });
  return true;
}

function slam(state) {
  finishAuction(state, 'player', state.auction.bid);
  return true;
}

function answer(state, { again }) {
  emit(state, 'answer', { keepPlaying: again });
  return true;
}

function openAuction(state, lot) {
  const { rng, levels } = state;
  const { bidding, latecomers, upgrades } = CONFIG;
  const heat = state.heat[lot.category];
  const usual = lot.estimate * CONFIG.heats[heat].factor;
  const drawLimit = (boost = 1) => usual * boost * Math.exp(bidding.limitSigma * rng.normal());

  const roomSize = bidding.startBidders
    + levels.fame * upgrades.fame.bidders
    + (heat === 'hot' ? bidding.hotExtraBidders : 0);
  const bidders = Array.from({ length: roomSize }, (_, id) => ({ id, limit: drawLimit() }));

  const lateChance = latecomers.chance[heat] * (levels.invite ? upgrades.invite.chanceFactor : 1);
  const late = Array.from({ length: latecomers.slots }, () => rng.chance(lateChance))
    .filter(Boolean)
    .map(() => ({
      arriveAt: rng.range(latecomers.arriveMin, latecomers.arriveMax),
      limit: drawLimit(latecomers.limitBoost),
    }));

  const step = Math.max(bidding.stepMin, Math.round(lot.estimate * bidding.stepShare));
  const opening = Math.round((usual * bidding.openingShare) / 10) * 10;
  const richest = Math.max(...bidders.map((b) => b.limit));
  const byAssistant = levels.assistant > 0 && lot.estimate <= state.assistant.threshold;
  const auction = {
    lot,
    heat,
    usual,
    step,
    bid: 0,
    bidCount: 0,
    bidders,
    leader: null,
    temper: 1,
    silence: 0,
    latecomers: late,
    doorSeconds: levels.invite ? upgrades.invite.doorSeconds : latecomers.doorSeconds,
    clock: 0,
    noise: CONFIG.paddle.noise * (levels.eyes ? upgrades.eyes.noiseFactor : 1),
    byAssistant,
    speed: byAssistant ? upgrades.assistant.speed : 1,
  };
  // The room always opens: if nobody can pay the opening price, it drops to what the richest can.
  const price = Math.min(opening, Math.floor(richest));
  takeLead(state, auction, rng.pick(bidders.filter((b) => b.limit >= price)), price);
  return auction;
}

/** A bid gives the lead to one bidder and a fresh turn to everybody. */
function takeLead({ rng }, auction, bidder, bid) {
  auction.bid = bid;
  auction.bidCount++;
  auction.leader = bidder;
  auction.silence = 0;
  auction.temper = rng.range(CONFIG.walkaway.temperMin, CONFIG.walkaway.temperMax);
  for (const b of auction.bidders) startTurn(rng, auction, b);
}

function startTurn(rng, auction, bidder) {
  const { quick, slow } = CONFIG.bidding;
  const { min, max } = nearLimit(auction, bidder) ? slow : quick;
  bidder.wait = rng.range(min, max);
  bidder.noise = rng.range(-auction.noise, auction.noise);
}

const nearLimit = (auction, bidder) => bidder.limit <= auction.bid + CONFIG.bidding.slow.steps * auction.step;

const canRaise = (auction, bidder) =>
  bidder !== auction.leader && !bidder.quit && bidder.limit >= auction.bid + auction.step;

function stepAuction(state, dt) {
  const { auction, rng } = state;
  auction.clock += dt;
  auction.silence += dt;
  admitLatecomers(rng, auction);
  takeTurns(state, dt);
  if (leaderWalksAway(rng, auction, dt)) {
    settleWalkaway(state);
  } else if (auction.byAssistant && assistantSlams(state)) {
    finishAuction(state, 'assistant', auction.bid);
  }
}

function admitLatecomers(rng, auction) {
  const entering = auction.latecomers.filter((l) => auction.clock >= l.arriveAt + auction.doorSeconds - EPSILON);
  auction.latecomers = auction.latecomers.filter((l) => !entering.includes(l));
  for (const { limit } of entering) {
    const bidder = { id: auction.bidders.length, limit };
    startTurn(rng, auction, bidder);
    auction.bidders.push(bidder);
  }
}

/** Run every challenger's clock; the first one due raises, or gives up when near the limit. */
function takeTurns(state, dt) {
  const { auction, rng } = state;
  const { slow, keenInterest, keenJumpChance } = CONFIG.bidding;
  const challengers = auction.bidders.filter((b) => canRaise(auction, b));
  for (const b of challengers) b.wait -= dt;
  for (const bidder of challengers.filter((b) => b.wait <= EPSILON).sort((a, b) => a.wait - b.wait)) {
    if (nearLimit(auction, bidder) && rng.chance(slow.giveUp)) {
      bidder.quit = true;
      continue;
    }
    const keen = interest(auction, bidder) >= keenInterest && bidder.limit >= auction.bid + 2 * auction.step;
    const steps = keen && rng.chance(keenJumpChance) ? 2 : 1;
    takeLead(state, auction, bidder, auction.bid + steps * auction.step);
    return;
  }
}

const walkawayRate = (temper, silence) =>
  CONFIG.walkaway.climb * temper * Math.max(0, silence - CONFIG.walkaway.grace);

function leaderWalksAway(rng, { temper, silence }, dt) {
  const rate = walkawayRate(temper, silence - dt / 2);
  return rate > EPSILON && rng.chance(1 - Math.exp(-rate * dt));
}

function settleWalkaway(state) {
  const { auction } = state;
  if (auction.bidders.some((b) => canRaise(auction, b))) {
    finishAuction(state, 'runnerUp', auction.bid - CONFIG.walkaway.runnerUpSteps * auction.step);
  } else {
    finishAuction(state, 'passedIn', Math.round(auction.bid * CONFIG.walkaway.passedInShare));
  }
}

const assistantSlams = ({ auction, assistant }) =>
  auction.bid >= (auction.usual * assistant.percent) / 100 || chantStage(auction) === CONFIG.chantAt.length;

function finishAuction(state, by, price) {
  const { auction } = state;
  const seen = observeAuction(state);
  const others = seen.bidders.filter((b) => b.up && !b.leading);
  const { category, estimate } = auction.lot;
  state.sold++;
  state.total += price;
  state.wallet += Math.round(price * CONFIG.commission);
  state.lastSale = { by, price, category, estimate };
  emitLot(state, 'sale', auction.lot, {
    by,
    price,
    n: state.sold,
    bid: auction.bid,
    bidCount: auction.bidCount,
    secondsSinceBid: auction.silence,
    chant: seen.chant,
    othersUp: others.length,
    othersMeanHeight: others.length ? mean(others.map((b) => b.height)) : 0,
    someoneAtDoor: seen.atDoor > 0,
    hazard: seen.hazard,
  });
  state.auction = null;
  for (const c of state.changes) if (c.at === state.sold) state.heat[c.category] = c.heat;
  state.phase = state.sold === CONFIG.lotCount ? 'ended' : 'choose';
}

const emitLot = (state, type, { id, category, estimate }, data) =>
  emit(state, type, { lotId: id, category, estimate, heat: state.heat[category], ...data });

const interest = ({ bid, lot }, bidder) => (bidder.limit - bid) / (CONFIG.paddle.span * lot.estimate);

const chantStage = ({ silence }) => CONFIG.chantAt.filter((at) => silence >= at - EPSILON).length;

const storeroomSize = ({ variant, levels }) =>
  CONFIG.VARIANTS[variant].storeroom + (levels.storage ?? 0) * CONFIG.upgrades.storage.slots;

const canStore = (state) =>
  state.phase === 'choose' && state.arrival !== null && state.storeroom.length < storeroomSize(state);

function observeAuction({ auction }) {
  return {
    lot: auction.lot,
    heat: auction.heat,
    usual: Math.round(auction.usual),
    bid: auction.bid,
    step: auction.step,
    bidCount: auction.bidCount,
    chant: chantStage(auction),
    atDoor: auction.latecomers.filter((l) => auction.clock >= l.arriveAt - EPSILON).length,
    /** Chance that the leader leaves within a second at the current rate. */
    hazard: 1 - Math.exp(-walkawayRate(auction.temper, auction.silence)),
    byAssistant: auction.byAssistant,
    bidders: auction.bidders.map((b) => {
      const leading = b === auction.leader;
      const up = leading || canRaise(auction, b);
      return { id: b.id, leading, up, height: up ? clamp(interest(auction, b) + b.noise, 0, 1) : 0 };
    }),
  };
}

/**
 * Everything drawn on screen and nothing else. The UI and the bots both read only this.
 * @param {object} state
 */
export function observable(state) {
  const { seed, variant, t, phase, sold, total, debtTotal, wallet, storeroom, levels } = state;
  return {
    seed,
    variant,
    t,
    phase,
    sold,
    lotsLeft: CONFIG.lotCount - sold,
    debtTotal,
    debt: Math.max(0, debtTotal - total),
    wallet,
    heat: { ...state.heat },
    announcements: upcoming(state.changes, sold, CONFIG.trend.announceAhead)
      .map((c) => ({ inLots: c.at - sold, category: c.category, heat: c.heat })),
    arrival: state.arrival,
    storeroom: [...storeroom],
    storeroomSize: storeroomSize(state),
    canStore: canStore(state),
    shop: shopItems(CONFIG.upgrades, levels, wallet),
    assistant: levels.assistant ? { ...state.assistant } : null,
    auction: state.auction && observeAuction(state),
    lastSale: state.lastSale,
    result: phase === 'ended' ? { total, cleared: total >= debtTotal } : null,
    ended: phase === 'ended',
    won: total >= debtTotal,
  };
}
