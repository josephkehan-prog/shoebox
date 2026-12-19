# Shoebox

A static web app that teaches K-5 English learners concrete vocabulary and its print through paper-cutout diorama scenes. Read `PRODUCT.md` for the product, `DESIGN.md` for the look, `docs/decisions.md` for why things are the way they are.

## Commands

- `just serve`: <http://localhost:8137> (the app needs HTTP; `file://` blocks modules and fetch).
- `just test`: checks every scene against its word list, clips, sounds and sentences, and the scheduler.
- `just audio`: builds the missing clips in `audio/` through the local VoiceStudio app (it must be running; needs `ffmpeg`), levels every clip to one loudness, and lists the recorded sounds. Delete a clip to rebuild it.
- `.claude/skills/verify-shoebox/verify.sh`: drives the app in a browser and prints `PASS`. Run it before a commit.

## Layout

- `scenes/<name>/`: one scene pack. `words.js` (words, sounds, sentences, translations), `scene.svg` (the art), `motion.css` (poses and one motion per word). `?scene=<name>` opens it; the park is the default.
- `js/scenes.js`: the order of the scenes for the "next box" tag. A test keeps it equal to the folders.
- `js/sight.js`: the sight words and the table of sounds.
- `js/learn.js`: no DOM. Cuts a word into sounds; decides when a word comes back.
- `js/stage.js`: loads a scene, builds the puppets, starts motions.
- `js/strip.js`: the sentence strip, its sound tiles and the audio queue.
- `js/app.js`: Explore, Find it, Read it, next box, calm, home language.
- `css/app.css`: everything every scene shares.
- `audio/sounds/`: single sounds, recorded by a person. `index.json` lists the ones present.

## Rules

- No build step, no framework, no npm dependencies.
- Only things with a `data-word` move. Decoration stays still.
- Put CSS transforms only on elements that have no SVG `transform` attribute (CSS replaces the attribute). Place with an outer `<g transform>`, animate an inner `<g>`.
- Use `filter="url(#paper)"` as an attribute. `url()` in the stylesheet resolves against the CSS file and breaks.
- Every animation ends by itself (no `infinite`): the app removes `.go` when all animations of the cutout finish.
- A new scene needs: a folder with the three files, a name in `js/scenes.js`, then `just audio` and `just test`. A word id is unique across all scenes (clips are filed by id).
- Keep the top centre (x 440 to 1160, y 0 to 140) and the tag areas on the side walls (x 90 to 215 and x 1385 to 1510, y 180 to 660) free of target words.
- A new word needs: a row in the scene's `words.js` with its `sounds` and `say`, a `data-word` element in `scene.svg`, a `[data-word=x].go` motion in `motion.css`, then `just audio` and `just test`.
- A sentence (`say`) holds its own word once and only words from `js/sight.js`. The test fails otherwise.
- Mark `!` only on the part of a word that breaks the letter-sound rules.
- Never make a sound clip with text-to-speech; `audio/sounds/` takes a person's voice only.
- Teach near-synonyms (couch/sofa, mom/mother) in different scenes or sessions, not side by side.
- Make no learning claim in any text.
