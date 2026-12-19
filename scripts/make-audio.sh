#!/usr/bin/env bash
# Builds the missing word, question and sentence clips from scenes/*/words.js and js/sight.js with the macOS voices.
# shortcut: system TTS, robotic and with an unclear redistribution licence; replace with a teacher's recordings before a public release.
# It cannot make single sounds: `say` reads phoneme markup aloud. audio/sounds/<id>.m4a must be a person's voice; this script only lists them.
set -euo pipefail
cd "$(dirname "$0")/.."

node --input-type=module -e '
import { readdirSync } from "node:fs";
import { question, spell } from "./js/learn.js";
import { sight } from "./js/sight.js";
const voice = { en: "Samantha", fr: "Thomas", es: "Paulina" };
const out = (l, file, text) => console.log([voice[l], "audio/" + file + ".m4a", text].join("\t"));
// Alone, "a" is read as the letter name; the sentences use the weak form.
for (const w in sight) out("en", "en/w-" + w, w === "a" ? "uh" : w);
for (const dir of readdirSync("scenes")) {
  const { default: scene } = await import("./scenes/" + dir + "/words.js");
  for (const w of scene.words) {
    out("en", "en/" + w.id, w.en);
    if (w.ing) out("en", "en/" + w.id + "-ing", spell(w.ing));
    out("en", "en/q-" + w.id, question(w));
    out("en", "en/s-" + w.id, w.say + ".");
    out("fr", "fr/" + w.id, w.fr);
    out("es", "es/" + w.id, w.es);
  }
}' | while IFS=$'\t' read -r voice path text; do
  # An existing clip stays, so a teacher's recording is never overwritten. Delete a clip to rebuild it.
  [ -f "$path" ] && continue
  mkdir -p "$(dirname "$path")"
  say -v "$voice" -r 150 -o "$path.aiff" "$text"
  # say's own AAC writer pads each clip to 36 KB; afconvert gives about a fifth of that
  afconvert -f m4af -d aac -b 48000 "$path.aiff" "$path"
  rm "$path.aiff"
done

fd -e m4a . audio/sounds -x basename {} .m4a | jq -Rn '[inputs] | sort' > audio/sounds/index.json
