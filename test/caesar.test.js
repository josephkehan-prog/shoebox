import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

const at = f => new URL(`../caesar/${f}`, import.meta.url);
const flat = s => s.replace(/\s+/g, ' ').trim();

for (const [page, scene] of [['3-1.html', '3.1'], ['index.html', '3.2']]) {
  const html = readFileSync(at(page), 'utf8');

  test(`Caesar ${scene}: every original line is in the play, and its clips exist`, () => {
    const play = flat(readFileSync(at(`text/${scene}.txt`), 'utf8'));
    const lines = [...html.matchAll(/class="o">([^<]*)</g)].map(m => flat(m[1]));
    assert.ok(lines.length > 0);
    for (const l of lines) assert.ok(play.includes(l), l);
    for (const [, src] of html.matchAll(/src="(audio\/[^"]+)"/g)) assert.ok(statSync(at(src)).size > 1000, src);
  });

  test(`Caesar ${scene}: line times go up within each speech`, () => {
    for (const [part] of html.matchAll(/<section id=[\s\S]*?<\/section>/g)) {
      const times = [...part.matchAll(/data-t="([\d.]+)"/g)].map(m => +m[1]);
      assert.ok(times.length > 0);
      assert.deepEqual(times, times.toSorted((a, b) => a - b));
    }
  });
}
