import { box, group, part, tube } from '../kit.js';

export const meta = {
  id: 'plot', name: '地块', game: 'harvest', params: {},
  clips: [{ id: 'squashAndStretch', bake: true }, { id: 'popIn', bake: true }],
};

/** Height of the soil a crop stands on. */
export const SOIL_TOP = 0.14;

/** One square metre of furrowed soil in a wooden border. */
export function build() {
  const edges = [-0.47, 0.47];
  const furrows = [-0.3, -0.1, 0.1, 0.3].map((z) => tube(0.085, 0.085, 0.84, 6, { at: [0.42, 0.115, z], turn: [0, 0, Math.PI / 2], size: [1, 1, 1] }));
  return group('plot', [
    part('border', [...edges.map((z) => box(1, 0.16, 0.06, { at: [0, 0.08, z] })), ...edges.map((x) => box(0.06, 0.16, 0.88, { at: [x, 0.08, 0] }))], 'oak'),
    part('soil', box(0.88, 0.12, 0.88, { at: [0, 0.06, 0] }), 'soilDark'),
    part('furrows', furrows, 'soil'),
  ]);
}
