#!/usr/bin/env bash
set -euo pipefail

task=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
cd "$task/../../../.."

if [[ "$1" == baseline ]]; then
  sha256sum --check --quiet "$task/baseline.sha256"
  npm test
  sha256sum --check --quiet "$task/baseline.sha256"
  exit
fi

sha256sum --check --quiet "$task/inputs.sha256"
case "$1" in
  differential)
    reference=$(mktemp)
    trap 'rm -f -- "$reference"' EXIT
    git show 00934dce06a116594fdd36b5318fb26718058f52:src/logo.js >"$reference"
    reference_hash=$(awk '$2 == "src/logo.js" { print $1 }' "$task/baseline.sha256")
    printf '%s  %s\n' "$reference_hash" "$reference" | sha256sum --check --quiet
    node "$task/compare.mjs" "$reference"
    ;;
  automated) npm test ;;
  build)
    npm run build
    cmp src/logo.js dist/src/logo.js
    ;;
  browser)
    cmp src/logo.js dist/src/logo.js
    node "$task/browser-check.mjs"
    ;;
  *) exit 2 ;;
esac
sha256sum --check --quiet "$task/inputs.sha256"
