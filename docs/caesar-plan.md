# Julius Caesar story book: plan

Status: proposed 2026-12-26. Not approved yet; nothing is built.

## Result

An animated story book in `caesar/`, served at `/shoebox/caesar/`. Eight pages tell the whole story of the play to a grade 6 reader. Each page has one moving picture, a short retelling, one real line from the play and three words from that scene.

## Assumption

Eight key scenes, not the full text. The owner did not name a scope.

## Pages

| # | Page | Act | Line from the play | Words |
|---|---|---|---|---|
| 1 | The warning | 1.2 | "Beware the Ides of March." | soothsayer, beware, throng |
| 2 | Cassius and Brutus | 1.2 | "Men at some time are masters of their fates" | fates, underlings, colossus |
| 3 | The plot at night | 2.1 | "Let us be sacrificers, but not butchers, Caius." | conspiracy, tyranny, redress |
| 4 | Calphurnia's dream | 2.2 | "Cowards die many times before their deaths" | portents, valiant, augurers |
| 5 | The Senate | 3.1 | "Et tu, Brute?" | constant, liberty, conspirators |
| 6 | Two speeches | 3.2 | "Friends, Romans, countrymen, lend me your ears" | ambitious, honourable, mutiny |
| 7 | The ghost | 4.3 | "Thou shalt see me at Philippi." | apparition, taper, fortune |
| 8 | Philippi | 5.5 | "This was the noblest Roman of them all." | noblest, envy, conquest |

Each line and word was checked against the named scene in Project Gutenberg text 1522. The play is in the public domain. Page 7 shortens the line "To tell thee thou shalt see me at Philippi."

## Look

A Roman shadow theatre: black cut-paper figures in profile, lit from behind, on Pompeian red, ochre and night blue. Reasons:

- A silhouette must read by its shape alone, so an unclear figure shows at once.
- There are no small cartoon faces, which are the weakest part of the Shoebox art.
- Each character keeps one sign: Caesar a laurel wreath, Brutus a scroll, Cassius a lean stoop, Antony a raised hand.

The killing on page 5 is shown by raised shadows and a falling wreath, with no blood.

## Reading

- The reader turns pages with buttons or arrow keys and starts the narration. Nothing plays by itself.
- A touch on a marked word shows a short meaning that fits this scene.
- Calm mode and reduced motion show a still picture.
- The voice is a British English voice from the local VoiceStudio app.
- Not planned: quizzes, scores, accounts, French or Spanish.

## Build order

1. Page 1 only, complete: art, motion, text, three words and two or three British voice samples. The owner approves the look and picks the voice.
2. The text and meanings of all eight pages. The owner reads them before any clip is made.
3. Pages 2 to 8, each checked by screenshots at rest and mid-motion.
4. Tests: every quote and word is in the stored scene text, every clip exists. A browser check like `verify.sh`.
5. A link between the two products, if the owner wants one.

## Open

- The look, before step 1.
- VoiceStudio must be running for the voice samples. It was not running on 2026-12-26. Its British voices are not checked.
