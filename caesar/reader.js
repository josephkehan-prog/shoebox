// Plays the speeches: the line being read lights up, and the speaker and the crowd in the picture move with it.
const $ = s => document.querySelector(s);
const scene = $('.art.a'), caption = $('#line'), play = $('#play');
const intro = caption.textContent;
const voices = [...document.querySelectorAll('audio')];
const popped = new URLSearchParams(location.search).has('pop');
const still = matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.toggleAttribute('data-pop', popped);
let now = null, last = voices[0];

function show(li) {
  if (li === now) return;
  now?.classList.remove('now');
  now = li;
  if (!li) return;
  li.classList.add('now');
  caption.textContent = li.querySelector('.o').textContent;
  if (!still.matches) scene.dataset.pose = li.dataset.pose;
  // The crowd answers the lines that carry the theme.
  if (li.matches('.key') && !still.matches) scene.querySelectorAll('.bob').forEach((b, i) => {
    b.animate([{ transform: 'none' }, { transform: 'translateY(-14px)' }, { transform: 'none' }], { duration: 480, delay: i % 5 * 70, iterations: 3 });
  });
  if (popped) li.scrollIntoView({ block: 'center', behavior: still.matches ? 'auto' : 'smooth' });
}

voices.forEach((v, i) => {
  const lines = [...v.closest('section').querySelectorAll('[data-t]')];
  const sync = () => { if (!v.paused) show(lines.findLast(l => l.dataset.t <= v.currentTime) ?? lines[0]); };
  v.ontimeupdate = v.onseeked = sync;
  v.onplay = () => {
    for (const o of voices) if (o !== v) o.pause();
    const who = v.closest('section').id;
    last = v;
    scene.classList.remove('go');
    // Antony's first words: Brutus walks off.
    if (who === 'antony' && v.currentTime < 1) { scene.getBoundingClientRect(); scene.classList.add('go'); }
    scene.dataset.who = who;
    play.textContent = 'Pause';
    sync();
  };
  v.onpause = () => { if (voices.every(o => o.paused)) play.textContent = 'Play the scene'; };
  v.onended = () => {
    show(null);
    if (voices[i + 1]) { voices[i + 1].currentTime = 0; voices[i + 1].play(); }
    else { caption.textContent = intro; delete scene.dataset.pose; }
  };
});

play.onclick = () => {
  const on = voices.find(v => !v.paused);
  if (on) on.pause();
  else (last.ended ? voices[0] : last).play();
};

$('#pop').onclick = () => {
  for (const v of voices) v.pause();
  const url = `${location.pathname}?pop`;
  if (!open(url, 'caesar-reader', 'popup,width=480,height=820')) location.href = url;   // a blocked pop-up opens here
};
