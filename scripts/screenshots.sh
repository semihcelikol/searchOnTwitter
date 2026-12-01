#!/usr/bin/env bash
# Renders docs/source/screenshots.html into docs/images/ with headless Chrome.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
profile="$(mktemp -d)"
trap 'rm -rf "$profile"' EXIT

shot() { # lang scene size output scale
    "$chrome" --headless=new --user-data-dir="$profile" --hide-scrollbars --force-device-scale-factor="$5" \
        --window-size="$3" --screenshot="$root/docs/images/$4" \
        "file://$root/docs/source/screenshots.html?lang=$1&scene=$2" 2>/dev/null
}

mkdir -p "$root/docs/images"
for lang in en ja tr es; do
    for scene in 1 2 3; do
        shot "$lang" "$scene" 1280,800 "$lang-$scene.png" 1
    done
done
shot en banner 1280,400 banner.png 2
