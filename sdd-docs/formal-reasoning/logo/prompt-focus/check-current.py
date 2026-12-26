"""Check build identity, local document links and the final finite browser result."""
from pathlib import Path
import json, re, subprocess, platform
from urllib.parse import unquote
ROOT=Path(__file__).resolve().parents[4]
OUT=Path(__file__).resolve().parent/'evidence'
assets=['index.html','style.css']+[str(p.relative_to(ROOT)) for p in sorted((ROOT/'src').glob('*.js'))]
match={p:(ROOT/p).read_bytes()==(ROOT/'dist'/p).read_bytes() for p in assets}
links=0; broken=[]
files=[ROOT/p for p in ['README.md','PLAN.md','docs/spec.md','docs/architecture.md','sdd-docs/README.md']]
files += [p for p in (ROOT/'sdd-docs').rglob('prompt-focus.md')]
files += [Path(__file__).resolve().parent/'README.md']
for file in files:
 for target in re.findall(r'\]\(([^)]+)\)',file.read_text()):
  if re.match(r'(?:[a-z]+:|#)',target):continue
  target=unquote(target.split('#')[0].strip('<>')); links+=1
  if not (file.parent/target).resolve().exists():broken.append({'file':str(file.relative_to(ROOT)),'target':target})
result=json.loads((OUT/'browser-results.json').read_text())
check={'assets':match,'localLinksChecked':links,'brokenLinks':broken,'browserPassed':result['passed'],'browserFailed':result['failed']}
(OUT/'checks.json').write_text(json.dumps(check,indent=2)+'\n')
toolchain={'platform':platform.platform(),'python':platform.python_version(),'node':subprocess.check_output(['node','--version'],text=True).strip(),'chrome':subprocess.check_output(['google-chrome','--version'],text=True).strip()}
(OUT/'toolchain.json').write_text(json.dumps(toolchain,indent=2)+'\n')
diff=subprocess.run(['git','diff','--check'],cwd=ROOT,text=True,capture_output=True)
(OUT/'diff-check.txt').write_text(diff.stdout+diff.stderr or 'PASS: git diff --check\n')
print(json.dumps(check,indent=2))
assert all(match.values()) and not broken and result['failed']==0 and diff.returncode==0
