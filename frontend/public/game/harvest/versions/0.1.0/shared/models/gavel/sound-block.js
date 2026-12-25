import { group, part, turned } from '../kit.js';

export const meta = {
  id: 'soundBlock', name: '槌垫', game: 'gavel', params: {},
  clips: [{ id: 'squashAndStretch', bake: true }, { id: 'popIn', bake: true }],
};

/** The round block a gavel strikes. */
export const build = () => group('soundBlock', [
  part('base', turned([[0.001, 0], [0.3, 0], [0.31, 0.03], [0.28, 0.07], [0.001, 0.07]], 16), 'mahogany'),
  part('band', turned([[0.001, 0.06], [0.27, 0.06], [0.27, 0.09], [0.001, 0.09]], 16), 'gold'),
  part('top', turned([[0.001, 0.08], [0.25, 0.08], [0.24, 0.13], [0.2, 0.145], [0.001, 0.145]], 16), 'walnut'),
]);
