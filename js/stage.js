// Loads one scene pack and turns its cutouts into buttons.
// The scene file sets place, colours and hair; every child is the same jointed paper puppet built here.
const LEG = '<path class="pants" d="M-10 0 9 -1 9 62 -9 63Z"/><path class="shoe" d="M-10 61 9 60 20 70 19 79 -10 78Z"/>';
const ARM = '<path class="skin" d="M-7 0 7 1 6 60 -6 59Z"/><path class="shirt" d="M-8 -3 8 -2 8 24 -8 23Z"/>';
const CAP = '<path class="hair" d="M-33 -190 -30 -209 -15 -223 5 -225 23 -216 33 -196 24 -201 8 -207 -12 -205 -26 -197Z"/>';
const HAIR = [
  CAP,
  `${CAP}<circle class="hair" cx="-35" cy="-213" r="15"/><circle class="hair" cx="36" cy="-212" r="15"/>`,
  `${CAP}<path class="hair" d="M-33 -194 -38 -150 -25 -147 -26 -197Z"/><path class="hair" d="M33 -196 39 -151 26 -148 25 -200Z"/>`,
];
const BRADS = [[-24, -146], [24, -146], [-14, -76], [14, -76]]
  .map(([x, y]) => `<circle class="brad" cx="${x}" cy="${y}" r="4.6"/>`).join('');
// The outer group places the limb; the inner one turns, because a CSS transform replaces an SVG transform attribute.
const limb = (cls, x, y, flip, shape) =>
  `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}"><g class="limb ${cls}">${shape}</g></g>`;
const puppet = hair => `
  ${limb('leg l', -14, -76, true, LEG)}${limb('leg r', 14, -76, false, LEG)}
  ${limb('arm l', -24, -146, true, ARM)}
  <path class="shirt" d="M-28 -153 27 -155 31 -70 -30 -68Z"/>
  ${limb('arm r', 24, -146, false, ARM)}
  <path class="skin" d="M-8 -150 8 -150 7 -163 -7 -163Z"/>
  <polygon class="skin" points="31,-189 24,-167 11,-158 -5,-156 -23,-166 -31,-179 -31,-196 -22,-211 -8,-219 16,-215 24,-209"/>
  ${HAIR[hair]}
  <circle class="ink" cx="-11" cy="-189" r="3.4"/><circle class="ink" cx="11" cy="-190" r="3.4"/>
  <path class="smile" d="M-9 -176Q0 -167 10 -177"/>${BRADS}`;

export async function mount(host, scene, onTouch) {
  // The scene's poses must apply before a cutout is measured for its focus ring.
  const css = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: `scenes/${scene.id}/motion.css` });
  const styled = new Promise(done => { css.onload = css.onerror = done; });
  document.head.append(css);
  host.innerHTML = await (await fetch(`scenes/${scene.id}/scene.svg`)).text();
  await styled;

  for (const kid of host.querySelectorAll('.kid')) {
    const free = 'free' in kid.dataset, travel = +kid.dataset.travel || 0;
    kid.style.setProperty('--travel', `${travel}px`);
    // A puppet on a stick shows only above its slot in the floor; a free one has no stick.
    kid.insertAdjacentHTML('afterbegin', free
      ? `<g class="move"><g class="paper" filter="url(#paper)">${puppet(kid.dataset.hair)}</g></g>`
      : `<rect class="slot" x="-30" y="5" width="${travel + 60}" height="9" rx="4.5"/><g clip-path="url(#slot)"><g class="move"><rect class="stick" x="-9" y="-64" width="18" rx="8"/><g class="paper" filter="url(#paper)">${puppet(kid.dataset.hair)}</g></g></g>`);
  }
  const cutouts = {};
  for (const w of scene.words) {
    const el = host.querySelector(`[data-word="${w.id}"]`);
    cutouts[w.id] = el;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', w.en);
    el.tabIndex = 0;
    // The focus ring is measured once at rest, so it does not grow with a moving puppet or falling leaves.
    const { x, y, width, height } = (el.querySelector('.paper') ?? el.querySelector('.move')).getBBox();
    const ring = `<rect class="ring" x="${x - 12}" y="${y - 12}" width="${width + 24}" height="${height + 24}" rx="10"/>`;
    el.insertAdjacentHTML('beforeend', ring + ring);
  }

  const touch = e => {
    const id = e.target.closest('[data-word]')?.dataset.word;
    if (!id || (e.type === 'keydown' && (e.target.dataset.word !== id || (e.key !== 'Enter' && e.key !== ' ')))) return;
    e.preventDefault();
    host.querySelector('#hint')?.remove();
    onTouch(id);
  };
  host.addEventListener('click', touch);
  host.addEventListener('keydown', touch);

  // Starts the motion that the stylesheet ties to `cls`, and takes the class off when every animation has ended.
  return function move(id, cls) {
    const el = cutouts[id];
    el.classList.remove('go', 'hint');
    el.getBoundingClientRect();    // flush, so a second touch starts the motion again
    el.classList.add(cls);
    Promise.all(el.getAnimations({ subtree: true }).map(a => a.finished))
      .then(() => el.classList.remove(cls), () => {});
  };
}
