// The home. Same shape as the park: `sounds` cuts a word into its spellings, left to right ("spelling:sound" when they differ,
// "-" for a silent letter). `say` uses only this word and the words in js/sight.js. fr = France French, es = Mexican Spanish.
export default {
  id: 'home',
  title: 'the home',
  words: [
    { id: 'chair', en: 'chair', sounds: 'ch air', say: 'I see a chair', fr: 'chaise', es: 'silla' },
    { id: 'bed', en: 'bed', sounds: 'b e d', say: 'I like my bed', fr: 'lit', es: 'cama' },
    { id: 'table', en: 'table', sounds: 't a:ay b le:l', say: 'I see the table', fr: 'table', es: 'mesa' },
    { id: 'door', en: 'door', sounds: 'd oor:or', say: 'We go to the door', fr: 'porte', es: 'puerta' },
    { id: 'window', en: 'window', sounds: 'w i n d ow:oa', say: 'I see the window', fr: 'fenêtre', es: 'ventana' },
    { id: 'couch', en: 'couch', sounds: 'c:k ou:ow ch', say: 'I like the couch', fr: 'canapé', es: 'sillón' },
    { id: 'refrigerator', en: 'refrigerator', sounds: 'r e:i f r i g:j e:uh r a:ay t or:er', say: 'I see the refrigerator', fr: 'frigo', es: 'refrigerador' },
    { id: 'television', en: 'television', sounds: 't e l e:uh v i si:zh o:uh n', say: 'I see the television', fr: 'télévision', es: 'televisión' },
    { id: 'rug', en: 'rug', sounds: 'r u g', say: 'I see a rug', fr: 'tapis', es: 'tapete' },
    { id: 'mom', en: 'mom', sounds: 'm o m', say: 'I see my mom', fr: 'maman', es: 'mamá' },
    { id: 'dad', en: 'dad', sounds: 'd a d', say: 'I see my dad', fr: 'papa', es: 'papá' },
  ],
};
