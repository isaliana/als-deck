#!/bin/sh
# Rebuild ALS_Deck.html and print it to ALS_Deck.pdf with headless Chrome.
# Usage: sh src/render_pdf.sh      (set CHROME=/path/to/chrome if it is not in the macOS default location)
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
python3 src/build.py
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/ALS_Deck.pdf" "file://$PWD/ALS_Deck.html"
