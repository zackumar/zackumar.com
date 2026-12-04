#!/usr/bin/env bash
# Renders the first page of public/files/resume.pdf to a WebP preview image.
# Run after updating the resume: npm run resume:preview
# Needs poppler (pdftoppm) and webp (cwebp): brew install poppler webp
set -euo pipefail

cd "$(dirname "$0")/.."
pdf=public/files/resume.pdf
out=public/assets/images/resume.webp
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# 2000px wide keeps text sharp on high-density screens at the page's max width.
pdftoppm -f 1 -l 1 -singlefile -png -scale-to-x 2000 -scale-to-y -1 "$pdf" "$tmp/page"
cwebp -quiet -q 85 "$tmp/page.png" -o "$out"
echo "Wrote $out ($(du -h "$out" | cut -f1 | tr -d ' '))"
