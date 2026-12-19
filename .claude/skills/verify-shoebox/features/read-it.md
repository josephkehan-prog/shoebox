# Read it

## Sub-features

The strip shows a word in sound tiles with no voice. The child reads it and touches the cutout. After a wrong touch the word is spoken and the right cutout wiggles. A first-try answer moves the word a box up in `localStorage.read`.

## How to get to it (user POV)

Touch the tag on the left wall (a scrap of the ruled strip).

## Driving it with agent-browser

Touch the swing in Explore first, so it is the only met word. `agent-browser click '#read'`: `#strip p` reads "swing" and no clip plays. Click `[data-word="swing"]`: `localStorage.read` is `{"swing":{"box":1,"due":<tomorrow>}}`.

## Gotchas

- A verb shows its base form.
- `due` is a local day number (days since 1970).
