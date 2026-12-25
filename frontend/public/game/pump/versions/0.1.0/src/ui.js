/** DOM rendering and input. Reads only observable(state) and talks to the rules only through act() and advance(). */
import { createLog, logFileName, readSavedLogs, sessionMeta } from '../shared/core/log.js';
import { downloadJson, sessionFromUrl } from '../shared/core/page.js';
import { createSound } from '../shared/present/audio.js';
import { createCoach } from '../shared/present/coach.js';
import { CONFIG } from './config.js';
import { act, advance, createGame, observable, takeEvents } from './game.js';
import { createFlatHero, createHero } from './hero.js';
import { LESSONS, createWatcher } from './lessons.js';

const MAX_FRAME_SECONDS = 0.1;
/** Holding "切一片" repeats, but only after this long, so one tap is one slice. */
const REPEAT_AFTER_MS = 350;
const KEYS = { Space: 'pump', KeyS: 'slice', KeyA: 'sellAll' };

const $ = (id) => document.getElementById(id);
const BUTTONS = { pump: $('pump'), slice: $('slice'), sellAll: $('sell-all') };
const yuan = (x) => `¥${Math.floor(x).toLocaleString('en-US')}`;
const clock = (seconds) => `${Math.floor(Math.ceil(seconds) / 60)}:${String(Math.ceil(seconds) % 60).padStart(2, '0')}`;
const percent = (x) => `${(x * 100).toFixed(1)}%`;

const LOG_PREFIX = 'pump-log:';
const BLIPS = {
  slice: { from: 520, to: 700, seconds: 0.07 },
  sellAll: { from: 440, to: 880, seconds: 0.18 },
  shudder: { from: 120, to: 90, seconds: 0.3 },
  burst: { from: 200, to: 40, seconds: 0.5 },
  buy: { from: 600, seconds: 0.1 },
};

const session = sessionFromUrl(location.search, CONFIG.VARIANTS);
const { variant, seed } = session;
const previousLog = readSavedLogs(localStorage, LOG_PREFIX).at(-1);
const log = createLog({ prefix: LOG_PREFIX, meta: sessionMeta(session), storage: localStorage });
const sound = createSound(BLIPS);
const state = createGame({ seed, variant });
const coach = createCoach(LESSONS[variant]);
const watcher = createWatcher();
const look = new URLSearchParams(location.search).get('look') === 'flat' ? 'flat' : 'model';
/** What an event of the rules does to the picture. Without a bubble, selling everything is only a sale. */
const HERO_MOVES = { slice: 'slice', burst: 'burst', sellAll: variant === 'moving' ? 'leave' : 'slice' };
let hero = createFlatHero($('ball'));
let heroTheme = null;
/** Held control -> time it was pressed. */
const held = new Map();

function press(name) {
  if (state.screen !== 'round' || held.has(name)) return;
  held.set(name, performance.now());
  if (name !== 'pump') act(state, { type: name });
}

function applyHeld(time) {
  act(state, { type: 'pump', on: held.has('pump') });
  if (held.has('slice') && time - held.get('slice') > REPEAT_AFTER_MS) act(state, { type: 'slice' });
}

function bindInput() {
  for (const [name, button] of Object.entries(BUTTONS)) {
    button.addEventListener('pointerdown', () => press(name));
    for (const type of ['pointerup', 'pointercancel', 'pointerleave']) button.addEventListener(type, () => held.delete(name));
    button.addEventListener('contextmenu', (event) => event.preventDefault());
  }
  addEventListener('keydown', (event) => {
    if (state.screen !== 'round' || !(event.code in KEYS) || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    if (!event.repeat) press(KEYS[event.code]);
  });
  addEventListener('keyup', (event) => held.delete(KEYS[event.code]));
  addEventListener('blur', () => held.clear());
  sound.bindMuteButton($('mute'));
}

/** The scale uses the largest capacity any mania could have, never the real one, so the picture gives nothing away. */
const LARGEST_SIZE = CONFIG.VARIANTS[variant].gaugeFull ?? CONFIG.capacity.median * Math.exp(CONFIG.capacity.sigma * CONFIG.capacity.maxSigmas);
const shareOf = ({ size }) => Math.min(1, size / LARGEST_SIZE);

const ARROWS = { up: '↑', down: '↓', flat: '→' };

/** Newest point at the right edge; the height is the index itself, 0 to about 100. */
function linePoints(history) {
  const { points } = CONFIG.market;
  return history.map((index, i) => `${points - history.length + i},${(105 - index).toFixed(1)}`).join(' ');
}

function renderMarket(seen) {
  $('index').textContent = `${Math.round(seen.index)} ${ARROWS[seen.indexTrend]}`;
  $('index-line').setAttribute('points', linePoints(seen.indexHistory));
}

/** Swaps the commodity when the mania changes. The circle stands in while the model loads. */
function showTheme(theme) {
  if (theme === heroTheme) return;
  heroTheme = theme;
  hero.dispose();
  hero = createFlatHero($('ball'));
  createHero({ stage: $('stage'), mount: $('hero'), ball: $('ball'), theme, look }).then((next) => {
    if (theme !== heroTheme) next.dispose();
    else hero = next;
  });
}

function renderStage(seen) {
  showTheme(seen.mania.id);
  hero.set({ size: shareOf(seen), strain: variant === 'moving' ? seen.strain : 0, shudder: seen.shudder });
  const warnings = [];
  if (seen.shudder) warnings.push('抖动！');
  if (seen.restockIn !== null) warnings.push(`补货倒数 ${Math.ceil(seen.restockIn)}`);
  $('alert').textContent = warnings.join('　');
}

function render(seen) {
  $('goal-fill').style.width = percent(Math.min(1, seen.bank / seen.goal));
  $('goal-text').textContent = `${yuan(seen.bank)} / ${yuan(seen.goal)}`;
  $('clock').textContent = `还剩 ${clock(seen.clockLeft)}`;
  $('round').textContent = `第 ${seen.round} 轮`;
  $('mania').textContent = seen.mania.name;
  $('twist').textContent = seen.mania.twist;
  $('ticker').textContent = seen.timeLeft === null ? `快讯：${seen.headline || '暂无'}` : `这一轮还剩 ${Math.ceil(seen.timeLeft)} 秒`;

  $('gauge-text').textContent = percent(seen.strain);
  $('gauge-fill').style.width = percent(seen.strain);
  $('unit-price').textContent = `¥${seen.unitPrice.toFixed(1)}`;
  $('size').textContent = seen.size.toFixed(1);
  $('slice-value').textContent = yuan(seen.sliceValue);
  $('all-value').textContent = yuan(seen.sellAllValue);
  $('burst-value').textContent = yuan(seen.burstValue ?? 0);
  $('recent').textContent = `${seen.recentShudders} 次`;
  $('auto-row').hidden = seen.autoThreshold === null;
  $('auto-text').textContent = `超过 ${Math.round((seen.autoThreshold ?? 0) * 100)}% 切`;

  for (const [name, button] of Object.entries(BUTTONS)) {
    button.disabled = seen.screen !== 'round';
    button.classList.toggle('held', held.has(name));
  }
  renderStage(seen);
  if (variant === 'moving') renderMarket(seen);
}

/** Small element builder; text always goes in as text, never as HTML. */
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function button(label, onclick, props = {}) {
  return el('button', { type: 'button', onclick, ...props }, label);
}

function doAndRedraw(action) {
  act(state, action);
  renderOverlay(observable(state));
}

const download = (data) => downloadJson(logFileName(data), data);

/** All a newcomer reads before the first move. The rest is taught while playing, see lessons.js. */
const OPENING = {
  moving: '按住打气，越绷越值钱。赶在炸掉和退潮前卖掉',
  fixed: '按住打气，再卖掉换成钱',
};

function cardView(seen) {
  const isOpening = seen.round === 1;
  const goal = `${OPENING[variant]}，${clock(CONFIG.sessionSeconds)} 内存够 ${yuan(seen.goal)}。`;
  const actions = el('div', { className: 'actions' }, button('开始', () => doAndRedraw({ type: 'start' }), { className: 'primary' }));
  if (isOpening && previousLog) actions.append(button('导出上一局日志', () => download(previousLog)));
  return [
    el('h1', {}, `第 ${seen.round} 轮：${seen.mania.name}`),
    el('p', { className: 'twist' }, isOpening ? goal : seen.mania.twist),
    actions,
  ];
}

function resultLine({ result, won }) {
  const sold = `这一轮卖了 ${yuan(result.sold)}`;
  if (result.burst) return `${sold}，炸了，炸掉 ${yuan(result.lost)}。`;
  if (result.left) return `${sold}，全卖离场。`;
  if (won || variant === 'fixed') return `${sold}。`;
  return `${sold}，${result.timeUp ? '时间到' : '热潮散了'}，剩下的贱卖了。`;
}

/** After leaving, say what the player could not see: whether the top was still ahead. */
function hindsightLine({ result }) {
  if (!result.left) return '';
  const change = Math.round((result.riseAfter ?? result.fallBefore) * 100);
  if (change === 0) return '你正好走在行情的最高点。';
  if (result.riseAfter !== null) return `你走后行情还涨了 ${change}%。`;
  return `你走的时候行情已经从最高点回落 ${change}%。`;
}

function shopItem(item) {
  const name = el('span', {}, `${item.name}（${item.level}/${item.maxLevel}）`, el('small', {}, item.effect));
  const price = el('strong', {}, item.cost === null ? '买满了' : yuan(item.cost));
  const row = button(name, () => doAndRedraw({ type: 'buy', id: item.id }), { className: 'item', disabled: !item.affordable });
  row.append(price);
  return row;
}

function autoSlider({ autoThreshold }) {
  const { min, max } = CONFIG.auto;
  const text = (value) => `自动切片：压力超过 ${value}% 时切一片`;
  const caption = el('span', {}, text(Math.round(autoThreshold * 100)));
  const input = el('input', { type: 'range', min: min * 100, max: max * 100, step: 1, value: Math.round(autoThreshold * 100) });
  input.oninput = () => { caption.textContent = text(input.value); };
  input.onchange = () => act(state, { type: 'setAuto', value: Number(input.value) / 100 });
  return el('label', { className: 'slider' }, caption, input);
}

function shopView(seen) {
  const nodes = [
    el('h1', {}, resultLine(seen)),
    el('p', { className: 'twist' }, hindsightLine(seen)),
    el('p', {}, `现在有 ${yuan(seen.bank)}。花掉的钱要从目标里重新挣，逛店不算时间。`),
    el('div', {}, ...seen.shop.map(shopItem)),
  ];
  if (seen.autoThreshold !== null) nodes.push(autoSlider(seen));
  nodes.push(el('div', { className: 'actions' }, button('下一轮', () => doAndRedraw({ type: 'next' }), { className: 'primary' })));
  return nodes;
}

function endView(seen) {
  const thanks = el('p', { ariaLive: 'polite' });
  const answers = [['想', true], ['不想', false]].map(([label, again]) => button(label, () => {
    act(state, { type: 'answer', again });
    for (const each of answers) each.disabled = true;
    thanks.textContent = `记下了：${label}。`;
  }));
  return [
    el('h1', {}, seen.won ? `存够了！第 ${seen.round} 轮，${yuan(seen.bank)}` : `时间到，存了 ${yuan(seen.bank)}`),
    el('p', {}, `${resultLine(seen)}${hindsightLine(seen)}`),
    el('p', { className: 'twist' }, '还想接着玩吗？'),
    el('div', { className: 'actions' }, ...answers),
    thanks,
    el('div', { className: 'actions' }, button('导出日志', () => download(log.toJSON()))),
  ];
}

const VIEWS = { card: cardView, round: () => [], shop: shopView, end: endView };

function renderOverlay(seen) {
  $('overlay').replaceChildren(el('div', { className: 'sheet' }, ...VIEWS[seen.screen](seen)));
  $('overlay').dataset.screen = seen.screen;
  $('overlay').hidden = seen.screen === 'round';
}

/** Logs, sounds and animates what just happened. @returns {object[]} those events */
function flushEvents() {
  const events = takeEvents(state);
  for (const event of events) {
    log.record(event);
    sound.play(event.type);
    hero[HERO_MOVES[event.type]]?.();
  }
  return events;
}

let lastTime = performance.now();
let last = observable(state);
/** A round has ended and its screen is waiting for the burst or the leaving to finish playing. */
let isOverlayDue = false;

function frame(time) {
  const dt = Math.min(MAX_FRAME_SECONDS, Math.max(0, time - lastTime) / 1000);
  lastTime = time;
  applyHeld(time);
  advance(state, dt);
  const events = flushEvents();
  const seen = observable(state);
  $('coach').textContent = coach.step(watcher.update(seen, events, { pumping: held.has('pump'), dt }), dt)?.text ?? '';
  if (seen.screen !== 'round') held.clear();
  if (seen.shudder && !last.shudder) sound.play('shudder');
  if (last.screen === 'round' && seen.screen !== 'round') isOverlayDue = true;
  if (isOverlayDue && !hero.busy) {
    isOverlayDue = false;
    renderOverlay(seen);
  }
  render(seen);
  hero.frame(dt);
  last = seen;
  requestAnimationFrame(frame);
}

document.body.classList.toggle('fixed', variant === 'fixed');
$('gauge-label').textContent = variant === 'fixed' ? '压力（只是读数）' : '压力（100% 就炸）';
$('seed').textContent = `种子 ${seed}`;
$('sell-all-label').textContent = variant === 'fixed' ? '全卖' : '全卖离场';
bindInput();
renderOverlay(last);
requestAnimationFrame(frame);
