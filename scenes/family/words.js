// The family. `sounds` cuts a word into its spellings, left to right: "spelling:sound" when they differ,
// "-" for a silent letter, "!" for a part to learn by heart. `say` uses only this word and the words in js/sight.js.
// fr = France French, es = Mexican Spanish. "mom" and "dad" are taught in another scene; "sofa" here, "couch" elsewhere.
export default {
  id: 'family',
  title: 'the family',
  words: [
    { id: 'mother', en: 'mother', sounds: 'm o:u! th:dh er', say: 'I see my mother', fr: 'mère', es: 'madre' },
    { id: 'father', en: 'father', sounds: 'f a:o! th:dh er', say: 'I see my father', fr: 'père', es: 'padre' },
    { id: 'brother', en: 'brother', sounds: 'b r o:u! th:dh er', say: 'I see my brother', fr: 'frère', es: 'hermano' },
    { id: 'sister', en: 'sister', sounds: 's i s t er', say: 'I see my sister', fr: 'sœur', es: 'hermana' },
    { id: 'grandma', en: 'grandma', sounds: 'g r a n d:- m a:o!', say: 'I see my grandma', fr: 'mamie', es: 'abuela' },
    { id: 'grandpa', en: 'grandpa', sounds: 'g r a n d:- p a:o!', say: 'I see my grandpa', fr: 'papi', es: 'abuelo' },
    { id: 'aunt', en: 'aunt', sounds: 'au:a! n t', say: 'I see an aunt', fr: 'tante', es: 'tía' },
    { id: 'uncle', en: 'uncle', sounds: 'u n:ng c:k l e:-', say: 'I see an uncle', fr: 'oncle', es: 'tío' },
    { id: 'cousin', en: 'cousin', sounds: 'c:k ou:u! s:z i:uh n', say: 'I see my cousin', fr: 'cousin', es: 'primo' },
    { id: 'sofa', en: 'sofa', sounds: 's o:oa f a:uh', say: 'I see a sofa', fr: 'canapé', es: 'sofá' },
  ],
};
