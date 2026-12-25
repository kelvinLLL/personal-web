import { createLog, logFileName, readSavedLogs, sessionMeta } from '../shared/core/log.js';
import { downloadJson, sessionFromUrl } from '../shared/core/page.js';
import { createSound } from '../shared/present/audio.js';
import { createCoach } from '../shared/present/coach.js';
import { CONFIG } from './config.js';
import { createGame, advance, act, observable, takeEvents } from './game.js';
import { countEvents, createLessons } from './lessons.js';
import { createFlatRoom, createRoom } from './room.js';

const MAX_FRAME_SECONDS = 0.1;
/** After a sale the buttons move, so a late gavel click must not start or buy something. */
const CLICK_GUARD_MS = 400;
const CHANTS = ['', '一次…', '两次…'];
const SALE_LABELS = {
  player: '成交',
  assistant: '助手成交',
  runnerUp: '领先者反悔，第二顺位接手，少一口',
  passedIn: '领先者反悔，没人接，流拍，六折',
};

const LOG_PREFIX = 'gavel-log:';
/** A bid rises in pitch as the lot gets more bids. */
const BLIPS = {
  bid: (count) => ({ from: 320 * 1.04 ** Math.min(count, 30), seconds: 0.1 }),
  chant: (stage) => ({ from: stage === 1 ? 240 : 200, seconds: 0.2, wave: 'triangle' }),
  sold: { from: 110, seconds: 0.25, wave: 'square', volume: 0.1 },
  walkaway: { from: 80, seconds: 0.5, wave: 'sawtooth', volume: 0.06 },
};

const $ = (id) => document.getElementById(id);
const money = (n) => `¥${Math.round(n).toLocaleString('zh-CN')}`;
const heatTag = (heat) => `<span class="tag ${heat}">${CONFIG.heats[heat].label} ×${CONFIG.heats[heat].factor}</span>`;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const session = sessionFromUrl(location.search, CONFIG.VARIANTS);
const { variant, seed } = session;
const state = createGame({ seed, variant });
const earlierLog = readSavedLogs(localStorage, LOG_PREFIX).at(-1);
const log = createLog({ prefix: LOG_PREFIX, meta: sessionMeta(session), storage: localStorage });
const sound = createSound(BLIPS);
const look = new URLSearchParams(location.search).get('look') === 'flat' ? 'flat' : 'model';
const done = countEvents();
/** The bars stand in while the scene loads. */
let room = createFlatRoom({ paddles: $('paddles') });

let coach = null;
let buttonsMovedAt = -Infinity;
let heard = { bidCount: 0, chant: 0 };

/** Write HTML only when it changed, so buttons survive between frames and stay clickable. */
const written = new Map();
function setHtml(id, html) {
  if (written.get(id) === html) return;
  written.set(id, html);
  $(id).innerHTML = html;
}

function renderHeader(view) {
  setHtml('debt-text', view.debt > 0 ? `还欠 ${money(view.debt)}` : '债已还清');
  $('debt-bar').style.width = `${(view.debt / view.debtTotal) * 100}%`;
  setHtml('lots-left', `还剩 ${view.lotsLeft} 件`);
  setHtml('wallet', `钱包 ${money(view.wallet)}`);
}

function renderBoard({ heat, announcements }) {
  const cells = Object.entries(heat).map(([c, h]) => `<div>${CONFIG.categories[c]}<br>${heatTag(h)}</div>`).join('');
  const news = announcements.map((a) => `<p>${a.inLots} 件后：${CONFIG.categories[a.category]} 变${CONFIG.heats[a.heat].label}</p>`).join('');
  setHtml('board', `<h2>行情</h2><div class="heats">${cells}</div><div class="news">${news || '<p class="hint">三件之内行情不变</p>'}</div>`);
}

/** Without trends every heat is the same, so the control version says nothing about it. */
function lotText({ category, estimate }, heat, separator = '<br>') {
  const price = `估价 ${money(estimate)}`;
  if (variant === 'fixed') return `${CONFIG.categories[category]}${separator}${price}`;
  return `${CONFIG.categories[category]} ${heatTag(heat)}${separator}${price}，按行情约 ${money(estimate * CONFIG.heats[heat].factor)}`;
}

function renderChoices(view) {
  const { arrival, storeroom, storeroomSize, heat, canStore, phase } = view;
  const off = phase === 'choose' ? '' : 'disabled';
  const arrivalHtml = arrival
    ? `<div class="arrival"><strong>${CONFIG.categories[arrival.category]} ${money(arrival.estimate)}</strong>
       <span>${lotText(arrival, heat[arrival.category])}</span>
       <div class="row"><button class="primary" data-act="auction" data-lot="${arrival.id}" ${off}>拍这件</button>
       ${storeroomSize ? `<button data-act="store" ${canStore ? '' : 'disabled'}>${storeroom.length < storeroomSize ? '先放库房' : '库房满了'}</button>` : ''}</div></div>`
    : '<p>没有新的了，把库房里的卖完。</p>';
  const slots = Array.from({ length: storeroomSize }, (_, i) => {
    const lot = storeroom[i];
    return lot
      ? `<button class="slot" data-act="auction" data-lot="${lot.id}" ${off}>${lotText(lot, heat[lot.category])}</button>`
      : '<div class="slot empty">空</div>';
  }).join('');
  const storeroomHtml = storeroomSize ? `<h2>库房 ${storeroom.length}/${storeroomSize}，点一件就拍</h2><div class="slots">${slots}</div>` : '';
  setHtml('choices', `<h2>下一件</h2>${arrivalHtml}${storeroomHtml}`);
}

function saleText(sale) {
  if (!sale) return '挑一件上拍';
  const what = `${CONFIG.categories[sale.category]}（估价 ${money(sale.estimate)}）`;
  return `${SALE_LABELS[sale.by]} ${money(sale.price)}，${what}`;
}

/** What the big lines say: the lot being sold, or how it ended for as long as the room still plays that. */
function headline({ auction, lastSale }) {
  if (auction) {
    return {
      lot: lotText(auction.lot, auction.heat, ' '),
      price: money(auction.bid),
      chant: CHANTS[auction.chant] || `<span class="hint">第 ${auction.bidCount} 口，每口加 ${money(auction.step)}</span>`,
    };
  }
  if (room.busy) return { lot: CONFIG.categories[lastSale.category], price: money(lastSale.price), chant: SALE_LABELS[lastSale.by] };
  return { lot: '', price: '—', chant: '' };
}

function renderStage(view) {
  const { auction, lastSale } = view;
  const { lot, price, chant } = headline(view);
  setHtml('sale', auction?.byAssistant ? '助手代拍，两倍速' : auction || room.busy ? '' : saleText(lastSale));
  setHtml('lot-line', lot);
  setHtml('bid', price);
  setHtml('chant', chant);
  $('gavel').disabled = !auction;
  $('door').classList.toggle('busy', Boolean(auction?.atDoor));
  setHtml('door', auction?.atDoor ? `门口<br>来了 ${auction.atDoor} 位` : '门口');
  setHtml('hazard-text', `领先者每秒 ${Math.round((auction?.hazard ?? 0) * 100)}% 可能反悔`);
  $('hazard-bar').style.width = `${(auction?.hazard ?? 0) * 100}%`;
  room.show(view);
}

function renderShop({ shop, assistant, phase }) {
  setHtml('shop', shop.map(({ id, name, effect, level, maxLevel, cost, affordable }) => {
    const levels = maxLevel > 1 ? ` ${level}/${maxLevel}` : '';
    const usable = affordable && phase === 'choose';
    return `<button data-act="buy" data-id="${id}" ${usable ? '' : 'disabled'}><b><span>${name}${levels}</span><span>${cost === null ? '已有' : money(cost)}</span></b>${effect}</button>`;
  }).join(''));
  $('assistant').hidden = !assistant;
  $('assistant').disabled = phase !== 'choose';
}

function renderEnd({ result, debt, debtTotal }) {
  $('end').hidden = false;
  setHtml('result', result.cleared ? '庄园清空，债还清了' : '庄园清空，债没还清');
  setHtml('result-detail', result.cleared
    ? `一共卖了 ${money(result.total)}，还债后多出 ${money(result.total - debtTotal)}。`
    : `一共卖了 ${money(result.total)}，还差 ${money(debt)}。`);
}

/** The room finishes playing the end of a lot before the page moves on. */
function showPhase({ phase }) {
  const shown = room.busy ? 'auction' : phase;
  if (document.body.dataset.phase === shown) return;
  document.body.dataset.phase = shown;
  buttonsMovedAt = performance.now();
  // Each phase starts at its top, where the debt, the last sale and the coach are; the two pages differ in height.
  scrollTo(0, 0);
}

function render(seen) {
  showPhase(seen);
  renderHeader(seen);
  renderBoard(seen);
  renderChoices(seen);
  renderStage(seen);
  renderShop(seen);
  if (seen.result && !room.busy) renderEnd(seen);
}

/** Copy new game events to the log, the coach's memory and the room, and play the sounds for what just changed. */
function follow({ auction }) {
  for (const event of takeEvents(state)) {
    log.record(event);
    done.count(event);
    if (event.type !== 'sale') continue;
    room.close(event.by);
    buttonsMovedAt = performance.now();
    sound.play(event.by === 'runnerUp' || event.by === 'passedIn' ? 'walkaway' : 'sold');
  }
  const { bidCount, chant } = auction ?? { bidCount: 0, chant: 0 };
  if (bidCount > heard.bidCount) {
    sound.play('bid', bidCount);
    if (!calm.matches) $('bid').animate([{ transform: 'scale(1.14)' }, { transform: 'none' }], 160);
  } else if (chant > heard.chant) sound.play('chant', chant);
  heard = { bidCount, chant };
}

function refresh(seconds = 0) {
  const seen = observable(state);
  follow(seen);
  render(seen);
  $('coach').textContent = coach?.step({ ...seen, phase: document.body.dataset.phase, done }, seconds)?.text ?? '';
}

function perform(action) {
  act(state, action);
  refresh();
}

let previousFrame = performance.now();
function frame(now) {
  const seconds = Math.min(MAX_FRAME_SECONDS, Math.max(0, now - previousFrame) / 1000);
  previousFrame = now;
  if (coach) {
    advance(state, seconds);
    refresh(seconds);
  }
  room.frame(seconds);
  requestAnimationFrame(frame);
}

const TO_ACTION = {
  auction: ({ lot }) => ({ type: 'auction', lotId: Number(lot) }),
  store: () => ({ type: 'store' }),
  buy: ({ id }) => ({ type: 'buy', id }),
};

function setUpAssistant() {
  const { threshold, percent } = CONFIG.assistantDefaults;
  $('threshold').innerHTML = CONFIG.assistantThresholds.map((max) => `<option value="${max}">估价 ${money(max)} 以内</option>`).join('');
  $('threshold').value = threshold;
  Object.assign($('percent'), { ...CONFIG.assistantPercent, value: percent });
  const showPercent = () => { $('percent-text').textContent = `${$('percent').value}%`; };
  showPercent();
  $('percent').addEventListener('input', showPercent);
  $('assistant').addEventListener('change', () => perform({
    type: 'assistant', threshold: Number($('threshold').value), percent: Number($('percent').value),
  }));
}

function answer(button) {
  perform({ type: 'answer', again: button.dataset.answer === 'yes' });
  button.classList.add('chosen');
  for (const b of $('answers').children) b.disabled = true;
  $('thanks').hidden = false;
}

document.addEventListener('click', ({ target }) => {
  const button = target.closest('button');
  if (!button) return;
  // Drop focus so a later space bar slams the gavel instead of pressing this button again.
  button.blur();
  if (button.dataset.act && performance.now() - buttonsMovedAt > CLICK_GUARD_MS) {
    perform(TO_ACTION[button.dataset.act](button.dataset));
  } else if (button.dataset.export) {
    const data = button.dataset.export === 'current' ? log.toJSON() : earlierLog;
    downloadJson(logFileName(data), data);
  } else if (button.dataset.answer) {
    answer(button);
  }
});
/**
 * Space only ever slams. A press that comes a moment after the lot has ended must not scroll the page or press whatever
 * button has the focus, such as the one that puts the next lot up.
 */
for (const type of ['keydown', 'keyup']) {
  document.addEventListener(type, (event) => {
    if (event.code !== 'Space' || event.target.matches('input, select, textarea')) return;
    event.preventDefault();
    if (type === 'keydown' && state.phase === 'auction' && !event.repeat) perform({ type: 'slam' });
  });
}
$('gavel').addEventListener('click', () => perform({ type: 'slam' }));
sound.bindMuteButton($('mute'));
$('start').addEventListener('click', () => {
  sound.unlock();
  $('intro').hidden = true;
  coach = createCoach(createLessons(room));
  log.record({ t: 0, type: 'start', debt: state.debtTotal });
});

document.body.dataset.variant = variant;
$('session').textContent = `版本 ${variant}，种子 ${seed}`;
document.querySelector('[data-export="previous"]').hidden = !earlierLog;
setUpAssistant();
refresh();
requestAnimationFrame(frame);
createRoom({ stage: $('stage'), mount: $('scene'), tag: $('leader-tag'), paddles: $('paddles'), look }).then((loaded) => {
  room = loaded;
  refresh();
});
