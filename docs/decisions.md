# Decisions

## 2026-12-19: static web app

Three directions were compared: native iOS (Swift), a static web app, and the web app wrapped with Capacitor. The owner chose the static web app. Reasons: it runs on Chromebooks, iPads and smartboards; an agent can write all art and motion as SVG and CSS; no store review or yearly fee. Capacitor stays an option for a later store listing. Sources: `docs/research.md`.

## 2026-12-19: one scene first

Version 1 is the park scene only (14 words). The other six scenes wait until the owner approves the look and the interaction.

## 2026-12-19: one puppet per verb

Each verb has its own stick puppet, frozen in the action until touched. A single draggable puppet was rejected: drag is hard for small hands and for keyboards, and Find it could not ask "Who is jumping?".

## 2026-12-19: audio files, not Web Speech

Clips are files made with macOS `say` and `afconvert`. Web Speech on iPad Safari has open bugs (WebKit 290497, 250665) and voices differ by device.
`shortcut:` the voices are robotic and Apple's terms for redistribution of their output are unclear; record a teacher before a public release.

## 2026-12-19: dialects

French is France French ("toboggan"), Spanish is Mexican ("resbaladilla", "pasto"). Change the rows in `js/words.js` and run `just audio` for another region.

## 2026-12-19: no offline install yet

No service worker and no hosting in version 1. Add both together when the owner picks a host.

## 2026-12-19: repo retired

The owner retired this repo. A remake in a new repo replaces it: the same diorama form, new code, with phonics and sight words on the sentence strip and French and Spanish moved out of the main screen. The park scene, the audio clips and `DESIGN.md` stay here as the source for the remake's assets. The GitHub repo is archived (read-only).
