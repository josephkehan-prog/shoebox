# Research, 2026-12-19

Each claim has a label: verified (read in a primary source this day), inferred, or unknown.

## Stack

| Stack | Version | Licence | Size (gzip) | Can an agent author it as code | Note |
| --- | --- | --- | --- | --- | --- |
| Inline SVG + CSS + Web Animations API | platform | none | 0 KB | yes | Real DOM buttons; `prefers-reduced-motion` works. Chosen. |
| GSAP | 3.15.1 | "no charge" licence | 28 KB | yes | Free, MorphSVG included (verified: <https://gsap.com/standard-license/>). Add only if a scene needs it. |
| Motion | 15.0.3 | MIT | 72 KB | yes | Not needed. |
| Rive web | 2.61.0 | MIT | 160 KB + wasm | no (inferred) | `.riv` files come from the Rive editor. |
| lottie-web / dotLottie | 5.13.0 / 0.84.0 | MIT | 62 KB / 32 KB | no (inferred) | JSON comes from After Effects. |
| PixiJS, three.js | 8.24.0 / 0.187.0 | MIT | 257 KB / 89 KB | yes, costly | Canvas: no DOM buttons. |

Versions and licences: verified with `npm view`.

## Audio

- Safari does not list all downloaded voices; bug open. Verified: <https://bugs.webkit.org/show_bug.cgi?id=290497>
- Voices vanished after an iOS update; bug open. Verified: <https://bugs.webkit.org/show_bug.cgi?id=250665>
- Files give the same sound on every device. Inferred from the two bugs.

## Offline on iOS

- Safari deletes script-written storage, service worker caches included, after 7 days without use. Verified: <https://webkit.org/tracking-prevention/>
- Storage is best-effort and can be evicted. Verified: <https://webkit.org/blog/14403/updates-to-storage-policy/>
- A Home Screen web app is exempt from the 7-day cap. Inferred, not rechecked.

## Native iOS and wrappers

- Apple Kids Category: no third-party analytics or advertising; links out need a parental gate. Verified: <https://developer.apple.com/app-store/review/guidelines/> (1.3)
- Apple Developer Program: 99 USD a year. Inferred (secondary source).
- Capacitor 9.2.0 (MIT, 2026-12-11) wraps the same static bundle. Verified version. A thin wrapper can be rejected under guideline 4.2. Inferred.
- Chromebooks outsell iPads in US K-12. Inferred: secondary sources disagree on the share (51 % and 72 %).

## Teaching

| Rule | Label | Source |
| --- | --- | --- |
| Teach a small word set for several days with varied activities. | verified | IES/WWC English Learners guide, Rec. 1: <https://ies.ed.gov/ncee/wwc/PracticeGuide/19> |
| Animation, music and sound help young children; hotspots, games and dictionaries distract. | verified | Takacs, Swart & Bus 2015: <https://pubmed.ncbi.nlm.nih.gov/26640299/> |
| Spaced lessons give better generalisation at ages 5 to 7. | verified for science concepts, inferred for vocabulary | Vlach & Sandhofer 2012: <https://pubmed.ncbi.nlm.nih.gov/22616822/> |
| Gesture and enactment help foreign-word learning. | verified that the paper exists; effect size unknown | Macedonia & Knösche 2011: <https://doi.org/10.1111/j.1751-228X.2011.01129.x> |
| Do not teach near-synonyms together (couch/sofa, mom/mother). | inferred | Waring 1997: <https://doi.org/10.1016/s0346-251x(97>)00013-4 |
| Use cognates; teach false friends explicitly. | inferred | August et al. 2005: <https://doi.org/10.1111/j.1540-5826.2005.00120.x> |
| Motion from interaction can be disabled; no more than 3 flashes a second. | verified | WCAG 2.2 SC 2.3.3, 2.3.1 |
| Targets at least 24 CSS px. | verified | WCAG 2.2 SC 2.5.8 |

French cognates in the full list (inferred): table, orange, class, salad, tomato, carrot, paper, cousin, uncle. False friends: chair (French "chair" is flesh), car (French "car" is a coach). Partial: collar.

Unknown: receptive-before-productive order, best session length, tier-1 teaching for English learners. No primary source was read.

## Sources that failed

Colorín Colorado (404), publisher pages for SAGE, Wiley and ScienceDirect (403), Crossref for Tinkham, Mayer and Asher (429), Apple pages for SVG assets and custom apps (JavaScript shells), Hacker News search (0 hits). Community reports from the last 30 days were not collected.

## Literacy, 2026-12-19

| Finding | Label | Source |
| --- | --- | --- |
| Teach sound segments and letter-sound links; teach blending left to right. Both strong evidence. | verified | WWC guide 21 (Foorman 2016), Rec. 2 and 3: <https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/wwc_foundationalreading_040717.pdf> |
| Read connected text each day. Moderate evidence. | verified | WWC guide 21, Rec. 4 |
| Oral language and vocabulary. Minimal evidence. | verified | WWC guide 21, Rec. 1 |
| Teach irregular high-frequency words as whole words. | verified | WWC guide 21, Rec. 3 step 5 |
| Phonics adds about 5 months; it improves accuracy, not always comprehension. | verified | EEF toolkit: <https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/phonics> |
| A sight word is stored by linking letters to sounds; a shown spelling helps a child keep a new vocabulary word. | verified (abstract) | Ehri 2014 (ERIC EJ1027413), Ehri 2020 (EJ1267539) |
| Most Dolch words are regular; map their sounds and learn only the odd part by heart. | verified (abstract) | Miles, Rubin & Gonzalez-Frey 2018 (EJ1177443); Miles, Eide & Butler 2024 (EJ1440746) |
| "Balanced" means decoding plus language, not guessing from context. | verified (abstract) | Castles, Rastle & Nation 2018: <https://doi.org/10.1177/1529100618772271> |
| Dissent: the case for systematic phonics over other methods is weaker than claimed. | verified (abstract) | Bowers 2020 (EJ1263190); Wyse & Bradbury 2022 (EJ1333416) |
| Cognates help English learners; check for false cognates. | verified | WWC guide 19 (Baker 2014), Rec. 1 |

Only abstracts were read for the journal articles. Failed: the WWC guide web page (JavaScript shell; the PDFs were read), PubMed for Ehri (ERIC had it), ERIC searches on three-cueing and home-language bridging.

## Competition, 2026-12-19

### Products

Read from vendor and store pages. "unknown" means no fetched page said.

| Product | Price | Phonics | Sight words | Home language | Note |
| --- | --- | --- | --- | --- | --- |
| Starfall | free core, paid membership | CVC words, vowel teams | inside step 2 | unknown | no ads |
| Khan Academy Kids | free | phonics lessons | yes | Spanish read-aloud books | no ads |
| Teach Your Monster to Read | free on web | phonics games | unknown | unknown | by the Usborne Foundation |
| Duolingo ABC | free (inferred) | 700+ lessons | yes | unknown | works offline; has rewards |
| Lexia Core5 | school licence | systematic, 6 strands | unknown | separate product | ESSA Moderate |
| Reading Eggs | 13.99 USD a month | structured | yes | unknown | has rewards |
| HOMER | 59.99 USD a year | step-by-step pathway | unknown | unknown | |
| Lalilo | unknown | adaptive, voice recognition | unknown | French school context | |
| Endless Reader | paid word packs | none: says sight words cannot be sounded out | whole-word puzzles | sister app in Spanish | no scores |
| Imagine Language & Literacy | school licence | explicit, systematic | unknown | audio in 15 languages | |

Inferred gaps: no fetched page shows a scene where a touch gives the spoken and the written word together; none names sound boxes; a free tool with no account is rare.

### Evidence

| Product | Evidence | Label |
| --- | --- | --- |
| Lexia Core5 | ESSA Moderate, 4 studies, 17,281 students, average effect +0.16: <https://www.evidenceforessa.org/program/lexia-core5-reading> | verified |
| Amira | ESSA Moderate, 2 studies, average effect +0.15: <https://www.evidenceforessa.org/program/amira> | verified |
| Starfall, Lalilo | no study met the ESSA inclusion rules | verified |
| Reading Eggs | qualifying studies found no significant positive outcome | verified |
| Khan Academy Kids | one preschool RCT (N=49), read from the vendor blog only | verified for the blog |
| Teach Your Monster to Read | no trial found | unknown |

### Open source

| Repo | Licence | Idea |
| --- | --- | --- |
| <https://github.com/finereli/yarareads> | MIT | a check fails a story that holds a word the child cannot sound out |
| <https://github.com/curiouslearning/FeedTheMonsterJS> | MIT | language packs as data |
| <https://github.com/XPRIZE/GLEXP-Team-onebillion> | Apache-2.0 | one offline app holds a whole course |

### Teachers and parents, last 30 days

Thin: three on-topic posts. A special-education teacher wants to stay on one sound for a week, and says an app that sets the pace fails her pupils: <https://www.reddit.com/r/Teachers/comments/1yaq6c9/special_ed_teacher_looking_for_a_phonics_app_for/> (read from the search engine's output; the thread itself returned 403).

Failed: many vendor help and pricing pages (404, 403 or JavaScript shells), both app stores for several products, ESSA pages for GraphoGame, Teach Your Monster and Khan Academy Kids (404), TikTok and X (no access), 4 of 6 YouTube transcripts.

### Voice

- macOS `say` cannot make single sounds: it reads phoneme markup aloud. Verified by clip length on this Mac.
- VoiceStudio 0.6.1 (local). Its default model `k2-fsa/OmniVoice`: code Apache-2.0, weights CC-BY-NC. Verified: `LICENSE-NOTICE.md` in <https://github.com/debpalash/VoiceStudio>. The Hugging Face API returned no licence field.
