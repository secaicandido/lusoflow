"""Local-only recovery, delayed imports and service worker upgrade."""
import os, threading
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from shell_assets import CACHE, REVISION
from playwright.sync_api import sync_playwright

legacy=True
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def do_GET(self):
        if legacy and self.path=='/sw.js':
            body=Path('sw.js').read_text().replace(CACHE,'lusoflow-12').replace(f'< {REVISION}','< 12').encode()
            self.send_response(200)
            self.send_header('Content-Type','text/javascript')
            self.send_header('Cache-Control','no-store')
            self.end_headers()
            self.wfile.write(body)
        else: super().do_GET()

server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    page=browser.new_page()
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.goto(url)
    ev=page.evaluate
    page.wait_for_function('()=>!!navigator.serviceWorker.controller')
    ev("localStorage.setItem(profileKey,'broken')")
    page.reload()
    page.once('dialog',lambda d:d.dismiss())
    ev("()=>{p={...fresh(),name:'Test',ready:true};save()}")
    assert ev("localStorage.getItem(profileKey)==='broken' && !document.querySelector('#storage').hidden")
    page.once('dialog',lambda d:d.accept())
    ev("save()")
    saved=ev('localStorage.getItem(profileKey)')
    assert ev("JSON.parse(localStorage.getItem(profileKey)).name==='Test'")
    print('PASS unreadable profile preserved until confirmed')
    for action in ["dialog.close()", "restore(null)", "storageConflict=true"]:
        ev("""()=>{storageConflict=false;account();window.pendingImport=restore({
          size:100,text:()=>new Promise(resolve=>window.finishRead=resolve)
        })}""")
        ev(action)
        ev("()=>{finishRead(JSON.stringify({...p,name:'Wrong'}));return pendingImport}")
        assert ev('localStorage.getItem(profileKey)')==saved
    assert ev("document.querySelector('#notice').textContent.includes('modifié')")
    print('PASS delayed reads cancelled on close, new selection and storage conflict')
    ev("""async()=>{await caches.open('lusoflow-other');await caches.open('lusoflow-99')}""")
    assert ev("caches.has('lusoflow-12')")
    legacy=False
    ev("async()=>{await (await navigator.serviceWorker.ready).update()}")
    page.wait_for_function(f"async()=>await caches.has('{CACHE}') && !(await caches.has('lusoflow-12'))")
    assert ev("async()=>await caches.has('lusoflow-other') && await caches.has('lusoflow-99')")
    page.context.set_offline(True)
    for path in ['', 'index.html','?offline=1','#main-content']:
        page.goto(url+path)
        page.reload()
        assert ev("corpus.length===1250 && localStorage.getItem(profileKey)") == saved
    assert not errors,errors
    print('PASS simulated cache upgrade, retention of unrelated caches, offline root/index/query and unchanged profile')
    browser.close()
server.shutdown()
