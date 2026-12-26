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

profile = tempfile.mkdtemp(prefix='logo-save-status-chrome-')
browser = subprocess.Popen(
    [
        'google-chrome', '--headless', '--no-sandbox', '--disable-gpu',
        '--disable-dev-shm-usage', '--no-first-run',
        '--remote-debugging-port=9238', '--remote-debugging-address=127.0.0.1',
        '--remote-allow-origins=http://127.0.0.1:9238',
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
            pages = json.load(urllib.request.urlopen('http://127.0.0.1:9238/json'))
            page = next(p for p in pages if p['type'] == 'page')
            break
        except Exception:
            time.sleep(0.1)
    else:
        raise RuntimeError('Chrome loopback access failed')

    ws = websocket.create_connection(page['webSocketDebuggerUrl'], origin='http://127.0.0.1:9238', timeout=20)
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
    edit('TO P\nPRINT 42\nEND\nFD 10')
    draft = evaluate("document.getElementById('expanded-source').value")
    evaluate("document.getElementById('minimize').click()")
    evaluate("window.__writes = []; window.showSaveFilePicker = async () => ({name:'tree.logo', createWritable:async()=>({write:async text=>window.__writes.push(text), close:async()=>{}})}); document.getElementById('save').click()")
    time.sleep(0.1)
    check('Native success shows Saved at top-left without confirmation', "document.getElementById('save-status').textContent === 'Saved tree.logo.' && !!document.querySelector('.identity #save-status') && !document.getElementById('retained') && !document.getElementById('source-status').textContent.includes('Unsaved changes')")
    check('Native writes exact draft without applying it', "window.__writes[0] === " + json.dumps(draft) + " && document.getElementById('source-status').textContent.includes('Changes not applied')")
    submit('EDIT')
    edit('PRINT 77')
    check('Editing clears stale Saved status', "document.getElementById('save-status').textContent === ''")
    evaluate("document.getElementById('minimize').click(); window.showSaveFilePicker = async () => {throw new DOMException('Cancel','AbortError')}; document.getElementById('save').click()")
    time.sleep(0.1)
    check('Cancellation retains dirty source without saved status', "document.getElementById('source-status').textContent.includes('Unsaved changes') && document.getElementById('save-status').textContent === ''")
    evaluate("window.showSaveFilePicker = async () => ({createWritable:async()=>({write:async()=>{throw Error('Write error')},close:async()=>{}})}); document.getElementById('save').click()")
    time.sleep(0.1)
    check('Write failure retains source and reports failure', "document.getElementById('message').textContent.includes('Save failed') && document.getElementById('save-status').textContent === '' && document.getElementById('source-status').textContent.includes('Unsaved changes')")
    evaluate("delete window.showSaveFilePicker; window.__downloaded = null; HTMLAnchorElement.prototype.click = function(){ window.__downloaded = {name:this.download, url:this.href}; }; document.getElementById('save').click()")
    time.sleep(0.1)
    check('Fallback keeps destination selection', "document.getElementById('save-as').open")
    evaluate("document.getElementById('save-name').value='fallback.logo'; document.getElementById('save-as').close('save')")
    time.sleep(0.1)
    check('Fallback starts download without confirmation and retains dirty baseline', "window.__downloaded.name === 'fallback.logo' && document.getElementById('save-status').textContent === 'Download started: fallback.logo.' && !document.querySelector('dialog[open]') && document.getElementById('source-status').textContent.includes('Unsaved changes')")
    check('Fallback blob contains exact draft', "(async()=> (await (await fetch(window.__downloaded.url)).text()) === 'PRINT 77')()")
    evaluate("document.getElementById('reset').click()")
    time.sleep(0.05)
    evaluate("document.getElementById('unsaved').close('save')")
    time.sleep(0.05)
    evaluate("document.getElementById('save-as').close('save')")
    time.sleep(0.1)
    check('Unconfirmed download before Reset retains current source', "document.getElementById('expanded-source').value === 'PRINT 77' && document.getElementById('source-status').textContent.includes('Unsaved changes')")
    evaluate("document.getElementById('reset').click()")
    time.sleep(0.05)
    evaluate("document.getElementById('unsaved').close('discard')")
    time.sleep(0.1)
    check('Explicit Discard resets and clears Save status', "document.getElementById('expanded-source').value === '' && document.getElementById('save-status').textContent === ''")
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
