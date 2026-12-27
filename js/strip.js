// The sentence strip: it shows a line of print and speaks it. The scene's word sits in sound boxes, which show its spelling.
import { segment } from './learn.js';
import { vowels } from './sight.js';

const strip = document.querySelector('#strip');
const [print, sub] = strip.children;
const audio = new Audio();
let turn = 0;
const GAP = 450;   // ms between spoken lines

const play = name => new Promise(done => {
  audio.onended = audio.onerror = done;
  audio.src = `audio/${name}.m4a`;
  audio.play().catch(done);
});

function word({ text, spec, boxed, clip }, sweep) {
  const parts = segment(spec).map(({ g, p, heart }, n) => {
    const shown = n === 0 && text[0] !== text[0].toLowerCase() ? g[0].toUpperCase() + g.slice(1) : g;
    const cls = `c${heart ? ' heart' : ''}${p === '-' ? ' mute' : ''}${vowels.has(p) ? ' vowel' : ''}`;
    return `<span class="${cls}"${boxed ? ` style="--n:${n}"` : ''}>${shown}</span>`;
  }).join('');
  return boxed
    ? `<span class="w boxed${sweep ? ' sweep' : ''}">${parts}</span>`
    : `<button type="button" class="w" data-play="${clip}">${parts}</button>`;
}

// A line is { src, tokens, end, text, sub }: `tokens` are words cut into sounds, `text` is plain print, `src` is its clip.
// Speaks the lines in order. A newer call or a touch on the strip cuts in; then this call resolves false.
export async function say(lines) {
  const mine = ++turn;
  strip.hidden = false;
  strip.classList.remove('on');
  strip.getBoundingClientRect();
  strip.classList.add('on');
  for (const { src, tokens, end = '', text = '', sub: under = '' } of lines) {
    // The boxes light up left to right while the word is spoken.
    if (tokens) print.innerHTML = tokens.map(t => word(t, !!src)).join(' ') + end;
    else print.textContent = text;
    print.animate({ opacity: [.15, 1] }, 150);
    sub.textContent = under;
    if (src) await play(src);
    if (mine !== turn) return false;
    // Clips have no silence of their own; a short breath keeps one line from running into the next.
    if (src) await new Promise(done => setTimeout(done, GAP));
    if (mine !== turn) return false;
  }
  return true;
}

export function hush() {
  turn++;
  audio.pause();
  strip.hidden = true;
}

strip.addEventListener('click', e => {
  const name = e.target.closest('[data-play]')?.dataset.play;
  if (!name) return;
  turn++;
  play(name);
});
