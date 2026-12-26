"""Focused Linux Chrome checks for HDR-001..003 (LOGO title visibility and collapsible narrow toolbar)."""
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

profile = tempfile.mkdtemp(prefix='logo-apply-icon-chrome-')
browser = subprocess.Popen(
    [
        'google-chrome', '--headless', '--no-sandbox', '--disable-gpu',
        '--disable-dev-shm-usage', '--no-first-run',
        '--remote-debugging-port=9235', '--remote-debugging-address=127.0.0.1',
        '--remote-allow-origins=http://127.0.0.1:9235',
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
            pages = json.load(urllib.request.urlopen('http://127.0.0.1:9235/json'))
            page = next(p for p in pages if p['type'] == 'page')
            break
        except Exception:
            time.sleep(0.1)
    else:
        raise RuntimeError('Chrome loopback access failed')

    ws = websocket.create_connection(page['webSocketDebuggerUrl'], origin='http://127.0.0.1:9235', timeout=20)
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

    def edit(text):
        evaluate("(() => { const e = document.getElementById('expanded-source'); e.value = " + json.dumps(text) + "; e.dispatchEvent(new Event('input', {bubbles:true})); })()")
    def submit(text):
        evaluate("(() => { const p = document.getElementById('prompt'); p.value = " + json.dumps(text) + "; p.dispatchEvent(new KeyboardEvent('keydown', {key:'Enter',bubbles:true})); })()")
        time.sleep(0.1)
    submit('EDIT')
    check('Apply and Close visible; overlay Run and Stop absent', "document.getElementById('expanded-program').open && !!document.getElementById('apply') && !!document.getElementById('minimize') && !document.getElementById('expanded-run') && !document.getElementById('expanded-stop')")
    check('Apply and Close have aligned equal boxes and glyphs', """(() => {
      const a = document.getElementById('apply'), c = document.getElementById('minimize');
      const ar = a.getBoundingClientRect(), cr = c.getBoundingClientRect();
      const ag = a.querySelector('svg').getBoundingClientRect(), cg = c.querySelector('svg').getBoundingClientRect();
      return ar.width === 32 && ar.height === 32 && cr.width === 32 && cr.height === 32
        && Math.abs(ar.top - cr.top) < 1 && ag.width === 18 && ag.height === 18
        && cg.width === 18 && cg.height === 18 && a.textContent.trim() === ''
        && a.getAttribute('aria-label') === 'Apply program' && a.title === 'Apply program';
    })()""")
    before = evaluate("document.getElementById('position').textContent")
    edit('TO P\nPRINT 42\nEND\nFD 10')
    evaluate("document.getElementById('apply').click()")
    check('Apply retains overlay, clears unapplied state and retains unsaved state', "document.getElementById('expanded-program').open && !document.getElementById('editor-state').textContent.includes('Changes not applied') && document.getElementById('editor-state').textContent.includes('Unsaved changes')")
    check('Apply does not execute main movement', "document.getElementById('position').textContent === " + json.dumps(before))
    edit('TO BROKEN')
    evaluate("document.getElementById('apply').click()")
    check('Invalid Apply retains draft and reports diagnostic', "document.getElementById('expanded-source').value === 'TO BROKEN' && document.getElementById('expanded-message').textContent.includes('Missing END')")
    evaluate("document.getElementById('minimize').click()")
    submit('P')
    check('Invalid Apply retains last valid active procedure', "document.getElementById('output').textContent.includes('42')")
    submit('REPEAT 100000000 []')
    check('Apply disabled during execution', "document.getElementById('apply').disabled")
    evaluate("document.getElementById('run').click()")
    check('Apply enabled after Stop', "!document.getElementById('apply').disabled")
    evaluate("window.showSaveFilePicker = () => new Promise((resolve,reject) => window.__rejectSave = reject); document.getElementById('save').click()")
    time.sleep(0.05)
    check('Apply disabled during Save transaction', "document.getElementById('apply').disabled")
    evaluate("window.__rejectSave(new DOMException('Cancelled','AbortError'))")
    time.sleep(0.05)
    check('Apply enabled after Save cancellation', "!document.getElementById('apply').disabled")
    summary = {
        'total': len(results),
        'passed': sum(1 for r in results if r['pass']),
        'failed': sum(1 for r in results if not r['pass']),
        'results': results,
    }
    (OUT / 'browser-results.json').write_text(json.dumps(summary, indent=2) + '\n')
    print(json.dumps(summary, indent=2))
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

if summary['failed']: raise SystemExit(1)
