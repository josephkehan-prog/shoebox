// The school. `sounds` cuts a word into its spellings, left to right: "spelling:sound" when they differ,
// "-" for a silent letter, "!" for a part to learn by heart. `ing` marks a verb and holds the -ing form the same way.
// `say` uses only this word and the words in js/sight.js. fr = France French, es = Mexican Spanish.
export default {
  id: 'school',
  title: 'the school',
  words: [
    { id: 'teacher', en: 'teacher', sounds: 't ea:ee ch er', say: 'I see the teacher', fr: 'maîtresse', es: 'maestra' },
    { id: 'class', en: 'class', sounds: 'c:k l a ss:s', say: 'I see the class', fr: 'classe', es: 'clase' },
    { id: 'classroom', en: 'classroom', sounds: 'c:k l a ss:s r oo m', say: 'We go to the classroom', fr: 'salle de classe', es: 'salón de clases' },
    { id: 'read', en: 'read', sounds: 'r ea:ee d', ing: 'r ea:ee d ing', say: 'I can read', fr: 'lire', es: 'leer' },
    { id: 'write', en: 'write', sounds: 'w:- r i:ie t e:-', ing: 'w:- r i:ie t ing', say: 'I can write', fr: 'écrire', es: 'escribir' },
    { id: 'paper', en: 'paper', sounds: 'p a:ay p er', say: 'I see the paper', fr: 'papier', es: 'papel' },
    { id: 'book', en: 'book', sounds: 'b oo:uu k', say: 'I like my book', fr: 'livre', es: 'libro' },
    { id: 'math', en: 'math', sounds: 'm a th', say: 'I like math', fr: 'maths', es: 'matemáticas' },
    { id: 'pencil', en: 'pencil', sounds: 'p e n c:s i:uh l', say: 'I see my pencil', fr: 'crayon à papier', es: 'lápiz' },
    { id: 'desk', en: 'desk', sounds: 'd e s k', say: 'I go to my desk', fr: 'pupitre', es: 'pupitre' },
    { id: 'chart', en: 'chart', sounds: 'ch ar t', say: 'We see the chart', fr: 'graphique', es: 'gráfica' },
    { id: 'board', en: 'board', sounds: 'b oar:or d', say: 'We see the board', fr: 'tableau', es: 'pizarrón' },
    { id: 'backpack', en: 'backpack', sounds: 'b a ck:k p a ck:k', say: 'I like my backpack', fr: 'sac à dos', es: 'mochila' },
    { id: 'folder', en: 'folder', sounds: 'f o:oa l d er', say: 'I see my folder', fr: 'chemise', es: 'carpeta' },
    { id: 'clock', en: 'clock', sounds: 'c:k l o ck:k', say: 'I see the clock', fr: 'horloge', es: 'reloj' },
    { id: 'marker', en: 'marker', sounds: 'm ar k er', say: 'I see a marker', fr: 'feutre', es: 'plumón' },
    { id: 'crayon', en: 'crayon', sounds: 'c:k r ay o n', say: 'I like my crayon', fr: 'crayon de cire', es: 'crayón' },
    { id: 'friend', en: 'friend', sounds: 'f r ie:e! n d', say: 'I like my friend', fr: 'ami', es: 'amigo' },
  ],
};
