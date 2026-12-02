// Load an official source player only when its clip is opened.
const fighters = [
  {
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
  },
  {
    name: '川木',
    form: '楔二',
    note: '看楔印展开后的近身压制与形态变化。',
    cover: 'https://i0.hdslb.com/bfs/archive/daa5dae59d6614b174a53f0ab8f627ceb20638ef.jpg',
    anime: {
      episode: '《博人传》第 189 集〈共鸣〉',
      scene: '看川木与我娄（Garo）交手时，怎样在近身交换中衔接身体变化与反击。',
      guide: 'https://naruto-official.com/en/anime/boruto/list/01_1133',
      watch: 'https://www.crunchyroll.com/watch/GK9U3ZP4G/resonance',
      clip: {
        youtube: 'iEiM-xn-baE',
        publisher: 'Crunchyroll',
        date: '2021.03.08',
        start: 0,
        end: 106,
        title: '动画战斗 · 川木对我娄',
      },
    },
    films: [
      {
        bv: 'BV1RwWm6SEMm',
        cid: 43523047551,
        date: '2026.11.11',
        start: 5,
        end: 22,
        title: '登场情报 · 楔二状态',
      },
      {
        bv: 'BV1KYx16BEG1',
        cid: 43207165612,
        date: '2026.10.31',
        start: 25,
        end: 44,
        title: '技能实录 · 楔印进攻',
      },
    ],
  },
];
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
for (const f of fighters) {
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
el('close-film').onclick = closeFilm;
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !el('screen').hidden) closeFilm();
});

// On small screens, keep the selected collection beside its player.
const tabs = document.querySelector('.fighter-tabs');
const phone = window.matchMedia('(max-width: 570px)');
const filmCards = Array.from(el('fighters').querySelectorAll('.fighter'));
let selectedFilmCard = 0;
function updateCollections() {
  filmCards.forEach((card, index) => {
    card.hidden = phone.matches && index !== selectedFilmCard;
  });
  Array.from(tabs.children).forEach((button, index) =>
    button.setAttribute('aria-pressed', String(index === selectedFilmCard)),
  );
}
if (tabs) {
  fighters.forEach((fighter, index) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = fighter.name;
    filmCards[index].id = 'films-' + index;
    b.setAttribute('aria-controls', filmCards[index].id);
    b.addEventListener('click', () => {
      if (selectedFilmCard !== index && !el('screen').hidden) {
        el('embed').replaceChildren();
        el('screen').hidden = true;
        opener = null;
      }
      selectedFilmCard = index;
      updateCollections();
    });
    tabs.append(b);
  });
  tabs.hidden = false;
  phone.addEventListener('change', updateCollections);
  updateCollections();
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
