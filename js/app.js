import { park, question, langs } from './words.js';

const $ = s => document.querySelector(s);
const words = Object.fromEntries(park.map(w => [w.id, w]));
const clip = (dir, name) => `audio/${dir}/${name}.m4a`;
const load = k => JSON.parse(localStorage.getItem(k) ?? 'null');
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

$('#scene').innerHTML = await (await fetch('scenes/park.svg')).text();
const cutout = id => $(`[data-word="${id}"]`);

// Every child is the same jointed paper puppet; the scene file sets place, colours and hair.
const limb = (cls, x, y, flip, d) =>
  `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}"><g class="limb ${cls}">${d}</g></g>`;
const LEG = '<path class="pants" d="M-10 0 9 -1 9 62 -9 63Z"/><path class="shoe" d="M-10 61 9 60 20 70 19 79 -10 78Z"/>';
const ARM = '<path class="skin" d="M-7 0 7 1 6 60 -6 59Z"/><path class="shirt" d="M-8 -3 8 -2 8 24 -8 23Z"/>';
const CAP = '<path class="hair" d="M-33 -190 -30 -209 -15 -223 5 -225 23 -216 33 -196 24 -201 8 -207 -12 -205 -26 -197Z"/>';
const HAIR = [
  CAP,
  CAP + '<circle class="hair" cx="-35" cy="-213" r="15"/><circle class="hair" cx="36" cy="-212" r="15"/>',
  CAP + '<path class="hair" d="M-33 -194 -38 -150 -25 -147 -26 -197Z"/><path class="hair" d="M33 -196 39 -151 26 -148 25 -200Z"/>',
];
const STICK = '<rect class="stick" x="-9" y="-64" width="18" rx="8"/>';
const body = hair => `
  ${limb('leg l', -14, -76, true, LEG)}${limb('leg r', 14, -76, false, LEG)}
  ${limb('arm l', -24, -146, true, ARM)}
  <path class="shirt" d="M-28 -153 27 -155 31 -70 -30 -68Z"/>
  ${limb('arm r', 24, -146, false, ARM)}
  <path class="skin" d="M-8 -150 8 -150 7 -163 -7 -163Z"/>
  <polygon class="skin" points="31,-189 24,-167 11,-158 -5,-156 -23,-166 -31,-179 -31,-196 -22,-211 -8,-219 16,-215 24,-209"/>
  ${HAIR[hair]}
  <circle class="ink" cx="-11" cy="-189" r="3.4"/><circle class="ink" cx="11" cy="-190" r="3.4"/>
  <path class="smile" d="M-9 -176Q0 -167 10 -177"/>
  <circle class="brad" cx="-24" cy="-146" r="4.6"/><circle class="brad" cx="24" cy="-146" r="4.6"/>
  <circle class="brad" cx="-14" cy="-76" r="4.6"/><circle class="brad" cx="14" cy="-76" r="4.6"/>`;

for (const kid of document.querySelectorAll('.kid')) {
  const free = 'free' in kid.dataset, travel = +kid.dataset.travel || 0;
  kid.style.setProperty('--travel', travel + 'px');
  kid.insertAdjacentHTML('afterbegin',
    (free ? '' : `<rect class="slot" x="-30" y="5" width="${travel + 60}" height="9" rx="4.5"/>`) +
    `<g${free ? '' : ' clip-path="url(#slot)"'}><g class="move">${free ? '' : STICK}<g class="paper" filter="url(#paper)">${body(kid.dataset.hair)}</g></g></g>`);
}
for (const el of document.querySelectorAll('[data-word]')) {
  el.setAttribute('role', 'button');
  el.setAttribute('aria-label', words[el.dataset.word].en);
  el.tabIndex = 0;
  // The focus ring is measured once at rest, so it does not grow with a moving puppet or falling leaves.
  const { x, y, width, height } = (el.querySelector('.paper') ?? el.querySelector('.move')).getBBox();
  const ring = `<rect class="ring" x="${x - 12}" y="${y - 12}" width="${width + 24}" height="${height + 24}" rx="10"/>`;
  el.insertAdjacentHTML('beforeend', ring + ring);
}

let lang = load('lang') ?? '';   // home language spoken after the English word: '' | 'fr' | 'es'
let game = false;                // the find-it game is on
let wanted = null;               // the word the game waits for; null while it shows the answer
const heard = load('heard') ?? {};

function animate(el, cls) {
  el.classList.remove('go', 'hint');
  el.getBoundingClientRect();    // flush, so a second tap starts the motion again
  el.classList.add(cls);
  Promise.all(el.getAnimations({ subtree: true }).map(a => a.finished))
    .then(() => el.classList.remove(cls), () => {});
}

const audio = new Audio();
const strip = $('#strip');
let turn = 0;

// Speaks the lines in order and shows each on the sentence strip. A newer call cuts in; then this one resolves false.
async function say(lines) {
  const mine = ++turn;
  strip.hidden = false;
  strip.classList.remove('on');
  strip.getBoundingClientRect();
  strip.classList.add('on');
  for (const { src, text, sub = '' } of lines) {
    strip.firstElementChild.textContent = text;
    strip.firstElementChild.animate({ opacity: [.15, 1] }, 150);
    strip.lastElementChild.textContent = sub;
    audio.src = src;
    await new Promise(done => {
      audio.onended = audio.onerror = done;
      audio.play().catch(done);
    });
    if (mine !== turn) return false;
  }
  return true;
}

function present(id) {
  const w = words[id];
  animate(cutout(id), 'go');
  heard[id] = Date.now();
  save('heard', heard);
  return say([
    { src: clip('en', id), text: w.en },
    w.ing && { src: clip('en', id + '-ing'), text: w.ing },
    lang && { src: clip(lang, id), text: w.en, sub: w[lang] },
  ].filter(Boolean));
}

// Asks for the word heard longest ago, so words come back spaced out over days.
function ask(id = park.map(w => w.id).sort((a, b) => (heard[a] ?? 0) - (heard[b] ?? 0))[0]) {
  wanted = id;
  say([{ src: clip('en', 'q-' + id), text: question(words[id]) }]);
}

async function tap(id) {
  $('#hint')?.remove();
  if (!game) return present(id);
  if (!wanted) return;
  if (id !== wanted) {
    animate(cutout(wanted), 'hint');
    return ask(wanted);
  }
  wanted = null;
  if (await present(id) && game) setTimeout(() => game && ask(), 900);
}

$('#scene').addEventListener('click', e => {
  const el = e.target.closest('[data-word]');
  if (el) tap(el.dataset.word);
});
$('#scene').addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.word) {
    e.preventDefault();
    tap(e.target.dataset.word);
  }
});

const langButton = $('#lang');
function showLang() {
  const name = langs[lang || 'en'];
  langButton.lastElementChild.textContent = name;
  langButton.setAttribute('aria-label', lang ? `English, then ${name}` : 'English only');
  strip.lastElementChild.lang = lang;
}
showLang();
langButton.onclick = () => {
  lang = { '': 'fr', fr: 'es', es: '' }[lang];
  save('lang', lang);
  showLang();
  say([{ src: clip('ui', lang || 'en'), text: langs[lang || 'en'] }]).then(ok => ok && game && wanted && ask(wanted));
};

$('#find').onclick = e => {
  game = !game;
  e.currentTarget.setAttribute('aria-pressed', game);
  if (game) return ask();
  wanted = null;
  turn++;
  audio.pause();
  strip.hidden = true;
};

const root = document.documentElement;
const calmButton = $('#calm');
function setCalm(on) {
  root.toggleAttribute('data-calm', on);
  calmButton.setAttribute('aria-pressed', on);
}
setCalm(load('calm') ?? matchMedia('(prefers-reduced-motion: reduce)').matches);
calmButton.onclick = () => {
  setCalm(!root.hasAttribute('data-calm'));
  save('calm', root.hasAttribute('data-calm'));
};
