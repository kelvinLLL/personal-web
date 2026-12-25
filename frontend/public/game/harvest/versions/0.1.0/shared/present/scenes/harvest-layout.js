/** Where everything stands on the farm, and which plot lies under a point of the picture. */
import * as THREE from '../../vendor/three/build/three.module.js';
import { SOIL_TOP } from '../../models/harvest/plot.js';

/** Distance between the middles of two neighbouring plots, which are 1 wide. */
export const PITCH = 1.14;
/** [column, row] of every plot; row 0 is at the back. New land joins the edges, so a plot never moves. */
const CELLS = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2], [3, 0], [3, 1], [3, 2]];
export const MAX_PLOTS = CELLS.length;

/** The camera looks down so steeply that a crop never covers the plot behind it: what you see is what you press. */
export const VIEW = { azimuth: 7, elevation: 52 };
export const CROP_SCALE = { wheat: 0.82, tomato: 0.78, pumpkin: 1 };
/** Crops stand a little to the front of their plot, so that seen from above they lie within it. */
const CROP_FORWARD = 0.12;

export const BARN_SCALE = 0.62;
export const HELPER_SCALE = 0.52;
export const CRATE_HOLDS = 6;
export const CRATE_SCALE = 1.05;
const CRATE_PITCH = 0.74;
/** How high the goods lie inside a crate. */
const GOODS_HEIGHT = 0.27;

/**
 * Where the buildings stand. left and back: the edges of the framed ground.
 * @typedef {{ left: number, back: number, barn: number[], firstCrate: number[], helper: number[] }} Yard
 */
const YARDS = {
  behind: { left: -0.6, back: -1.5, barn: [0.12, 0, -1.55], firstCrate: [1.3, 0, -1], helper: [1.9, 0, -1.65] },
  beside: { left: -3, back: -0.6, barn: [-1.87, 0, 0], firstCrate: [-2.6, 0, 1.25], helper: [-0.85, 0, 0.9] },
};
const WIDE = 1.35;

/** @returns {Yard} behind the plots in a narrow picture, beside them in a wide one, so the plots are as big as they can be */
export const yardFor = (aspect) => (aspect > WIDE ? YARDS.beside : YARDS.behind);

export const plotCentre = (plot) => ({ x: CELLS[plot][0] * PITCH, y: 0, z: CELLS[plot][1] * PITCH });
export const crateAt = ({ firstCrate: [x, y, z] }, crate) => ({ x: x + crate * CRATE_PITCH, y, z });

/** Where the crop of a plot comes out of the soil. */
export function cropRoot(plot) {
  const { x, z } = plotCentre(plot);
  return { x, y: SOIL_TOP, z: z + CROP_FORWARD };
}

/** The place of the nth thing in the barn: three across and two deep in each crate. */
export function goodsAt(yard, index) {
  const { x, z } = crateAt(yard, Math.floor(index / CRATE_HOLDS));
  const slot = index % CRATE_HOLDS;
  return { x: x + ((slot % 3) - 1) * 0.185, y: GOODS_HEIGHT, z: z + (slot < 3 ? -0.09 : 0.1) };
}

/** Where the helper stands to work on a plot: on the path at its back right corner, so no crop is covered. */
export function besidePlot(plot) {
  const { x, z } = plotCentre(plot);
  return { x: x + 0.5, y: 0, z: z - 0.5 };
}

/** The plot at a point of the ground, or null. Paths belong to the nearest plot, so a drag meets no dead strip. */
export function plotOnGround(x, z, plotCount) {
  const [column, row] = [Math.round(x / PITCH), Math.round(z / PITCH)];
  const plot = CELLS.findIndex(([c, r]) => c === column && r === row);
  return plot >= 0 && plot < plotCount ? plot : null;
}

/** A press is taken at this height, between the soil and the middle of a crop, because either may be aimed at. */
const PRESS_HEIGHT = 0.2;
const PRESSED = new THREE.Plane(new THREE.Vector3(0, 1, 0), -PRESS_HEIGHT);

/**
 * @param {THREE.Camera} camera
 * @param {{ x: number, y: number }} point in the picture, -1 to 1 with y up
 */
export function plotInPicture(camera, point, plotCount) {
  if (Math.abs(point.x) > 1 || Math.abs(point.y) > 1) return null;
  camera.updateMatrixWorld();
  const caster = new THREE.Raycaster();
  caster.setFromCamera(new THREE.Vector2(point.x, point.y), camera);
  const ground = caster.ray.intersectPlane(PRESSED, new THREE.Vector3());
  return ground && plotOnGround(ground.x, ground.z, plotCount);
}

/** Pixels of the page to a point of the picture. */
export const pointInPicture = ({ left, top, width, height }, x, y) => ({ x: ((x - left) / width) * 2 - 1, y: 1 - ((y - top) / height) * 2 });

/** How far the owned land reaches to the right and to the front. */
export function landEdge(plotCount) {
  const owned = CELLS.slice(0, plotCount);
  const reach = (axis) => (Math.max(...owned.map((cell) => cell[axis])) + 0.5) * PITCH;
  return { right: reach(0), front: reach(1) };
}
