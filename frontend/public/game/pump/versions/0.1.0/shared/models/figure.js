import { ball, bar, box, group, part, tube, turned } from './kit.js';

export const SHOULDER = [0.27, 0.92, 0];

/** An arm hanging from the shoulder, which is its pivot. side: 1 for the figure's left (+X), -1 for its right. */
export const arm = (name, side, { sleeve, skin, turn = [0, 0, 0.12 * side], held = [] }) => group(name, [
  part(`${name}Sleeve`, bar([0, 0.02, 0], [0, -0.32, 0], 0.075, 6), sleeve),
  part(`${name}Hand`, ball(0.075, 0, { at: [0, -0.38, 0] }), skin),
  ...held,
], { at: [SHOULDER[0] * side, SHOULDER[1], SHOULDER[2]], turn });

/**
 * The body shared by all people: short legs, a coat and a big head, about 1.6 high.
 * @param {{ coat: string, trousers: string, skin: string, headwear: object[] }} look headwear: parts that move with the head
 */
export const body = ({ coat, trousers, skin, headwear }) => [
  part('shoes', [-0.11, 0.11].map((x) => box(0.15, 0.09, 0.26, { at: [x, 0.045, 0.03] })), 'ink'),
  part('legs', [-0.11, 0.11].map((x) => tube(0.07, 0.09, 0.4, 6, { at: [x, 0.08, 0] })), trousers),
  part('torso', turned([[0.001, 0.42], [0.25, 0.42], [0.27, 0.6], [0.24, 0.85], [0.14, 1], [0.001, 1.02]], 8), coat),
  group('head', [
    part('face', ball(0.29, 2, { at: [0, 0.26, 0], size: [1, 1.02, 0.95] }), skin),
    part('eyes', [-0.11, 0.11].map((x) => ball(0.066, 1, { at: [x, 0.25, 0.24], size: [1, 1.25, 0.5] })), 'white'),
    part('pupils', [-0.105, 0.105].map((x) => ball(0.04, 0, { at: [x, 0.25, 0.27], size: [1, 1.3, 0.4] })), 'ink'),
    part('nose', ball(0.045, 0, { at: [0, 0.17, 0.28] }), skin),
    ...headwear,
  ], { at: [0, 0.98, 0] }),
];
