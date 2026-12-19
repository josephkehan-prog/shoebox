#!/usr/bin/env bash
# Builds the missing word, question and sentence clips from scenes/*/words.js and js/sight.js.
# The voice is Kokoro (Apache-2.0) through the local VoiceStudio app, which must be running on this Mac.
# shortcut: a synthetic voice; a teacher's recordings replace it clip by clip (an existing clip is never overwritten).
# It does not make single sounds: audio/sounds/<id>.m4a must be a person's voice; this script only lists them.
set -euo pipefail
cd "$(dirname "$0")/.."
studio=${VOICESTUDIO:-http://127.0.0.1:3900}
xh --ignore-stdin --quiet --check-status GET "$studio/health" || { echo "VoiceStudio is not running at $studio"; exit 1; }

node --input-type=module -e '
import { readdirSync } from "node:fs";
import { question, spell } from "./js/learn.js";
import { sight } from "./js/sight.js";
const voice = { en: "af_heart\tEnglish", fr: "ff_siwis\tFrench", es: "ef_dora\tSpanish" };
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
}' | while IFS=$'\t' read -r voice language path text; do
  # An existing clip stays, so a teacher's recording is never overwritten. Delete a clip to rebuild it.
  [ -f "$path" ] && continue
  mkdir -p "$(dirname "$path")"
  # speed .9: a little slower than talk, for a learner's ear
  id=$(xh --ignore-stdin --check-status --pretty=none --print=h --timeout 120 --multipart --download -o "$path.wav" \
    POST "$studio/generate" text="$text" language="$language" engine=mlx-audio preset_voice="$voice" speed=0.9 2>&1 |
    rg -o -i '^x-audio-id: *(\S+)' -r '$1')
  afconvert -f m4af -d aac -b 48000 "$path.wav" "$path"
  rm "$path.wav"
  # keep the app's own history clean of these 500 clips
  xh --ignore-stdin --quiet DELETE "$studio/history/$id" || true
done

fd -e m4a . audio/sounds -x basename {} .m4a | jq -Rn '[inputs] | sort' > audio/sounds/index.json
