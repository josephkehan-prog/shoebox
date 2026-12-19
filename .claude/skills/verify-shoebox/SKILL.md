---
name: verify-shoebox
description: Drive the Shoebox vocabulary and print app (static web, diorama scenes) in a real browser and prove a change works. Use after any edit to index.html, css, js, scenes or audio, and before a commit.
---

# Verify Shoebox

The app is a static page. A user touches paper cutouts; each one moves, its word shows on the strip in sound tiles, and its word and sentence clips play.

## Launch

`just serve` (python3 -m http.server 8137). Ready when `xh --ignore-stdin GET :8137/js/learn.js` returns 200. The app needs HTTP: `file://` blocks modules and `fetch`. Stop it with the task or PID you started; never kill by name.

## Doctor

`xh --ignore-stdin --body GET :8137/ | htmlq -t title` must print `Shoebox` (the script sets the scene name later). Another title means another project owns the port.

## Drive

One command runs launch (if needed), doctor, the data tests, one real touch, a sight word, Read it and the home language:

```sh
.claude/skills/verify-shoebox/verify.sh
```

For other features use `agent-browser` with these handles (see `features/`):

- A word: `[data-word="tree"]`. For a puppet click `[data-word="run"] .paper`: the centre of its box is the empty floor slot.
- Tags: `#read`, `#next` (opens the next scene), `#find`, `#calm`. A scene: `/?scene=farm`. Home language: open `/?home=fr`, `/?home=es` or `/?home=off`.
- Strip: `#strip p` (the line), `#strip .boxed .c` (sound tiles, classes `vowel`, `mute`, `heart`), `#strip button.w` (sight words), `#strip i` (home language).
- A motion is running while the cutout has class `go`; a Find-it hint uses class `hint`.
- Audio: wrap `HTMLMediaElement.prototype.play` and record `this.src`, as `verify.sh` does.
- State is in `localStorage` (`home`, `calm`, `met`, `find`, `read`). Clear it first for a known start.

## Evidence

`verify.sh` writes `.verify/swing.png`, `.verify/read-it.png` and `.verify/result.txt` (ignored by git) and prints `PASS`. A proof needs the touch, the strip text and tiles, the played clips, the saved card and zero page errors, not only a screenshot. For a look change, also capture 1366x768 and 1024x768 with `~/.claude/skills/impeccable/scripts/impeccable shot http://localhost:8137/ --viewport 1366x768,1024x768 --out .verify` and open the images.

## Cleanup

`verify.sh` stops only a server it started and clears the page's `localStorage` at the end. `.verify/` stays.

## Limits

- Headless Chrome only. iPad Safari and a real Chromebook are not covered; check sound after the first touch on a real device.
- `impeccable motion-capture` cannot record a verb: the strip word fades in after the click, which the tool rejects. Capture frames with `agent-browser screenshot`.
