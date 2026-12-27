#!/usr/bin/env bash
set -euo pipefail
task=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
cd "$task/../../../.."
a=/linuxdev/github/mathematical-abstractions/scripts
sha256sum --check --quiet "$task/inputs.sha256"
case "$1" in
  gate) python3 "$a/sdd_store.py" --project . requirement-gate check --id LOGO-FRACTIONAL-SETXY-001 ;;
  compare)
    baseline=$(mktemp --suffix=.mjs)
    trap 'rm -f -- "$baseline"' EXIT
    patch --silent --reverse --output="$baseline" src/logo.js < "$task/consolidation.patch"
    expected=6dd800f0909698b5a81360729cf1c0b35048a919ad4c3435a38cb41a930304eb
    printf '%s  %s\n' "$expected" "$baseline" | sha256sum --check --quiet
    node "$task/compare.mjs" "$baseline"
    ;;
  suite) npm test ;;
  build)
    npm run build
    cmp src/logo.js dist/src/logo.js
    ;;
  browser) PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/google-chrome node tests/pages-smoke.mjs ;;
  *) exit 2 ;;
esac
sha256sum --check --quiet "$task/inputs.sha256"
