/**
 * The picture of the farm. Two looks share one interface: the 3D scene from the shared library, and the grid of squares
 * for a browser without WebGL or a page opened with ?look=flat.
 */
import { CONFIG, CROP_IDS } from './config.js';

/** A thing in the barn starts to look bad this long before it spoils. */
const LOOKS_BAD_SECONDS = 10;

/**
 * @typedef {object} Field
 * @property {(view: object) => void} set takes observable(state)
 * @property {(event: object) => void} play shows one event of the rules
 * @property {(clientX: number, clientY: number) => number | null} plotAt the plot under a pointer
 * @property {(plot: number | null) => void} point marks the plot the mouse is over
 * @property {() => void} refuse the barn is full, so a ripe crop stays where it is
 * @property {(dtSeconds: number) => void} frame
 */

/** What the scene shows of an observation: the state of every plot, and the goods in the order the barn lists them. */
export function pictureOf({ plots, barn, helperRule }) {
  const goodsOf = (crop) => {
    const { count, spoilIn } = barn.stock[crop];
    return Array.from({ length: count }, (_, i) => ({ crop, freshness: Math.min(1, (spoilIn[i] ?? Infinity) / LOOKS_BAD_SECONDS) }));
  };
  return {
    plots: plots.map(({ status, crop, progress }) => ({ crop, growth: progress, isRipe: status === 'ripe' })),
    goods: CROP_IDS.flatMap(goodsOf),
    capacity: barn.capacity,
    hasHelper: helperRule !== null,
  };
}

/** What an event of the rules does to the scene. */
const MOMENTS = {
  plant: (scene, { plot, crop }) => scene.plant(plot, crop),
  harvest: (scene, { plot, crop }) => scene.harvest(plot, crop),
  sell: (scene, { units }) => scene.sell(units),
  spoil: (scene, { crop }) => scene.spoil(crop),
};

export function playOn(scene, event) {
  MOMENTS[event.type]?.(scene, event);
  if (event.by === 'helper') scene.work(event.plot);
}

/** Loaded only when wanted, so a browser that cannot show it never fetches three.js. */
async function createModelField(mount) {
  const { createHarvestField } = await import('../shared/present/scenes/harvest-field.js');
  const scene = createHarvestField(mount);
  return { ...scene, set: (view) => scene.set(pictureOf(view)), play: (event) => playOn(scene, event) };
}

/** A square per plot with the first character of its crop and a bar for its progress. Moments have no picture. */
function createFlatField(grid) {
  const squares = [];
  const nothing = () => {};

  function addSquare() {
    const box = document.createElement('div');
    box.className = 'plot';
    box.dataset.plot = squares.length;
    const [label, bar] = [document.createElement('span'), document.createElement('i')];
    box.append(label, bar);
    grid.append(box);
    squares.push({ box, label, bar });
  }

  return {
    set({ plots }) {
      while (squares.length < plots.length) addSquare();
      plots.forEach(({ status, crop, progress }, i) => {
        const { box, label, bar } = squares[i];
        const text = crop ? CONFIG.crops[crop].name[0] : '空地';
        box.dataset.status = status;
        if (label.textContent !== text) label.textContent = text;
        bar.style.transform = `scaleX(${progress})`;
      });
    },
    plotAt(clientX, clientY) {
      const plot = document.elementFromPoint(clientX, clientY)?.closest('.plot')?.dataset.plot;
      return plot === undefined ? null : Number(plot);
    },
    play: nothing,
    point: nothing,
    refuse: nothing,
    frame: nothing,
  };
}

/**
 * @param {{ mount: HTMLElement, grid: HTMLElement, look: 'model' | 'flat' }} options the element of each look; the one
 *   not used is hidden
 * @returns {Promise<Field>} the scene, or the squares when the scene cannot be shown
 */
export async function createField({ mount, grid, look }) {
  const showOnly = (isModel) => {
    mount.hidden = !isModel;
    grid.hidden = isModel;
  };
  if (look === 'model') {
    try {
      showOnly(true);
      return await createModelField(mount);
    } catch (error) {
      console.warn('No 3D field, showing squares instead:', error);
    }
  }
  showOnly(false);
  return createFlatField(grid);
}
