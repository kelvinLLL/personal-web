import { EPSILON } from '../core/math.js';

/** The part of the state every game shares: who plays what, the game clock, and events not yet handed over. */
export const createSession = ({ seed, variant }) => ({ seed, variant, steps: 0, t: 0, pendingSeconds: 0, events: [] });

/**
 * Moves the game clock in fixed steps, so the frame rate never changes the outcome.
 * @param {object} state from createSession
 * @param {number} dtSeconds
 * @param {{ stepSeconds: number, isRunning: (state) => boolean, step: (state) => void }} rules no time passes while not running
 */
export function runSteps(state, dtSeconds, { stepSeconds, isRunning, step }) {
  if (!isRunning(state)) return;
  state.pendingSeconds += dtSeconds;
  while (isRunning(state) && state.pendingSeconds >= stepSeconds - EPSILON) {
    state.pendingSeconds -= stepSeconds;
    state.steps += 1;
    state.t = state.steps * stepSeconds;
    step(state);
  }
}

/** Records something that happened, for the log, the sounds and the simulation. */
export const emit = (state, type, details) => state.events.push({ t: state.t, type, ...details });

/** @returns {object[]} the events recorded since the last call */
export const takeEvents = (state) => state.events.splice(0);
