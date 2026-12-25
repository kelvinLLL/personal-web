/** The auction room of the Gavel game on a canvas: bidders raise paddles, the gavel falls, the lot changes hands. */
import { createStage } from '../stage3d.js';
import { createCast } from './gavel-cast.js';

/** Seen from the auctioneer's desk, straight on, so paddle heights compare fairly. */
const VIEW = { azimuth: 0, elevation: 9 };

/**
 * @param {HTMLElement} element gets a transparent canvas that fills it
 * @returns {{
 *   set(state: { lot?: { id: number, category: string } | null, atDoor?: number, chant?: number, hazard?: number,
 *     bidders?: { id: number, up: boolean, leading: boolean, height: number }[] }): void,
 *   bid(): void, sell(): void, passOn(id: number): void, passIn(): void,
 *   frame(dt: number): void, dispose(): void, busy: boolean, focus: { x: number, y: number, up: boolean } | null
 * }} height, chant (0 to 2) and hazard (0 to 1) are continuous; `sell`, `passOn` and `passIn` end the lot. While their
 *   animation plays, `busy` is true and the picture ignores `set`, unless new bidders arrive: then it cuts to them.
 *   focus: the guest in the spotlight, x and y as shares of the element's width and height; up is false once this guest
 *   has backed out
 */
export function createGavelRoom(element) {
  const stage = createStage(element, VIEW);
  const cast = createCast({ motion: () => stage.motion });
  stage.content.add(cast.content);

  return {
    get busy() { return cast.busy; },
    get focus() {
      if (!cast.focus) return null;
      const { at, up } = cast.focus;
      at.project(stage.camera);
      return { x: (at.x + 1) / 2, y: (1 - at.y) / 2, up };
    },
    set: cast.set,
    bid: cast.bid,
    sell: cast.sell,
    passOn: cast.passOn,
    passIn: cast.passIn,
    frame(dt) {
      cast.update(dt);
      const framing = cast.framing;
      if (framing) stage.fit(framing, 1.02);
      stage.frame(dt);
    },
    dispose: stage.dispose,
  };
}
