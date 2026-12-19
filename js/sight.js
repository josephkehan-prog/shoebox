// High-frequency words for the strip sentences, cut the same way as scene words.
// Only the part that breaks the letter-sound rules gets "!" (Miles, Rubin & Gonzalez-Frey 2018); the rest is read by its sounds.
export const sight = {
  i: 'i:ie',
  we: 'w e:ee',
  go: 'g o:oa',
  to: 't o:oo!',
  the: 'th:dh e:uh!',
  see: 's ee',
  a: 'a:uh!',
  an: 'a n',
  can: 'c:k a n',
  my: 'm y:ie',
  like: 'l i:ie k e:-',
};

// Vowel sounds get yellow paper on the strip, consonant sounds blue.
export const vowels = new Set([
  'a', 'e', 'i', 'o', 'u', 'ay', 'ee', 'ie', 'oa', 'oo', 'uu', 'yoo',
  'ar', 'or', 'aw', 'er', 'air', 'ear', 'ow', 'oi', 'uh', 'ing',
]);

// Every sound a word here or in a scene can name, with a key word for the person who records audio/sounds/<id>.m4a.
export const sounds = {
  b: 'bat', d: 'dog', f: 'fan', g: 'go', h: 'hat', j: 'jam', k: 'kit', l: 'leg', m: 'map', n: 'net',
  p: 'pan', r: 'run', s: 'sun', t: 'tap', v: 'van', w: 'wet', y: 'yes', z: 'zip',
  sh: 'ship', ch: 'chip', th: 'thin', dh: 'this', ng: 'ring', zh: 'television', ks: 'box', kw: 'queen',
  a: 'apple', e: 'egg', i: 'in', o: 'on', u: 'up',
  ay: 'day', ee: 'see', ie: 'tie', oa: 'go', oo: 'zoo', uu: 'book', yoo: 'cube',
  ar: 'car', or: 'horse', aw: 'saw', er: 'her', air: 'chair', ear: 'ear', ow: 'cow', oi: 'coin',
  uh: 'the', ing: 'sing',
};
