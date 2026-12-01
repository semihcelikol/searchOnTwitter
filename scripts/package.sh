#!/usr/bin/env bash
# Builds one clean store package per browser into dist/.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$root/dist"

for target in firefox chrome; do
    version="$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' "$root/$target/manifest.json")"
    output="$root/dist/search-on-x-$target-$version.zip"
    rm -f "$output"
    # Only the listed paths are packaged, so .git can never be included.
    (cd "$root/$target" && zip -qrX "$output" manifest.json background.js options.html options.css options.js icons apps _locales -x '*.DS_Store')
    echo "$output"
done
