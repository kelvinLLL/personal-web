/**
 * Named clips built on the animation core.
 *
 * A clip moves a target, which is any object with this shape (a three.js Object3D already has the first three):
 *   position, rotation, scale: { x, y, z }
 *   channels: numbers the model turns into shape, for example inflate, strain, phase or growth, each 0..1 except phase
 *
 * A clip remembers the target's pose at its first update and moves relative to it. Two clips that run at the same time
 * should therefore write to different parts of a target, or to nested targets.
 */
import { createNoise, easing, hash, parallel, tween } from './anim.js';

const TAU = 2 * Math.PI;
/** Scale used for "gone": an exact zero breaks normals in most engines. */
const GONE = 0.001;

const vector = ({ x, y, z }) => ({ x, y, z });
const mix = (a, b, p) => a + (b - a) * p;
const clamp = (value) => Math.min(1, Math.max(0, value));

/** A plain target, for tests and for hosts without a scene graph. */
export function createTarget({ position, rotation, scale, channels } = {}) {
  return {
    position: { x: 0, y: 0, z: 0, ...position },
    rotation: { x: 0, y: 0, z: 0, ...rotation },
    scale: { x: 1, y: 1, z: 1, ...scale },
    channels: { ...channels },
  };
}

function place(target, x, y, z) {
  target.x = x;
  target.y = y;
  target.z = z;
}

/** Stretches by `amount` upwards (negative squashes) and keeps the volume. */
function stretch(target, rest, amount) {
  const side = 1 / Math.sqrt(1 + amount);
  place(target.scale, rest.scale.x * side, rest.scale.y * (1 + amount), rest.scale.z * side);
}

function resize(target, rest, factor) {
  place(target.scale, rest.scale.x * factor, rest.scale.y * factor, rest.scale.z * factor);
}

/** Runs `step(progress, rest, seconds)`, where `rest` is the target's pose when the clip starts. */
function clip(target, duration, step) {
  let rest;
  return tween({
    duration,
    onUpdate(progress, seconds) {
      rest ??= { position: vector(target.position), rotation: vector(target.rotation), scale: vector(target.scale), channels: { ...target.channels } };
      step(progress, rest, seconds);
    },
  });
}

/** Swells from nothing to full size with a small overshoot. Call `update(0)` when the target is on screen already. */
export function popIn(target, { duration = 0.45 } = {}) {
  return clip(target, duration, (p, rest) => resize(target, rest, Math.max(GONE, easing.outBack(p))));
}

/** Squashes, stretches and settles. @param {{ amount?: number, duration?: number }} options amount 0..0.5 */
export function squashAndStretch(target, { amount = 0.25, duration = 0.45 } = {}) {
  return clip(target, duration, (p, rest) => stretch(target, rest, -amount * Math.sin(1.5 * TAU * p) * (1 - p)));
}

/** Three hops, each lower than the last, with a squash at every landing. @param options height of the first hop */
export function bounce(target, { height = 0.6, duration = 0.9 } = {}) {
  const hops = [1, 0.4, 0.12];
  const total = hops.reduce((sum, hop) => sum + Math.sqrt(hop), 0);
  return clip(target, duration, (p, rest) => {
    let at = p * total;
    const hop = hops.find((share, i) => {
      if (at <= Math.sqrt(share) || i === hops.length - 1) return true;
      at -= Math.sqrt(share);
      return false;
    });
    const u = clamp(at / Math.sqrt(hop));
    const contact = Math.max(0, 1 - 6 * Math.min(u, 1 - u));
    target.position.y = rest.position.y + height * hop * 4 * u * (1 - u);
    stretch(target, rest, -0.22 * Math.sqrt(hop) * contact * Math.min(1, 12 * p, 12 * (1 - p)));
  });
}

/** Moves the `inflate` channel to a new value, a little past it and back. @param {{ to?: number, duration?: number }} options */
export function inflateTo(target, { to = 1, duration = 0.35 } = {}) {
  return clip(target, duration, (p, rest) => {
    target.channels.inflate = p === 1 ? to : mix(rest.channels.inflate ?? 0, to, easing.outBack(p));
  });
}

/**
 * An endless sway whose reach and pace follow the target's `strain` channel. It also advances the `phase` channel, which
 * inflatable models use for their ripples.
 * @param {{ amplitude?: number, seed?: number }} options amplitude: radians of lean at full strain
 */
export function strainWobble(target, { amplitude = 0.12, seed = 1 } = {}) {
  const [lean, tip] = [createNoise(seed), createNoise(seed + 1)];
  let [phase, last] = [0, 0];
  return clip(target, Infinity, (_, rest, seconds) => {
    const strain = clamp(target.channels.strain ?? 0);
    phase += (seconds - last) * mix(1.5, 8, strain);
    last = seconds;
    const reach = amplitude * strain ** 1.5;
    target.channels.phase = phase;
    target.rotation.z = rest.rotation.z + reach * lean(phase);
    target.rotation.x = rest.rotation.x + reach * 0.6 * tip(phase);
    stretch(target, rest, reach * 0.4 * Math.sin(phase * 1.7));
  });
}

/**
 * A fast side-to-side rattle, the warning before a shock. Pass an infinite duration to hold it.
 * @param {{ amplitude?: number, frequency?: number, duration?: number }} options amplitude: sideways reach;
 *   frequency: rattles per second
 */
export function shudder(target, { amplitude = 0.08, frequency = 9, duration = 0.6 } = {}) {
  return clip(target, duration, (p, rest, seconds) => {
    const swing = (1 - p) * Math.sin(TAU * frequency * seconds) * Math.min(1, seconds * 10);
    target.position.x = rest.position.x + amplitude * swing;
    target.rotation.z = rest.rotation.z - amplitude * 0.8 * swing;
    stretch(target, rest, amplitude * 0.7 * (1 - p) * Math.cos(2 * TAU * frequency * seconds) * Math.min(1, seconds * 10));
  });
}

/**
 * Fragments fly away from a centre, fall, skid on the floor and shrink away.
 * @param {object[]} fragments one target per fragment, already standing where it breaks off
 * @param {{ centre?: {x,y,z}, speed?: number, gravity?: number, floor?: number, seed?: number, duration?: number }} options
 */
export function burst(fragments, { centre = { x: 0, y: 0.8, z: 0 }, speed = 2.6, gravity = 9, floor = 0, seed = 1, duration = 1.2 } = {}) {
  const flights = fragments.map((target, i) => {
    const random = (n) => hash(seed, i * 8 + n);
    return clip(target, duration, (p, rest, seconds) => {
      const away = ['x', 'y', 'z'].map((axis) => rest.position[axis] - centre[axis]);
      const reach = Math.hypot(...away) || 1;
      const push = speed * mix(0.7, 1.3, random(0));
      const [vx, vy, vz] = [(away[0] / reach) * push, (away[1] / reach) * push * 0.8 + speed * 0.7, (away[2] / reach) * push];
      const drop = rest.position.y - floor;
      const landing = (vy + Math.sqrt(vy * vy + 2 * gravity * Math.max(0, drop))) / gravity;
      const air = Math.min(seconds, landing);
      const skid = air + 0.15 * (1 - Math.exp(-6 * (seconds - air)));
      const height = seconds >= landing ? 0 : drop + vy * air - (gravity * air * air) / 2;
      place(target.position, rest.position.x + vx * skid, floor + height, rest.position.z + vz * skid);
      const turn = (n) => mix(-9, 9, random(n)) * skid;
      place(target.rotation, rest.rotation.x + turn(1), rest.rotation.y + turn(2), rest.rotation.z + turn(3));
      resize(target, rest, Math.max(GONE, 1 - easing.inQuad(clamp((p - 0.6) / 0.4))));
    });
  });
  return parallel(...flights);
}

/**
 * A wedge comes loose, hangs for a moment, then arcs to a target.
 * @param {{ to?: {x,y,z}, direction?: {x,y,z}, height?: number, endScale?: number, duration?: number }} options
 *   direction: which way it comes loose; height: how far the arc rises above the straight line
 */
export function sliceOff(target, { to = { x: -2, y: 2, z: 0 }, direction = { x: 0.5, y: 0.1, z: 0.3 }, height = 0.8, endScale = 0.35, duration = 0.7 } = {}) {
  return clip(target, duration, (p, rest) => {
    const loose = 0.3 * easing.outBack(clamp(p / 0.3));
    const flight = easing.inOutQuad(clamp((p - 0.25) / 0.75));
    const along = (axis) => mix(rest.position[axis] + direction[axis] * loose, to[axis], flight);
    place(target.position, along('x'), along('y') + height * 4 * flight * (1 - flight), along('z'));
    target.rotation.z = rest.rotation.z - TAU * flight;
    resize(target, rest, mix(1, endScale, flight));
  });
}

/** Flies to a point. @param {{ to?: {x,y,z}, height?: number, turns?: number, duration?: number, ease?: Function }} options */
export function flyTo(target, { to = { x: 1.2, y: 1, z: 0 }, height = 0.3, turns = 0, duration = 0.6, ease = easing.inOutCubic } = {}) {
  return clip(target, duration, (p, rest) => {
    const q = ease(p);
    place(target.position, mix(rest.position.x, to.x, q), mix(rest.position.y, to.y, q) + height * 4 * q * (1 - q), mix(rest.position.z, to.z, q));
    target.rotation.y = rest.rotation.y + turns * TAU * q;
  });
}

/** A coin thrown in a high arc, spinning. Takes the options of `flyTo`. */
export const coinArc = (target, options) => flyTo(target, { height: 1, turns: 2, duration: 0.75, ease: easing.inOutQuad, ...options });

/** Share of `slam` spent before the blow lands. */
const IMPACT = 0.5;

/**
 * Swings back, strikes at the resting pose and rebounds. The target turns around its own origin.
 * @param {{ angle?: number, axis?: 'x'|'y'|'z', struck?: object, squash?: number, onImpact?: () => void, duration?: number }} options
 *   angle: radians of backswing; struck: a second target that gets squashed; onImpact: called once when the blow lands
 */
export function slam(target, { angle = 1, axis = 'z', struck = null, squash = 0.2, onImpact = () => {}, duration = 0.5 } = {}) {
  let landed = false;
  const dent = (p) => -squash * Math.max(0, Math.cos(1.5 * TAU * p)) * (1 - p) ** 2;
  const settle = struck && clip(struck, duration, (p, rest) => stretch(struck, rest, p < IMPACT ? 0 : dent((p - IMPACT) / (1 - IMPACT))));
  const swing = clip(target, duration, (p, rest) => {
    if (p < 0.3) target.rotation[axis] = rest.rotation[axis] + angle * easing.outCubic(p / 0.3);
    else if (p < IMPACT) target.rotation[axis] = rest.rotation[axis] + angle * (1 - easing.inCubic((p - 0.3) / (IMPACT - 0.3)));
    else {
      const after = (p - IMPACT) / (1 - IMPACT);
      target.rotation[axis] = rest.rotation[axis] + angle * 0.16 * Math.abs(Math.sin(TAU * after)) * (1 - after) ** 2;
      if (!landed) onImpact();
      landed = true;
    }
  });
  return settle ? parallel(swing, settle) : swing;
}

/** Lifts something held up, such as a paddle or an arm. @param {{ height?: number, tilt?: number, axis?: string, duration?: number }} options */
export function raise(target, { height = 0.4, tilt = 0.25, axis = 'x', duration = 0.35 } = {}) {
  return clip(target, duration, (p, rest) => {
    target.position.y = rest.position.y + height * easing.outBack(p);
    target.rotation[axis] = rest.rotation[axis] - tilt * easing.outBack(p);
  });
}

/** Takes it down again. Use the same height, tilt and axis as the `raise` before it. */
export function lower(target, { height = 0.4, tilt = 0.25, axis = 'x', duration = 0.25 } = {}) {
  return clip(target, duration, (p, rest) => {
    target.position.y = rest.position.y - height * easing.inOutQuad(p);
    target.rotation[axis] = rest.rotation[axis] + tilt * easing.inOutQuad(p);
  });
}

/** Goes down through the floor, faster all the time, and shrinks away for floors that do not hide it. */
export function sink(target, { depth = 1, duration = 0.6 } = {}) {
  return clip(target, duration, (p, rest) => {
    resize(target, rest, Math.max(GONE, 1 - easing.inQuad(clamp((p - 0.5) / 0.5))));
    target.position.y = rest.position.y - depth * easing.inBack(p);
  });
}

/** Takes the `growth` channel from seedling to ripe, with small pushes on the way. */
export function grow(target, { from = 0, to = 1, duration = 1.6 } = {}) {
  return clip(target, duration, (p, rest) => {
    target.channels.growth = mix(from, to, easing.inOutSine(p));
    stretch(target, rest, 0.1 * Math.sin(4 * TAU * p) * (1 - p));
  });
}

/** A ripe crop jumps out of the soil, turns once and shrinks away. */
export function harvestHop(target, { height = 0.8, duration = 0.55 } = {}) {
  return clip(target, duration, (p, rest) => {
    target.position.y = rest.position.y + height * easing.outCubic(p);
    target.rotation.y = rest.rotation.y + TAU * easing.inOutQuad(p);
    const gone = easing.inQuad(clamp((p - 0.55) / 0.45));
    stretch(target, rest, 0.3 * Math.sin(TAU * p) * (1 - p));
    place(target.scale, ...['x', 'y', 'z'].map((axis) => target.scale[axis] * Math.max(GONE, 1 - gone)));
  });
}

/** Endless slow breathing. @param {{ amount?: number, period?: number }} options period in seconds */
export function idleBreathe(target, { amount = 0.025, period = 2.4 } = {}) {
  return clip(target, Infinity, (_, rest, seconds) => stretch(target, rest, amount * Math.sin((TAU * seconds) / period)));
}

/** Two nods, the second one smaller. */
export function nod(target, { angle = 0.35, duration = 0.6 } = {}) {
  return clip(target, duration, (p, rest) => {
    target.rotation.x = rest.rotation.x + angle * Math.sin(TAU * p) ** 2 * (1 - 0.6 * p);
  });
}

/** Whole turns around the vertical axis. */
export function spin(target, { turns = 1, duration = 1.2 } = {}) {
  return clip(target, duration, (p, rest) => {
    target.rotation.y = rest.rotation.y + turns * TAU * p;
  });
}

/** Turns something on its hinge, for example a door. */
export function swingOpen(target, { angle = 1.7, duration = 0.6 } = {}) {
  return clip(target, duration, (p, rest) => {
    target.rotation.y = rest.rotation.y - angle * easing.outBack(p);
  });
}

/**
 * Every clip with its Chinese name and default length in seconds, for the gallery and the manifest.
 * live: it drives channels or fragments, so it needs the builder and cannot play on an exported shape alone.
 */
export const CLIPS = {
  popIn: { name: '弹出', duration: 0.45 },
  squashAndStretch: { name: '压扁回弹', duration: 0.45 },
  bounce: { name: '弹跳', duration: 0.9 },
  inflateTo: { name: '充气', duration: 0.35, live: true },
  strainWobble: { name: '受力晃动', duration: Infinity, live: true },
  shudder: { name: '抖动预警', duration: 0.6 },
  burst: { name: '炸开', duration: 1.2, live: true },
  sliceOff: { name: '切下一片', duration: 0.7 },
  flyTo: { name: '飞向目标', duration: 0.6 },
  coinArc: { name: '抛物线飞币', duration: 0.75 },
  slam: { name: '敲下', duration: 0.5 },
  raise: { name: '举起', duration: 0.35 },
  lower: { name: '放下', duration: 0.25 },
  sink: { name: '下沉', duration: 0.6 },
  grow: { name: '生长', duration: 1.6, live: true },
  harvestHop: { name: '收割跳起', duration: 0.55 },
  idleBreathe: { name: '呼吸', duration: Infinity },
  nod: { name: '点头', duration: 0.6 },
  spin: { name: '转一圈', duration: 1.2 },
  swingOpen: { name: '推开', duration: 0.6 },
};
