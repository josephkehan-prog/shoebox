import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { park, langs } from '../js/words.js';

const root = new URL('../', import.meta.url);
const svg = readFileSync(new URL('scenes/park.svg', root), 'utf8');

test('the scene and the word list match one to one', () => {
  const drawn = [...svg.matchAll(/data-word="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(drawn.toSorted(), park.map(w => w.id).toSorted());
});

test('every word has text in English, French and Spanish', () => {
  for (const w of park) for (const l of ['en', 'fr', 'es']) assert.ok(w[l]?.trim(), `${w.id} has no ${l}`);
});

test('every clip the app can play exists and holds sound', () => {
  const clips = Object.keys(langs).map(l => `ui/${l}`);
  for (const w of park) {
    clips.push(`en/${w.id}`, `en/q-${w.id}`, `fr/${w.id}`, `es/${w.id}`);
    if (w.ing) clips.push(`en/${w.id}-ing`);
  }
  for (const c of clips) assert.ok(statSync(new URL(`audio/${c}.m4a`, root)).size > 1000, c);
});
