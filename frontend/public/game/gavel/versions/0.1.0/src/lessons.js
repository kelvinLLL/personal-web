/** The rules, one line at a time, each at the first moment it matters. */

/** Counts what has happened so far: events by type, and sales also by how they ended. */
export function countEvents() {
  const done = {
    count({ type, by }) {
      for (const key of [type, by].filter(Boolean)) done[key] = (done[key] ?? 0) + 1;
    },
  };
  return done;
}

const has = (key) => ({ done }) => done[key] > 0;
const choosing = ({ phase }) => phase === 'choose';
const bidding = ({ auction }) => Boolean(auction);
const lotOver = (seen) => !bidding(seen);
const whenChoosing = (matters) => (seen) => choosing(seen) && matters(seen);
const whenBidding = (matters) => (seen) => bidding(seen) && matters(seen.auction, seen);
/** The advice is taken, or it came too late for this choice. */
const usedOrPicked = (key) => (seen) => has(key)(seen) || !choosing(seen);
const LOW = 0.35;
const othersIn = ({ bidders }) => bidders.filter(({ up, leading }) => up && !leading);
const isCold = (heat, lot) => heat[lot.category] === 'cold';

/**
 * Lessons for `createCoach`. They read observable(state) plus `done` from `countEvents`.
 * @param {{ signal: string }} options what the picture uses to show a bidder's interest
 */
export const createLessons = ({ signal }) => [
  { id: 'pick', text: '点「拍这件」开始，挑的时候不计时', when: whenChoosing(({ sold }) => sold === 0), until: bidding, seconds: 60 },
  { id: 'slam', text: '出价自己往上跳，觉得到顶就敲槌', when: bidding, until: lotOver, seconds: 4.5 },
  { id: 'runnerUp', text: '领先的反悔了，第二位接手，少收一口', when: has('runnerUp') },
  { id: 'passedIn', text: '领先的反悔又没人接：流拍，只收六折', when: has('passedIn') },
  { id: 'silence', text: '没人喊了！拖越久，领先的越可能反悔', when: whenBidding(({ hazard }) => hazard > 0), until: lotOver },
  { id: 'signal', text: `${signal}越高越快再喊，变灰的已退出`, when: whenBidding(({ bidCount }) => bidCount >= 3), until: lotOver },
  { id: 'door', text: '门口来了新买家，进来就会一起抢', when: whenBidding(({ atDoor }) => atDoor > 0), until: lotOver, seconds: 4 },
  {
    id: 'doubt', text: `${signal}低的要想很久，也可能不喊了`, until: lotOver,
    when: whenBidding((auction, { sold }) => sold > 0 && auction.chant > 0 && othersIn(auction).some(({ height }) => height < LOW)),
  },
  { id: 'noise', text: `${signal}高低只是大概，别全信`, when: whenBidding(({ bidCount }, { sold }) => sold > 2 && bidCount >= 3), until: lotOver },
  {
    id: 'store', text: '这类正冷，先放库房，等热了再拍', until: usedOrPicked('store'),
    when: whenChoosing(({ canStore, arrival, heat }) => canStore && isCold(heat, arrival)),
  },
  {
    id: 'take', text: '库房里有一件不冷了，点它就能拍', until: usedOrPicked('take'),
    when: whenChoosing(({ storeroom, heat }) => storeroom.some((lot) => !isCold(heat, lot))),
  },
  { id: 'trend', text: '行情要变：看预告，再决定先卖哪件', when: whenChoosing(({ announcements }) => announcements.length > 0) },
  { id: 'heat', text: '热的多卖一半，冷的只值六成', when: whenChoosing(({ sold, heat }) => sold > 0 && Object.values(heat).some((h) => h !== 'normal')) },
  { id: 'commission', text: '每件抽一成进钱包，用来添置帮手', when: whenChoosing(({ sold }) => sold > 0), until: has('buy') },
  { id: 'buy', text: '钱够了，去「添置」买一样帮手', when: whenChoosing(({ shop }) => shop.some(({ affordable }) => affordable)), until: has('buy') },
  { id: 'assistant', text: '助手只拍便宜的，敲槌规矩你来定', when: whenChoosing(({ assistant }) => Boolean(assistant)), until: has('assistant') },
];
