#!/usr/bin/env bash
# Builds the missing word, question and sentence clips from scenes/*/words.js and js/sight.js.
# The voice is designed from a description by Qwen3-TTS VoiceDesign (Apache-2.0) in the local VoiceStudio app,
# which must be running on this Mac. The owner picked this voice by ear on 2026-12-19.
# shortcut: a synthetic voice; a teacher's recordings replace it clip by clip (an existing clip is never overwritten).
# It does not make single sounds: audio/sounds/<id>.m4a must be a person's voice; this script only lists them.
set -euo pipefail
cd "$(dirname "$0")/.."
studio=${VOICESTUDIO:-http://127.0.0.1:3900}
xh --ignore-stdin --quiet --check-status GET "$studio/health" || { echo "VoiceStudio is not running at $studio"; exit 1; }

# The model is an app-wide choice in VoiceStudio: take it for this run, then put the owner's choice back.
choose() { xh --ignore-stdin --quiet --check-status POST "$studio/engines/select" family=tts backend_id="$1" ${2:+model_id="$2"}; }
was=$(xh --ignore-stdin --print=b GET "$studio/engines/tts")
trap 'choose mlx-audio "$(jq -r ".backends[] | select(.id == \"mlx-audio\") | .active_model_id" <<<"$was")"; choose "$(jq -r .active <<<"$was")"' EXIT
choose mlx-audio qwen3-tts

node --input-type=module -e '
import { readdirSync } from "node:fs";
import { question, spell } from "./js/learn.js";
import { sight } from "./js/sight.js";
const who = "A warm, clear woman who teaches kindergarten. She speaks slowly and kindly to a small child, with a smile in her voice.";
const voice = { en: who + " American accent.\tEnglish", fr: who + " She is French, from France.\tFrench", es: who + " She is Mexican.\tSpanish" };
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
  # One seed keeps the designed voice close from clip to clip. A model that speaks from a description sometimes
  # runs on after a short word; such a take is far too long for its text, so the next seed gets a turn.
  for try in 0 1 2 3 4 5 6 7; do
    id=$(xh --ignore-stdin --check-status --pretty=none --print=h --timeout 300 --multipart --download -o "$path.wav" \
      POST "$studio/generate" text="$text" language="$language" engine=mlx-audio instruct="$voice" seed="$((${SEED:-11} + try))" effect_preset=raw 2>&1 |
      rg -o -i '^x-audio-id: *(\S+)' -r '$1')
    # cut the silence at both ends, so one clip follows the last without a gap
    ffmpeg -nostdin -loglevel error -y -i "$path.wav" -c:a aac -b:a 64k \
      -af silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse "$path"
    rm "$path.wav"
    # keep the app's own history clean of these 500 clips
    xh --ignore-stdin --quiet DELETE "$studio/history/$id" || true
    secs=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$path")
    jq -ne --argjson s "$secs" --arg t "$text" '$s > 0.25 and $s < 0.9 + 0.11 * ($t | length)' >/dev/null && break
    rm "$path"
  done
  [ -f "$path" ] || { echo "no take of the right length for: $text"; exit 1; }
done

# Every clip plays at the same loudness, a teacher's recording included. The spoken part is measured without its
# silence; a clip more than 1 dB from the target is written again with the gain it needs, kept under clipping.
shopt -s nullglob
for f in audio/en/*.m4a audio/fr/*.m4a audio/es/*.m4a audio/sounds/*.m4a; do
  read -r mean peak < <(ffmpeg -nostdin -hide_banner -nostats -i "$f" \
    -af silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_threshold=-45dB,volumedetect -f null - 2>&1 |
    rg -o '(mean|max)_volume: (-?[0-9.]+)' -r '$2' | tr '\n' ' '; echo)
  gain=$(jq -n --argjson mean "$mean" --argjson peak "$peak" '[-20 - $mean, -1 - $peak] | min | . * 10 | round / 10')
  jq -ne --argjson g "$gain" '$g > -1 and $g < 1' >/dev/null && continue
  ffmpeg -nostdin -loglevel error -y -i "$f" -af "volume=${gain}dB" -c:a aac -b:a 64k "$f.level.m4a"
  mv "$f.level.m4a" "$f"
done

fd -e m4a . audio/sounds -x basename {} .m4a | jq -Rn '[inputs] | sort' > audio/sounds/index.json
