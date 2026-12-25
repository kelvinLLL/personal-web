import { box, group, part, tube } from '../kit.js';

export const meta = {
  id: 'banknotes', name: '一叠钞票', game: 'pump',
  params: { bundles: { name: '捆数', min: 1, max: 6, step: 1, default: 3 } },
  clips: [{ id: 'popIn', bake: true }, { id: 'squashAndStretch', bake: true }, { id: 'flyTo', options: { to: { x: 0.4, y: 0.3, z: 0 } } }, { id: 'bounce', bake: true }],
};

const THICKNESS = 0.13;
const TWIST = [0.06, -0.1, 0.14, -0.04, 0.1, -0.12];

/** One strapped bundle: pale edges between two green covers. */
const bundle = (level) => group(`bundle${level + 1}`, [
  part(`edges${level + 1}`, box(0.76, THICKNESS - 0.04, 0.38), 'cream'),
  part(`covers${level + 1}`, [-1, 1].map((side) => box(0.8, 0.02, 0.42, { at: [0, side * (THICKNESS / 2 - 0.01), 0] })), 'leaf'),
  part(`emblem${level + 1}`, tube(0.1, 0.1, 0.01, 8, { at: [0.25, THICKNESS / 2, 0] }), 'mint'),
  part(`strap${level + 1}`, box(0.17, THICKNESS + 0.016, 0.436), 'amber'),
], { at: [0, THICKNESS * (level + 0.5), 0], turn: [0, TWIST[level], 0] });

/** Strapped bundles of banknotes in a slightly untidy pile. */
export const build = ({ bundles = 3 } = {}) => group('banknotes', Array.from({ length: bundles }, (_, level) => bundle(level)));
