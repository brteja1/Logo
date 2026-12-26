"""Focused interface checks. Requires Chrome, Python websocket-client and loopback access."""
import subprocess, time, json, urllib.request, tempfile, shutil, base64
from pathlib import Path
import websocket
ROOT = Path(__file__).resolve().parents[4]
OUT = Path(__file__).resolve().parent
profile = tempfile.mkdtemp(prefix='logo-mobile-chrome-')
server = subprocess.Popen(['python3','-m','http.server','8015','--bind','127.0.0.1','--directory',str(ROOT/'dist')], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
browser = subprocess.Popen(['google-chrome','--headless','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=9228','--remote-debugging-address=127.0.0.1','--remote-allow-origins=http://127.0.0.1:9228','--user-data-dir='+profile,'about:blank'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
results=[]
try:
    for attempt in range(100):
        try:
            pages=json.load(urllib.request.urlopen('http://127.0.0.1:9228/json')); page=next(p for p in pages if p['type']=='page'); break
        except Exception: time.sleep(.1)
    else: raise RuntimeError('Chrome loopback access failed')
    ws=websocket.create_connection(page['webSocketDebuggerUrl'],origin='http://127.0.0.1:9228',timeout=20)
    sequence=0
    def call(method,params={}):
        global sequence
        sequence+=1; ws.send(json.dumps({'id':sequence,'method':method,'params':params}))
        while True:
            response=json.loads(ws.recv())
            if response.get('id')==sequence:
                if 'error' in response: raise RuntimeError(response['error'])
                return response.get('result',{})
    def evaluate(js):
        if 'await ' in js: js='(async()=>{'+js+'})()'
        result=call('Runtime.evaluate',{'expression':js,'returnByValue':True,'awaitPromise':True})
        if 'exceptionDetails' in result: raise RuntimeError(result['exceptionDetails'])
        return result.get('result',{}).get('value')
    def check(label,js):
        value=evaluate(js); results.append(('PASS ' if value else 'FAIL ')+label)
    def size(w,h,mobile=False):
        call('Emulation.setDeviceMetricsOverride',{'width':w,'height':h,'deviceScaleFactor':1,'mobile':mobile})
        time.sleep(.15)
    def shot(name):
        (OUT/name).write_bytes(base64.b64decode(call('Page.captureScreenshot',{'format':'png'})['data']))
    call('Page.navigate',{'url':'http://127.0.0.1:8015/'})
    for attempt in range(100):
        if evaluate('!!document.querySelector("#program-highlight .syntax-command")'): break
        time.sleep(.1)
    evaluate('window.$=id=>document.getElementById(id);window.setSource=s=>{$("program").value=s;$("program").dispatchEvent(new Event("input"))};window.clickView=v=>document.querySelector(`.view-tabs [data-view="${v}"]`).click();window.visible=e=>!!e.getClientRects().length;window.wait=()=>new Promise(r=>setTimeout(r,100));window.view=()=>JSON.parse($("screen").dataset.view);')
    for w,h in [(320,640),(360,800),(412,915),(800,360),(640,480),(1280,900)]:
        size(w,h,w<500)
        check(f'{w}x{h} no horizontal page overflow','document.documentElement.scrollWidth <= innerWidth')
        check(f'{w}x{h} Run reachable','visible($("run")) && $("run").getBoundingClientRect().top>=0 && $("run").getBoundingClientRect().bottom<=innerHeight')
        check(f'{w}x{h} canvas has useful area','$("screen").getBoundingClientRect().height>=80')
    size(360,800,True)
    check('portrait only Draw panel visible','visible(document.querySelector(".draw-panel"))&&!visible(document.querySelector(".workspace"))&&!visible($("console"))')
    evaluate('clickView("code")')
    check('main code editor touch size','$("program").getBoundingClientRect().height>200 && getComputedStyle($("program")).fontSize==="16px"')
    evaluate('setSource("REPEAT 4 [FD 30 RT 90]\\n".replace("\\\\n","\\n"));$("program").focus();$("program").setSelectionRange(0,0);')
    evaluate('document.querySelector("[data-insert=\\"[\\"]").click()')
    check('touch bracket inserts and syncs','$("program").value.startsWith("[") && $("expanded-source").value===$("program").value')
    evaluate('setSource("RE");$("program").focus();$("program").setSelectionRange(2,2);$("code-complete").click()')
    check('touch completion opens','$("main-completion-list").children.length>0')
    evaluate('$("main-completion-list").children[0].click()')
    check('touch completion accepts template','$("program").value.includes("REPEAT") && $("expanded-source").value===$("program").value')
    evaluate('setSource("TO SIDE :X");$("program").focus();$("program").setSelectionRange(10,10);$("program").dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true,cancelable:true}))')
    check('main editor indentation','$("program").value.endsWith("\\n  ")')
    evaluate('$("program").dispatchEvent(new CompositionEvent("compositionstart"));window.before=$("program").value;document.querySelector("[data-insert=\\"[\\"]").click()')
    check('touch tools preserve composition','$("program").value===before')
    evaluate('$("program").dispatchEvent(new CompositionEvent("compositionend"));setSource("FD 20\\n".repeat(150));$("program").focus();$("program").setSelectionRange(25,25);$("program").scrollTop=500;window.scrollBefore=$("program").scrollTop;window.sourceBefore=$("program").value;clickView("draw");clickView("output");clickView("code")')
    check('switches preserve long source selection and scroll','$("program").value===sourceBefore && $("program").selectionStart===25 && $("program").scrollTop===scrollBefore')
    size(800,360,True)
    check('rotation preserves source','$("program").value===sourceBefore')
    size(360,500,True)
    check('keyboard-sized viewport retains editor and Run','$("program").getBoundingClientRect().height>=70 && $("run").getBoundingClientRect().bottom<500')
    size(360,800,True)
    evaluate('$("program-menu").open=true;$("examples").click()')
    check('examples menu opens modal and focuses select','$("expanded-program").open && document.activeElement===$("example-select")')
    evaluate('$("expanded-source").value="CS FD 40 RT 90 PRINT [HELLO]";$("expanded-source").dispatchEvent(new Event("input"));$("minimize").click()')
    check('overlay sync preserves source','$("program").value==="CS FD 40 RT 90 PRINT [HELLO]" && document.activeElement===$("expand")')
    evaluate('$("run").click();await wait()')
    check('Run keeps Code selected','document.querySelector("main").dataset.view==="code" && $("run").textContent==="Run"')
    check('text output and unread indicator','$("output").textContent==="HELLO\\n" && !$("output-unread").hidden')
    evaluate('clickView("output")')
    check('Output clears unread indicator','$("output-unread").hidden && visible($("console"))')
    evaluate('clickView("draw");window.positionBefore=$("position").textContent;window.imageBefore=$("screen").toDataURL();$("zoom-in").click()')
    check('zoom modifies presentation','view().zoom===1.25 && $("screen").toDataURL()!==imageBefore && $("position").textContent===positionBefore')
    evaluate('for(let i=0;i<30;i++)$("zoom-in").click()')
    check('zoom upper bound','view().zoom===8 && $("zoom-in").disabled')
    evaluate('for(let i=0;i<40;i++)$("zoom-out").click()')
    check('zoom lower bound','view().zoom===.5 && $("zoom-out").disabled')
    evaluate('$("reset-view").click();$("screen").focus()')
    call('Input.dispatchKeyEvent',{'type':'keyDown','key':'ArrowRight','code':'ArrowRight','windowsVirtualKeyCode':39})
    check('keyboard pan preserves state','view().x>.04 && $("position").textContent===positionBefore')
    rect=evaluate('$("screen").getBoundingClientRect().toJSON()'); x=rect['x']+rect['width']/2; y=rect['y']+rect['height']/2
    call('Input.dispatchMouseEvent',{'type':'mousePressed','x':x,'y':y,'button':'left','clickCount':1})
    call('Input.dispatchMouseEvent',{'type':'mouseMoved','x':x+35,'y':y+25,'button':'left','buttons':1})
    call('Input.dispatchMouseEvent',{'type':'mouseReleased','x':x+35,'y':y+25,'button':'left','clickCount':1})
    check('mouse drag pans','view().x>.1 && view().y>0')
    evaluate('$("reset-view").click()')
    call('Emulation.setTouchEmulationEnabled',{'enabled':True})
    call('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
    call('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+40,'y':y+30}]})
    call('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    check('one-finger drag pans','view().x>0 && view().y>0')
    check('touch action scoped to canvas','getComputedStyle($("screen")).touchAction==="none" && getComputedStyle(document.body).touchAction==="auto"')
    evaluate('setSource("REPEAT 100000000 []");$("run").click()')
    check('running program exposes Stop','$("run").textContent==="Stop" && !$("run").disabled')
    check('running program locks editors and touch tools','$("program").readOnly && $("expanded-source").readOnly && $("code-indent").disabled')
    evaluate('window.panBefore=JSON.stringify(view());$("run").click()')
    check('Stop preserves pan and source','$("run").textContent==="Run" && JSON.stringify(view())===panBefore && $("program").value==="REPEAT 100000000 []"')
    evaluate('$("reset-view").click()')
    check('Reset view preserves turtle state','view().zoom===1 && view().x===0 && view().y===0 && $("position").textContent===positionBefore')
    evaluate('$("program-menu").open=true;$("clear").click()')
    check('Clear protects unsaved source','$("unsaved").open')
    evaluate('$("unsaved").querySelector("[value=cancel]").click()')
    check('Cancel retains source','$("program").value==="REPEAT 100000000 []"')
    evaluate('$("theme").click()')
    check('theme changes safely','document.documentElement.dataset.theme==="light" && $("position").textContent===positionBefore')
    evaluate('$("text-size").value="20";$("text-size").dispatchEvent(new Event("change"));clickView("code")')
    check('editor text size changes','getComputedStyle($("program")).fontSize==="20px"')
    evaluate('$("text-size").value="16";$("text-size").dispatchEvent(new Event("change"));setSource("REPEAT 4 [FD 40 RT 90]")')
    shot('phone-code.png')
    evaluate('clickView("draw")'); shot('phone-draw.png')
    check('visible phone targets at least 48 pixels','[...document.querySelectorAll("button,select,summary")].filter(visible).every(e=>{const r=e.getBoundingClientRect();return e.id==="help"||e.closest("#help")||r.width>=48&&r.height>=48})')
    size(1280,900)
    check('desktop split view','visible(document.querySelector(".workspace")) && visible(document.querySelector(".draw-panel")) && document.querySelector(".workspace").getBoundingClientRect().right<=$("screen").getBoundingClientRect().left')
    shot('desktop.png')
    # Check markup safety after a real run.
    evaluate('setSource(\'PRINT "<b>\');$("run").click();await wait()')
    check('output remains text','$("output").textContent.includes("<B>") && !$("output").querySelector("b")')
    download=Path(profile)/'downloads';download.mkdir()
    call('Browser.setDownloadBehavior',{'behavior':'allow','downloadPath':str(download)})
    evaluate('$("program-menu").open=true;$("save").click()')
    for attempt in range(50):
        if (download/'program.logo').exists(): break
        time.sleep(.1)
    results.append(('PASS ' if (download/'program.logo').read_text()=='PRINT "<b>' else 'FAIL ')+'Program menu exports exact source')
    imported=Path(profile)/'import.logo';imported.write_text('FD 15\nPRINT [LOADED]')
    call('DOM.enable'); document=call('DOM.getDocument')['root']['nodeId']
    file_node=call('DOM.querySelector',{'nodeId':document,'selector':'#file'})['nodeId']
    call('DOM.setFileInputFiles',{'nodeId':file_node,'files':[str(imported)]})
    time.sleep(.15)
    check('Load asks before replacing dirty source','$("unsaved").open')
    evaluate('$("unsaved").querySelector("[value=discard]").click();await wait()')
    check('Load imports exact source into both editors','$("program").value==="FD 15\\nPRINT [LOADED]" && $("expanded-source").value===$("program").value')
    evaluate('$("theme").click();$("expand").click()')
    shot('desktop-dark-overlay.png')
    call('Input.dispatchKeyEvent',{'type':'keyDown','key':'Escape','code':'Escape','windowsVirtualKeyCode':27})
    call('Input.dispatchKeyEvent',{'type':'keyUp','key':'Escape','code':'Escape','windowsVirtualKeyCode':27})
    time.sleep(.1)
    check('native Escape closes overlay','!$("expanded-program").open && document.activeElement===$("expand")')
    text='\n'.join(results)+'\n'
    (OUT/'browser-result.txt').write_text(text)
    print(text)
    if any(line.startswith('FAIL') for line in results): raise SystemExit(1)
finally:
    browser.terminate();browser.wait();server.terminate();server.wait();shutil.rmtree(profile,ignore_errors=True)
