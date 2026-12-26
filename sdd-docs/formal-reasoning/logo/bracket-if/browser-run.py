"""Focused Linux Chrome checks for TBC-001..002 and retained MTH, CND, EDX behavior."""
import functools
import http.server
import json
import shutil
import socketserver
import subprocess
import tempfile
import threading
import time
import urllib.request
from pathlib import Path
import websocket

ROOT = Path(__file__).resolve().parents[4]
DIST = ROOT / 'dist'
OUT = Path(__file__).resolve().parent / 'evidence'
OUT.mkdir(parents=True, exist_ok=True)


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


handler = functools.partial(QuietHandler, directory=str(DIST))
httpd = socketserver.TCPServer(('127.0.0.1', 0), handler)
port = httpd.server_address[1]
server_thread = threading.Thread(target=httpd.serve_forever, daemon=True)
server_thread.start()

profile = tempfile.mkdtemp(prefix='logo-bracket-if-chrome-')
browser = subprocess.Popen(
    [
        'google-chrome', '--headless', '--no-sandbox', '--disable-gpu',
        '--disable-dev-shm-usage', '--no-first-run',
        '--remote-debugging-port=9233', '--remote-debugging-address=127.0.0.1',
        '--remote-allow-origins=http://127.0.0.1:9233',
        '--user-data-dir=' + profile, 'about:blank'
    ],
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)

results = []
ws = None
try:
    for _ in range(100):
        try:
            pages = json.load(urllib.request.urlopen('http://127.0.0.1:9233/json'))
            page = next(p for p in pages if p['type'] == 'page')
            break
        except Exception:
            time.sleep(0.1)
    else:
        raise RuntimeError('Chrome loopback access failed')

    ws = websocket.create_connection(page['webSocketDebuggerUrl'], origin='http://127.0.0.1:9233', timeout=20)
    seq = 0

    def call(method, params=None):
        global seq
        seq += 1
        ws.send(json.dumps({'id': seq, 'method': method, 'params': params or {}}))
        while True:
            resp = json.loads(ws.recv())
            if resp.get('id') == seq:
                if 'error' in resp:
                    raise RuntimeError(resp['error'])
                return resp.get('result', {})

    def evaluate(js):
        res = call('Runtime.evaluate', {'expression': js, 'returnByValue': True, 'awaitPromise': True})
        if 'exceptionDetails' in res:
            raise RuntimeError(res['exceptionDetails'])
        return res.get('result', {}).get('value')

    def check(label, js):
        val = evaluate(js)
        results.append({'check': label, 'pass': bool(val), 'value': val})

    def size(w, h):
        call('Emulation.setDeviceMetricsOverride', {'width': w, 'height': h, 'deviceScaleFactor': 1, 'mobile': False})
        time.sleep(0.12)

    def key(k):
        vk = {'Escape': 27, 'Enter': 13}.get(k, 0)
        for kind in ('keyDown', 'keyUp'):
            call('Input.dispatchKeyEvent', {'type': kind, 'key': k, 'code': k, 'windowsVirtualKeyCode': vk})

    call('Page.enable')
    call('Runtime.enable')
    call('Page.navigate', {'url': f'http://127.0.0.1:{port}/index.html'})
    time.sleep(0.5)

    logo_visible_js = """(() => {
      const h1 = document.querySelector('.identity h1');
      const r = h1.getBoundingClientRect();
      const s = getComputedStyle(h1);
      const tb = document.querySelector('.toolbar').getBoundingClientRect();
      return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0
        && r.left >= 0 && r.top >= 0 && r.right <= tb.left + 1 && h1.textContent.trim().startsWith('LOGO');
    })()"""

    collapsed = """(() => {
      const t = document.getElementById('toolbar-toggle');
      return getComputedStyle(t).display !== 'none'
        && t.getAttribute('aria-expanded') === 'false'
        && getComputedStyle(document.getElementById('toolbar-actions')).display === 'none';
    })()"""
    expanded = """(() => {
      const t = document.getElementById('toolbar-toggle');
      const a = document.getElementById('toolbar-actions');
      const r = a.getBoundingClientRect();
      return t.getAttribute('aria-expanded') === 'true'
        && getComputedStyle(a).display !== 'none'
        && r.top >= t.getBoundingClientRect().bottom
        && r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight
        && a.querySelectorAll('button').length === 4
        && [...a.querySelectorAll('button')].every(b => {
          const r = b.getBoundingClientRect(); return r.width >= 32 && r.height >= 32;
        });
    })()"""
    for w, h in ((1280, 900), (640, 480), (360, 480), (320, 240), (640, 200)):
        size(w, h)
        check(f'{w}x{h}: initially collapsed', collapsed)
        check(f'{w}x{h}: LOGO visible', logo_visible_js)
        evaluate("document.getElementById('toolbar-toggle').click()")
        check(f'{w}x{h}: toggle expands bounded actions', expanded)
        check(f'{w}x{h}: LOGO retained when expanded', logo_visible_js)
        evaluate("document.getElementById('toolbar-toggle').click()")
        check(f'{w}x{h}: toggle collapses', collapsed)
        evaluate("document.getElementById('toolbar-toggle').click()")
        key('Escape')
        check(f'{w}x{h}: Escape collapses', collapsed)
        check(f'{w}x{h}: Escape focuses toggle', "document.activeElement === document.getElementById('toolbar-toggle')")
        evaluate("document.getElementById('toolbar-toggle').click()")
        call('Input.dispatchMouseEvent', {'type': 'mousePressed', 'x': 2, 'y': h - 2, 'button': 'left', 'clickCount': 1})
        call('Input.dispatchMouseEvent', {'type': 'mouseReleased', 'x': 2, 'y': h - 2, 'button': 'left', 'clickCount': 1})
        check(f'{w}x{h}: outside pointer collapses', collapsed)
    size(360, 480)
    evaluate("document.getElementById('toolbar-toggle').click()")
    size(1280, 900)
    check('resize retains expanded floating row', expanded)
    key('Escape')
    check('resize allows collapse', collapsed)
    evaluate("document.getElementById('toolbar-toggle').click(); document.getElementById('run').click()")
    time.sleep(0.4)
    check('toolbar Run executes starter source', "document.getElementById('message').textContent === 'Finished.'")
    key('Escape')
    # Browser module integration, using the built interpreter.
    check('arithmetic and conditional output', """(async () => {
      const {compile, execute} = await import('./src/logo.js');
      let text = '';
      for (const _ of execute(compile('PRINT 2+3*4\\nIF 3 < 4 PRINT "YES ELSE PRINT "NO'), undefined, e => { if(e.type === 'text') text += e.text; })) {}
      return text === '14\\nYES\\n';
    })()""")
    check('Boolean operators reject either invalid input', """(async () => {
      const {compile, execute} = await import('./src/logo.js');
      for (const source of ['PRINT BOTH "FALSE "MAYBE', 'PRINT EITHER "TRUE "MAYBE']) {
        let failed = false;
        try { for (const _ of execute(compile(source))) {} } catch (e) { failed = /inputs must be TRUE or FALSE/.test(e.message); }
        if (!failed) return false;
      }
      return true;
    })()""")
    # Open overlay via EDIT
    evaluate("""(() => {
      const p = document.getElementById('prompt');
      p.value = 'EDIT';
      p.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    })()""")
    time.sleep(0.1)

    check('overlay open with only one close icon button in .editor-actions', """(() => {
      const dlg = document.getElementById('expanded-program');
      const btns = [...dlg.querySelectorAll('.editor-actions button')];
      const min = document.getElementById('minimize');
      const r = min.getBoundingClientRect();
      return dlg.open
        && btns.length === 1
        && btns[0] === min
        && !!min.querySelector('svg')
        && min.textContent.trim() === ''
        && min.getAttribute('aria-label') === 'Close program editor'
        && r.width >= 32 && r.height >= 32
        && !document.getElementById('apply')
        && !document.getElementById('expanded-run')
        && !document.getElementById('expanded-stop');
    })()""")

    # Edit draft and close via #minimize
    evaluate("""(() => {
      const ed = document.getElementById('expanded-source');
      ed.value += '\\nPRINT 42';
      ed.dispatchEvent(new Event('input', { bubbles: true }));
      document.getElementById('minimize').click();
    })()""")
    time.sleep(0.1)

    check('minimize closes overlay, retains draft, and focuses prompt', """(() => {
      const dlg = document.getElementById('expanded-program');
      const ed = document.getElementById('expanded-source');
      return !dlg.open
        && ed.value.endsWith('PRINT 42')
        && document.getElementById('source-status').textContent.includes('Unsaved changes')
        && document.activeElement === document.getElementById('prompt');
    })()""")

    # Test Save with showSaveFilePicker (AbortError first, then success)
    evaluate("""(() => {
      window.__savedWrites = [];
      window.showSaveFilePicker = async (opts) => {
        window.__lastSaveOpts = opts;
        throw new DOMException('User cancelled', 'AbortError');
      };
      document.getElementById('save').click();
    })()""")
    time.sleep(0.15)
    check('Save AbortError cancels cleanly and keeps dirty status', """(() => {
      return window.__lastSaveOpts?.suggestedName === 'program.logo'
        && document.getElementById('source-status').textContent.includes('Unsaved changes')
        && !document.getElementById('retained').open;
    })()""")

    evaluate("""(() => {
      window.showSaveFilePicker = async (opts) => ({
        name: 'custom-tree.logo',
        createWritable: async () => ({
          write: async (data) => window.__savedWrites.push(data),
          close: async () => {}
        })
      });
      document.getElementById('save').click();
    })()""")
    time.sleep(0.15)
    check('Save via showSaveFilePicker writes draft, updates filename and clears Unsaved changes', """(() => {
      return window.__savedWrites.length === 1
        && window.__savedWrites[0].endsWith('PRINT 42')
        && document.getElementById('filename').textContent === 'custom-tree.logo'
        && !document.getElementById('source-status').textContent.includes('Unsaved changes')
        && !document.getElementById('retained').open;
    })()""")

    # Test fallback when showSaveFilePicker is absent
    evaluate("""(() => {
      delete window.showSaveFilePicker;
      document.getElementById('save').click();
    })()""")
    time.sleep(0.15)
    check('Save falls back to #save-as filename dialog when showSaveFilePicker is unavailable', """(() => {
      const dlg = document.getElementById('save-as');
      const open = dlg.open;
      if (open) {
        document.getElementById('save-name').value = 'fallback-name.logo';
        dlg.close('save');
      }
      return open;
    })()""")
    time.sleep(0.15)
    check('Confirming #save-as opens #retained confirmation dialog', """(() => {
      const dlg = document.getElementById('retained');
      const open = dlg.open;
      if (open) dlg.close('cancel');
      return open;
    })()""")

    call('Page.captureScreenshot')
    shot = call('Page.captureScreenshot', {'format': 'png'})
    import base64
    (OUT / 'desktop.png').write_bytes(base64.b64decode(shot['data']))
    check('bracketed IF true false nested and STOP integration', """(async () => {
      const {compile, execute} = await import('./src/logo.js');
      let text = '';
      const source = 'TO P :N\\nIF :N < 5 [PRINT :N STOP]\\nPRINT 99\\nEND\\nIF "FALSE [PRINT 8] PRINT 1\\nIF "TRUE [IF "TRUE [P 2]] PRINT 3';
      for (const _ of execute(compile(source), undefined, e => { if(e.type === 'text') text += e.text; })) {}
      return text === '1\\n2\\n3\\n';
    })()""")
    summary = {
        'total': len(results),
        'passed': sum(1 for r in results if r['pass']),
        'failed': sum(1 for r in results if not r['pass']),
        'results': results,
    }
    (OUT / 'browser-results.json').write_text(json.dumps(summary, indent=2) + '\n')
    print(json.dumps({'total': summary['total'], 'passed': summary['passed'], 'failed': summary['failed']}))
finally:
    if ws:
        ws.close()
    browser.terminate()
    try:
        browser.wait(timeout=5)
    except subprocess.TimeoutExpired:
        browser.kill()
    httpd.shutdown()
    shutil.rmtree(profile, ignore_errors=True)

if summary['failed']:
    raise SystemExit(1)
