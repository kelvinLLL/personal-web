/** Draws one model of the game on its home page, slowly turning. The page reads the same without it. */
import { MODELS } from './shared/models/index.js';
import { castShadows, createStage } from './shared/present/stage3d.js';

const TURN_PER_SECOND = 0.5;

const host = document.getElementById('art');
const model = castShadows(MODELS.find(({ id }) => id === host.dataset.model).build());
const stage = createStage(host);
stage.content.add(model);
stage.fit(model, 1.5);

let last = performance.now();
requestAnimationFrame(function turn(now) {
  model.rotation.y += ((now - last) / 1000) * TURN_PER_SECOND * stage.motion;
  last = now;
  stage.frame(0);
  requestAnimationFrame(turn);
});
