# Calm motion

## Sub-features

Every motion becomes one 0.4 s nod; the strip fades in. On by default when the system asks for reduced motion.

## How to get to it (user POV)

Touch the snail tag on the right wall.

## Driving it with agent-browser

`agent-browser click '#calm'`, touch a word, then read `document.querySelector('[data-word=jump]').getAnimations({subtree:true}).map(a=>a.animationName)`: it must be `["nod"]`. `<html>` has the attribute `data-calm`.

## Gotchas

- Saved in `localStorage` as `calm`.
