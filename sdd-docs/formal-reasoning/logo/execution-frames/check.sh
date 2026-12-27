#!/usr/bin/env bash
set -euo pipefail

task=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
cd "$task/../../../.."
sha256sum --check --quiet "$task/inputs.sha256"

case "$1" in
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
