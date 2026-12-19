#!/usr/bin/env bash
# Builds every clip the app plays from js/words.js with the macOS voices.
# shortcut: system TTS, robotic and with an unclear redistribution licence; replace with a teacher's recordings before a public release.
set -euo pipefail
cd "$(dirname "$0")/.."

node --input-type=module -e '
import { park, question, langs } from "./js/words.js";
const voice = { en: "Samantha", fr: "Thomas", es: "Paulina" };
const out = (l, file, text) => console.log([voice[l], "audio/" + file + ".m4a", text].join("\t"));
for (const l in langs) out(l, "ui/" + l, langs[l]);
for (const w of park) {
  out("en", "en/" + w.id, w.en);
  if (w.ing) out("en", "en/" + w.id + "-ing", w.ing);
  out("en", "en/q-" + w.id, question(w));
  out("fr", "fr/" + w.id, w.fr);
  out("es", "es/" + w.id, w.es);
}' | while IFS=$'\t' read -r voice path text; do
  mkdir -p "$(dirname "$path")"
  say -v "$voice" -r 150 -o "$path.aiff" "$text"
  # say's own AAC writer pads each clip to 36 KB; afconvert gives about a fifth of that
  afconvert -f m4af -d aac -b 48000 "$path.aiff" "$path"
  rm "$path.aiff"
done
