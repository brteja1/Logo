"""Check current consolidation inputs, static assets and local document targets."""
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
OUT = Path(__file__).resolve().parent / 'evidence'
files = ['index.html', 'style.css'] + [str(p.relative_to(ROOT)) for p in sorted((ROOT / 'src').glob('*.js'))]
assets = {name: (ROOT / name).read_bytes() == (ROOT / 'dist' / name).read_bytes() for name in files}
extra = sorted(str(p.relative_to(ROOT / 'dist')) for p in (ROOT / 'dist').rglob('*') if p.is_file() and str(p.relative_to(ROOT / 'dist')) not in files)
docs = ['README.md', 'PLAN.md', 'docs/spec.md', 'docs/architecture.md', 'sdd-docs/README.md', 'sdd-docs/plans/all-commands.md']
docs += [str(p.relative_to(ROOT)) for parent in ['architecture','plans','implementation','tests','reviews','changes'] for p in (ROOT / 'sdd-docs' / parent).glob('implementation-consolidation.md')]
docs += [str(p.relative_to(ROOT)) for p in Path(__file__).resolve().parent.glob('*.md')]
links = []
for name in docs:
    for ref in re.findall(r'\]\(([^)]+)\)', (ROOT / name).read_text()):
        if ref.startswith(('http:', 'https:', '#', 'mailto:')):
            continue
        target = (ROOT / name).parent / ref.split('#')[0]
        links.append({'source': name, 'target': ref, 'exists': target.exists()})
log = (OUT / 'automated.txt').read_text()
counts = [int(x) for x in re.findall(r'^# tests (\d+)$', log, re.M)]
fails = [int(x) for x in re.findall(r'^# fail (\d+)$', log, re.M)]
browser = json.loads((OUT / 'browser-results.json').read_text())
report = {'assetEquality': assets, 'unexpectedAssets': extra, 'links': links,
          'automatedTests': sum(counts), 'automatedFailures': sum(fails),
          'automatedSuites': len(counts), 'browserChecks': browser['total'], 'browserFailures': browser['failed']}
(OUT / 'checks.json').write_text(json.dumps(report, indent=2) + '\n')
print(json.dumps({k:v for k,v in report.items() if k not in ['links','assetEquality']}, indent=2))
assert all(assets.values()) and not extra, 'Static build differs from sources'
assert all(link['exists'] for link in links), 'Missing local document target'
assert len(counts) == 8 and sum(counts) == 63 and sum(fails) == 0
assert browser['total'] == 51 and browser['failed'] == 0
