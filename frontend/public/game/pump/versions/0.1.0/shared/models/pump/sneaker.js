import { bar, box, group, loft, part, ring, tube } from '../kit.js';
import { inflate, makeInflatable } from '../inflatable.js';
import { inflatableClips, inflatableParams } from './shared.js';

export const meta = { id: 'sneaker', name: '球鞋', game: 'pump', params: inflatableParams, clips: inflatableClips };

/** Stations along the shoe from heel to toe: [x, half width, height of the upper]. */
const STATIONS = [
  [-1.08, 0.2, 0.86], [-0.98, 0.34, 1.1], [-0.7, 0.4, 1.13], [-0.35, 0.4, 1.13], [-0.08, 0.41, 1.12], [0.25, 0.45, 0.88], [0.55, 0.48, 0.7],
  [0.82, 0.46, 0.6], [1.02, 0.36, 0.5], [1.12, 0.18, 0.38],
];
const SOLE_TOP = 0.26;

/** An arch across the shoe at one station; `round` below 1 makes it boxier. */
function arch([x, half, height], from = SOLE_TOP, grow = 0) {
  const points = [];
  for (let i = 0; i <= 8; i += 1) {
    const angle = (Math.PI * i) / 8;
    const [side, up] = [Math.cos(angle), Math.sin(angle)];
    points.push([x, from + (height + grow - from) * up ** 0.6, -(half * 0.94 + grow) * Math.sign(side) * Math.abs(side) ** 0.7]);
  }
  return points;
}

/** The outline of the sole at one station, as a flat box section. */
const section = (bottom, top, spread) => ([x, half]) => {
  const [wide, reach] = [half + spread, x + Math.sign(x) * spread];
  return [[reach, bottom, -wide], [reach, (bottom + top) / 2, -wide - 0.02], [reach, top, -wide], [reach, top, wide], [reach, (bottom + top) / 2, wide + 0.02], [reach, bottom, wide]];
};

/** Height of the upper at x, between stations. */
function heightAt(x) {
  const next = STATIONS.findIndex(([at]) => at >= x);
  const [a, b] = [STATIONS[next - 1], STATIONS[next]];
  return a[2] + ((x - a[0]) / (b[0] - a[0])) * (b[2] - a[2]);
}

/** A low-top sneaker with its toe towards +X. */
export function build(params = {}) {
  const laces = [0.08, 0.24, 0.4, 0.56].map((x) => box(0.07, 0.05, 0.42 - x * 0.12, { at: [x, heightAt(x) + 0.03, 0], turn: [0, 0, -0.6] }));
  const stripes = [-1, 1].flatMap((side) => [-0.12, 0.12].map((x) => bar([x - 0.14, 0.32, side * 0.42], [x + 0.06, 0.82, side * 0.38], 0.05, 4)));
  const model = group('sneaker', [
    part('outsole', loft(STATIONS.map(section(0, 0.08, 0.03))), 'amber'),
    part('midsole', loft(STATIONS.map(section(0.08, SOLE_TOP + 0.03, 0.05))), 'white'),
    part('upper', loft(STATIONS.map((station) => arch(station))), 'blue'),
    part('toeCap', loft(STATIONS.slice(-4).map(([x, ...rest]) => arch([x + 0.03, ...rest], SOLE_TOP, 0.025))), 'white'),
    part('heel', loft(STATIONS.slice(0, 3).map(([x, half, height]) => arch([x - 0.02, half, Math.min(height, 0.72)], SOLE_TOP, 0.025))), 'amber'),
    part('collar', ring(0.36, 0.075, 5, 14, { at: [-0.56, 1.13, 0], turn: [Math.PI / 2, 0, 0], size: [1.16, 0.96, 1] }), 'white'),
    part('opening', tube(0.36, 0.36, 0.05, 14, { at: [-0.56, 1.1, 0], size: [1.16, 1, 0.96] }), 'navy'),
    part('tongue', box(0.08, 0.36, 0.34, { at: [-0.06, 1.14, 0], turn: [0, 0, 0.55] }, [1, 2, 2]), 'white'),
    part('laces', laces, 'white'),
    part('stripes', stripes, 'white'),
  ]);
  apply(makeInflatable(model, { puff: 0.35 }), params);
  return model;
}

export const apply = (model, params) => inflate(model, params);
