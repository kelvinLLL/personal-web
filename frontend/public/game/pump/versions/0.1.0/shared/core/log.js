/**
 * Who, what and when of one session. The date is local, for the file name.
 * @param {{ variant: string, seed: number, who?: string }} session who: the playtester's label, '' when nobody is named
 */
export function sessionMeta({ variant, seed, who = '' }, now = new Date()) {
  const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  return { startedAt: now.toISOString(), date, variant, seed, who };
}

/**
 * The playtest log of one session, saved after every event so it survives a reload. Each session has its own
 * storage key, so nothing is ever overwritten.
 * @param {{ prefix: string, meta: { startedAt: string }, storage: Storage, eventsKey?: string }} options
 */
export function createLog({ prefix, meta, storage, eventsKey = 'events' }) {
  const events = [];
  const toJSON = () => ({ ...meta, [eventsKey]: events });
  return {
    record(event) {
      events.push(event);
      try {
        storage.setItem(prefix + meta.startedAt, JSON.stringify(toJSON()));
      } catch {
        // Storage can be full or blocked; the log in memory can still be exported.
      }
    },
    toJSON,
  };
}

/** @returns {object[]} every saved session of one game, oldest first */
export function readSavedLogs(storage, prefix) {
  return Array.from({ length: storage.length }, (_, i) => storage.key(i))
    .filter((key) => key.startsWith(prefix))
    .sort()
    .map((key) => JSON.parse(storage.getItem(key)));
}

/** @returns {string} download name of a log */
export const logFileName = ({ startedAt, date = startedAt.slice(0, 10), who = '', variant, seed }) =>
  `${[date, ...(who ? [who] : []), variant, seed].join('-')}.json`;
