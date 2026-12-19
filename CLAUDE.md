# Shoebox

Retired on 2026-12-19; see `docs/decisions.md`. Do not add features here.

A static web app that teaches K-5 English learners (French or Spanish at home) concrete vocabulary through paper-cutout diorama scenes. Read `PRODUCT.md` for the product, `docs/decisions.md` for why things are the way they are.

## Commands

- `just serve`: <http://localhost:8137> (the app needs HTTP; `file://` blocks modules and fetch).
- `just test`: checks that scene, word list and audio match.
- `just audio`: rebuilds `audio/` from `js/words.js` (macOS only).
- `.claude/skills/verify-shoebox/verify.sh`: drives the app in a browser and prints `PASS`. Run it before a commit.

## Layout

- `js/words.js`: the one source for words, translations and the question text. Audio and tests read it.
- `scenes/park.svg`: the scene. A touchable thing is `<g data-word="id" class="cutout">`; the part that moves is its `.move` child.
- `js/app.js`: builds the puppets, plays motion and audio, runs Find it.
- `css/app.css`: poses and one motion per word (`[data-word=x].go`).

## Rules

- No build step, no framework, no npm dependencies.
- Only things with a `data-word` move or make sound. Decoration stays still.
- Put CSS transforms only on elements that have no SVG `transform` attribute (CSS replaces the attribute). Place with an outer `<g transform>`, animate an inner `<g>`.
- Use `filter="url(#paper)"` as an attribute. `url()` in the stylesheet resolves against the CSS file and breaks.
- Every animation ends by itself (no `infinite`): the app removes `.go` when all animations of the cutout finish.
- A new word needs: a row in `words.js`, a `data-word` element in the scene, a motion in the CSS, then `just audio` and `just test`.
- Teach near-synonyms (couch/sofa, mom/mother) in different scenes or sessions, not side by side.
