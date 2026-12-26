import subprocess,time,json,urllib.request,tempfile,shutil,base64
from pathlib import Path
import websocket
profile=tempfile.mkdtemp(prefix='logo-editor-chrome-')
server=subprocess.Popen(['python3','-m','http.server','8015','--bind','127.0.0.1','--directory','dist'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
browser=subprocess.Popen(['google-chrome','--headless','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--disable-background-timer-throttling','--no-first-run','--no-default-browser-check','--remote-debugging-port=9228','--remote-debugging-address=127.0.0.1','--remote-allow-origins=http://127.0.0.1:9228','--user-data-dir='+profile,'http://127.0.0.1:8015/values-check.html'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 for attempt in range(100):
  try:
   pages=json.load(urllib.request.urlopen('http://127.0.0.1:9228/json'));page=next(p for p in pages if p['type']=='page');break
  except Exception:time.sleep(.1)
 ws=websocket.create_connection(page['webSocketDebuggerUrl'],origin='http://127.0.0.1:9228',timeout=10);sequence=0
 def call(method,params):
  global sequence
  sequence+=1;ws.send(json.dumps({'id':sequence,'method':method,'params':params}))
  while True:
   result=json.loads(ws.recv())
   if result.get('id')==sequence:return result
 def evaluate(expression):
  return call('Runtime.evaluate',{'expression':expression,'returnByValue':True})['result']['result'].get('value')
 for attempt in range(100):
  result=evaluate('document.getElementById("result")?.textContent')
  if result and result!='Pending':break
  time.sleep(.1)
 if result and result.startswith('PASS'):
  evaluate('document.querySelector("iframe").contentDocument.getElementById("expand").click()')
  call('Input.dispatchKeyEvent',{'type':'keyDown','key':'Escape','code':'Escape','windowsVirtualKeyCode':27})
  call('Input.dispatchKeyEvent',{'type':'keyUp','key':'Escape','code':'Escape','windowsVirtualKeyCode':27})
  time.sleep(.1)
  closed=evaluate('!document.querySelector("iframe").contentDocument.getElementById("expanded-program").open')
  if not closed:result+='\nFAIL native Escape did not close overlay'
  else:result+='\nPASS native Escape closes overlay'
 if result and result.startswith('PASS'):
  call('Emulation.setDeviceMetricsOverride',{'width':1280,'height':900,'deviceScaleFactor':1,'mobile':False})
  call('Page.navigate',{'url':'http://127.0.0.1:8015/'})
  for attempt in range(100):
   if evaluate('!!document.getElementById("program-highlight")?.children.length'):break
   time.sleep(.05)
  evaluate('document.getElementById("expand").click()')
  time.sleep(.1)
  shot=call('Page.captureScreenshot',{'format':'png'})['result']['data']
  Path('sdd-docs/formal-reasoning/logo/consolidation/desktop.png').write_bytes(base64.b64decode(shot))
  call('Emulation.setDeviceMetricsOverride',{'width':640,'height':480,'deviceScaleFactor':1,'mobile':False})
  time.sleep(.1)
  evaluate('document.getElementById("expanded-source").focus()')
  call('Input.dispatchKeyEvent',{'type':'keyDown','key':' ','code':'Space','windowsVirtualKeyCode':32,'modifiers':2})
  call('Input.dispatchKeyEvent',{'type':'keyUp','key':' ','code':'Space','windowsVirtualKeyCode':32,'modifiers':2})
  time.sleep(.1)
  sizes=evaluate('JSON.stringify({height:document.getElementById("expanded-source").getBoundingClientRect().height,box:document.getElementById("expanded-program").getBoundingClientRect().toJSON()})')
  sizes=json.loads(sizes)
  fits=sizes['height']>=80 and sizes['box']['x']>=0 and sizes['box']['right']<=640 and sizes['box']['bottom']<=480
  result+='\n'+('PASS' if fits else 'FAIL')+' overlay fits 640x480 with usable editor: '+json.dumps(sizes)
  shot=call('Page.captureScreenshot',{'format':'png'})['result']['data']
  Path('sdd-docs/formal-reasoning/logo/consolidation/compact.png').write_bytes(base64.b64decode(shot))
 Path('sdd-docs/formal-reasoning/logo/consolidation/browser-result.txt').write_text((result or 'Pending')+'\n')
 print(result)
 ws.close()
finally:
 browser.terminate();browser.wait();server.terminate();server.wait();shutil.rmtree(profile,ignore_errors=True)
