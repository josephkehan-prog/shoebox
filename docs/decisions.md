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

## 2026-12-19: version 1 code retired, remake in this repo

The owner retired the version 1 code (tag `v1-park`) and asked for a remake inside this repo that keeps the form: one diorama, touch a cutout, hear the word. The art, the motions and the clips stay as assets. The JavaScript and the file layout are new. Two entries above no longer hold: the language tag is gone from the stage, and the park is no longer wired into the code.

## 2026-12-19: a supplement, not a phonics program

The evidence for phonics is for systematic teaching in a fixed letter-sound order (WWC guide 21, Rec. 2 and 3; EEF). A scene picks its words by meaning, so the app cannot be systematic. It does what Ehri (2014) describes: it shows the spelling with the sound and the meaning, which helps a child keep a new word. No text may call it a phonics program or claim results.

## 2026-12-19: print on the strip, cut into sounds

Each word is cut into its spellings in `words.js` (`s w i ng`). The strip shows one paper tile per sound and lifts them left to right while the word is spoken. Read it shows the print with no voice and no picture cue, so the child decodes; the voice comes only after a miss. Three-cueing (guessing from the picture) was rejected: Castles, Rastle and Nation (2018).

## 2026-12-19: sight words by their sounds

Sentences use eight high-frequency words. Each is cut into sounds like any other word, and a heart marks only the irregular part (`the`, `a`, `to`). This follows Miles, Rubin and Gonzalez-Frey (2018), not the whole-word advice in WWC guide 21. A test rejects a sentence that holds a word the strip cannot explain (idea from the MIT-licensed `finereli/yarareads`; no code copied).

## 2026-12-19: home language behind an address

The owner asked to de-emphasise French and Spanish. The tag left the stage. A grown-up opens `?home=fr` or `?home=es` once; the choice stays on the device.
`shortcut:` no on-screen control, so a teacher must know the address; add a grown-up panel when a teacher asks for one.

## 2026-12-19: words come back after 1, 2, 4, 7 days

Only a Find it or Read it answer moves a word; a touch in Explore does not. A first-try answer moves it one box up; a miss sends it back to today. Hearing and reading keep separate boxes. The games ask only words the child has touched, so the child sets the size of the set. The day gaps are the builder's choice: Vlach and Sandhofer (2012) support spacing, not these numbers.

## 2026-12-19: the voice is designed, made on this Mac

The owner found the macOS `say` clips robotic, then Kokoro "better, not great", and picked by ear a voice designed from a description: Qwen3-TTS VoiceDesign (`mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-4bit`, Apache-2.0 on its model card) through the local VoiceStudio app. The description is in `scripts/make-audio.sh`. `just audio` needs VoiceStudio running; it takes the app's model choice for the run and puts it back. This replaces the `say` entry above; clips are still files.

- The model sometimes talks on after a short word (one take of "arbre" ran 20 s). The script rejects a take that is too long for its text and tries the next seed.
- The owner asked for one volume. The script cuts the silence at both ends and levels the spoken part of every clip to -20 dB (measured spread after: 2.1 dB).
- `shortcut:` a synthetic voice, checked for length and loudness, not by ear; a retry uses another seed, so a few clips can sound like a slightly different speaker. Record a teacher before a public release.
- OmniVoice was not used: its weights are CC-BY-NC and its licence is not accepted.

## 2026-12-19: the voice is Kokoro again

The owner heard the designed voice in the app: it moaned on single words, its intonation was odd and it breathed. Measured, its median pitch moved from 176 to 379 Hz between clips of the same speaker. Kokoro `af_heart` (French `ff_siwis`, Spanish `ef_dora`) at normal speed with no effect holds one pitch and has no breath, so it replaces the designed voice above. A lone word is sent with a full stop so it falls at its end. `.verify/pitch.py` prints the pitch of any clip.

- `shortcut:` still a synthetic voice, and the owner called it "better, not great"; a teacher's recordings replace it clip by clip.

## 2026-12-19: single sounds need a person's voice

macOS `say` reads phoneme markup aloud (2.5 s for `[[inpt PHON]]s` against 0.5 s for "s", three voices tested), so it cannot make a clean /s/. A tile stays silent until `audio/sounds/<id>.m4a` exists.
Open: the owner pointed to VoiceStudio (local, 0.6.1). Its default model `k2-fsa/OmniVoice` is 2.4 GB with CC-BY-NC weights and is not installed; it needs the owner's consent, and a non-commercial licence limits where the clips may ship. It is a text-to-speech model, so it may fail on single sounds as `say` does.

## 2026-12-19: seven scenes, one "next box" tag

The owner asked for graphics for every scene. Six packs were added from the "K Vocabulary Lists" document: farm, toys, school, food, family, home. One Sonnet agent built each pack and checked it in a browser; the main session reviewed each picture.

- The action list was already in the park. The social list has one word, "friend"; it went to the school.
- Near-synonyms are split: mother, father and sofa are in the family; mom, dad and couch are in the home.
- A shelf of box lids was planned. One tag that opens the next box does the same job with no new screen and no reading. `?scene=<name>` still opens a scene directly.
- Open: the French and Spanish words and the sound cuts of the six packs need a check by a speaker and by a reading teacher. Known choices: "poule" and "pollo" for chicken, "mamie" and "papi" for the grandparents, "jitomate" for tomato, "sillón" for couch.

## 2026-12-19: calm mode must outrank a scene's motions

A scene's `motion.css` loads after the shared stylesheet, so a calm rule of equal weight lost. The shared calm rules now start with `html`. `verify.sh` checks that a touch in calm mode runs only `nod`.

## 2026-12-19: hosting is GitHub Pages; translations checked

The owner chose GitHub Pages: the app is static files, so the repo is the site. The owner confirmed that the French and Spanish words and the sound cuts of the six new packs are checked; the open item in "seven scenes, one next box tag" is closed.

## 2026-12-19: hosting is open again

GitHub refused Pages for this repo (HTTP 422: the plan does not support Pages for a private repo). The owner withdrew the GitHub Pages choice in the entry above; hosting is an open decision.

## 2026-12-19: public repo, GitHub Pages for now

The owner made the repo public and chose GitHub Pages "for now". Pages serves `main` from the root at <https://josephkehan-prog.github.io/shoebox/>. Every path in the app is relative, so the `/shoebox/` sub-path works. The site stays static; a server may come later.

## 2026-12-26: a second product, the Julius Caesar companion

The owner first asked for an animated story book of Julius Caesar for grade 6, in a folder of this repo, then for more than a small picture book: a companion to the class unit, focused on theme, literary craft and vocabulary. It covers the taught scenes of the play: four deep studies (1.2, 2.1, 3.1, 3.2) with a performance or debate, and eight short ones. A theme board collects evidence for one question: is Brutus a hero or a traitor? The original lines stand beside a plain version that we write; the class book is not copied. A British voice reads the original. Written work stays on the scholar's device and can be printed. The K-5 rules do not apply to it. The look is open: the owner picks from samples. Details: `docs/caesar-prd.md`.

The repo is public, so the class unit plan, lesson dates and school names stay out of it.

## 2026-12-27: the companion is a reader, not a study tool

The owner cut the companion to text, picture with voice, and theme. The theme board, writing, debate, performance and vocabulary study are out. The owner chose the voice George (`bm_george`) from three samples and accepted the proposed look: shadow theatre on top, a light page for reading. The reader can pop out into its own window, and the picture moves with the voice.

## 2026-12-27: no person will record a voice

The owner decided that nobody will record the clips or the single sounds, ever. The synthetic voice is final, and the notes above that wait for a teacher's recordings no longer hold. The sound tiles stay silent and show the spelling only: text-to-speech cannot make a clean single sound (see "single sounds need a person's voice"), so the rule against it stays. The code that waited for recordings (`audio/sounds/`, its list and test, the tile buttons) is removed.

## 2026-12-28: the Caesar voices are acted, not Kokoro

The owner heard George (Kokoro) as too robotic. They compared two public-domain LibriVox casts with two designed British voices and chose the designed ones. Shoebox keeps Kokoro.

Recipe: VoiceStudio, engine `mlx-audio`, model `qwen3-tts`, a whole speech at once, seed 11, `effect_preset=raw`, and the voice in `instruct`:

- Brutus: "A British stage actor in his forties playing Brutus in a Shakespeare play. Deep, calm, grave voice. He speaks to a crowd with sincerity, reason and controlled emotion, with natural pauses."
- Antony: "A British stage actor in his thirties playing Mark Antony in a Shakespeare play. Warm, rich voice full of grief. He speaks to a crowd, starts quietly, and grows bitter and ironic, with natural pauses."

The voice moves from take to take, so another seed is another person. The take the owner heard said "If it was so" for "If it were so"; a retake with a semicolon after "so" said every word. It was picked for the closest length and pitch range.

## 2026-12-28: the Caesar picture acts

The owner asked for stronger animation. Each line now directs a pose, a camera move and the mood of the crowd. The story it tells is the theme: the crowd cheers for Brutus, then Antony turns it round to look for him, while Caesar's wreath falls and the sky goes red. All of it waits for Play, ends with the speech and is off under reduced motion.

## 2026-12-28: Caesar 3.1, its cast and its picture

Three parts: Caesar's northern star speech, the killing, and Antony alone. Theme: leader or tyrant. The killing shows raised knives and a fall, with no blood. Same recipe as 3.2, with these voices and seeds (each take was transcribed and its pitch compared):

- Caesar, seed 24: "A British stage actor in his sixties playing Julius Caesar in a Shakespeare play. Powerful, proud, commanding voice. He speaks slowly to the Senate, certain that he is greater than other men." His last words are cut from the same take, so that they stay his voice.
- Casca, seed 12: "A British stage actor in his forties playing Casca in a Shakespeare play. Rough, fierce, low voice. He shouts as he strikes."
- Cinna, seed 14: "A young British stage actor playing Cinna in a Shakespeare play. Bright, excited voice. He shouts in triumph to a crowd in the street."
- Brutus, seed 22, and Antony, seed 23, with their descriptions from 3.2: these takes sit closest to their pitch there.
