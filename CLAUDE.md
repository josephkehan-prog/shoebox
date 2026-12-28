# Shoebox

A static web app that teaches K-5 English learners concrete vocabulary and its print through paper-cutout diorama scenes. Read `PRODUCT.md` for the product, `DESIGN.md` for the look, `docs/decisions.md` for why things are the way they are (a later entry overrides an earlier one).

Two products share this repo. **Shoebox** is `scenes/` and the rules below. **The Julius Caesar companion** (grade 6 reader: text, picture with voice, theme) is `caesar/`: see its section.

## Commands

- `just serve`: <http://localhost:8137> (the app needs HTTP; `file://` blocks modules and fetch).
- `just test`: checks every scene against its word list, clips, sounds and sentences, and the scheduler.
- `just audio`: builds the missing clips in `audio/` through the local VoiceStudio app (it must be running; needs `ffmpeg`), and levels every clip to one loudness. Delete a clip to rebuild it.
- `.claude/skills/verify-shoebox/verify.sh`: drives the app in a browser and prints `PASS`. Run it before a commit. It reuses any Shoebox server already on port 8137, even one from another worktree: stop that server first, or it tests the wrong files.

## Layout

- `scenes/<name>/`: one scene pack. `words.js` (words, sounds, sentences, translations), `scene.svg` (the art), `motion.css` (poses and one motion per word). `?scene=<name>` opens it; the park is the default.
- `js/scenes.js`: the order of the scenes for the "next box" tag. A test keeps it equal to the folders.
- `js/sight.js`: the sight words and the table of sounds.
- `js/learn.js`: no DOM. Cuts a word into sounds; decides when a word comes back.

## Rules

- Merging to `main` publishes the live site (GitHub Pages, `main` root). Merge your own PR only after `verify.sh` prints `PASS`.
- Before you call art or motion done, look at screenshots, including mid-motion: each cutout is recognisable without its label, the motion shows the word's meaning, and nothing overlaps or is cut off. Redo crude shapes and anything with a generic AI look.
- No build step, no framework, no npm dependencies.
- Only things with a `data-word` move. Decoration stays still.
- Put CSS transforms only on elements that have no SVG `transform` attribute (CSS replaces the attribute). Place with an outer `<g transform>`, animate an inner `<g>`.
- Use `filter="url(#paper)"` as an attribute. `url()` in the stylesheet resolves against the CSS file and breaks.
- Every animation ends by itself (no `infinite`): the app removes `.go` when all animations of the cutout finish.
- A new scene needs: a folder with the three files, a name in `js/scenes.js`, then `just audio` and `just test`. A word id is unique across all scenes (clips are filed by id). A scene name is lowercase letters only; any other name opens the park with no error.
- Keep the top centre (x 440 to 1160, y 0 to 140) and the tag areas on the side walls (x 90 to 215 and x 1385 to 1510, y 180 to 660) free of target words.
- A new word needs: a row in the scene's `words.js` with its `sounds`, `say`, `fr` and `es` (a verb also `ing`), a `data-word` element in `scene.svg`, a `[data-word=x].go` motion in `motion.css` (no quotes; the test matches that text), then `just audio` and `just test`.
- A sentence (`say`) holds its own word once and only words from `js/sight.js`. The test fails otherwise.
- A new sound goes in `sounds` in `js/sight.js`; a vowel also goes in `vowels`, which no test checks.
- Mark `!` only on the part of a word that breaks the letter-sound rules.
- The sound tiles are silent for good: add no single-sound clips, by text-to-speech or otherwise.
- Teach near-synonyms (couch/sofa, mom/mother) in different scenes or sessions, not side by side.
- Make no learning claim in any text.

## Julius Caesar companion

- Read `docs/caesar-prd.md` first. Text, picture with voice, and theme only: add no study tasks.
- A scene is one page (`3-1.html`), its text in `caesar/text/`, its clips, and a CSS file for what only it has. `index.html` is the contents page. Every `data-*` on a line except `data-t` is copied to the picture, and the CSS answers it. Add the page to `test/caesar.test.js`, the contents page, and the before and next links of its neighbours. In all scenes but 3.1 and 3.2, `data-by` names the speaker and each person is a `.fig`.
- Keep it in `caesar/`, never in `scenes/`: the tests treat every folder there as a Shoebox scene.
- Quote the play exactly from Project Gutenberg text 1522 and store the scene in `caesar/text/`. Write the plain version ourselves; never copy the class book or another modern version.
- Each character has a voice made by Qwen3-TTS VoiceDesign in VoiceStudio; the recipe is in `docs/decisions.md` (2026-12-28). Send a whole speech, not single lines. Transcribe each take and check every word: this model changes words. `data-t` on each line is its start in the clip; `data-pose`, `data-cam` and `data-crowd` direct the picture (`caesar.css`, `reader.js`). `data-loud` on the audio is its loudness, ten digits a second: make it again with a new clip.
- This repo is public: keep out the class unit plan, lesson dates, and school, staff and student names.
- The K-5 word, sentence and sight-word rules do not apply. The no-build, art and learning-claim rules do.
