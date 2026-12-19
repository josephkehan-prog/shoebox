# Touch a word

## Sub-features

14 cutouts. Each speaks the word, then its sentence. A verb speaks the base form, the -ing form, then the sentence. The strip follows each clip.

## How to get to it (user POV)

Open the page and touch any cutout, or Tab to it and press Enter.

## Driving it with agent-browser

`agent-browser click '[data-word="jump"] .paper'`, then read `document.querySelectorAll('.go').length` (1 while moving, 0 after). Wait 6 s and read `#strip p`: "I can jump." Clips played: `en/jump.m4a`, `en/jump-ing.m4a`, `en/s-jump.m4a`. `localStorage.met` holds `jump`.

## Gotchas

- Click `.paper` for a puppet; the group's centre can be the empty slot.
- A second touch restarts the motion and the audio.
- A touch on the strip stops the clips that were still to come.
