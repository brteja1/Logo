#!/usr/bin/env bash
set -euo pipefail

task=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
cd "$task/../../../.."
sha256sum --check --quiet "$task/inputs.sha256"
case "$1" in
  gate)
    python3 /linuxdev/github/mathematical-abstractions/scripts/sdd_store.py --project . requirement-gate check --id LOGO-EDITOR-GEOMETRY-001
    ;;
  suite) npm test ;;
  build)
    npm run build
    for file in index.html style.css src/app.js src/pane.js; do cmp "$file" "dist/$file"; done
    ;;
  browser)
    baseline=$(mktemp -d)
    trap 'rm -rf -- "$baseline"' EXIT
    git archive 6622020526b249591d8954ef29a6fe38e1b05b48 dist | tar -x -C "$baseline"
    node "$task/browser-check.mjs" "$baseline/dist"
    ;;
  *) exit 2 ;;
esac
sha256sum --check --quiet "$task/inputs.sha256"
