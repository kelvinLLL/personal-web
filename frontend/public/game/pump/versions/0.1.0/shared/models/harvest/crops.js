/** The three crops. Growing only moves, turns and scales named parts, so any engine can play it from the GLB. */
import { ball, bar, blade, group, part, set, tube } from '../kit.js';

const TURN = 2 * Math.PI;
const GONE = 0.001;

const cropMeta = (id, name) => ({
  id, name, game: 'harvest',
  params: { growth: { name: '成熟度', min: 0, max: 1, step: 0.01, default: 1, live: true } },
  clips: [{ id: 'grow', given: { growth: 0 }, bake: true }, { id: 'harvestHop', bake: true }, { id: 'squashAndStretch', bake: true }, { id: 'idleBreathe' }],
});

/** Eased share of the way from `start` to `end` that a growth value has covered. */
function stage(growth, start, end) {
  const p = Math.min(1, Math.max(0, (growth - start) / (end - start)));
  return p * p * (3 - 2 * p);
}

const mix = (a, b, p) => a + (b - a) * p;
const find = (model, name) => model.getObjectByName(name);
const resize = (model, name, size) => find(model, name).scale.setScalar(Math.max(GONE, size));

/** Builds a crop module whose `apply` sets the growth. */
const crop = (meta, assemble, apply) => ({
  meta,
  apply: (model, { growth = 1 }) => apply(model, growth),
  build({ growth = 1 } = {}) {
    const model = group(meta.id, assemble());
    apply(model, growth);
    return model;
  },
});

const STALK = 0.62;
const STALKS = [[0, 0], [0.17, 0.06], [-0.16, 0.08], [0.06, 0.19], [-0.07, -0.17], [0.13, -0.13], [-0.22, -0.08], [0.25, -0.02], [-0.1, 0.24]];

export const wheat = crop(
  cropMeta('wheat', '小麦'),
  () => [
    part('blades', STALKS.map(([x, z], i) => set(blade(0.42, 0.075, { bend: 0.5, steps: 3 }), { at: [x, 0, z], turn: [0, i * 2.4, 0] })), 'leaf'),
    part('stalks', STALKS.map(([x, z]) => bar([x * 0.7, 0, z * 0.7], [x * 1.25, STALK, z * 1.25], 0.014, 4)), 'straw'),
    part('ears', STALKS.flatMap(([x, z], i) => [0, 1, 2].map((level) =>
      ball(0.058 - level * 0.011, 0, { at: [x * (1.27 + level * 0.09), 0.03 + level * 0.085, z * (1.27 + level * 0.09)], turn: [0, i + level * 0.6, 0], size: [1, 1.35, 1] }))), 'amber'),
  ],
  (model, growth) => {
    const height = stage(growth, 0.25, 0.8);
    find(model, 'blades').scale.set(mix(0.55, 1, growth), mix(0.4, 1.25, stage(growth, 0, 0.5)) * mix(1, 0.75, stage(growth, 0.7, 1)), mix(0.55, 1, growth));
    find(model, 'stalks').scale.set(mix(0.6, 1, height), Math.max(GONE, height), mix(0.6, 1, height));
    resize(model, 'ears', stage(growth, 0.5, 1));
    find(model, 'ears').position.y = STALK * height;
  },
);

const TOMATOES = [[0.13, 0.27, 0.13], [-0.14, 0.4, 0.09], [0.04, 0.5, 0.15], [0.15, 0.62, 0], [-0.07, 0.17, 0.15], [-0.08, 0.66, 0.09]];

export const tomato = crop(
  cropMeta('tomato', '番茄'),
  () => [
    part('stake', bar([0, 0, -0.06], [0, 0.95, -0.06], 0.022, 5), 'oak'),
    group('vine', [
      part('stem', bar([0, 0, 0], [0, 0.78, 0], 0.024, 5), 'leafDark'),
      part('leaves', Array.from({ length: 14 }, (_, i) => set(blade(0.36 - i * 0.012, 0.21, { bend: -0.8, steps: 3 }), { at: [0, 0.1 + i * 0.052, 0], turn: [0.55, i * 2.4, 0, 'YXZ'] })), 'leaf'),
      ...TOMATOES.map((at, i) => group(`fruit${i + 1}`, [
        part(`flesh${i + 1}`, ball(0.092, 1, { size: [1, 0.88, 1] }), 'red'),
        part(`calyx${i + 1}`, tube(0.055, 0.004, 0.04, 5, { at: [0, 0.066, 0] }), 'leafDark'),
      ], { at })),
    ]),
  ],
  (model, growth) => {
    resize(model, 'vine', mix(0.16, 1, stage(growth, 0, 0.75)));
    TOMATOES.forEach((_, i) => resize(model, `fruit${i + 1}`, stage(growth, 0.5 + i * 0.04, 0.8 + i * 0.04)));
  },
);

const LOBES = 9;

export const pumpkin = crop(
  cropMeta('pumpkin', '南瓜'),
  () => [
    group('vine', [
      part('runner', [bar([0, 0.03, -0.1], [-0.36, 0.05, 0.16], 0.02, 5), bar([0, 0.03, -0.1], [0.34, 0.04, -0.26], 0.02, 5)], 'leafDark'),
      part('leaves', [[-0.36, 0.16, 0.5], [0.34, -0.26, 2.2], [-0.3, -0.2, 3.9], [0.36, 0.14, 5.4], [0, -0.32, 3.1]].map(([x, z, turn]) =>
        set(blade(0.36, 0.36, { bend: -0.6, belly: 0.4, cup: 0.25, steps: 4 }), { at: [x * 0.8, 0.02, z * 0.8], turn: [0.5, turn, 0, 'YXZ'] })), 'leaf'),
    ]),
    group('fruit', [
      part('flesh', Array.from({ length: LOBES }, (_, i) => ball(0.165, 1, { at: [0, 0, 0.14], size: [0.82, 1.18, 1] }).rotateY((i * TURN) / LOBES)), 'orange', { at: [0, 0.19, 0] }),
      part('stem', [tube(0.05, 0.028, 0.09, 6, { at: [0, 0.33, 0] }), tube(0.03, 0.022, 0.08, 5, { at: [0, 0.4, 0], turn: [0, 0, -0.7] })], 'leafDark'),
    ]),
  ],
  (model, growth) => {
    resize(model, 'vine', mix(0.3, 1, stage(growth, 0, 0.5)));
    resize(model, 'fruit', mix(0, 1, stage(growth, 0.3, 1)));
  },
);
