#!/usr/bin/env bash
set -euo pipefail
task=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
cd "$task/../../../.."
sha256sum --check --quiet "$task/inputs.sha256"
case "$1" in
  gate)
    python3 /linuxdev/github/mathematical-abstractions/scripts/sdd_store.py \
      --project . requirement-gate check --id LOGO-HELP-001
    ;;
  suite) npm test ;;
  build)
    npm run build
    cmp help.html dist/help.html
    ;;
  browser)
    PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH="${PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH:-$(command -v google-chrome)}" \
      node tests/pages-smoke.mjs
    ;;
  *) exit 2 ;;
esac
sha256sum --check --quiet "$task/inputs.sha256"
