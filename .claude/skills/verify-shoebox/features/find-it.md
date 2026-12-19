# Find it

## Sub-features

A voice asks for a word the child has touched, the one due first. A wrong touch wiggles the right cutout and repeats the question. A right touch plays the word, then asks the next one. A first-try answer moves the word a box up. No score.

## How to get to it (user POV)

Touch the magnifier tag on the right wall. Touch it again to stop.

## Driving it with agent-browser

After `localStorage.clear()` no word is met, so the first question is "Where is the park?". `agent-browser click '#find'`; `#strip p` holds the question and `#find` has `aria-pressed="true"`. Click `[data-word="tree"]`: `[data-word="park"]` gets class `hint`. Click `[data-word="park"]`: `localStorage.find` holds `{"park":{"box":0,...}}` (a miss came first).

## Gotchas

- Touches are ignored while the answer plays.
- Find it and Read it cannot be on together; one tag turns the other off.
