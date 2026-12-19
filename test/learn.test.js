import test from 'node:test';
import assert from 'node:assert/strict';
import { segment, spell, question, grade, pick, today } from '../js/learn.js';

test('a word is cut into spellings, sounds and heart parts', () => {
  assert.deepEqual(segment('th:dh e:uh!'), [{ g: 'th', p: 'dh', heart: false }, { g: 'e', p: 'uh', heart: true }]);
  assert.equal(spell('r u nn:n ing'), 'running');
});

test('a verb is asked by its -ing form, a thing by its name', () => {
  assert.equal(question({ en: 'run', ing: 'r u nn:n ing' }), 'Who is running?');
  assert.equal(question({ en: 'tree' }), 'Where is the tree?');
});

test('a first-try answer moves a word 1, 2, 4, then 7 days away; a miss brings it back today', () => {
  let card;
  const gaps = [];
  for (let n = 0; n < 5; n++) {
    card = grade(card, true, 100);
    gaps.push(card.due - 100);
  }
  assert.deepEqual(gaps, [1, 2, 4, 7, 7]);
  assert.deepEqual(grade(card, false, 100), { box: 0, due: 100 });
});

test('the word due first is asked, and never the same word twice in a row', () => {
  const cards = { a: { box: 2, due: 9 }, b: { box: 1, due: 5 } };
  assert.equal(pick(cards, ['a', 'b', 'c']), 'c');
  assert.equal(pick(cards, ['a', 'b', 'c'], 'c'), 'b');
  assert.equal(pick(cards, ['a'], 'a'), 'a');
});

test('a day starts at local midnight', () => {
  const noon = new Date(2026, 11, 19, 12).getTime(), late = new Date(2026, 11, 19, 23, 59).getTime();
  assert.equal(today(noon), today(late));
  assert.equal(today(late) + 1, today(new Date(2026, 11, 20, 0, 1).getTime()));
});
