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
