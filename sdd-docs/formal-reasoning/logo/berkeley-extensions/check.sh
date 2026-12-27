#!/usr/bin/env bash
set -euo pipefail

task=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
cd "$task/../../../.."
sha256sum --check --quiet "$task/inputs.sha256"
case "$1" in
  gate)
    python /linuxdev/github/mathematical-abstractions/scripts/sdd_store.py --project . requirement-gate check --id LOGO-BERKELEY-EXTENSIONS-002
    ;;
  suite) npm test ;;
  build)
    npm run build
    cmp src/logo.js dist/src/logo.js
    cmp src/app.js dist/src/app.js
    ;;
  browser) node "$task/browser-check.mjs" ;;
  *) exit 2 ;;
esac
sha256sum --check --quiet "$task/inputs.sha256"
