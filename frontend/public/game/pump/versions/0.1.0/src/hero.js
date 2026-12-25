/**
 * The picture of the commodity on the stage. Two looks share one interface: the 3D model from the shared library, and
 * the plain circle for a browser without WebGL or a page opened with ?look=flat.
 */

const MODEL_CLASS = 'has-model';

/**
 * @typedef {object} Hero
 * @property {(state: { size: number, strain: number, shudder: boolean }) => void} set size is the share of the largest
 *   possible amount, strain runs from 0 to 1
 * @property {() => void} slice
 * @property {() => void} burst
 * @property {() => void} leave
 * @property {boolean} [busy] true while a burst or a leaving is still playing
 * @property {(dtSeconds: number) => void} frame
 * @property {() => void} dispose
 */

/**
 * The circle drawn with CSS: its area follows the amount. It shows size, strain and the shudder; slices, bursts and
 * leaving have no picture.
 * @param {HTMLElement} ball
 * @returns {Hero}
 */
export function createFlatHero(ball) {
  const nothing = () => {};
  return {
    set({ size, strain, shudder }) {
      ball.style.setProperty('--diameter', Math.sqrt(size));
      ball.style.setProperty('--amp', strain ** 2);
      ball.classList.toggle('shudder', shudder);
    },
    slice: nothing,
    burst: nothing,
    leave: nothing,
    frame: nothing,
    dispose: nothing,
  };
}

/** The model is loaded only when wanted, so a browser that cannot show it never fetches three.js. */
async function createModelHero(stage, mount, theme) {
  const { createPumpHero } = await import('../shared/present/scenes/pump-hero.js');
  const hero = createPumpHero(mount, { theme });
  stage.classList.add(MODEL_CLASS);
  return {
    ...hero,
    get busy() { return hero.busy; },
    /** A solid body: its width follows the cube root of the amount. */
    set: ({ size, ...rest }) => hero.set({ size: Math.cbrt(size), ...rest }),
    dispose() {
      hero.dispose();
      stage.classList.toggle(MODEL_CLASS, mount.childElementCount > 0);
    },
  };
}

/**
 * @param {{ stage: HTMLElement, mount: HTMLElement, ball: HTMLElement, theme: string, look: 'model'|'flat' }} options
 * @returns {Promise<Hero>} the model, or the circle when the model cannot be shown
 */
export async function createHero({ stage, mount, ball, theme, look }) {
  if (look === 'flat') return createFlatHero(ball);
  try {
    return await createModelHero(stage, mount, theme);
  } catch {
    return createFlatHero(ball);
  }
}
