// The parts with no DOM: how a word is cut into sounds, and when a word comes back.

// "th:dh e:uh!" -> [{ g: 'th', p: 'dh', heart: false }, { g: 'e', p: 'uh', heart: true }]
export const segment = spec => spec.split(' ').map(part => {
  const heart = part.endsWith('!');
  const [g, p = g] = (heart ? part.slice(0, -1) : part).split(':');
  return { g, p, heart };
});

export const spell = spec => segment(spec).map(c => c.g).join('');

export const question = w => (w.ing ? `Who is ${spell(w.ing)}?` : `Where is the ${w.en}?`);

// Days until a word comes back after a first-try answer, by box. A miss sends it back to the start.
const GAPS = [1, 2, 4, 7];

// The device's own calendar day, so a word does not come back early in the evening.
export const today = (ms = Date.now()) => Math.floor((ms - new Date(ms).getTimezoneOffset() * 6e4) / 864e5);

export function grade(card = { box: 0, due: 0 }, right, day) {
  const box = right ? Math.min(card.box + 1, GAPS.length) : 0;
  return { box, due: right ? day + GAPS[box - 1] : day };
}

// The word due first; never the same word twice in a row when there is another.
export function pick(cards, ids, last) {
  const pool = ids.length > 1 ? ids.filter(id => id !== last) : ids;
  const of = id => cards[id] ?? { box: 0, due: 0 };
  return [...pool].sort((a, b) => of(a).due - of(b).due || of(a).box - of(b).box)[0];
}
