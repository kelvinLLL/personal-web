import { createLog, logFileName, readSavedLogs, sessionMeta } from '../shared/core/log.js';
import { downloadJson, randomSeed, sessionFromUrl } from '../shared/core/page.js';
import { createSound } from '../shared/present/audio.js';
import { createCoach } from '../shared/present/coach.js';
import { CONFIG, CROP_IDS, VARIANTS } from './config.js';
import { createField } from './field.js';
import { act, advance, createGame, describeMove, describeNews, observable, plotAction, takeEvents } from './game.js';
import { createTally, lessonsFor } from './lessons.js';

/** A hidden tab stops the frames; the cap makes that a pause instead of a jump. */
const MAX_FRAME_SECONDS = 0.25;
const DRAG_STEP_PIXELS = 8;
const ARROWS = { up: '↑', down: '↓', flat: '→' };
const LOG_PREFIX = 'harvest-log:';
/** One blip per event type. */
const BLIPS = {
  plant: { from: 220, seconds: 0.05 },
  harvest: { from: 330, seconds: 0.06 },
  sell: { from: 520, seconds: 0.09 },
  buy: { from: 440, seconds: 0.15 },
  pay: { from: 390, seconds: 0.12 },
  announce: { from: 660, seconds: 0.2 },
  spoil: { from: 130, seconds: 0.2 },
  end: { from: 300, seconds: 0.4 },
};

const $ = (id) => document.getElementById(id);
const money = (value) => `¥${value.toFixed(1).replace(/\.0$/, '')}`;
/** Balances are shown in whole yuan; only unit prices keep a decimal. */
const total = (value) => `¥${Math.ceil(value).toLocaleString('en-US')}`;
const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
const cropName = (id) => CONFIG.crops[id].name;

const session = sessionFromUrl(location.search, VARIANTS);
const { variant, seed } = session;
const look = new URLSearchParams(location.search).get('look') === 'flat' ? 'flat' : 'model';
const state = createGame({ seed, variant });
const sound = createSound(BLIPS, { volume: 0.06 });
const savedLogs = readSavedLogs(localStorage, LOG_PREFIX);
const coach = createCoach(lessonsFor(variant));
const tally = createTally();
/** Null until the player presses start. */
let log = null;
let field = null;
let selectedCrop = CROP_IDS[0];
let view = observable(state);

// --- small DOM helpers -------------------------------------------------------

function create(tag, className = '', parent = null) {
  const element = document.createElement(tag);
  element.className = className;
  parent?.append(element);
  return element;
}

/** Writes only real changes, so buttons and screen readers are left alone. */
function setText(element, text) {
  if (element.textContent !== text) element.textContent = text;
}

function cropIcon(id, parent) {
  parent.insertAdjacentHTML('beforeend', `<svg class="icon" aria-hidden="true"><use href="#icon-${id}"/></svg>`);
}

function chooseCrop(id) {
  if (id !== selectedCrop) tally.record({ type: 'choose' });
  selectedCrop = id;
}

function onPress(element, createAction) {
  element.addEventListener('click', () => act(state, createAction()));
}

// --- building the screen -----------------------------------------------------

function buildSeeds() {
  return CROP_IDS.map((id, index) => {
    const button = create('button', '', $('seeds'));
    cropIcon(id, button);
    create('b', '', button).textContent = cropName(id);
    create('kbd', '', button).textContent = index + 1;
    create('small', '', button).textContent = `${CONFIG.crops[id].growSeconds} 秒熟`;
    button.addEventListener('click', () => chooseCrop(id));
    return button;
  });
}

function buildPrices() {
  return CROP_IDS.map((id) => {
    const row = create('div', 'price', $('prices'));
    const name = create('span', 'name', row);
    cropIcon(id, name);
    name.append(cropName(id));
    const now = create('span', 'now number', row);
    const versus = create('span', 'versus number', row);
    row.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="100"/><polyline/></svg>');
    return { now, versus, usualLine: row.querySelector('line'), line: row.querySelector('polyline') };
  });
}

function buildStock() {
  return CROP_IDS.map((id) => {
    const row = create('div', 'stock', $('stock'));
    row.id = `stock-${id}`;
    const name = create('span', 'name', row);
    cropIcon(id, name);
    const count = create('b', '', name);
    const one = create('button', 'number', row);
    const all = create('button', 'number', row);
    onPress(one, () => ({ type: 'sell', crop: id, units: 1 }));
    onPress(all, () => ({ type: 'sell', crop: id, units: 'all' }));
    return { count, one, all, spoil: CONFIG.crops[id].spoilSeconds ? create('span', 'spoil number', row) : null };
  });
}

function buildShop() {
  return view.shop.map(({ id, name, effect }) => {
    const button = create('button', 'offer', $('shop'));
    const title = create('span', '', button);
    const label = create('b', '', title);
    const cost = create('b', '', title);
    create('small', '', button).textContent = effect;
    onPress(button, () => ({ type: 'buy', id }));
    return { button, name, label, cost };
  });
}

function buildHelperRules() {
  for (const rule of VARIANTS[variant].helperRules) {
    const label = create('label', '', $('helper-rules'));
    const radio = create('input', '', label);
    radio.type = 'radio';
    radio.name = 'helper-rule';
    radio.checked = rule === CONFIG.helper.defaultRule;
    label.append(` ${CONFIG.helper.rules[rule]}`);
    radio.addEventListener('change', () => act(state, { type: 'setHelperRule', rule }));
  }
}

function buildAutoSell() {
  const { minPercent, maxPercent, defaultPercent } = CONFIG.autoSell;
  const slider = $('auto-sell-slider');
  Object.assign(slider, { min: minPercent, max: maxPercent, value: defaultPercent });
  slider.addEventListener('input', () => act(state, { type: 'setAutoSell', percent: Number(slider.value) }));
}

const parts = { seeds: buildSeeds(), prices: buildPrices(), stock: buildStock(), shop: buildShop() };
buildHelperRules();
buildAutoSell();

// --- drawing -----------------------------------------------------------------

function draw() {
  drawTop();
  drawNews();
  view.market.forEach((row, i) => drawPrice(row, parts.prices[i]));
  CROP_IDS.forEach((id, i) => parts.seeds[i].setAttribute('aria-pressed', String(id === selectedCrop)));
  drawBarn();
  drawShop();
}

function drawTop() {
  setText($('owed'), `还欠 ${total(view.mortgage)}`);
  $('debt-fill').style.transform = `scaleX(${view.mortgage / view.mortgageTotal})`;
  setText($('clock'), clock(Math.ceil(view.timeLeft)));
  setText($('cash'), `¥${Math.floor(view.cash).toLocaleString('en-US')}`);
  $('pay-some').disabled = view.cash < CONFIG.payChunk;
  $('pay-all').disabled = view.cash <= 0;
}

function drawNews() {
  const { announcement, lastEvent } = view;
  setText($('upcoming'), announcement ? describeNews(announcement) : '暂时没有新消息');
  setText($('started'), lastEvent ? `${Math.floor(lastEvent.startedAgo)} 秒前开始：${lastEvent.name}，${describeMove(lastEvent)}` : '');
}

function drawPrice({ price, usual, percent, arrow, history }, { now, versus, usualLine, line }) {
  setText(now, `${money(price)} ${ARROWS[arrow]}`);
  setText(versus, `平常 ${money(usual)}，现在 ${percent}%`);
  const y = (value) => (38 - (value / (usual * CONFIG.market.cap)) * 36).toFixed(1);
  usualLine.setAttribute('y1', y(usual));
  usualLine.setAttribute('y2', y(usual));
  line.setAttribute('points', history.map((value, i) => `${((i / (CONFIG.market.historyLength - 1)) * 100).toFixed(1)},${y(value)}`).join(' '));
}

function drawBarn() {
  const { used, capacity, stock } = view.barn;
  setText($('barn-title'), `谷仓 ${used}/${capacity}${used >= capacity ? '，满了，先卖再收' : ''}`);
  CROP_IDS.forEach((id, i) => {
    const { count, saleOne, saleAll, spoilIn } = stock[id];
    const row = parts.stock[i];
    setText(row.count, `${cropName(id)} ${count}`);
    setText(row.one, `卖 1${count ? ` ${money(saleOne)}` : ''}`);
    setText(row.all, `全卖${count ? ` ${money(saleAll)}` : ''}`);
    row.one.disabled = count === 0;
    row.all.disabled = count === 0;
    if (row.spoil) setText(row.spoil, count ? `还能放 ${spoilIn.map(Math.ceil).join('、')} 秒` : `收下后能放 ${CONFIG.crops[id].spoilSeconds} 秒`);
  });
}

function drawShop() {
  view.shop.forEach(({ level, maxLevel, cost, affordable }, i) => {
    const { button, name, label, cost: costLabel } = parts.shop[i];
    setText(label, maxLevel > 1 ? `${name} ${level}/${maxLevel}` : name);
    setText(costLabel, cost === null ? '已买' : money(cost));
    button.disabled = !affordable;
  });
  $('helper-rules').hidden = view.helperRule === null;
  $('auto-sell').hidden = view.autoSellPercent === null;
  setText($('auto-sell-text'), `价格达到平常的 ${view.autoSellPercent}% 就卖，每个多给 ${CONFIG.autoSell.bonusPercent}%`);
}

// --- pressing and dragging over plots ----------------------------------------

let drag = null;

function touchPlotAt(x, y) {
  const plot = field.plotAt(x, y);
  if (plot === drag.plot) return;
  drag.plot = plot;
  if (plot === null) return;
  const action = plotAction(observable(state), plot, selectedCrop);
  if (action && !act(state, action)) field.refuse();
}

/** Walks the line between two pointer positions, so a fast drag skips no plot. */
function dragTo(x, y) {
  const steps = Math.max(1, Math.ceil(Math.hypot(x - drag.x, y - drag.y) / DRAG_STEP_PIXELS));
  const from = { x: drag.x, y: drag.y };
  for (let i = 1; i <= steps; i++) touchPlotAt(from.x + ((x - from.x) * i) / steps, from.y + ((y - from.y) * i) / steps);
  Object.assign(drag, { x, y });
}

$('field-view').addEventListener('pointerdown', (event) => {
  if (event.button !== 0 || !log) return;
  event.preventDefault();
  drag = { x: event.clientX, y: event.clientY, plot: null };
  touchPlotAt(event.clientX, event.clientY);
});
window.addEventListener('pointermove', (event) => { if (drag) dragTo(event.clientX, event.clientY); });
$('field-view').addEventListener('pointermove', ({ clientX, clientY, pointerType }) => {
  const plot = pointerType === 'mouse' ? field?.plotAt(clientX, clientY) ?? null : null;
  field?.point(plot);
  $('field-view').classList.toggle('over-plot', plot !== null);
});
$('field-view').addEventListener('pointerleave', () => field?.point(null));
for (const type of ['pointerup', 'pointercancel']) window.addEventListener(type, () => { drag = null; });

window.addEventListener('keydown', (event) => {
  const crop = CROP_IDS[Number(event.key) - 1];
  if (crop) chooseCrop(crop);
});

// --- session flow ------------------------------------------------------------

/** Copies new game events into the log, shows them on the field and plays their sounds. */
function pumpEvents() {
  for (const event of takeEvents(state)) {
    log.record(event);
    tally.record(event);
    field.play(event);
    if (event.by !== 'helper') sound.play(event.type);
  }
}

let pointedAt = null;

/** Shows the coach's line and marks the part of the page it talks about. */
function drawCoach(lesson) {
  setText($('coach'), lesson?.text ?? '');
  const target = lesson && $(lesson.point);
  if (target === pointedAt) return;
  pointedAt?.classList.remove('pointed');
  target?.classList.add('pointed');
  pointedAt = target;
}

function start() {
  log = createLog({ prefix: LOG_PREFIX, meta: sessionMeta(session), storage: localStorage, eventsKey: 'entries' });
  log.record({ t: 0, type: 'start', variant, seed });
  sound.unlock();
  $('intro').hidden = true;
}

function play(dt) {
  advance(state, dt);
  view = observable(state);
  field.set(view);
  pumpEvents();
  drawCoach(view.result ? null : coach.step({ ...view, did: tally.did }, dt));
  draw();
  if (view.result) showEnding();
}

/** The field moves all the time; the rules only between start and end. */
function runFrames() {
  let previous = performance.now();
  const frame = (time) => {
    const dt = Math.min(MAX_FRAME_SECONDS, Math.max(0, time - previous) / 1000);
    previous = time;
    if (log && !view.result) play(dt);
    field.frame(dt);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/** Everything about the address stays, such as the playtester's label; only the seed is new. */
function playAgain() {
  const params = new URLSearchParams(location.search);
  params.set('variant', variant);
  params.set('seed', randomSeed());
  location.search = String(params);
}

function showEnding() {
  const { paidOff, seconds } = view.result;
  setText($('result'), paidOff ? `贷款还清了，用了 ${clock(seconds)}` : `时间到，还欠 ${total(view.mortgage)}`);
  $('ending').hidden = false;
}

const answers = [...document.querySelectorAll('[data-answer]')];
for (const button of answers) {
  button.addEventListener('click', () => {
    act(state, { type: 'answer', again: button.dataset.answer === '想' });
    pumpEvents();
    answers.forEach((other) => { other.disabled = true; });
    button.setAttribute('aria-pressed', 'true');
    $('thanks').hidden = false;
    $('again').hidden = false;
  });
}

onPress($('pay-some'), () => ({ type: 'pay', amount: CONFIG.payChunk }));
onPress($('pay-all'), () => ({ type: 'pay', amount: 'all' }));
sound.bindMuteButton($('mute'));
$('start').addEventListener('click', start);
$('again').addEventListener('click', playAgain);
$('export').addEventListener('click', () => downloadJson(logFileName(log.toJSON()), log.toJSON()));
$('export-saved').addEventListener('click', () => downloadJson('saved-logs.json', savedLogs));

setText($('pay-some'), `还贷 ¥${CONFIG.payChunk}`);
setText($('seed'), `种子 ${seed}`);
$('news').hidden = !VARIANTS[variant].pricesMove;
$('export-saved').hidden = savedLogs.length === 0;
setText($('export-saved'), `导出以前的日志（${savedLogs.length} 局）`);
draw();

field = await createField({ mount: $('farm'), grid: $('plots'), look });
field.set(view);
runFrames();
$('start').disabled = false;
