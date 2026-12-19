# Serve the app at http://localhost:8137
serve:
    python3 -m http.server 8137

test:
    node --test

# Build the missing clips in audio/ from scenes/*/words.js and list the recorded sounds (macOS only)
audio:
    scripts/make-audio.sh
