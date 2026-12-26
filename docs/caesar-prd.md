# Julius Caesar companion: product requirements

Status: draft for approval, 2026-12-26. Nothing is built. It replaces the eight-page picture book plan.

## Summary

A web companion for a grade 6 class that reads *Julius Caesar*. It has 12 scene studies that cover the taught scenes of the play. In each one, scholars read a short passage, learn its words, take one line apart, collect evidence for a theme and write a short response. The evidence builds up from scene to scene, so a scholar reaches the end of the play with their own case about its themes.

It sits beside the class book and the teacher's lessons. It does not replace them.

## The problem it is for

Assumed from the unit goals, not tested with scholars:

- Themes run across the whole play, but notes on them sit in separate lessons.
- Shakespeare's language is hard, and an adapted class text does not show the original craft.
- Words are met once and may not come back.

## Users

| Who | When | What they need |
|---|---|---|
| Scholar, at home | Around the nightly reading | Works alone, with word help and a voice |
| Scholar, in class | Partner work, journal time | One task at a time, quick to open |
| Teacher, on the board | Direct teaching, discussion | Large type, one step shown at a time |

## A scene study

1. **Read.** A passage of 10 to 20 original lines, each with a plain version that we write. The plain version is hidden until asked for. A British voice reads the original when the scholar presses play.
2. **Words.** Three words in their lines. A touch shows a meaning that fits that line. When a word returns in a later scene, the page asks for its meaning before it shows it.
3. **Craft.** One line in three steps: what it says, what the writer does, what effect it has. The scholar answers before each step opens.
4. **Theme.** The scholar picks a line from the passage, links it to a theme and says why in one sentence. It goes to the theme board.
5. **Write.** One prompt that needs evidence. The theme board is open beside it.

**The theme board** keeps every line the scholar picked, in three threads: the blinding power of ambition, true leadership against tyranny, rhetoric and power. It is the center of the product. At the end of the play it becomes the evidence for a longer response.

## Content

| # | Scene | Key line | Theme | Craft | Words |
|---|---|---|---|---|---|
| 1 | 1.1 | "You blocks, you stones, you worse than senseless things!" | Rhetoric | Metaphor | senseless, conquest, ingratitude |
| 2 | 1.2 | "The fault, dear Brutus, is not in our stars, / But in ourselves, that we are underlings." | Rhetoric | Metaphor (the mirror) | reflection, countenance, ambition |
| 3 | 1.3 | "So every bondman in his own hand bears / The power to cancel his captivity." | Leadership | Motif: omens | tempest, monstrous, tyranny |
| 4 | 2.1 | "That lowliness is young ambition’s ladder," | Ambition | Soliloquy, metaphor | remorse, conspiracy, envy |
| 5 | 2.2 | "Your wisdom is consum’d in confidence." | Ambition | Motif: omens | confidence, imminent, valiant |
| 6 | 2.3 | "If thou read this, O Caesar, thou mayest live;" | Leadership | Soliloquy | beware, virtue, traitors |
| 7 | 3.1 | "But I am constant as the northern star," | Ambition, Leadership | Simile, irony | constant, liberty, mutiny |
| 8 | 3.2 | "For Brutus is an honourable man," | Rhetoric, Ambition | Repetition, irony | honourable, grievous, testament |
| 9 | 4.1 and 4.2 | "But hollow men, like horses hot at hand," | Leadership | Simile | hollow, consent, perceive |
| 10 | 4.3 | "There is a tide in the affairs of men," | Leadership | Metaphor, motif: the ghost | corruption, apparition, fortune |
| 11 | 5.1 to 5.3 | "Alas, thou hast misconstrued everything!" | Ambition | Irony | presage, misconstrued, melancholy |
| 12 | 5.4 and 5.5 | "This was the noblest Roman of them all." | Leadership | Theme | foe, proclaim, noblest |

- Every line and word here was checked against its scene in Project Gutenberg text 1522, which is in the public domain. The themes and craft terms are our reading, and the teacher reviews them.
- Scenes 2.4 and 3.3 get a two-sentence bridge, not a study.
- Words that return: ambition (1.2, 3.2), tyranny (1.3, 3.1), ingratitude (1.1, 3.2), envy (2.1, 5.5), traitors (2.3, 3.2), mutiny (3.1, 3.2), valiant (2.2, 4.1), fortune (4.3, 5.3), virtue (2.3, 5.5).

## Requirements

| # | Requirement | Done when |
|---|---|---|
| 1 | Original text is exact | A test finds every quoted line and word in the stored text of its scene |
| 2 | The plain version is ours | No text is copied from the class book or another modern version; the teacher has read it |
| 3 | Work is saved on the device | Answers and the theme board survive a reload |
| 4 | Work can be handed in | One scene, or the whole theme board, prints clean on paper, with a blank line for a name |
| 5 | Shared devices are safe | "Start new" clears all companion work after a warning, and leaves Shoebox data alone |
| 6 | No private data | No accounts, no name field, no analytics, no network calls except the site's own files |
| 7 | Board view | Text reads from the back of a room, and steps open one at a time by key or touch |
| 8 | Sound is optional | It never starts by itself, and every task works without it |
| 9 | Everyone can use it | Full keyboard use, screen reader names, WCAG 2.2 AA contrast, no motion under reduced motion |
| 10 | It fits the devices | It works at 1366x768, on a tablet and on a phone |

The page shows no score and gives no grade. It offers a sample answer only after the scholar has written one.

## Look

Not decided. We make scene study 8 (the two speeches) in two looks, and the owner picks:

- **A, shadow theatre:** black cut-paper figures, lit from behind. The picture leads.
- **B, illustrated page:** the text leads, with one strong drawing for each scene.

Violence is shown by shadow, gesture or a fallen wreath, with no blood.

## Technical limits

- Static files in `caesar/`, with no build step, framework or npm dependency, like Shoebox.
- It is served at `/shoebox/caesar/`. Shoebox and the companion share browser storage there, so every key starts with `caesar.`.
- Voice clips are files made with the local VoiceStudio app.

## Not included

*Macbeth*, "Unworthy", accounts, a teacher dashboard, answers sent online, automatic grading, games, points, French or Spanish.

## Steps

There is no fixed date. Each step ends with the owner's approval.

1. **Samples:** scene study 8 in two looks, with two or three British voices.
2. **Pilot:** scene study 8 complete, with the theme board, printing and the board view. One class or a few scholars try it.
3. **All 12 studies,** in the order of the play, changed by what the pilot shows.
4. **Finish:** the closing theme response, and a full check on a school Chromebook.

## How we judge it

- **Pilot:** a scholar finishes a scene study without help from an adult, in one sitting.
- **Teacher:** uses it in a lesson and wants to use it again.
- **Work:** the printed theme board has a line and a reason for each theme.

These show that it is usable. They do not show that it improves learning, and no text may claim that.

## Risks

- **The class book differs.** It is an adapted version, and its title is not known. If its scenes or wording are far from the original, the plain version needs a note that says so.
- **Saved work can be lost.** A managed Chromebook may clear its storage at sign-out. Printing is the safe copy, so the page says this.
- **The school may block the site.** Open the live address on a scholar's Chromebook before the pilot.
- **It can become too much.** Five parts may not fit one sitting. The pilot measures the time; each part must also work alone.

## Open questions

1. Which look, A or B? (after the samples)
2. Which edition does the class read?
3. Who checks the plain version and the word meanings before scholars see them?
