/**
 * Teaches while playing: one short line at the moment it matters, instead of a page of rules before the first move.
 * Each lesson is shown once. Nothing is remembered between sessions, so every new player is taught again.
 *
 * @param {{ id: string, text: string, when: (seen: object) => boolean, until?: (seen: object) => boolean, seconds?: number }[]} lessons
 *   earlier lessons go first; `until` says the player has done what the line asks, which takes it away early
 * @param {{ seconds?: number }} [options] how long a line stays when its lesson does not say
 * @returns {{ step(seen: object, dtSeconds: number): { id: string, text: string } | null }} `seen` is whatever the lessons read
 */
export function createCoach(lessons, { seconds = 6 } = {}) {
  const waiting = [...lessons];
  let showing = null;
  let secondsLeft = 0;

  /** The next lesson whose moment has come. One the player has already acted on is dropped unseen. */
  function takeDue(seen) {
    for (;;) {
      const index = waiting.findIndex((lesson) => lesson.when(seen));
      if (index < 0) return null;
      const [lesson] = waiting.splice(index, 1);
      if (!lesson.until?.(seen)) return lesson;
    }
  }

  return {
    step(seen, dtSeconds) {
      secondsLeft -= dtSeconds;
      if (showing && (secondsLeft <= 0 || showing.until?.(seen))) showing = null;
      if (!showing) {
        showing = takeDue(seen);
        secondsLeft = showing?.seconds ?? seconds;
      }
      return showing;
    },
  };
}
