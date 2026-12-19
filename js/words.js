// One scene's vocabulary. `ing` marks a verb. fr = France French, es = Mexican Spanish.
export const park = [
  { id: 'park', en: 'park', fr: 'parc', es: 'parque' },
  { id: 'playground', en: 'playground', fr: 'aire de jeux', es: 'área de juegos' },
  { id: 'slide', en: 'slide', fr: 'toboggan', es: 'resbaladilla' },
  { id: 'swing', en: 'swing', fr: 'balançoire', es: 'columpio' },
  { id: 'tree', en: 'tree', fr: 'arbre', es: 'árbol' },
  { id: 'grass', en: 'grass', fr: 'herbe', es: 'pasto' },
  { id: 'flower', en: 'flower', fr: 'fleur', es: 'flor' },
  { id: 'play', en: 'play', ing: 'playing', fr: 'jouer', es: 'jugar' },
  { id: 'hide', en: 'hide', ing: 'hiding', fr: 'se cacher', es: 'esconderse' },
  { id: 'run', en: 'run', ing: 'running', fr: 'courir', es: 'correr' },
  { id: 'jump', en: 'jump', ing: 'jumping', fr: 'sauter', es: 'saltar' },
  { id: 'walk', en: 'walk', ing: 'walking', fr: 'marcher', es: 'caminar' },
  { id: 'swim', en: 'swim', ing: 'swimming', fr: 'nager', es: 'nadar' },
  { id: 'dance', en: 'dance', ing: 'dancing', fr: 'danser', es: 'bailar' },
];

export const question = w => (w.ing ? `Who is ${w.ing}?` : `Where is the ${w.en}?`);

export const langs = { en: 'English', fr: 'Français', es: 'Español' };
