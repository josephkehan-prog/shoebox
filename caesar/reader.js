// Plays the speeches: the line being read lights up, and the speaker and the crowd in the picture move with it.
const $ = s => document.querySelector(s);
const scene = $('.art.a'), caption = $('#line'), play = $('#play');
const intro = caption.textContent;
const voices = [...document.querySelectorAll('audio')];
const popped = new URLSearchParams(location.search).has('pop');
const still = matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.toggleAttribute('data-pop', popped);
let now = null, last = voices[0];

// What the crowd does on a line; each move ends by itself.
const moods = {
  murmur: { frames: [{}, { transform: 'translateX(-9px) rotate(-5deg)' }, { transform: 'translateX(9px) rotate(5deg)' }, {}], duration: 1100, iterations: 2 },
  recoil: { frames: [{}, { transform: 'translate(-26px, 12px) rotate(-13deg)', offset: .15 }, { transform: 'translate(-22px, 10px) rotate(-11deg)', offset: .7 }, {}], duration: 2600, iterations: 1 },
  cheer: { frames: [{}, { transform: 'translateY(-38px)' }, {}], duration: 520, iterations: 6 },
  rage: { frames: [{}, { transform: 'translate(8px, -30px) rotate(6deg)' }, {}], duration: 440, iterations: 9 },
};

function act(li) {
  if (still.matches) return;
  const lines = [...li.parentElement.querySelectorAll('[data-t]')], n = lines.indexOf(li);
  Object.assign(scene.dataset, { pose: li.dataset.pose, cam: li.dataset.cam, crowd: li.dataset.crowd });
  scene.toggleAttribute('data-fell', lines.slice(0, n + 1).some(l => l.matches('[data-fall]')));
  // The sky reddens as Antony goes on.
  scene.style.setProperty('--heat', scene.dataset.who === 'antony' ? .85 * n / (lines.length - 1) : 0);
  const mood = moods[li.dataset.crowd];
  if (mood) scene.querySelectorAll('.bob').forEach((b, i) => {
    b.animate(mood.frames, { duration: mood.duration, iterations: mood.iterations, delay: i * 5 % 12 * 40, easing: 'ease-in-out' });
  });
}

// Back to the picture at rest.
function rest() {
  for (const k of ['who', 'pose', 'cam', 'crowd', 'fell']) delete scene.dataset[k];
  scene.style.removeProperty('--heat');
}

// The clip's loudness, ten digits a second, moves the speaker's head and arm.
function follow(v) {
  if (still.matches) return;
  const loud = v.dataset.loud, t = v.currentTime * 10, i = Math.floor(t);
  const a = +(loud[i] ?? 0), b = +(loud[i + 1] ?? 0);
  scene.style.setProperty('--loud', v.paused ? 0 : ((a + (b - a) * (t - i)) / 9).toFixed(2));
  if (!v.paused) requestAnimationFrame(() => follow(v));
}

function show(li) {
  if (li === now) return;
  now?.classList.remove('now');
  now = li;
  if (!li) return;
  li.classList.add('now');
  caption.textContent = li.querySelector('.o').textContent;
  act(li);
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
    follow(v);
  };
  v.onpause = () => { if (voices.every(o => o.paused)) play.textContent = 'Play the scene'; };
  v.onended = () => {
    show(null);
    if (voices[i + 1]) { voices[i + 1].currentTime = 0; voices[i + 1].play(); }
    else { caption.textContent = intro; rest(); }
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
