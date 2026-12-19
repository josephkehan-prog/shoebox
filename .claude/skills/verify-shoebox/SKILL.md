---
name: verify-shoebox
description: Drive the Shoebox vocabulary app (static web, park diorama scene) in a real browser and prove a change works. Use after any edit to index.html, css, js, scenes or audio, and before a commit.
---

# Verify Shoebox

The app is a static page. A user touches paper cutouts; each one moves, its word shows on the strip and its audio clip plays.

## Launch

`just serve` (python3 -m http.server 8137). Ready when `xh --ignore-stdin GET :8137/js/words.js` returns 200. The app needs HTTP: `file://` blocks modules and `fetch`. Stop it with the task or PID you started; never kill by name.

## Doctor

`xh --ignore-stdin --body GET :8137/ | htmlq -t title` must print `Shoebox: the park`. Another title means another project owns the port.

## Drive

One command runs launch (if needed), doctor, the data test and one real touch:

```sh
.claude/skills/verify-shoebox/verify.sh
```

For other features use `agent-browser` with these handles (see `features/`):

- A word: `[data-word="tree"]`. For a puppet click `[data-word="run"] .paper`: the centre of its box is the empty floor slot.
- Tags: `#lang` (cycles English, Français, Español), `#find`, `#calm`.
- Strip text: `#strip b` (English), `#strip i` (home language).
- A motion is running while the cutout has class `go`; a Find-it hint uses class `hint`.
- Audio: wrap `HTMLMediaElement.prototype.play` and record `this.src`, as `verify.sh` does.
- State is in `localStorage` (`lang`, `calm`, `heard`). Clear it first for a known start.

## Evidence

`verify.sh` writes `.verify/swing.png` and `.verify/result.txt` (ignored by git) and prints `PASS`. A proof needs the touch, the strip text, the played clip and zero page errors, not only a screenshot. For a look change, also capture 1366x768 and 1024x768 with `~/.claude/skills/impeccable/scripts/impeccable shot http://localhost:8137/ --viewport 1366x768,1024x768 --out .verify` and open the images.

## Cleanup

`verify.sh` stops only a server it started. `.verify/` stays.

## Limits

- Headless Chrome only. iPad Safari and a real Chromebook are not covered; check sound after the first touch on a real device.
- `impeccable motion-capture` cannot record a verb: the strip word fades in after the click, which the tool rejects. Capture frames with `agent-browser screenshot`.
