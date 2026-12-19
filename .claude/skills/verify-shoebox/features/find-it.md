# Find it

## Sub-features

A voice asks for the word heard longest ago. A wrong touch wiggles the right cutout and repeats the question. A right touch plays the word, then asks the next one. No score.

## How to get to it (user POV)

Touch the magnifier tag on the right wall. Touch it again to stop.

## Driving it with agent-browser

After `localStorage.clear()` the first question is "Where is the park?". `agent-browser click '#find'`; `#strip b` holds the question and `#find` has `aria-pressed="true"`. Click `[data-word="tree"]`: `[data-word="park"]` gets class `hint`. Click `[data-word="park"]`, wait 3.6 s: the strip asks "Where is the playground?".

## Gotchas

- Touches are ignored while the answer plays.
