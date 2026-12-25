/**
 * The picture of the auction room. Two looks share one interface: the 3D scene from the shared library, and the plain
 * bars for a browser without WebGL or a page opened with ?look=flat.
 */

const MODEL_CLASS = 'has-model';

/**
 * @typedef {object} Room
 * @property {string} signal what the player calls the thing that shows a bidder's interest
 * @property {(seen: object) => void} show draws observable(state)
 * @property {(by: string) => void} close plays how the lot ended: the `by` of a sale event
 * @property {boolean} busy true while that is still playing
 * @property {(dtSeconds: number) => void} frame
 */

/**
 * @param {{ paddles: HTMLElement }} elements
 * @returns {Room} one bar per bidder; a lot ends without a picture
 */
export function createFlatRoom({ paddles }) {
  const nothing = () => {};
  return {
    signal: '竖条',
    busy: false,
    show({ auction }) {
      const bidders = auction?.bidders ?? [];
      while (paddles.children.length > bidders.length) paddles.lastElementChild.remove();
      while (paddles.children.length < bidders.length) {
        paddles.insertAdjacentHTML('beforeend', '<div class="paddle"><div class="track"><div class="fill"></div></div><div class="name"></div></div>');
      }
      bidders.forEach(({ up, leading, height }, i) => {
        const paddle = paddles.children[i];
        paddle.className = `paddle${leading ? ' leading' : ''}${up ? '' : ' out'}`;
        paddle.querySelector('.fill').style.height = `${height * 100}%`;
        paddle.querySelector('.name').textContent = leading ? '领先' : up ? '' : '退';
      });
    },
    close: nothing,
    frame: nothing,
  };
}

/** What the 3D scene needs of observable(state). Between lots the next one already stands on the plinth. */
export function sceneState({ auction, arrival }) {
  const lot = auction?.lot ?? arrival;
  const { bidders = [], atDoor = 0, chant = 0, hazard = 0 } = auction ?? {};
  return { lot: lot && { id: lot.id, category: lot.category }, bidders, atDoor, chant, hazard };
}

/**
 * Who is drawn taking over when the leader backs out. The rules only say that somebody does.
 * @param {{ id: number, up: boolean, leading: boolean, height: number }[]} bidders
 * @param {number[]} leaders ids of everybody who led this lot, latest last
 */
export function runnerUpOf(bidders, leaders) {
  const rank = ({ id, height }) => leaders.lastIndexOf(id) + height / 2;
  const [first] = bidders.filter(({ up, leading }) => up && !leading).sort((a, b) => rank(b) - rank(a));
  return first?.id;
}

/** How each kind of sale is played, and what the label over the buyer says meanwhile. */
const CLOSINGS = {
  player: { play: (scene) => scene.sell(), tag: '买下' },
  assistant: { play: (scene) => scene.sell(), tag: '买下' },
  runnerUp: { play: (scene, heir) => scene.passOn(heir), tag: '接手' },
  passedIn: { play: (scene) => scene.passIn(), tag: '' },
};
const TAGS = { leading: '领先', gone: '反悔' };

/** The scene is loaded only when wanted, so a browser that cannot show it never fetches three.js. */
async function createModelRoom({ stage, mount, tag }) {
  const { createGavelRoom } = await import('../shared/present/scenes/gavel-room.js');
  const scene = createGavelRoom(mount);
  stage.classList.add(MODEL_CLASS);
  let bidders = [];
  let leaders = [];
  let bidCount = 0;
  let buyerTag = '';

  function drawTag() {
    const { focus } = scene;
    tag.hidden = !focus;
    if (!focus) return;
    tag.textContent = focus.up ? (scene.busy ? buyerTag : TAGS.leading) : TAGS.gone;
    tag.style.left = `${focus.x * 100}%`;
    tag.style.top = `${focus.y * 100}%`;
  }

  return {
    signal: '牌子',
    get busy() { return scene.busy; },
    show(seen) {
      const state = sceneState(seen);
      scene.set(state);
      const count = seen.auction?.bidCount ?? 0;
      if (count > bidCount) {
        leaders.push(state.bidders.find(({ leading }) => leading).id);
        scene.bid();
      }
      if (count === 0) leaders = [];
      bidCount = count;
      bidders = state.bidders;
    },
    close(by) {
      const closing = CLOSINGS[by];
      buyerTag = closing.tag;
      closing.play(scene, runnerUpOf(bidders, leaders));
    },
    /** A hidden room has nothing to draw: on a phone it is off the screen between lots. */
    frame(dt) {
      if (!mount.clientWidth) return;
      scene.frame(dt);
      drawTag();
    },
  };
}

/**
 * @param {{ stage: HTMLElement, mount: HTMLElement, tag: HTMLElement, paddles: HTMLElement, look: 'model' | 'flat' }} options
 * @returns {Promise<Room>} the scene, or the bars when the scene cannot be shown
 */
export async function createRoom(options) {
  if (options.look === 'flat') return createFlatRoom(options);
  try {
    return await createModelRoom(options);
  } catch {
    return createFlatRoom(options);
  }
}
