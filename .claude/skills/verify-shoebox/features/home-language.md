# Home language

## Sub-features

`#lang` cycles English only, then Français, then Español. With one on, the home word is spoken after the English and shown in `#strip i` beside the base form.

## How to get to it (user POV)

Touch the speech-bubble tag on the left wall.

## Driving it with agent-browser

`agent-browser click '#lang'`, wait 1.3 s, touch a word, wait for the clips. Expect `fr/<id>.m4a` last in the play list and `#strip i` to hold the French word. The tag's `aria-label` reads "English, then Français".

## Gotchas

- The choice is saved in `localStorage`; clear it for a known start.
