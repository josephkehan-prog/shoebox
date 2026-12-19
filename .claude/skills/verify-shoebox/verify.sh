#!/usr/bin/env bash
# Proves the app end to end in a real browser: data tests, a touch (motion, sound tiles, clips), a sight word, Read it,
# home language, calm mode, the next-box tag, and in every scene that each word moves when touched.
set -euo pipefail
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
port=8137
out=.verify
mkdir -p "$out"

started=
if ! xh --quiet --ignore-stdin GET ":$port/js/learn.js" >/dev/null 2>&1; then
  python3 -m http.server "$port" >/dev/null 2>&1 &
  started=$!
  sleep 1
fi
trap '[ -n "$started" ] && kill "$started"' EXIT

# doctor: the port must serve this app, not another project
title=$(xh --ignore-stdin --body GET ":$port/" | htmlq -t title)
[ "$title" = "Shoebox" ] || { echo "port $port serves something else: $title"; exit 1; }

node --test

js() { agent-browser eval "$1"; }
spy='window.__plays=[];(()=>{const p=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){__plays.push(this.src.split("/audio/")[1]);return p.call(this)}})()'
agent-browser set viewport 1366 768 >/dev/null
agent-browser open "http://localhost:$port/" >/dev/null
js 'localStorage.clear()' >/dev/null
agent-browser reload >/dev/null
sleep 1
js "$spy" >/dev/null

agent-browser click '[data-word="swing"]' >/dev/null
moving=$(js 'document.querySelectorAll(".go").length')
sleep 5   # the word, then its sentence
agent-browser screenshot "$PWD/$out/swing.png" >/dev/null   # a relative path lands in the browser daemon's directory
touch=$(js 'JSON.stringify({words:document.querySelectorAll("[data-word]").length,strip:document.querySelector("#strip p").textContent,boxes:[...document.querySelectorAll("#strip .boxed .c")].map(c=>c.textContent).join("|"),plays:__plays})')

agent-browser click '#strip button.w:nth-of-type(2)' >/dev/null
sleep 1
sight=$(js '__plays.at(-1)')

agent-browser click '#read' >/dev/null
sleep 1
read=$(js 'JSON.stringify({strip:document.querySelector("#strip p").textContent,spoken:__plays.at(-1)})')
agent-browser screenshot "$PWD/$out/read-it.png" >/dev/null
agent-browser click '[data-word="swing"]' >/dev/null
sleep 1
card=$(js 'localStorage.read')
agent-browser click '#read' >/dev/null

agent-browser open "http://localhost:$port/?home=fr" >/dev/null
sleep 1
agent-browser click '[data-word="tree"]' >/dev/null
sleep 6
home=$(js 'document.querySelector("#strip i").textContent')
js 'localStorage.clear()' >/dev/null

agent-browser open "http://localhost:$port/" >/dev/null
sleep 1
agent-browser click '#calm' >/dev/null
agent-browser click '[data-word="jump"] .paper' >/dev/null
calm=$(js 'JSON.stringify([...new Set(document.querySelector("[data-word=jump]").getAnimations({subtree:true}).map(a=>a.animationName))])')
js 'localStorage.clear()' >/dev/null
agent-browser reload >/dev/null
sleep 1
agent-browser click '#next' >/dev/null
sleep 1
next=$(js 'document.title')

# every scene: a picture for the eye, and a touch on every word must start a motion
scenes=
for s in $(node --input-type=module -e 'import { scenes } from "./js/scenes.js"; console.log(scenes.join(" "))'); do
  agent-browser open "http://localhost:$port/?scene=$s" >/dev/null
  sleep 1
  agent-browser screenshot "$PWD/$out/scene-$s.png" >/dev/null
  still=$(js '[...document.querySelectorAll("[data-word]")].filter(el => { el.dispatchEvent(new MouseEvent("click", { bubbles: true })); return !el.getAnimations({ subtree: true }).length; }).map(el => el.dataset.word).join(",")')
  scenes="$scenes$(printf 'scene %s: title=%s words=%s still=%s' "$s" "$(js 'document.title')" "$(js 'document.querySelectorAll("[data-word]").length')" "$still")"$'\n'
done
sleep 1
js 'localStorage.clear()' >/dev/null

errors=$(agent-browser errors)
printf 'moving: %s\ntouch: %s\nsight: %s\nread: %s\ncard: %s\nhome: %s\ncalm: %s\nnext: %s\n%serrors: %s\n' \
  "$moving" "$touch" "$sight" "$read" "$card" "$home" "$calm" "$next" "$scenes" "${errors:-none}" | tee "$out/result.txt"

ok() { rg -q "$1" "$out/result.txt" || { echo "FAIL: no match for $1"; exit 1; }; }
ok '^moving: 1'
ok 'touch: .*words.*:14.*I see the swing\..*s\|w\|i\|ng.*en/swing\.m4a.*en/s-swing\.m4a'
ok 'sight: .*en/w-see\.m4a'
ok 'read: .*strip.*swing.*spoken.*en/w-see\.m4a'
ok 'card: .*swing.*box.*:1'
ok 'home: .*arbre'
ok 'calm: .*\[.*nod.*\]'
rg -q 'calm: .*,' "$out/result.txt" && { echo "FAIL: calm mode runs more than the nod"; exit 1; }
ok 'next: .*the farm'
[ "$(rg -c '^scene .*still=""$' "$out/result.txt")" = "$(fd -t d -d 1 . scenes | wc -l | tr -d ' ')" ] || { echo "FAIL: a word does not move, or a scene is missing"; exit 1; }
[ -z "$errors" ] && echo "PASS: evidence in $out/"
