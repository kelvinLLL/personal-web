import { ball, box, group, part } from '../kit.js';

export const meta = {
  id: 'door', name: '入场的门', game: 'gavel',
  params: { open: { name: '打开', min: 0, max: 1, step: 0.01, default: 0, live: true } },
  clips: [{ id: 'swingOpen', part: 'leaf', bake: true }, { id: 'shudder', part: 'leaf', options: { amplitude: 0.02 }, bake: true }],
};

const WIDTH = 0.94;
const HEIGHT = 2;

/** A panelled door in its frame, with a lit hallway behind. `leaf` turns on its hinges and opens to the front. */
export function build(params = {}) {
  const jamb = (WIDTH + 0.16) / 2;
  const panels = [[0.5, 0.66], [1.42, 0.8]].flatMap(([y, height]) => [0.26, 0.68].map((x) => box(0.31, height, 0.1, { at: [x, y, 0] })));
  const model = group('door', [
    part('step', box(1.44, 0.08, 0.5, { at: [0, 0.04, 0.06] }), 'slate'),
    part('frame', [...[-jamb, jamb].map((x) => box(0.16, HEIGHT, 0.24, { at: [x, 0.08 + HEIGHT / 2, 0] })), box(1.38, 0.2, 0.28, { at: [0, HEIGHT + 0.18, 0] })], 'mahogany'),
    part('cornice', box(1.5, 0.08, 0.36, { at: [0, HEIGHT + 0.32, 0] }), 'gold'),
    part('hallway', box(WIDTH, HEIGHT, 0.04, { at: [0, 0.08 + HEIGHT / 2, -0.09] }), 'amber'),
    group('leaf', [
      part('board', box(WIDTH - 0.02, HEIGHT - 0.02, 0.06, { at: [WIDTH / 2, HEIGHT / 2, 0] }), 'wine'),
      part('panels', panels, 'rose'),
      part('knobs', [-0.07, 0.07].map((z) => ball(0.05, 1, { at: [WIDTH - 0.09, 0.96, z] })), 'gold'),
    ], { at: [-WIDTH / 2, 0.08, 0.05] }),
  ]);
  apply(model, params);
  return model;
}

export function apply(model, { open = 0 }) {
  model.getObjectByName('leaf').rotation.y = -1.7 * open;
}
