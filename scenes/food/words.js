// The food. `sounds` cuts a word into its spellings, left to right: "spelling:sound" when they differ,
// "-" for a silent letter, "!" for a part to learn by heart. fr = France French, es = Mexican Spanish.
export default {
  id: 'food',
  title: 'the food',
  words: [
    { id: 'apple', en: 'apple', sounds: 'a pp:p l e:-', say: 'I see an apple', fr: 'pomme', es: 'manzana' },
    { id: 'banana', en: 'banana', sounds: 'b a:uh n a n a:uh', say: 'I see a banana', fr: 'banane', es: 'plátano' },
    { id: 'orange', en: 'orange', sounds: 'or a:i n ge:j', say: 'I see an orange', fr: 'orange', es: 'naranja' },
    { id: 'milk', en: 'milk', sounds: 'm i l k', say: 'I like milk', fr: 'lait', es: 'leche' },
    { id: 'tomato', en: 'tomato', sounds: 't o:uh m a:ay t o:oa', say: 'I see the tomato', fr: 'tomate', es: 'jitomate' },
    { id: 'carrot', en: 'carrot', sounds: 'c:k a rr:r o:uh t', say: 'I see the carrot', fr: 'carotte', es: 'zanahoria' },
    { id: 'water', en: 'water', sounds: 'w a:aw t er', say: 'I see the water', fr: 'eau', es: 'agua' },
    { id: 'juice', en: 'juice', sounds: 'j ui:oo ce:s', say: 'I like juice', fr: 'jus', es: 'jugo' },
    { id: 'cheese', en: 'cheese', sounds: 'ch ee se:z', say: 'I like cheese', fr: 'fromage', es: 'queso' },
    { id: 'pizza', en: 'pizza', sounds: 'p i:ee z:t z:s a:uh', say: 'We like pizza', fr: 'pizza', es: 'pizza' },
    { id: 'salad', en: 'salad', sounds: 's a l a:uh d', say: 'I see a salad', fr: 'salade', es: 'ensalada' },
    { id: 'cookie', en: 'cookie', sounds: 'c:k oo:uu k ie:ee', say: 'I like my cookie', fr: 'cookie', es: 'galleta' },
    { id: 'sandwich', en: 'sandwich', sounds: 's a n d:- w i ch', say: 'I see a sandwich', fr: 'sandwich', es: 'sándwich' },
  ],
};
