import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

const read = f => readFileSync(new URL(`../caesar/${f}`, import.meta.url), 'utf8');
const flat = s => s.replace(/\s+/g, ' ').trim();

test('Caesar 3.2: every original line is in the play, and its clips exist', () => {
  const page = read('index.html'), play = flat(read('text/3.2.txt'));
  const lines = [...page.matchAll(/class="o">([^<]*)</g)].map(m => flat(m[1]));
  assert.ok(lines.length > 0);
  for (const l of lines) assert.ok(play.includes(l), l);
  for (const [, src] of page.matchAll(/src="(audio\/[^"]+)"/g)) assert.ok(statSync(new URL(`../caesar/${src}`, import.meta.url)).size > 1000, src);
});
