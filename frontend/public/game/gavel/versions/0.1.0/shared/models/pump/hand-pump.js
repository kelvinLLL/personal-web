import { bar, box, group, hose, part, ring, tube } from '../kit.js';

const STROKE = { height: 0.32, tilt: 0 };

export const meta = {
  id: 'handPump', name: '打气筒', game: 'pump', params: {},
  clips: [{ id: 'popIn', bake: true }, { id: 'raise', part: 'handle', options: STROKE, bake: true }, { id: 'lower', part: 'handle', options: STROKE, after: 'raise', bake: true }, { id: 'shudder', bake: true }],
};

/** A floor pump; its `handle` moves up and down. */
export function build() {
  const handle = group('handle', [
    part('rod', tube(0.03, 0.03, 0.62, 6, { at: [0, -0.46, 0] }), 'silver'),
    part('crossbar', bar([-0.13, 0.17, 0], [0.13, 0.17, 0], 0.04, 6), 'ink'),
    part('grips', [-1, 1].map((side) => bar([side * 0.12, 0.17, 0], [side * 0.34, 0.17, 0], 0.06, 7)), 'amber'),
  ], { at: [0, 0.98, 0] });
  return group('handPump', [
    part('foot', [box(0.72, 0.07, 0.2, { at: [0, 0.035, 0] }), box(0.24, 0.08, 0.36, { at: [0, 0.04, 0] })], 'ink'),
    part('barrel', tube(0.14, 0.14, 0.8, 10, { at: [0, 0.08, 0] }), 'red'),
    part('collars', [0.08, 0.82].map((y) => tube(0.175, 0.165, 0.1, 10, { at: [0, y, 0] })), 'brass'),
    part('hose', hose([[0.14, 0.18, 0.04], [0.34, 0.12, 0.14], [0.52, 0.34, 0.12], [0.46, 0.62, 0.02], [0.3, 0.6, 0.1]], 0.032), 'ink'),
    part('nozzle', bar([0.32, 0.6, 0.09], [0.19, 0.56, 0.13], 0.045, 6), 'brass'),
    part('gauge', tube(0.11, 0.11, 0.05, 10, { at: [0, 0.32, 0.12], turn: [Math.PI / 2, 0, 0] }), 'white'),
    part('gaugeRim', ring(0.11, 0.022, 4, 10, { at: [0, 0.32, 0.17] }), 'brass'),
    part('needle', box(0.018, 0.09, 0.012, { at: [0.022, 0.345, 0.178], turn: [0, 0, -0.7] }), 'red'),
    handle,
  ]);
}
