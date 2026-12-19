# Sound tiles and sight words

## Sub-features

The scene's word is one paper tile per sound: class `vowel` (yellow), no class (blue consonant), `mute` (grey silent letter). A sight word is a button; `heart` marks its irregular part. Tiles lift left to right while the word is spoken.

## How to get to it (user POV)

Touch a cutout, then touch a word or a tile on the strip.

## Driving it with agent-browser

After a touch on `[data-word="hide"] .paper`, `[...document.querySelectorAll('#strip .boxed .c')].map(c => c.className)` is `["c", "c vowel", "c", "c mute"]`. On the sentence line, `agent-browser click '#strip button.w:nth-of-type(2)'` plays `en/w-can.m4a`. For a heart, touch the tree and find `#strip .heart` on the "a".

## Gotchas

- A tile is `disabled` until `audio/sounds/<id>.m4a` exists and `audio/sounds/index.json` lists it. None exists yet.
- In calm mode the tiles do not lift.
