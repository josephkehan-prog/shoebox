# Julius Caesar reader's companion: product requirements

Status: cut down by the owner, 2026-12-27. All twelve scenes are built, 2026-12-28.

## What it is

A web page to read beside *Julius Caesar*, for grade 6. Each scene has three things:

1. **Text.** A short passage in Shakespeare's words. A plain English version of each line shows on request.
2. **Picture and voice.** A shadow theatre scene. British voices, one for each character, act the passage, and the line being read lights up. The picture acts too: the speaker takes a pose for each line and moves with the loudness of the voice, the camera moves in and out, and the crowd changes its mind.
3. **Theme.** Short notes beside the key lines, a few sentences on the theme, and one question.

The reader can pop out into a small window, with the picture on top and the lines passing under it.

One question runs through the play: is Brutus a hero or a traitor?

## Scenes

| Scene | Theme | Key line |
|---|---|---|
| 1.1 | Rhetoric | "You blocks, you stones, you worse than senseless things!" |
| 1.2 | Rhetoric | "The fault, dear Brutus, is not in our stars, / But in ourselves, that we are underlings." |
| 1.3 | Leadership | "So every bondman in his own hand bears / The power to cancel his captivity." |
| 2.1 | Ambition | "That lowliness is young ambition’s ladder," |
| 2.2 | Ambition | "Your wisdom is consum’d in confidence." |
| 2.3 | Leadership | "If thou read this, O Caesar, thou mayest live;" |
| 3.1 | Ambition, Leadership | "But I am constant as the northern star," |
| 3.2 | Rhetoric, Ambition | "For Brutus is an honourable man," |
| 4.1 and 4.2 | Leadership | "But hollow men, like horses hot at hand," |
| 4.3 | Leadership | "There is a tide in the affairs of men," |
| 5.1 to 5.3 | Ambition | "Alas, thou hast misconstrued everything!" |
| 5.4 and 5.5 | Leadership | "This was the noblest Roman of them all." |

Every key line was checked against its scene in Project Gutenberg text 1522 (public domain). The themes are our reading, and the teacher reviews them.

The scenes are key passages, not the whole text. A contents page (`caesar/index.html`) links them in the order of the play. The owner asked for all of them at once, 2026-12-28, in place of approval scene by scene.

## Requirements

| Requirement | Done when |
|---|---|
| The original text is exact | `test/caesar.test.js` finds every line in the stored text of its scene |
| The plain version is ours | Nothing is copied from the class book or another modern version, and the teacher has read it |
| Nothing starts by itself | Sound and motion start only when the reader presses play |
| It works without sound or motion | Under reduced motion the picture is still and the voice still works |
| It keeps nothing | No accounts, saved work, analytics or network calls except the site's own files |

Violence is shown by shadow, gesture, a sword left standing or a fallen wreath, with no blood on a person. The one exception is the statue in Calphurnia’s dream (2.2), which runs with red lines because the dream is about that.

## Technical limits

Static files in `caesar/`, with no build step, framework or npm dependency. Line times are `data-t` seconds on each line, read from the pauses in the recording: set them again if a clip is recorded again.

## Not included

Theme board, writing tasks, debate, performance tasks, vocabulary study, saving, printing, scores, *Macbeth*.

## Open

- The teacher has not yet reviewed the plain English and the theme notes. Until then the page is a draft: it is not linked from Shoebox and asks search engines to skip it.
- Which edition the class reads.
- Whether school Chromebooks can open the site.
