import { mount } from './stage.js';
import { say, hush } from './strip.js';
import { grade, pick, today, question, spell } from './learn.js';
import { sight } from './sight.js';
import { scenes } from './scenes.js';

const $ = s => document.querySelector(s);
const load = k => JSON.parse(localStorage.getItem(k) ?? 'null');
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

const query = new URLSearchParams(location.search);
// The scene name comes from the address bar and becomes a file path, so only plain letters pass.
const pack = name => import(`../scenes/${/^[a-z]+$/.test(name ?? '') ? name : 'park'}/words.js`);
const scene = (await pack(query.get('scene')).catch(() => pack())).default;
const words = Object.fromEntries(scene.words.map(w => [w.id, w]));
document.title = `Shoebox: ${scene.title}`;

// A grown-up sets the home language once with ?home=fr, ?home=es or ?home=off. It stays on the device.
if (query.has('home')) save('home', ['fr', 'es'].includes(query.get('home')) ? query.get('home') : '');
const home = load('home') ?? '';
$('#strip i').lang = home;

const met = load('met') ?? {};                                     // words the child has touched in the scene
const cards = { find: load('find') ?? {}, read: load('read') ?? {} };  // hearing and reading come back on their own days
let mode = null;      // null (explore) | 'find' | 'read'
let wanted = null;    // the word a game waits for; null while it shows the answer
let clean = true;     // no miss yet on the wanted word
let last = null;

const move = await mount($('#scene'), scene, tap);

const boxed = w => ({ text: w.en, spec: w.sounds, boxed: true });
const sentence = w => w.say.split(' ').map(t =>
  (t === w.en ? boxed(w) : { text: t, spec: sight[t.toLowerCase()], clip: `en/w-${t.toLowerCase()}` }));

function present(w) {
  move(w.id, 'go');
  met[w.id] = true;
  save('met', met);
  return say([
    { src: `en/${w.id}`, tokens: [boxed(w)] },
    w.ing && { src: `en/${w.id}-ing`, tokens: [{ text: spell(w.ing), spec: w.ing, boxed: true }] },
    { src: `en/s-${w.id}`, tokens: sentence(w), end: '.' },
    home && { src: `${home}/${w.id}`, tokens: [boxed(w)], sub: w[home] },
  ].filter(Boolean));
}

// Find it asks by voice. Read it shows the word in print with no voice.
function ask(id) {
  if (!id) {
    const seen = scene.words.map(w => w.id).filter(i => met[i]);
    id = pick(cards[mode], seen.length ? seen : Object.keys(words), last);
    clean = true;
  }
  wanted = id;
  const w = words[id];
  say([mode === 'find' ? { src: `en/q-${id}`, text: question(w) } : { tokens: [boxed(w)] }]);
}

async function tap(id) {
  if (!mode) return present(words[id]);
  if (!wanted) return;
  if (id !== wanted) {
    clean = false;
    move(wanted, 'hint');
    // After a miss Read it gives the word by voice, so a child is never left alone with print.
    return mode === 'find' ? ask(wanted) : say([{ src: `en/${wanted}`, tokens: [boxed(words[wanted])] }]);
  }
  const played = mode;
  cards[played][id] = grade(cards[played][id], clean, today());
  save(played, cards[played]);
  last = id;
  wanted = null;
  await present(words[id]);
  const next = () => mode === played && !wanted && ask();
  if (mode === played && !wanted) setTimeout(next, 900);
}

const games = document.querySelectorAll('[data-mode]');
for (const tag of games) {
  tag.onclick = () => {
    mode = mode === tag.dataset.mode ? null : tag.dataset.mode;
    for (const t of games) t.setAttribute('aria-pressed', t.dataset.mode === mode);
    wanted = null;
    if (mode) ask();
    else hush();
  };
}

// One touch opens the next box; a child needs no menu and no reading to change scene.
$('#next').onclick = () => {
  location.search = new URLSearchParams({ scene: scenes[(scenes.indexOf(scene.id) + 1) % scenes.length] });
};

const root = document.documentElement;
const calm = $('#calm');
function setCalm(on) {
  root.toggleAttribute('data-calm', on);
  calm.setAttribute('aria-pressed', on);
}
setCalm(load('calm') ?? matchMedia('(prefers-reduced-motion: reduce)').matches);
calm.onclick = () => {
  setCalm(!root.hasAttribute('data-calm'));
  save('calm', root.hasAttribute('data-calm'));
};
