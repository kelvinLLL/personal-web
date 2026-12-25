/** One lot for each category of the auction: furniture, paintings, jewellery and clocks. */
import { ball, bar, box, group, part, ring, slab, tube, turned } from '../kit.js';

const LOT_CLIPS = [{ id: 'popIn', bake: true }, { id: 'bounce', bake: true }, { id: 'sink', options: { depth: 1.6 }, bake: true }, { id: 'flyTo', options: { to: { x: 0.4, y: 0.4, z: 0 } } }];

const arch = (half, bottom, spring, rise, steps = 8) => [
  [-half, bottom], [half, bottom],
  ...Array.from({ length: steps + 1 }, (_, i) => [half * Math.cos((Math.PI * i) / steps), spring + rise * Math.sin((Math.PI * i) / steps)]),
];

export const chair = {
  meta: { id: 'chair', name: '古董椅', game: 'gavel', category: '家具', params: {}, clips: LOT_CLIPS },
  build: () => group('chair', [
    part('legs', [[-0.25, 0.23], [0.25, 0.23], [-0.23, -0.22], [0.23, -0.22]].map(([x, z]) => bar([x * 1.12, 0, z * 1.12], [x, 0.44, z], 0.032, 6)), 'walnut'),
    part('seatFrame', box(0.62, 0.09, 0.58, { at: [0, 0.46, 0] }), 'walnut'),
    part('cushion', [box(0.56, 0.07, 0.5, { at: [0, 0.535, 0.015] }), box(0.48, 0.05, 0.42, { at: [0, 0.585, 0.015] })], 'wine'),
    part('back', slab(arch(0.3, 0, 0.5, 0.16), 0.07), 'walnut', { at: [0, 0.5, -0.26], turn: [-0.12, 0, 0] }),
    part('padding', slab(arch(0.225, 0.14, 0.46, 0.12), 0.12), 'wine', { at: [0, 0.5, -0.26], turn: [-0.12, 0, 0] }),
    part('crest', [ball(0.06, 1, { at: [0, 0.68, 0] }), ball(0.04, 0, { at: [-0.3, 0.55, 0] }), ball(0.04, 0, { at: [0.3, 0.55, 0] })], 'gold', { at: [0, 0.5, -0.26], turn: [-0.12, 0, 0] }),
  ]),
};

export const painting = {
  meta: { id: 'painting', name: '带框油画', game: 'gavel', category: '画作', params: {}, clips: LOT_CLIPS },
  build() {
    const [width, height] = [1, 0.76];
    const leaning = { at: [0, 0.86, 0.06], turn: [-0.14, 0, 0] };
    const rails = (inset, thick, depth) => [
      ...[-1, 1].map((side) => box(width + 2 * thick, thick, depth, { at: [0, side * (height / 2 + inset), 0] })),
      ...[-1, 1].map((side) => box(thick, height, depth, { at: [side * (width / 2 + inset), 0, 0] })),
    ];
    return group('painting', [
      part('easel', [bar([-0.42, 0, 0.14], [-0.06, 1.5, -0.1], 0.028, 5), bar([0.42, 0, 0.14], [0.06, 1.5, -0.1], 0.028, 5), bar([0, 0, -0.5], [0, 1.45, -0.12], 0.028, 5), box(0.9, 0.05, 0.14, { at: [0, 0.38, 0.12] })], 'oak'),
      group('picture', [
        part('frame', rails(0.05, 0.1, 0.1), 'gold'),
        part('sky', box(width, height, 0.03), 'sky'),
        part('sun', tube(0.09, 0.09, 0.012, 10, { at: [0.24, 0.19, 0.012], turn: [Math.PI / 2, 0, 0] }), 'amber'),
        part('hillsFar', slab([[-0.5, -0.2], [0.5, -0.2], [0.5, 0.02], [0.3, 0.08], [0.08, -0.06], [-0.18, 0.2], [-0.5, -0.04]], 0.05), 'blue'),
        part('hillsNear', slab([[-0.5, -0.38], [0.5, -0.38], [0.5, -0.06], [0.22, -0.16], [-0.1, -0.12], [-0.5, -0.24]], 0.07), 'leafDark'),
        part('path', slab([[-0.06, -0.38], [0.16, -0.38], [0.04, -0.24], [0.1, -0.16], [0.05, -0.15], [-0.03, -0.24]], 0.078), 'straw'),
      ], leaning),
    ]);
  },
};

export const jewel = {
  meta: { id: 'ring', name: '宝石戒指', game: 'gavel', category: '珠宝', params: {}, clips: [...LOT_CLIPS, { id: 'spin', part: 'jewel', bake: true }] },
  build: () => group('ring', [
    part('box', [box(0.46, 0.14, 0.4, { at: [0, 0.07, 0] })], 'navy'),
    part('trim', box(0.48, 0.025, 0.42, { at: [0, 0.145, 0] }), 'gold'),
    part('cushion', turned([[0.001, 0.15], [0.17, 0.15], [0.15, 0.2], [0.001, 0.215]], 10), 'cream'),
    group('jewel', [
      part('band', ring(0.17, 0.032, 6, 20, { at: [0, 0.35, 0] }), 'gold'),
      part('setting', tube(0.05, 0.1, 0.07, 8, { at: [0, 0.51, 0] }), 'gold'),
      part('gem', turned([[0.001, 0.54], [0.14, 0.65], [0.14, 0.67], [0.08, 0.72], [0.001, 0.72]], 8), 'sky'),
    ]),
  ]),
};

export const clock = {
  meta: {
    id: 'clock', name: '壁炉钟', game: 'gavel', category: '钟表',
    params: { hour: { name: '钟点', min: 0, max: 12, step: 0.25, default: 10.15, live: true } },
    clips: [...LOT_CLIPS, { id: 'shudder', options: { amplitude: 0.03 }, bake: true }],
  },
  build(params = {}) {
    const dial = { at: [0, 0.42, 0.155] };
    const ticks = Array.from({ length: 12 }, (_, i) => box(0.014, i % 3 ? 0.022 : 0.045, 0.012, { at: [0, 0.135, 0.012] }).rotateZ((i * Math.PI) / 6));
    const hand = (name, length, width, z) => part(name, box(width, length, 0.012, { at: [0, length / 2 - 0.02, z] }), 'ink');
    const model = group('clock', [
      part('plinth', [box(0.72, 0.07, 0.36, { at: [0, 0.065, 0] }), box(0.62, 0.05, 0.31, { at: [0, 0.12, 0] })], 'mahogany'),
      part('feet', [-0.3, 0.3].flatMap((x) => [-0.13, 0.13].map((z) => ball(0.04, 0, { at: [x, 0.03, z] }))), 'gold'),
      part('case', slab(arch(0.27, 0.14, 0.42, 0.27, 10), 0.28), 'walnut'),
      part('columns', [-0.31, 0.31].map((x) => tube(0.035, 0.03, 0.3, 7, { at: [x, 0.14, 0.09] })), 'gold'),
      part('capitals', [-0.31, 0.31].map((x) => ball(0.05, 0, { at: [x, 0.47, 0.09] })), 'gold'),
      part('finial', [ball(0.05, 1, { at: [0, 0.74, 0] }), tube(0.05, 0.02, 0.05, 6, { at: [0, 0.68, 0] })], 'gold'),
      group('dial', [
        part('bezel', ring(0.185, 0.026, 5, 20), 'gold'),
        part('face', tube(0.18, 0.18, 0.016, 20, { at: [0, 0, -0.008], turn: [Math.PI / 2, 0, 0] }), 'white'),
        part('ticks', ticks, 'ink'),
        hand('hourHand', 0.1, 0.022, 0.018),
        hand('minuteHand', 0.145, 0.014, 0.03),
      ], dial),
    ]);
    clock.apply(model, params);
    return model;
  },
  apply(model, { hour = 10.15 }) {
    model.getObjectByName('hourHand').rotation.z = (-hour * Math.PI) / 6;
    model.getObjectByName('minuteHand').rotation.z = -(hour % 1) * 2 * Math.PI;
  },
};
