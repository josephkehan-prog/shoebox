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
  can: 'c:k a n',
};

// Vowel sounds get yellow paper on the strip, consonant sounds blue.
export const vowels = new Set(['a', 'i', 'u', 'ay', 'ee', 'ie', 'oa', 'oo', 'ar', 'aw', 'er', 'ow', 'uh', 'ing']);

// Every sound a word here or in a scene can name, with a key word for the person who records audio/sounds/<id>.m4a.
export const sounds = {
  a: 'apple', d: 'dog', f: 'fan', g: 'go', h: 'hat', i: 'in', j: 'jam', k: 'kit', l: 'leg', m: 'map',
  n: 'net', p: 'pan', r: 'run', s: 'sun', t: 'tap', u: 'up', w: 'wet',
  dh: 'this', ng: 'ring', ing: 'sing',
  ay: 'day', ee: 'see', ie: 'tie', oa: 'go', oo: 'zoo', ar: 'car', aw: 'saw', er: 'her', ow: 'cow', uh: 'the',
};
