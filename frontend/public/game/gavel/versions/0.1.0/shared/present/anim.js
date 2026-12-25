/**
 * Renderer-agnostic animation core.
 *
 * An animation is a plain object:
 *   update(dtSeconds) -> seconds it did not need (0 while it is still running)
 *   done              -> true once it has finished
 *   duration          -> total seconds, Infinity when it never ends by itself
 *
 * Nothing here reads a clock or draws a random number: the same calls always give the same result.
 */

const BACK = 1.70158;

function outBounce(p) {
  if (p < 1 / 2.75) return 7.5625 * p * p;
  if (p < 2 / 2.75) return 7.5625 * (p - 1.5 / 2.75) ** 2 + 0.75;
  if (p < 2.5 / 2.75) return 7.5625 * (p - 2.25 / 2.75) ** 2 + 0.9375;
  return 7.5625 * (p - 2.625 / 2.75) ** 2 + 0.984375;
}

/** Easing functions: progress 0..1 in, eased progress out. Every one maps 0 to 0 and 1 to 1. */
export const easing = {
  linear: (p) => p,
  inQuad: (p) => p * p,
  outQuad: (p) => 1 - (1 - p) ** 2,
  inOutQuad: (p) => (p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2),
  inCubic: (p) => p ** 3,
  outCubic: (p) => 1 - (1 - p) ** 3,
  inOutCubic: (p) => (p < 0.5 ? 4 * p ** 3 : 1 - 4 * (1 - p) ** 3),
  inOutSine: (p) => (1 - Math.cos(Math.PI * p)) / 2,
  inBack: (p) => (BACK + 1) * p ** 3 - BACK * p * p,
  outBack: (p) => 1 + (BACK + 1) * (p - 1) ** 3 + BACK * (p - 1) ** 2,
  outElastic: (p) => (p === 0 || p === 1 ? p : 1 + 2 ** (-10 * p) * Math.sin(((p * 10 - 0.75) * 2 * Math.PI) / 3)),
  outBounce,
};

/** Hashes a seed and an integer to a number in [0, 1). */
export function hash(seed, index) {
  let h = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(index + 0x7f4a7c15, 0xc2b2ae35);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  return ((h ^ (h >>> 15)) >>> 0) / 2 ** 32;
}

/**
 * Smooth one-dimensional noise.
 * @param {number} seed
 * @returns {(t: number) => number} noise in [-1, 1], about one bump per unit of t
 */
export function createNoise(seed) {
  return (t) => {
    const cell = Math.floor(t);
    const p = t - cell;
    const blend = p * p * (3 - 2 * p);
    return 2 * (hash(seed, cell) * (1 - blend) + hash(seed, cell + 1) * blend) - 1;
  };
}

/**
 * Moves a number from one value to another.
 * @param {{ from?: number, to?: number, duration: number, ease?: (p: number) => number,
 *   onUpdate?: (value: number, elapsed: number) => void }} options
 */
export function tween({ from = 0, to = 1, duration, ease = easing.linear, onUpdate = () => {} }) {
  let elapsed = 0;
  return {
    duration,
    done: false,
    update(dt) {
      if (this.done) return dt;
      elapsed += dt;
      const unspent = Math.max(0, elapsed - duration);
      this.done = elapsed >= duration;
      const progress = this.done ? 1 : elapsed / duration;
      onUpdate(this.done ? from + (to - from) * ease(1) : from + (to - from) * ease(progress), Math.min(elapsed, duration));
      return unspent;
    },
  };
}

/** Waits. */
export const delay = (seconds) => tween({ duration: seconds });

/**
 * A damped spring, solved exactly per step, so the result does not depend on the frame rate.
 * Assign `target` at any time; a settled spring wakes up again.
 * @param {{ value?: number, target?: number, velocity?: number, frequency?: number, damping?: number,
 *   onUpdate?: (value: number) => void }} options frequency in swings per second; damping from 0 (rings for ever)
 *   to 1 (no overshoot)
 */
export function spring({ value = 0, target = 1, velocity = 0, frequency = 3, damping = 0.5, onUpdate = () => {} }) {
  const omega = 2 * Math.PI * frequency;
  const zeta = Math.min(damping, 1);
  const swing = omega * Math.sqrt(1 - zeta * zeta);
  let goal = target;
  return {
    duration: Infinity,
    done: false,
    value,
    velocity,
    get target() { return goal; },
    set target(next) {
      if (next !== goal) this.done = false;
      goal = next;
    },
    update(dt) {
      if (this.done) return dt;
      const offset = this.value - goal;
      const decay = Math.exp(-zeta * omega * dt);
      if (swing > 0) {
        const push = (this.velocity + zeta * omega * offset) / swing;
        const [sin, cos] = [Math.sin(swing * dt), Math.cos(swing * dt)];
        const next = decay * (offset * cos + push * sin);
        this.velocity = -zeta * omega * next + decay * swing * (push * cos - offset * sin);
        this.value = goal + next;
      } else {
        const push = this.velocity + omega * offset;
        this.velocity = decay * (push - omega * (offset + push * dt));
        this.value = goal + decay * (offset + push * dt);
      }
      if (Math.abs(this.value - goal) < 1e-3 && Math.abs(this.velocity) < 1e-2) {
        this.value = goal;
        this.velocity = 0;
        this.done = true;
      }
      onUpdate(this.value);
      return 0;
    },
  };
}

/**
 * A shake that dies out. With an infinite duration it keeps its full amplitude.
 * @param {{ duration: number, amplitude?: number, frequency?: number, seed?: number,
 *   onUpdate?: (offset: number, elapsed: number) => void }} options frequency in bumps per second
 */
export function shake({ duration, amplitude = 1, frequency = 18, seed = 1, onUpdate = () => {} }) {
  const noise = createNoise(seed);
  return tween({
    duration,
    onUpdate: (progress, elapsed) => onUpdate(amplitude * (1 - progress) ** 2 * noise(elapsed * frequency), elapsed),
  });
}

/** Plays animations one after another. */
export function sequence(...animations) {
  let index = 0;
  return {
    duration: animations.reduce((sum, { duration }) => sum + duration, 0),
    done: animations.length === 0,
    update(dt) {
      let left = dt;
      while (index < animations.length) {
        left = animations[index].update(left);
        if (!animations[index].done) return 0;
        index += 1;
      }
      this.done = true;
      return left;
    },
  };
}

/** Plays animations together and ends with the longest one. */
export function parallel(...animations) {
  return {
    duration: Math.max(0, ...animations.map(({ duration }) => duration)),
    done: animations.length === 0,
    update(dt) {
      if (this.done) return dt;
      const unspent = animations.map((animation) => animation.update(dt));
      this.done = animations.every(({ done }) => done);
      return this.done ? Math.min(...unspent) : 0;
    },
  };
}
