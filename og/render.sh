#!/bin/sh
# Renders og/card.html to og.png (1200×630). Serve the site folder first:
#   python3 -m http.server -d . 8000
# then run og/render.sh [base URL] from the site folder. Needs Chromium or Chrome.
set -eu
base=${1:-http://127.0.0.1:8000}
browser=$(command -v chromium || command -v google-chrome-stable || command -v google-chrome)
profile=$(mktemp -d)
trap 'rm -rf "$profile"' EXIT
"$browser" --headless=new --disable-gpu --hide-scrollbars --no-first-run --user-data-dir="$profile" \
  --window-size=1200,630 --virtual-time-budget=3000 --screenshot="$PWD/og.png" "$base/og/card.html" 2>/dev/null
echo "wrote $PWD/og.png"
