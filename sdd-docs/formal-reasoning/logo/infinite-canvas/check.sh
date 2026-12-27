#!/usr/bin/env bash
set -euo pipefail
task=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
cd "$task/../../../.."
store=/linuxdev/github/mathematical-abstractions/scripts/sdd_store.py
sha256sum --check --quiet "$task/inputs.sha256"
case "$1" in
  gate) python3 "$store" --project . requirement-gate check --id LOGO-INFINITE-CANVAS-002 ;;
  suite) npm test ;;
  build)
    npm run build
    cmp src/app.js dist/src/app.js
    cmp src/logo.js dist/src/logo.js
    cmp index.html dist/index.html
    cmp style.css dist/style.css
    ;;
  browser) node tests/pages-smoke.mjs ;;
  *) exit 2 ;;
esac
sha256sum --check --quiet "$task/inputs.sha256"
