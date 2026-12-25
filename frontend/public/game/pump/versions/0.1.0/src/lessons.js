/** What the coach teaches in this game, in the order a first round brings it up, instead of a page of rules. */

const playing = (seen) => seen.screen === 'round';
const PUMP = { id: 'pump', text: '按住【打气】，把它吹大', when: playing, until: (seen) => seen.pumpedSeconds > 1.5 };

export const LESSONS = {
  moving: [
    PUMP,
    { id: 'slice', text: '越绷越值钱。按【切一片】卖掉一片', when: (seen) => playing(seen) && seen.strain > 0.3, until: (seen) => seen.sales > 0, seconds: 5 },
    { id: 'shudder', text: '抖动！压力要往上跳，先切几片', when: (seen) => playing(seen) && seen.shudder, seconds: 4 },
    { id: 'burst', text: '压力到 100% 就炸，货几乎白吹', when: (seen) => playing(seen) && seen.strain > 0.7, seconds: 4 },
    {
      id: 'leave',
      text: '行情回落，单价跟着掉。想走就【全卖离场】',
      when: (seen) => playing(seen) && seen.fallen > 0.1 && seen.sellAllValue > 0,
      until: (seen) => !playing(seen),
      seconds: 8,
    },
  ],
  fixed: [
    PUMP,
    { id: 'sell', text: '按【切一片】或【全卖】换成钱', when: (seen) => playing(seen) && seen.pumpedSeconds > 4, until: (seen) => seen.sales > 0 },
  ],
};

const isSaleByHand = ({ type, auto }) => (type === 'slice' && !auto) || type === 'sellAll';

/**
 * Keeps count of what the lessons ask about and the rules do not report: sales made by hand, seconds spent pumping,
 * and how far the market stands below the top of this round so far.
 * @returns {{ update(seen: object, events: object[], frame: { pumping: boolean, dt: number }): object }} update returns
 *   what the lessons read: the observable state plus `sales`, `pumpedSeconds` and `fallen` (0 to 1)
 */
export function createWatcher() {
  const counted = { sales: 0, pumpedSeconds: 0, round: 0, top: 0 };
  return {
    update(seen, events, { pumping, dt }) {
      if (seen.round !== counted.round) Object.assign(counted, { round: seen.round, top: 0 });
      counted.top = Math.max(counted.top, seen.index);
      counted.sales += events.filter(isSaleByHand).length;
      if (pumping && playing(seen)) counted.pumpedSeconds += dt;
      const { sales, pumpedSeconds, top } = counted;
      return { ...seen, sales, pumpedSeconds, fallen: top > 0 ? 1 - seen.index / top : 0 };
    },
  };
}
