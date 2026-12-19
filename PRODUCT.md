# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, inline SVG, CSS and the Web Animations API. No framework, no bundler, no npm dependencies. The owner chose this over native iOS and over a Capacitor wrapper on 2026-12-19.

## Users

Children in kindergarten to grade 5 who learn English at school and speak French or Spanish at home. Many cannot read yet. They use a school Chromebook, an iPad or a classroom smartboard, alone or with a teacher. Any young learner of English can use it too.

## Product Purpose

Teach the concrete words of a kindergarten vocabulary list (about 110 words in 9 lists: park, farm, actions, toys, school, food, family, household, social). Each list is one diorama scene. A child touches a thing and it moves, its English word is spoken and shown, and the home-language word can follow.

## Positioning

The scene is the lesson: every moving thing in it is a target word, and nothing else moves.

## Operating Context

- Version 1 holds one scene, the park (14 words). Six more scenes follow the same pattern.
- Source list: the owner's "K Vocabulary Lists" document.
- Classroom use: short sessions, shared devices, weak wifi.

## Capabilities and Constraints

- Explore: touch a cutout, see its motion, hear and see the word. Verbs show the base form, then the -ing form.
- Home language: off, French or Spanish, spoken after the English word.
- Find it: a voice asks for a word; the child touches it. No score, no fail sound.
- Calm motion: one small move replaces each animation.
- No accounts, no analytics, no network calls after load. Only `localStorage` on the device.
- Audio is made with macOS system voices. Open decision: a teacher records the clips before any public release.
- Open decision: hosting.

## Evidence on Hand

- `docs/research.md`: sources for the stack, audio and teaching choices.
- No user testing yet. Do not claim learning results.

## Product Principles

1. Audio first: a child who cannot read can use every part.
2. Only target words move or make sound.
3. No penalty and no reward loop.
4. One uniform touch for every word.

## Accessibility & Inclusion

- WCAG 2.2: motion from interaction can be turned off (2.3.3); no motion starts by itself.
- Every cutout is a keyboard-reachable button with its word as the name.
- Touch targets are at least 44 px on a 1024 px wide screen.
