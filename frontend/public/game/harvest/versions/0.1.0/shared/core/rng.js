/** Seeded random source (mulberry32). A class, so two rngs in the same state compare equal. */
class Rng {
  constructor(seed) {
    this.s = seed >>> 0;
  }

  /** @returns {number} uniform in [0, 1) */
  next() {
    this.s = (this.s + 0x6d2b79f5) >>> 0;
    let x = this.s;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  }

  /** @returns {number} uniform in [min, max) */
  range(min, max) {
    return min + (max - min) * this.next();
  }

  /** @returns {number} integer in [min, max], both ends included */
  int(min, max) {
    return min + Math.floor((max - min + 1) * this.next());
  }

  /** @returns {boolean} true with probability p */
  chance(p) {
    return this.next() < p;
  }

  pick(list) {
    return list[this.int(0, list.length - 1)];
  }

  /** @returns {number} standard normal (Box-Muller) */
  normal() {
    return Math.sqrt(-2 * Math.log(1 - this.next())) * Math.cos(2 * Math.PI * this.next());
  }
}

/**
 * The same seed always gives the same stream.
 * @param {number} seed
 * @returns {Rng}
 */
export const createRng = (seed) => new Rng(seed);
