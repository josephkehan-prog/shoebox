# Serve the app at http://localhost:8137
serve:
    python3 -m http.server 8137

test:
    node --test

# Rebuild audio/ from js/words.js (macOS only)
audio:
    scripts/make-audio.sh
