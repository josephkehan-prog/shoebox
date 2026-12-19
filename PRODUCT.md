# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, inline SVG, CSS and the Web Animations API. No framework, no bundler, no npm dependencies.

## Users

Children in kindergarten to grade 5 who learn English at school. Many cannot read yet. They use a school Chromebook, an iPad or a classroom smartboard, alone or with a teacher. French and Spanish are the first home languages served.

## Product Purpose

Teach the concrete words of a kindergarten vocabulary list (about 110 words in 9 lists), and show how each word is written. Each list is one diorama scene. A child touches a thing: it moves, its English word is spoken, and the sentence strip shows the word cut into its sounds, then in a short sentence built from sight words.

## Positioning

The scene gives the meaning; the strip gives the print. Shoebox is a supplement for a teacher's reading lessons. It is not a phonics program: the words come from the scenes, not from a letter-sound sequence.

## Operating Context

- Seven scenes exist, 94 words: park (14), farm (20), toys (8), school (18), food (13), family (10), home (11). Each scene is a folder in `scenes/`. The "next box" tag opens the next one.
- The action list is part of the park. "friend" from the social list is in the school. Mom, dad and couch are in the home; mother, father and sofa are in the family, so near-synonyms are not side by side.
- The French and Spanish words and the sound cuts of all seven scenes are checked; the owner confirmed this on 2026-12-19.
- Source list: the owner's "K Vocabulary Lists" document.
- Classroom use: short sessions, shared devices, weak wifi.

## Capabilities and Constraints

- Explore: touch a cutout, see its motion, hear the word, see it in sound tiles, then hear and see its sentence. Verbs show the base form, then the -ing form.
- Sound tiles: each sound of the word is one paper scrap, yellow for a vowel sound, blue for a consonant, grey for a silent letter. A tile speaks its sound when a recording exists in `audio/sounds/`. No recording exists yet.
- Sight words: the sentences use eleven high-frequency words. A touch speaks one. A red heart marks only the part that breaks the letter-sound rules.
- Find it: a voice asks for a word; the child touches it. Read it: the strip shows a word with no voice; the child reads it and touches it. No score, no fail sound.
- Words come back after 1, 2, 4 and 7 days, counted from first-try answers, for hearing and for reading apart.
- Home language: off by default. A grown-up opens the page once with `?home=fr` or `?home=es` (`?home=off` to stop); the home word then follows the English.
- Calm motion: one small move replaces each animation.
- No accounts, no analytics, no network calls after load. Only `localStorage` on the device.
- The voice is synthetic: Kokoro (`af_heart`; French `ff_siwis`, Spanish `ef_dora`), made locally, every clip at the same loudness. Open decision: who records a human voice, and the single sounds. See `docs/decisions.md`.
- Hosting: static for now. Any static file host works (plain files over HTTPS, no server code); a server may come later. None is chosen; GitHub Pages needs a public repo on the current plan.

## Evidence on Hand

- `docs/research.md`: sources for the stack, audio, teaching, literacy and competitor choices.
- No user testing. Do not claim learning results. The two competitors with an ESSA "Moderate" rating report average effects of +0.15 and +0.16.

## Product Principles

1. Audio first: a child who cannot read can use every part.
2. Only target words move. Only target words and the print on the strip make sound.
3. No penalty and no reward loop.
4. One uniform touch for every word.
5. Print is never a guess: every word on the strip is cut into sounds, and no game shows a picture cue before the print.

## Accessibility & Inclusion

- WCAG 2.2: motion from interaction can be turned off (2.3.3); no motion starts by itself.
- Every cutout, sight word and sound tile is a keyboard-reachable button with its word or spelling as the name.
- Cutout touch targets are at least 44 px on a 1024 px wide screen. A one-letter sound tile is about 36 px wide there (above the 24 px minimum of SC 2.5.8).
