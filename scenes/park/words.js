// The park. `sounds` cuts a word into its spellings, left to right: "spelling:sound" when they differ,
// "-" for a silent letter, "!" for a part to learn by heart. `ing` marks a verb and holds the -ing form the same way.
// `say` uses only this word and the words in js/sight.js. fr = France French, es = Mexican Spanish.
export default {
  id: 'park',
  title: 'the park',
  words: [
    { id: 'park', en: 'park', sounds: 'p ar k', say: 'We go to the park', fr: 'parc', es: 'parque' },
    { id: 'playground', en: 'playground', sounds: 'p l ay g r ou:ow n d', say: 'We go to the playground', fr: 'aire de jeux', es: 'área de juegos' },
    { id: 'slide', en: 'slide', sounds: 's l i:ie d e:-', say: 'I see the slide', fr: 'toboggan', es: 'resbaladilla' },
    { id: 'swing', en: 'swing', sounds: 's w i ng', say: 'I see the swing', fr: 'balançoire', es: 'columpio' },
    { id: 'tree', en: 'tree', sounds: 't r ee', say: 'I see a tree', fr: 'arbre', es: 'árbol' },
    { id: 'grass', en: 'grass', sounds: 'g r a ss:s', say: 'I see the grass', fr: 'herbe', es: 'pasto' },
    { id: 'flower', en: 'flower', sounds: 'f l ow er', say: 'I see a flower', fr: 'fleur', es: 'flor' },
    { id: 'play', en: 'play', sounds: 'p l ay', ing: 'p l ay ing', say: 'I can play', fr: 'jouer', es: 'jugar' },
    { id: 'hide', en: 'hide', sounds: 'h i:ie d e:-', ing: 'h i:ie d ing', say: 'I can hide', fr: 'se cacher', es: 'esconderse' },
    { id: 'run', en: 'run', sounds: 'r u n', ing: 'r u nn:n ing', say: 'I can run', fr: 'courir', es: 'correr' },
    { id: 'jump', en: 'jump', sounds: 'j u m p', ing: 'j u m p ing', say: 'I can jump', fr: 'sauter', es: 'saltar' },
    { id: 'walk', en: 'walk', sounds: 'w al:aw k', ing: 'w al:aw k ing', say: 'I can walk', fr: 'marcher', es: 'caminar' },
    { id: 'swim', en: 'swim', sounds: 's w i m', ing: 's w i mm:m ing', say: 'I can swim', fr: 'nager', es: 'nadar' },
    { id: 'dance', en: 'dance', sounds: 'd a n ce:s', ing: 'd a n c:s ing', say: 'I can dance', fr: 'danser', es: 'bailar' },
  ],
};
