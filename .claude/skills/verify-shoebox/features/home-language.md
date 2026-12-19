# Home language

## Sub-features

Off by default and not on the stage. With French or Spanish set, the home word is spoken last and shown in `#strip i` beside the English word.

## How to get to it (user POV)

A grown-up opens the page once with `?home=fr` or `?home=es`. `?home=off` turns it off.

## Driving it with agent-browser

`agent-browser open 'http://localhost:8137/?home=fr'`, touch the tree, wait 6 s. Expect `fr/tree.m4a` last in the play list and `#strip i` to hold "arbre".

## Gotchas

- The choice is saved in `localStorage` as `home` and outlives the address; clear it for a known start.
