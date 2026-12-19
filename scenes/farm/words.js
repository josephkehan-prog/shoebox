// The farm. `sounds` cuts a word into its spellings, left to right: "spelling:sound" when they differ,
// "-" for a silent letter, "!" for a part to learn by heart. `say` uses only this word and the words in js/sight.js.
// fr = France French, es = Mexican Spanish. The nine animal parts (tail to feathers) are cutouts of their own on one animal.
export default {
  id: 'farm',
  title: 'the farm',
  words: [
    { id: 'cow', en: 'cow', sounds: 'c:k ow', say: 'I see a cow', fr: 'vache', es: 'vaca' },
    { id: 'dog', en: 'dog', sounds: 'd o:aw g', say: 'I see the dog', fr: 'chien', es: 'perro' },
    { id: 'cat', en: 'cat', sounds: 'c:k a t', say: 'I see the cat', fr: 'chat', es: 'gato' },
    { id: 'rabbit', en: 'rabbit', sounds: 'r a bb:b i t', say: 'I see a rabbit', fr: 'lapin', es: 'conejo' },
    { id: 'tail', en: 'tail', sounds: 't ai:ay l', say: 'I see the tail', fr: 'queue', es: 'cola' },
    { id: 'ears', en: 'ears', sounds: 'ear s:z', say: 'I see the ears', fr: 'oreilles', es: 'orejas' },
    { id: 'whiskers', en: 'whiskers', sounds: 'wh:w i s k er s:z', say: 'I see the whiskers', fr: 'moustaches', es: 'bigotes' },
    { id: 'paw', en: 'paw', sounds: 'p aw', say: 'I see the paw', fr: 'patte', es: 'pata' },
    { id: 'nose', en: 'nose', sounds: 'n o:oa s:z e:-', say: 'I see the nose', fr: 'nez', es: 'nariz' },
    { id: 'fur', en: 'fur', sounds: 'f ur:er', say: 'I like the fur', fr: 'fourrure', es: 'pelaje' },
    { id: 'collar', en: 'collar', sounds: 'c:k o ll:l ar:er', say: 'I see the collar', fr: 'collier', es: 'collar' },
    { id: 'wings', en: 'wings', sounds: 'w i ng s:z', say: 'I see the wings', fr: 'ailes', es: 'alas' },
    { id: 'feathers', en: 'feathers', sounds: 'f ea:e th:dh er s:z', say: 'I like the feathers', fr: 'plumes', es: 'plumas' },
    { id: 'pig', en: 'pig', sounds: 'p i g', say: 'I see the pig', fr: 'cochon', es: 'cerdo' },
    { id: 'duck', en: 'duck', sounds: 'd u ck:k', say: 'I see the duck', fr: 'canard', es: 'pato' },
    { id: 'horse', en: 'horse', sounds: 'h or s e:-', say: 'I see a horse', fr: 'cheval', es: 'caballo' },
    { id: 'chicken', en: 'chicken', sounds: 'ch i ck:k e:uh n', say: 'I see a chicken', fr: 'poule', es: 'pollo' },
    { id: 'skunk', en: 'skunk', sounds: 's k u n:ng k', say: 'I see a skunk', fr: 'mouffette', es: 'zorrillo' },
    { id: 'farmer', en: 'farmer', sounds: 'f ar m er', say: 'I like the farmer', fr: 'fermier', es: 'granjero' },
    { id: 'barn', en: 'barn', sounds: 'b ar n', say: 'We go to the barn', fr: 'grange', es: 'granero' },
  ],
};
