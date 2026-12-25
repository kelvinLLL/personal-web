/** Everything in the auction room and how it moves, without a renderer, so it also runs in Node. */
import * as THREE from '../../vendor/three/build/three.module.js';
import { delay, easing, parallel, spring, tween } from '../anim.js';
import { bounce, coinArc, flyTo, popIn, shudder, sink, slam } from '../clips.js';
import { castShadows, discard } from '../stage3d.js';
import { targetOf } from '../../models/drive.js';
import { box, group, part, tube } from '../../models/kit.js';
import * as door from '../../models/gavel/door.js';
import * as gavel from '../../models/gavel/gavel.js';
import * as soundBlock from '../../models/gavel/sound-block.js';
import { chair, clock, jewel, painting } from '../../models/gavel/lots.js';
import { arrowDown } from '../../models/generic/arrow.js';
import * as sparkle from '../../models/generic/sparkle.js';
import * as coin from '../../models/pump/coin.js';
import { createGuest, DISC, HEAD_TOP, PADDLE_X, TAG_HEIGHT } from './gavel-guest.js';

/** Lots by category; the ids are the ones the game uses. */
export const LOTS = { furniture: chair, painting, jewelry: jewel, clock };

const SEAT = 0.98;
/** Two steps behind the auctioneer's desk: the front row stands on the first one, the back row on the second. */
const ROWS = { front: { y: 0.85, z: 0.05 }, back: { y: 1.55, z: -1.05 } };
const DOOR = { beside: 1.02, half: 0.76, y: ROWS.front.y, z: -0.75 };
const PLINTH = { x: -1.05, z: 1.6, height: 0.24 };
const BLOCK = { x: 1.55, z: 1.65, size: 1.35 };
const LOT_SIZE = { height: 1.05, width: 1.15 };
const TOP = DISC.high + DISC.radius + TAG_HEIGHT;
const AT_BLOCK = new THREE.Vector3(BLOCK.x - 0.42, 0.3, BLOCK.z);

/** The front row holds this many; it is fixed when the lot opens, so nobody in it moves for a latecomer. */
const frontRow = (roomSize) => (roomSize <= 6 ? 4 : 5);

/**
 * Where a guest stands. The back row fills the gaps between the front paddles, from the door inwards.
 * @param {number} id @param {number} front seats in the front row
 */
export function seatOf(id, front) {
  const inFront = id < front;
  const k = id - front;
  const column = inFront ? id : (k < front - 1 ? front - 2 - k : front - 1) + 0.5;
  const row = inFront ? ROWS.front : ROWS.back;
  return { x: (column - (front - 1) / 2) * SEAT, y: row.y, z: row.z };
}

/** Runs `act` once, after `seconds`. */
const later = (seconds, act) => tween({ duration: seconds, onUpdate: (progress) => { if (progress === 1) act(); } });

function buildHall() {
  const step = ({ y, z }, colour) => [
    part(`${colour}Tread`, box(30, 0.08, 2.4, { at: [0, y - 0.04, z - 0.65] }), 'oak'),
    part(`${colour}Riser`, box(30, y, 0.06, { at: [0, (y - 0.08) / 2, z + 0.52] }), colour),
  ];
  const desk = part('desk', box(30, 0.5, 6, { at: [0, -0.27, 3.6] }), 'walnut');
  const front = group('frontStep', step(ROWS.front, 'tealDark'));
  const back = group('backStep', step(ROWS.back, 'teal'));
  for (const mesh of [...front.children, ...back.children]) mesh.receiveShadow = true;
  return { desk, front, back };
}

/** Scales a lot so that every category takes about the same room on the plinth. */
function buildLot(category) {
  const model = castShadows(LOTS[category].build());
  const size = new THREE.Box3().setFromObject(model, true).getSize(new THREE.Vector3());
  model.scale.setScalar(Math.min(LOT_SIZE.height / size.y, LOT_SIZE.width / size.x));
  return group('lot', [model], { at: [PLINTH.x, PLINTH.height, PLINTH.z], turn: [0, 0.3, 0] });
}

/** The gavel hangs in a node of its own at the grip, so raising it adds to the blow instead of fighting it. */
function buildGavel() {
  const model = castShadows(gavel.build());
  const swing = model.getObjectByName('swing');
  const grip = swing.position.clone();
  model.position.copy(grip).negate();
  const poise = group('poise', [model], { at: grip.toArray() });
  const block = castShadows(soundBlock.build());
  block.position.set(-0.32, 0, 0);
  poise.position.y += 0.145;
  return { swing, poise, block, node: group('hammer', [poise, block], { at: [BLOCK.x, 0, BLOCK.z], turn: [0, -0.35, 0], size: BLOCK.size }) };
}

/**
 * @param {{ motion?: () => number }} [options] motion scales shaking, 1 or less
 * @returns the scene's content and its controls; see `createGavelRoom` for what each one shows
 */
export function createCast({ motion = () => 1 } = {}) {
  const hall = buildHall();
  const entrance = castShadows(door.build());
  const { swing, poise, block, node: hammer } = buildGavel();
  const plinth = castShadows(part('plinth', [tube(0.62, 0.56, PLINTH.height - 0.05, 8), tube(0.6, 0.6, 0.05, 8, { at: [0, PLINTH.height - 0.05, 0] })], 'cream', { at: [PLINTH.x, 0, PLINTH.z] }));
  const content = group('room', [hall.desk, hall.front, hall.back, entrance, hammer, plinth]);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1));

  const wanted = { lot: null, bidders: [], atDoor: 0, chant: 0, hazard: 0 };
  const guests = new Map();
  const doorway = spring({ value: 0, target: 0, frequency: 2, damping: 0.8 });
  const lift = spring({ value: 0, target: 0, frequency: 2.5, damping: 0.8 });
  const half = spring({ value: 2, target: 2, frequency: 1.2, damping: 1 });
  const top = spring({ value: ROWS.front.y + TOP, target: ROWS.front.y + TOP, frequency: 1, damping: 1 });
  let front = 4;
  let lot = null;
  let closing = null;
  let focus = null;
  let shouting = false;
  /** Running side effects: { motion, piece } where piece is removed at the end. */
  let effects = [];

  function add(effect, piece = null) {
    if (piece) content.add(castShadows(piece));
    effect.update(0);
    effects.push({ motion: effect, piece });
  }

  const doorX = () => half.value + DOOR.beside;
  const inDoorway = (k) => ({ x: doorX() + 0.05 - 0.2 * k, y: DOOR.y + 0.08, z: DOOR.z + 0.28 - 0.3 * k });

  function admit(id, spot, atOnce) {
    const guest = createGuest(id, { motion });
    guest.seat(spot, true);
    guest.set({ up: true, leading: false, height: 0, seated: atOnce });
    guests.set(id, guest);
    content.add(guest.root);
    if (atOnce) add(popIn(targetOf(guest.root), { duration: 0.3 + 0.04 * id }));
    return guest;
  }

  function dismiss(guest) {
    guests.delete(guest.id);
    const { scale } = guest.root;
    add(tween({ from: 1, to: 0.001, duration: 0.25, ease: easing.inQuad, onUpdate: (size) => scale.setScalar(size) }), guest.root);
  }

  function openRoom(size) {
    front = frontRow(size);
    half.target = half.value = (front / 2) * SEAT;
  }

  function placeGuests() {
    const { bidders, atDoor } = wanted;
    const opening = guests.size === 0 && bidders.length > 0;
    if (opening) openRoom(bidders.length);
    for (const { id, up, leading, height } of bidders) {
      const guest = guests.get(id) ?? admit(id, seatOf(id, front), opening);
      guest.seat(seatOf(id, front));
      guest.set({ up, leading, height, seated: true, unease: leading ? wanted.hazard : 0 });
      if (leading) focus = guest;
    }
    if (shouting) focus?.hop();
    shouting = false;
    for (let k = 0; k < atDoor; k += 1) {
      const id = bidders.length + k;
      (guests.get(id) ?? admit(id, inDoorway(k), false)).seat(inDoorway(k));
    }
    if (bidders.length === 0) {
      for (const guest of [...guests.values()]) dismiss(guest);
      focus = null;
    }
  }

  function placeLot() {
    if (lot?.id === wanted.lot?.id) return;
    if (lot) discard(lot.node);
    lot = null;
    if (!wanted.lot) return;
    lot = { id: wanted.lot.id, node: buildLot(wanted.lot.category) };
    content.add(lot.node);
    add(popIn(targetOf(lot.node)));
  }

  /** Cuts whatever is still playing, so a quick player never waits for the picture. */
  function finishClosing() {
    closing = null;
    for (const { piece } of effects) if (piece) discard(piece);
    effects = [];
    swing.rotation.z = 0;
    block.scale.setScalar(1);
    for (const guest of guests.values()) discard(guest.root);
    guests.clear();
    focus = null;
  }

  function follow() {
    placeGuests();
    placeLot();
    doorway.target = wanted.atDoor > 0 ? 1 : 0;
    lift.target = 0.14 * wanted.chant;
    const lastRow = Math.max(0, wanted.bidders.length + wanted.atDoor - 1) >= front ? ROWS.back : ROWS.front;
    top.target = lastRow.y + TOP;
  }

  function strike({ angle = -1.1, duration = 0.3 } = {}) {
    lift.target = 0;
    add(slam(targetOf(swing), {
      angle, duration, struck: targetOf(block), squash: 0.35,
      onImpact: () => [-0.45, 0.1, 0.5].forEach((side, i) => {
        const star = sparkle.build();
        star.position.copy(AT_BLOCK).add(new THREE.Vector3(side, 0.05 + 0.18 * (i % 2), 0.1));
        star.scale.setScalar(0.34);
        add(parallel(bounce(targetOf(star), { height: 0.3, duration: 0.45 }), delay(0.45)), star);
      }),
    }));
  }

  const chestOf = ({ root }) => ({ x: root.position.x, y: root.position.y + 0.75, z: root.position.z + 0.45 });

  function handOver(buyer) {
    const { node } = lot;
    const size = node.scale.x;
    add(parallel(
      flyTo(targetOf(node), { to: chestOf(buyer), height: 0.45, turns: 1, duration: 0.55 }),
      tween({ from: size, to: size * 0.45, duration: 0.55, onUpdate: (value) => node.scale.setScalar(value) }),
    ));
    for (let i = 0; i < 5; i += 1) {
      const piece = coin.build();
      piece.scale.setScalar(0.3);
      piece.position.copy(chestOf(buyer));
      piece.position.x += 0.1 * (i - 2);
      add(coinArc(targetOf(piece), { to: { x: AT_BLOCK.x - 0.6 + 0.22 * i, y: 0.02, z: AT_BLOCK.z + 0.35 }, height: 0.9, duration: 0.5 + 0.06 * i }), piece);
    }
  }

  const close = (seconds, ...cues) => { closing = parallel(delay(seconds), ...cues.map(([at, act]) => later(at, act))); };

  function backOut(leader) {
    leader.set({ up: false, leading: false, height: 0, unease: 0 });
    const { x, y, z } = leader.root.position;
    leader.seat({ x: x + 0.25, y, z: z - 0.25 });
  }

  function lead(guest) {
    focus = guest;
    guest.set({ up: true, leading: true, unease: 0 });
    guest.hop(0.3, 0.45);
  }

  return {
    content,
    guests,
    door: { get open() { return doorway.value; } },
    get busy() { return closing !== null; },
    get lot() { return lot; },
    /** The guest in the spotlight, or null: where a label belongs, and whether the guest is still in. */
    get focus() {
      if (!focus) return null;
      const { x, y, z } = focus.root.position;
      const [side, height] = focus.up ? [PADDLE_X, focus.discHeight + DISC.radius] : [0, HEAD_TOP];
      return { at: new THREE.Vector3(x + side, y + height + 0.05, z), up: focus.up };
    },
    /** The box the camera has to show, or null while it stays the same. */
    get framing() {
      const [left, right] = [-half.value - 0.12, doorX() + DOOR.half];
      const [low, high] = [-0.12, top.value];
      const next = [right - left, high - low, 1.9];
      if (frame.scale.toArray().every((size, i) => Math.abs(size - next[i]) < 0.002)) return null;
      frame.scale.set(...next);
      frame.position.set((left + right) / 2, (low + high) / 2, 1);
      return frame;
    },
    set(state) { Object.assign(wanted, state); },
    /** The leader has just shouted a higher price. */
    bid() { shouting = true; },
    /** The gavel falls: the leader gets the lot and pays. */
    sell() {
      const buyer = focus;
      if (!buyer || !lot) return;
      strike();
      close(1.15, [0.18, () => buyer.hop(0.4, 0.8)], [0.32, () => handOver(buyer)]);
    },
    /** The leader backs out and the guest with this id takes the lot. */
    passOn(id) {
      const [leaver, buyer] = [focus, guests.get(id)];
      if (!leaver || !buyer || !lot) return;
      backOut(leaver);
      close(1.6, [0.4, () => lead(buyer)], [0.6, () => strike({ angle: -0.6 })], [0.8, () => handOver(buyer)]);
    },
    /** The leader backs out, nobody is left, and the lot goes for a low price. */
    passIn() {
      const leaver = focus;
      if (!leaver || !lot) return;
      backOut(leaver);
      const { node } = lot;
      close(1.5,
        [0.3, () => add(shudder(targetOf(node), { amplitude: 0.09 * motion(), duration: 0.45 }))],
        [0.45, () => {
          const mark = arrowDown.build();
          mark.position.set(PLINTH.x + 0.95, 0.1, PLINTH.z);
          mark.scale.setScalar(0.8);
          const target = targetOf(mark);
          add(parallel(popIn(target), delay(1.1)), mark);
        }],
        [0.85, () => add(sink(targetOf(node), { depth: 0.9, duration: 0.55 }))]);
    },
    update(dt) {
      if (closing && wanted.bidders.length > 0) finishClosing();
      if (!closing) follow();
      closing?.update(dt);
      if (closing?.done) {
        closing = null;
        follow();
      }
      for (const each of [doorway, lift, half, top]) each.update(dt);
      entrance.position.set(doorX(), DOOR.y, DOOR.z);
      hall.back.position.x = doorX() - DOOR.half - 15;
      door.apply(entrance, { open: Math.max(0, doorway.value) });
      poise.rotation.z = -lift.value;
      for (const guest of guests.values()) guest.update(dt);
      const running = effects;
      effects = [];
      for (const { motion: effect } of running) effect.update(dt);
      for (const { motion: effect, piece } of running) if (effect.done && piece) discard(piece);
      effects = [...running.filter(({ motion: effect }) => !effect.done), ...effects];
    },
  };
}
