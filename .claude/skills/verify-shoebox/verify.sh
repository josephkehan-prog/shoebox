#!/usr/bin/env bash
# Proves the park scene end to end in a real browser: data test, then one touch on the swing (motion, strip, audio).
set -euo pipefail
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
port=8137
out=.verify
mkdir -p "$out"

started=
if ! xh --quiet --ignore-stdin GET ":$port/js/words.js" >/dev/null 2>&1; then
  python3 -m http.server "$port" >/dev/null 2>&1 &
  started=$!
  sleep 1
fi
trap '[ -n "$started" ] && kill "$started"' EXIT

# doctor: the port must serve this app, not another project
title=$(xh --ignore-stdin --body GET ":$port/" | htmlq -t title)
[ "$title" = "Shoebox: the park" ] || { echo "port $port serves something else: $title"; exit 1; }

node --test

agent-browser set viewport 1366 768 >/dev/null
agent-browser open "http://localhost:$port/" >/dev/null
agent-browser eval 'localStorage.clear()' >/dev/null
agent-browser reload >/dev/null
sleep 1
agent-browser eval 'window.__plays=[];(()=>{const p=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){__plays.push(this.src.split("/audio/")[1]);return p.call(this)}})()' >/dev/null
agent-browser click '[data-word="swing"]' >/dev/null
sleep 1
agent-browser screenshot "$PWD/$out/swing.png" >/dev/null   # a relative path lands in the browser daemon's directory
result=$(agent-browser eval 'JSON.stringify({words:document.querySelectorAll("[data-word]").length,strip:document.querySelector("#strip b").textContent,moving:document.querySelectorAll(".go").length,plays:__plays})')
errors=$(agent-browser errors)
printf '%s\nerrors: %s\n' "$result" "${errors:-none}" | tee "$out/result.txt"

rg -q 'words.*14' "$out/result.txt" && rg -q 'strip.*swing' "$out/result.txt" && rg -q 'moving.*:1' "$out/result.txt" \
  && rg -q 'en/swing.m4a' "$out/result.txt" && [ -z "$errors" ] && echo "PASS: evidence in $out/"
