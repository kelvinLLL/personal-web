import { box, group, part } from '../kit.js';

export const meta = {
  id: 'crate', name: '木箱', game: 'harvest', params: {},
  clips: [{ id: 'popIn', bake: true }, { id: 'bounce', bake: true }, { id: 'flyTo', options: { to: { x: 0.35, y: 0.3, z: 0 } } }, { id: 'squashAndStretch', bake: true }],
};

/** An open slatted crate. */
export function build() {
  const rows = [0.09, 0.22, 0.35];
  const sides = [-1, 1];
  return group('crate', [
    part('slats', rows.flatMap((y) => sides.flatMap((side) => [
      box(0.62, 0.1, 0.03, { at: [0, y, side * 0.215] }), box(0.03, 0.1, 0.4, { at: [side * 0.295, y, 0] }),
    ])), 'oak'),
    part('posts', sides.flatMap((x) => sides.map((z) => box(0.07, 0.43, 0.07, { at: [x * 0.29, 0.215, z * 0.21] }))), 'walnut'),
    part('floor', box(0.56, 0.03, 0.4, { at: [0, 0.055, 0] }), 'walnut'),
  ]);
}
