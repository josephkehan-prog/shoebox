// The toys. `sounds` cuts a word into its spellings, left to right: "spelling:sound" when they differ,
// "-" for a silent letter, "!" for a part to learn by heart. `say` uses only this word and the words in js/sight.js.
// fr = France French, es = Mexican Spanish.
export default {
  id: 'toys',
  title: 'the toys',
  words: [
    { id: 'car', en: 'car', sounds: 'c:k ar', say: 'I see a car', fr: 'voiture', es: 'carro' },
    { id: 'boat', en: 'boat', sounds: 'b oa t', say: 'I see a boat', fr: 'bateau', es: 'barco' },
    { id: 'plane', en: 'plane', sounds: 'p l a:ay n e:-', say: 'I see a plane', fr: 'avion', es: 'avión' },
    { id: 'doll', en: 'doll', sounds: 'd o ll:l', say: 'I see a doll', fr: 'poupée', es: 'muñeca' },
    { id: 'bear', en: 'bear', sounds: 'b ear:air!', say: 'I see a bear', fr: 'ours en peluche', es: 'oso de peluche' },
    { id: 'toy', en: 'toy', sounds: 't oy:oi', say: 'I see a toy', fr: 'jouet', es: 'juguete' },
    { id: 'ball', en: 'ball', sounds: 'b a:aw ll:l', say: 'I see a ball', fr: 'ballon', es: 'pelota' },
    { id: 'blocks', en: 'blocks', sounds: 'b l o ck:k s', say: 'I see the blocks', fr: 'cubes', es: 'bloques' },
  ],
};
