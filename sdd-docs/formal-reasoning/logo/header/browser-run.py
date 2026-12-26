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

profile = tempfile.mkdtemp(prefix='logo-header-chrome-')
browser = subprocess.Popen(
    [
        'google-chrome', '--headless', '--no-sandbox', '--disable-gpu',
        '--disable-dev-shm-usage', '--no-first-run',
        '--remote-debugging-port=9231', '--remote-debugging-address=127.0.0.1',
        '--remote-allow-origins=http://127.0.0.1:9231',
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
            pages = json.load(urllib.request.urlopen('http://127.0.0.1:9231/json'))
            page = next(p for p in pages if p['type'] == 'page')
            break
        except Exception:
            time.sleep(0.1)
    else:
        raise RuntimeError('Chrome loopback access failed')

    ws = websocket.create_connection(page['webSocketDebuggerUrl'], origin='http://127.0.0.1:9231', timeout=20)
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

    for w, h in ((1280, 900), (640, 480)):
        size(w, h)
        check(f'{w}x{h}: LOGO title visible at top left without toolbar overlap', logo_visible_js)
        check(f'{w}x{h}: toggle hidden and 4 buttons inline >=32px', """(() => {
          const t = document.getElementById('toolbar-toggle');
          const a = document.getElementById('toolbar-actions');
          const btns = [...a.querySelectorAll('button')];
          return getComputedStyle(t).display === 'none'
            && getComputedStyle(a).display !== 'none'
            && btns.length === 4
            && btns.every(b => { const r = b.getBoundingClientRect(); return r.width >= 32 && r.height >= 32; });
        })()""")

    for w, h in ((480, 480), (360, 480), (320, 240)):
        size(w, h)
        check(f'{w}x{h}: LOGO title visible at top left', logo_visible_js)
        check(f'{w}x{h}: toggle visible and actions collapsed', """(() => {
          const t = document.getElementById('toolbar-toggle');
          const a = document.getElementById('toolbar-actions');
          const tr = t.getBoundingClientRect();
          return getComputedStyle(t).display !== 'none'
            && t.getAttribute('aria-expanded') === 'false'
            && tr.width >= 32 && tr.height >= 32
            && getComputedStyle(a).display === 'none';
        })()""")

    # Test expand/collapse interactions at 360x480
    size(360, 480)
    evaluate("document.getElementById('toolbar-toggle').click()")
    time.sleep(0.05)
    check('360x480: click toggle expands toolbar actions inside viewport', """(() => {
      const t = document.getElementById('toolbar-toggle');
      const a = document.getElementById('toolbar-actions');
      const ar = a.getBoundingClientRect();
      const btns = [...a.querySelectorAll('button')];
      return t.getAttribute('aria-expanded') === 'true'
        && getComputedStyle(a).display !== 'none'
        && ar.right <= window.innerWidth + 1 && ar.left >= 0
        && btns.every(b => { const r = b.getBoundingClientRect(); return r.width >= 32 && r.height >= 32; });
    })()""")
    check('360x480: LOGO still visible when toolbar expanded', logo_visible_js)

    key('Escape')
    time.sleep(0.05)
    check('360x480: Escape collapses toolbar and focuses toggle', """(() => {
      const t = document.getElementById('toolbar-toggle');
      const a = document.getElementById('toolbar-actions');
      return t.getAttribute('aria-expanded') === 'false'
        && getComputedStyle(a).display === 'none'
        && document.activeElement === t;
    })()""")

    # Re-expand and test outside click
    evaluate("document.getElementById('toolbar-toggle').click()")
    time.sleep(0.05)
    call('Input.dispatchMouseEvent', {'type': 'mousePressed', 'x': 20, 'y': 200, 'button': 'left', 'clickCount': 1})
    call('Input.dispatchMouseEvent', {'type': 'mouseReleased', 'x': 20, 'y': 200, 'button': 'left', 'clickCount': 1})
    time.sleep(0.05)
    check('360x480: outside click collapses toolbar', """(() => {
      const t = document.getElementById('toolbar-toggle');
      const a = document.getElementById('toolbar-actions');
      return t.getAttribute('aria-expanded') === 'false' && getComputedStyle(a).display === 'none';
    })()""")

    # Re-expand and run starter program
    evaluate("document.getElementById('toolbar-toggle').click()")
    time.sleep(0.05)
    evaluate("document.getElementById('run').click()")
    time.sleep(0.35)
    check('360x480: Run from expanded toolbar executes program', """(() => {
      const msg = document.getElementById('message').textContent;
      return msg === 'Finished.' || msg.startsWith('Running');
    })()""")

    # Resize back to 640x480 clears expanded state
    size(640, 480)
    check('640x480 after narrow: expanded state cleared and inline toolbar shown', """(() => {
      const tb = document.querySelector('.toolbar');
      const t = document.getElementById('toolbar-toggle');
      const a = document.getElementById('toolbar-actions');
      return !tb.classList.contains('expanded')
        && t.getAttribute('aria-expanded') === 'false'
        && getComputedStyle(t).display === 'none'
        && getComputedStyle(a).display !== 'none';
    })()""")

    # Short viewports
    for w, h in ((640, 320), (640, 200)):
        size(w, h)
        check(f'{w}x{h}: LOGO title visible at top left', logo_visible_js)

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
