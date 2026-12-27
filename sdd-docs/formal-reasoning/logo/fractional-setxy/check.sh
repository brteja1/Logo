#!/usr/bin/env bash
set -euo pipefail

task=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
cd "$task/../../../.."
sha256sum --check --quiet "$task/inputs.sha256"
case "$1" in
  gate)
    python3 /linuxdev/github/mathematical-abstractions/scripts/sdd_store.py --project . requirement-gate check --id LOGO-FRACTIONAL-SETXY-001
    ;;
  suite) npm test ;;
  build)
    npm run build
    for file in src/logo.js src/assist.js; do cmp "$file" "dist/$file"; done
    ;;
  browser) PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/google-chrome node tests/pages-smoke.mjs ;;
  *) exit 2 ;;
esac
sha256sum --check --quiet "$task/inputs.sha256"
