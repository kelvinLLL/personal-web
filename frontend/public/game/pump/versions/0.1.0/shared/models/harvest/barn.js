import { bar, box, group, part, slab } from '../kit.js';

export const meta = {
  id: 'barn', name: '谷仓', game: 'harvest', params: {},
  clips: [{ id: 'popIn', bake: true }, { id: 'squashAndStretch', options: { amount: 0.1 }, bake: true }, { id: 'shudder', bake: true }],
};

const DEPTH = 2;
const FRONT = DEPTH / 2;
/** Right half of the gable outline, from the ground up. */
const GABLE = [[1.1, 0], [1.1, 1.15], [0.72, 1.85], [0, 2.2]];

/** A red barn with a gambrel roof; the doors face +Z. */
export function build() {
  const mirrored = GABLE.slice(0, -1).reverse().map(([x, y]) => [-x, y]);
  const slopes = [-1, 1].flatMap((side) => GABLE.slice(1, -1).map(([x1, y1], i) => {
    const [x2, y2] = GABLE[i + 2];
    const [run, rise] = [x1 - x2, y2 - y1];
    const length = Math.hypot(run, rise) + 0.14;
    return box(length, 0.09, DEPTH + 0.3, { at: [(side * (x1 + x2)) / 2 + side * 0.03, (y1 + y2) / 2 + 0.05, 0], turn: [0, 0, -side * Math.atan2(rise, run)] });
  }));
  const plank = (from, to) => bar([...from, FRONT + 0.05], [...to, FRONT + 0.05], 0.035, 4);
  const doorway = [-0.45, 0.45].flatMap((x) => {
    const [left, right] = [x - 0.4, x + 0.4];
    return [plank([left, 0.06], [left, 1.04]), plank([right, 0.06], [right, 1.04]), plank([left, 0.06], [right, 0.06]), plank([left, 1.04], [right, 1.04]), plank([left, 0.06], [right, 1.04]), plank([right, 0.06], [left, 1.04])];
  });
  const loftTrim = [[-0.24, 1.36, 0.24, 1.36], [-0.24, 1.76, 0.24, 1.76], [-0.24, 1.36, -0.24, 1.76], [0.24, 1.36, 0.24, 1.76]].map(([x1, y1, x2, y2]) => plank([x1, y1], [x2, y2]));
  return group('barn', [
    part('walls', slab([...GABLE, ...mirrored], DEPTH), 'red'),
    part('roof', slopes, 'slate'),
    part('ridge', box(0.24, 0.1, DEPTH + 0.34, { at: [0, 2.28, 0] }), 'ink'),
    part('doors', [-0.45, 0.45].map((x) => box(0.84, 1.02, 0.06, { at: [x, 0.55, FRONT + 0.01] })), 'wine'),
    part('trim', [...doorway, ...loftTrim], 'white'),
    part('hay', box(0.44, 0.36, 0.05, { at: [0, 1.56, FRONT + 0.01] }), 'straw'),
    part('sideWindows', [-1, 1].flatMap((side) => [-0.5, 0.5].map((z) => box(0.06, 0.34, 0.4, { at: [side * 1.1, 0.68, z] }))), 'white'),
    part('sidePanes', [-1, 1].flatMap((side) => [-0.5, 0.5].map((z) => box(0.08, 0.24, 0.3, { at: [side * 1.1, 0.68, z] }))), 'navy'),
  ]);
}
