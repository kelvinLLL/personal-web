import { blade, group, part, ring, set, tube, turned } from '../kit.js';
import { inflate, makeInflatable } from '../inflatable.js';
import { inflatableClips, inflatableParams } from './shared.js';

export const meta = { id: 'tulip', name: '郁金香球茎', game: 'pump', params: inflatableParams, clips: inflatableClips };

const TURN = 2 * Math.PI;
const BULB = [[0.02, 0.05], [0.32, 0.06], [0.6, 0.2], [0.72, 0.42], [0.68, 0.64], [0.48, 0.84], [0.24, 0.98], [0.1, 1.08], [0.02, 1.1]];

/** Every other slice of the bulb, so its papery skin gets two tones. */
const slices = (offset) => [0, 1, 2, 3, 4, 5].map((i) => turned(BULB, 2, {}, [((i * 2 + offset) * TURN) / 12, TURN / 12]));

const around = (count, make, offset = 0) => Array.from({ length: count }, (_, i) => set(make(i), { turn: [0, ((i + offset) * TURN) / count, 0] }));

/** A tulip bulb with roots, two leaves and an opening flower. */
export function build(params = {}) {
  const petal = () => blade(0.86, 0.66, { bend: 0, bow: 0.36, belly: 0.46, cup: -0.45, thickness: 0.03, steps: 6 }).translate(0, 0, 0.05);
  const root = () => tube(0.015, 0.05, 0.16, 4, { at: [0, -0.02, 0.2], turn: [-0.5, 0, 0] });
  const leaf = () => set(blade(1.05, 0.36, { bend: -0.55, belly: 0.42 }), { at: [0, 0.96, 0.06], turn: [0.3, 0, 0] });
  const model = group('tulip', [
    part('bulbDark', slices(0), 'oak'),
    part('bulbLight', slices(1), 'straw'),
    part('roots', [...around(6, root), ring(0.26, 0.05, 4, 10, { at: [0, 0.07, 0], turn: [Math.PI / 2, 0, 0] })], 'cream'),
    part('stem', tube(0.08, 0.065, 0.5, 6, { at: [0, 1.0, 0] }), 'sprout'),
    part('leaves', [set(leaf(), { turn: [0, 1.75, 0] }), set(leaf(), { turn: [0, -1.4, 0] })], 'leaf'),
    part('petalsInner', around(3, petal, 0.5), 'coral', { at: [0, 1.44, 0], size: [0.9, 1.04, 0.9] }),
    part('petalsOuter', around(3, petal), 'red', { at: [0, 1.42, 0] }),
  ]);
  apply(makeInflatable(model, { puff: 0.3 }), params);
  return model;
}

export const apply = (model, params) => inflate(model, params);
