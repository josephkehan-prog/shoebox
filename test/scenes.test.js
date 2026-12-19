import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { segment, spell } from '../js/learn.js';
import { sight, sounds } from '../js/sight.js';
import { scenes } from '../js/scenes.js';

const root = new URL('../', import.meta.url);
const clip = name => assert.ok(statSync(new URL(`audio/${name}.m4a`, root)).size > 1000, name);
const known = (spec, where) => {
  for (const { p } of segment(spec)) assert.ok(p === '-' || p in sounds, `${where}: no sound "${p}" in js/sight.js`);
};

test('every sight word is cut into known sounds and has a clip', () => {
  for (const [w, spec] of Object.entries(sight)) {
    assert.equal(spell(spec), w);
    known(spec, w);
    clip(`en/w-${w}`);
  }
});

test('the list of recorded sounds matches the files', () => {
  const listed = JSON.parse(readFileSync(new URL('audio/sounds/index.json', root), 'utf8'));
  const files = readdirSync(new URL('audio/sounds/', root)).filter(f => f.endsWith('.m4a')).map(f => f.slice(0, -4));
  assert.deepEqual(listed.toSorted(), files.toSorted());
  for (const id of listed) assert.ok(id in sounds, id);
});

test('the next-box order names every scene folder', () => {
  assert.deepEqual(scenes.toSorted(), readdirSync(new URL('scenes/', root)).toSorted());
});

const owner = new Map();
for (const dir of readdirSync(new URL('scenes/', root))) {
  const { default: scene } = await import(new URL(`scenes/${dir}/words.js`, root));
  const svg = readFileSync(new URL(`scenes/${dir}/scene.svg`, root), 'utf8');
  const css = readFileSync(new URL(`scenes/${dir}/motion.css`, root), 'utf8');

  test(`${dir}: the scene and the word list match one to one`, () => {
    assert.equal(scene.id, dir);
    const drawn = [...svg.matchAll(/data-word="([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(drawn.toSorted(), scene.words.map(w => w.id).toSorted());
  });

  test(`${dir}: every word has a motion and three languages`, () => {
    for (const w of scene.words) {
      assert.ok(css.includes(`[data-word=${w.id}].go`), `${w.id} has no motion`);
      for (const l of ['en', 'fr', 'es']) assert.ok(w[l]?.trim(), `${w.id} has no ${l}`);
    }
  });

  test(`clips for ${dir}: every clip the app can play exists and holds sound`, () => {
    for (const w of scene.words) {
      for (const c of [`en/${w.id}`, `en/q-${w.id}`, `en/s-${w.id}`, `fr/${w.id}`, `es/${w.id}`]) clip(c);
      if (w.ing) clip(`en/${w.id}-ing`);
    }
  });

  // Clips are filed by word id alone, so two scenes cannot share one.
  test(`${dir}: no word id is used by another scene`, () => {
    for (const w of scene.words) {
      assert.ok(!owner.has(w.id) || owner.get(w.id) === dir, `${w.id} is in ${owner.get(w.id)} too`);
      owner.set(w.id, dir);
    }
  });

  test(`${dir}: every word is cut into known sounds that spell it`, () => {
    for (const w of scene.words) {
      assert.equal(spell(w.sounds), w.en);
      known(w.sounds, w.id);
      if (w.ing) known(w.ing, w.id);
    }
  });

  // A child must not meet print the app cannot explain: a sentence holds only its own word and the sight words.
  test(`${dir}: every sentence uses only its word and the sight words`, () => {
    for (const w of scene.words) {
      const rest = w.say.split(' ').filter(t => t !== w.en);
      assert.equal(rest.length, w.say.split(' ').length - 1, `"${w.say}" must hold "${w.en}" once`);
      for (const t of rest) assert.ok(t.toLowerCase() in sight, `"${t}" in "${w.say}" is not a sight word`);
    }
  });
}
