import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

const at = f => new URL(`../caesar/${f}`, import.meta.url);
const flat = s => s.replace(/\s+/g, ' ').trim();

const pages = [
  ['1-1.html', '1.1'], ['1-2.html', '1.2'], ['1-3.html', '1.3'], ['2-1.html', '2.1'], ['2-2.html', '2.2'], ['2-3.html', '2.3'],
  ['3-1.html', '3.1'], ['3-2.html', '3.2'], ['4-1.html', '4.1-4.2'], ['4-3.html', '4.3'], ['5-1.html', '5.1-5.3'], ['5-5.html', '5.4-5.5'],
];

test('Caesar: the contents page and the before and next links follow the play', () => {
  const links = (f, re) => [...readFileSync(at(f), 'utf8').matchAll(re)].map(m => m[1]);
  assert.deepEqual(links('index.html', /<li><a href="([^"]+)"/g), pages.map(p => p[0]));
  pages.forEach(([p], i) => {
    assert.deepEqual(links(p, /href="([^"]+)" rel="prev"/g), i ? [pages[i - 1][0]] : []);
    assert.deepEqual(links(p, /href="([^"]+)" rel="next"/g), i < pages.length - 1 ? [pages[i + 1][0]] : []);
  });
});

for (const [page, scene] of pages) {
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
