"""Check current links and generated assets. Retain tool and input identities."""
import hashlib
import json
from pathlib import Path
import platform
import re
import shutil
import subprocess
import sys
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[4]
OUT = Path(__file__).resolve().parent / 'evidence'
CATALOG = Path('/linuxdev/github/mathematical-abstractions')


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def run(argv):
    result = subprocess.run(argv, cwd=ROOT, text=True, capture_output=True)
    return {'argv': argv, 'exitCode': result.returncode,
            'stdout': result.stdout, 'stderr': result.stderr}


assets = ['index.html', 'style.css'] + [p.relative_to(ROOT).as_posix()
                                               for p in sorted((ROOT / 'src').glob('*.js'))]
build = {name: {'source': sha(ROOT / name), 'generated': sha(ROOT / 'dist' / name)}
         for name in assets}
docs = ['README.md', 'PLAN.md', 'docs/spec.md', 'docs/architecture.md',
        'sdd-docs/README.md', 'sdd-docs/changes/consolidation-session.md',
        'sdd-docs/reviews/consolidation-session.md',
        'sdd-docs/formal-reasoning/logo/consolidation-session/README.md']
paths = assets + ['dist/' + p for p in assets] + docs
paths += [p.relative_to(ROOT).as_posix() for p in (ROOT / 'tests').glob('*.js')]
paths += ['package.json', 'scripts/build.mjs', 'sdd-docs/requirements/logo.md',
          'sdd-docs/architecture/session.md', 'sdd-docs/tests/session.md',
          'sdd-docs/formal-reasoning/logo/session/contract-cases.md',
          'sdd-docs/formal-reasoning/logo/session/consistency.md',
          'sdd-docs/database/requirement-gates/LOGO-SESSION-001.json']
paths += [p.relative_to(ROOT).as_posix() for p in Path(__file__).parent.glob('*.py')]
manifest = {p: sha(ROOT / p) for p in sorted(set(paths))}
tools = {name: run([name, '--version']) for name in ['node', 'npm', 'python3', 'google-chrome']}
tools['platform'] = platform.platform()
tools['executables'] = {name: sha(Path(shutil.which(name)).resolve())
                        for name in ['node', 'python3']}
tools['externalCheckers'] = {str(CATALOG / 'scripts' / name): sha(CATALOG / 'scripts' / name)
                            for name in ['sdd_store.py', 'catalog.py']}
for name, value in [('manifest.json', manifest), ('toolchain.json', tools)]:
    (OUT / name).write_text(json.dumps(value, indent=2) + '\n')
links = []
for name in docs:
    for target in re.findall(r'\]\(([^)]+)\)', (ROOT / name).read_text()):
        if ':' in target or target.startswith('#'):
            continue
        target = unquote(target.split('#')[0])
        path = (ROOT / name).parent.joinpath(target)
        links.append({'document': name, 'target': target,
                      'exists': path == OUT / 'checks.json' or path.exists()})
checks = {'build': build, 'links': links,
          'passed': all(v['source'] == v['generated'] for v in build.values())
          and all(v['exists'] for v in links)}
(OUT / 'checks.json').write_text(json.dumps(checks, indent=2) + '\n')
print(json.dumps({'passed': checks['passed'], 'assets': len(build), 'links': len(links)}))
sys.exit(0 if checks['passed'] else 1)
