// Load an official source player only when its clip is opened.
const tobirama = {
  name: '千手扉间',
  form: '永夜逐光',
  note: '看刀锋划过的水线，以及突进落点。',
  cover: 'https://i0.hdslb.com/bfs/archive/02d06753561fd96ea168b0edca2521a0cc0fe790.jpg',
  anime: {
    episode: '《疾风传》第 379 集〈突破口〉（通算第 599 话）',
    scene: '看扉间与水门如何配合换位，为队友制造出手的空隙。',
    guide: 'https://naruto-official.com/en/anime/naruto2/list/01_823',
    watch: 'https://www.crunchyroll.com/watch/GYWEXZXEY/an-opening',
    clip: {
      youtube: '8O7k3Zs5dNA',
      publisher: 'NARUTO / BORUTO Official Channel',
      date: '2026.09.04',
      start: 55,
      end: 103,
      title: '官方人物导读 · 二代目火影',
    },
  },
  films: [
    {
      bv: 'BV1JjyxzYET3',
      cid: 43769791984,
      date: '2026.11.20',
      start: 12,
      end: 40,
      title: '登场影像 · 刀锋与潮涌',
    },
    {
      bv: 'BV1UPsP6pETC',
      cid: 43652680548,
      date: '2026.11.16',
      start: 190,
      end: 210,
      title: '技能实录 · 水刃挥击',
    },
  ],
};
const el = (id) => document.getElementById(id);
const stamp = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
let opener = null;
function openFilm(person, film, trigger) {
  document.querySelector('#demo video')?.pause();
  opener = trigger;
  const frame = document.createElement('iframe');
  frame.title = person.name + ' · ' + film.title;
  frame.allow = 'autoplay; fullscreen; picture-in-picture';
  frame.allowFullscreen = true;
  const external = el('external');
  if (film.youtube) {
    const query = new URLSearchParams({
      start: film.start,
      end: film.end,
      autoplay: 1,
      playsinline: 1,
    });
    frame.src = 'https://www.youtube-nocookie.com/embed/' + film.youtube + '?' + query;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    external.href = 'https://www.youtube.com/watch?v=' + film.youtube + '&t=' + film.start + 's';
    external.textContent = '到官方频道观看 ↗';
    el('film-range').textContent =
      film.publisher + ' · ' + film.date + ' · ' + stamp(film.start) + '–' + stamp(film.end);
  } else {
    const query = new URLSearchParams({
      bvid: film.bv,
      cid: film.cid,
      t: film.start,
      autoplay: 1,
      danmaku: 0,
    });
    frame.src = 'https://player.bilibili.com/player.html?' + query;
    external.href = 'https://www.bilibili.com/video/' + film.bv + '/?t=' + film.start;
    external.textContent = '在哔哩哔哩观看 ↗';
    el('film-range').textContent =
      '火影忍者手游情报君 · ' +
      film.date +
      ' · 精选 ' +
      stamp(film.start) +
      '–' +
      stamp(film.end) +
      ' · 可续看原片';
  }
  el('film-title').textContent = frame.title;
  el('embed').replaceChildren(frame);
  el('screen').hidden = false;
  el('film-title').focus({ preventScroll: true });
  el('screen').scrollIntoView({ block: 'start' });
}
function closeFilm() {
  el('embed').replaceChildren();
  el('screen').hidden = true;
  opener?.focus();
}
function renderReference(f) {
  const card = document.createElement('article');
  card.className = 'fighter';
  const cover = document.createElement('button');
  cover.className = 'cover';
  cover.type = 'button';
  cover.setAttribute('aria-label', '播放' + f.name + '的登场影像');
  const img = new Image();
  img.src = f.cover;
  img.alt = f.name + '官方视频封面';
  img.referrerPolicy = 'no-referrer';
  img.loading = 'lazy';
  img.onerror = () => {
    img.hidden = true;
  };
  const icon = document.createElement('span');
  icon.className = 'play-dot';
  icon.textContent = '▶ 登场影像';
  cover.append(img, icon);
  cover.onclick = () => openFilm(f, f.films[0], cover);
  const body = document.createElement('div');
  body.className = 'fighter-body';
  const title = document.createElement('h3');
  title.textContent = f.name;
  const form = document.createElement('span');
  form.className = 'variant';
  form.textContent = f.form;
  title.append(form);
  const note = document.createElement('p');
  note.textContent = f.note;
  body.append(title, note);
  function filmButton(film) {
    const button = document.createElement('button');
    button.className = 'film-row';
    button.type = 'button';
    const label = document.createElement('strong');
    label.textContent = film.title;
    const range = document.createElement('small');
    range.textContent = stamp(film.start) + '–' + stamp(film.end) + ' ▶';
    button.append(label, range);
    button.onclick = () => openFilm(f, film, button);
    return button;
  }
  const gameTitle = document.createElement('h4');
  gameTitle.className = 'source-group';
  gameTitle.textContent = '手游实机';
  body.append(gameTitle, ...f.films.map(filmButton));
  const animeTitle = document.createElement('h4');
  animeTitle.className = 'source-group';
  animeTitle.textContent = '动画参考';
  const episode = document.createElement('p');
  episode.className = 'episode';
  episode.textContent = f.anime.episode;
  const guide = document.createElement('a');
  guide.href = f.anime.guide;
  guide.target = '_blank';
  guide.rel = 'noopener noreferrer';
  guide.textContent = '官方集目 ↗';
  const watch = document.createElement('a');
  watch.href = f.anime.watch;
  watch.target = '_blank';
  watch.rel = 'noopener noreferrer';
  watch.textContent = '观看本集 ↗';
  const links = document.createElement('div');
  links.className = 'episode-links';
  links.append(watch, guide);
  const scene = document.createElement('p');
  scene.textContent = f.anime.scene;
  body.append(animeTitle, episode, scene, links, filmButton(f.anime.clip));
  card.append(cover, body);
  el('fighters').append(card);
}
renderReference(tobirama);
el('close-film').onclick = closeFilm;
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !el('screen').hidden) closeFilm();
});

const locationVersion = new URLSearchParams(location.search).get('version');
const version = locationVersion === 'preview-3c57fc3' ? locationVersion : '0.1.0';
const playPath = 'versions/' + version + '/play/';
if (version === 'preview-3c57fc3') {
  el('version-lead').textContent = '四位忍者在可破坏的 3D 庭院对练。用水刃切木、火幕封路、引力拔岩或木遁起树。';
  el('tobirama-role').textContent = '远攻游走';
  el('tobirama-primary').textContent = '水遁·水断波';
  el('tobirama-secondary').textContent = '飞雷神·刻印';
  el('field-guide-title').textContent = '历史试招';
  document.querySelector('.roster-note').textContent = '四位忍者均可在历史试玩中选用。';
  el('demo').replaceChildren(el('historical-footage').content.cloneNode(true));
  el('version-cases').replaceChildren(el('historical-cases').content.cloneNode(true));
}

const versionLinks = document.querySelectorAll('[data-version]');
function syncNavigation() {
  const here = new URL(location.href);
  for (const link of versionLinks) {
    const destination = new URL(here);
    destination.searchParams.set('version', link.dataset.version);
    destination.hash = '';
    link.href = destination.href;
    if (link.dataset.version === version) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  // A base element keeps deployed asset URLs stable, so resolve in-page links against the actual location.
  for (const link of document.querySelectorAll('a[data-section]')) {
    const destination = new URL(here);
    destination.hash = link.dataset.section;
    link.href = destination.href;
  }
}
for (const link of document.querySelectorAll('a[href^="#"]'))
  link.dataset.section = link.getAttribute('href');
syncNavigation();

const copyVersion = el('copy-version');
if (navigator.clipboard?.writeText) {
  copyVersion.hidden = false;
  copyVersion.addEventListener('click', async () => {
    const share = new URL(location.href);
    share.searchParams.set('version', version);
    share.hash = '';
    try {
      await navigator.clipboard.writeText(share.href);
      el('version-feedback').textContent = '已复制';
    } catch {
      el('version-feedback').textContent = '请从地址栏复制链接';
    }
  });
}

const footage = document.querySelector('#demo video');
const playFootage = el('watch-footage');
if (footage && playFootage) {
  function syncPlay() {
    playFootage.hidden = !footage.paused || (!footage.ended && footage.currentTime > 0);
  }
  playFootage.hidden = false;
  playFootage.addEventListener('click', async () => {
    try {
      if (footage.ended) footage.currentTime = 0;
      await footage.play();
      footage.focus({ preventScroll: true });
    } catch {
      footage.controls = true;
      playFootage.hidden = true;
      footage.focus({ preventScroll: true });
    }
  });
  footage.addEventListener('play', () => {
    if (!el('screen').hidden) {
      el('embed').replaceChildren();
      el('screen').hidden = true;
      opener = null;
    }
  });
  for (const event of ['play', 'pause', 'ended', 'emptied'])
    footage.addEventListener(event, syncPlay);
}

const editionKey = 'arena-naruto-engine';
const editions = Array.from(document.querySelectorAll('input[name="character-engine"]'));
const playLinks = document.querySelectorAll('.character-link, .field-match, [data-edition]');

function preferredEdition() {
  const query = new URLSearchParams(location.search).get('engine');
  if (query === 'native' || query === 'lite') return query;
  try {
    if (sessionStorage.getItem(editionKey) === 'lite') return 'lite';
  } catch {}
  return 'native';
}

function updatePlayLinks(edition) {
  for (const radio of editions) radio.checked = radio.value === edition;
  for (const link of playLinks) {
    const target = new URL(playPath + new URL(link.href).search, document.baseURI);
    target.searchParams.set('engine', link.dataset.edition || edition);
    link.href = target.href;
  }
}

for (const radio of editions) {
  radio.addEventListener('change', () => {
    if (!radio.checked) return;
    const here = new URL(location.href);
    here.searchParams.set('engine', radio.value);
    history.replaceState(history.state, '', here.href);
    syncNavigation();
    try {
      sessionStorage.setItem(editionKey, radio.value);
    } catch {}
    updatePlayLinks(radio.value);
  });
}
updatePlayLinks(preferredEdition());
window.addEventListener('pageshow', () => updatePlayLinks(preferredEdition()));
