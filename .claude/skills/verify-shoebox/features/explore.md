# Touch a word

## Sub-features

14 cutouts. Nouns speak one clip. Verbs speak the base form, then the -ing form, and the strip follows.

## How to get to it (user POV)

Open the page and touch any cutout, or Tab to it and press Enter.

## Driving it with agent-browser

`agent-browser click '[data-word="jump"] .paper'`, wait 1 s, then read `#strip b` and `document.querySelectorAll('.go').length` (1 while moving, 0 after). Clips played: `en/jump.m4a`, then `en/jump-ing.m4a`.

## Gotchas

- Click `.paper` for a puppet; the group's centre can be the empty slot.
- A second touch restarts the motion and the audio.
