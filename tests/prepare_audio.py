"""Prepare the actual lesson through its button, then disconnect the server."""
import os, threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import expect, sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def exercise(browser, engine):
    page = browser.new_page(viewport={'width':320, 'height':568}, reduced_motion='reduce')
    ev, loc = page.evaluate, page.locator
    requests, errors = [], []
    page.on('request', lambda r: requests.append(r.url) if '/audio/' in r.url else None)
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.add_init_script("""{
      Object.defineProperty(window,'speechSynthesis',{value:undefined})
      window.played=0
      window.Audio=class extends Audio {
        constructor(src) {
          super()
          this.muted=true
          this.src=src
          this.onplaying=null
          this.addEventListener('playing',()=>played++,{once:true})
        }
      }
    }""")
    with ThreadingHTTPServer(('127.0.0.1',0),Quiet) as server:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        page.goto(f'http://127.0.0.1:{server.server_port}/')
        page.wait_for_function('()=>!!navigator.serviceWorker.controller')
        ev("applyProfile({...fresh(),ready:true,name:'Test',level:'Pré-A1',sound:false})")
        saved = ev('localStorage.getItem(profileKey)')
        loc('.hero .primary').click()
        start = page.get_by_role('button',name='Préparer l’audio hors connexion')
        status = loc('#pack-status')
        assert not requests
        assert ev("lessons.every(l=>new Set(l.items.map(packPath)).size===1)")
        assert ev("document.documentElement.scrollWidth<=innerWidth")
        ev("""()=>{
          window.realFetch=window.fetch
          window.fetch=(_,options)=>new Promise((_,reject)=>{
            options.signal.addEventListener('abort',()=>reject(Error('cancel')))
          })
        }""")
        start.click()
        expect(status).to_contain_text('Téléchargement')
        page.get_by_text('Annuler la préparation',exact=True).click()
        expect(status).to_contain_text('annulée')
        ev("()=>{window.fetch=async()=>new Response(new Uint8Array(5))}")
        start.click()
        expect(status).to_contain_text('non confirmé')
        ev("""()=>{
          window.fetch=realFetch
          window.put=Cache.prototype.put
          Cache.prototype.put=async()=>{throw Error('quota')}
        }""")
        start.click()
        expect(status).to_contain_text('non confirmé')
        ev("()=>{Cache.prototype.put=put}")
        prior = len(requests)
        start.click()
        expect(status).to_contain_text('cinq phrases sont disponibles')
        assert len(requests)==prior+1
        ev("""async()=>{
          const c=await caches.open(audioCache),path=packPath(quiz.items[0])
          const data=new Uint8Array(await (await c.match(path)).arrayBuffer())
          data[data.length-1]^=1
          await c.put(path,new Response(data))
        }""")
        start.click()
        expect(status).to_contain_text('cinq phrases sont disponibles')
        assert len(requests)==prior+2
        server.shutdown()
    page.reload()
    loc('.hero .primary').click()
    count=len(requests)
    start.click()
    expect(status).to_contain_text('cinq phrases sont disponibles')
    for i in range(5):
        loc('.discovery .round').nth(i).click()
        page.wait_for_function('n=>played===n',arg=i+1,timeout=8000)
        ev('stopPortuguese()')
    assert len(requests)==count and not errors, (requests,errors)
    assert ev('localStorage.getItem(profileKey)')==saved
    print('PASS',engine,'cancel, truncation, quota, damaged pack repaired, offline playback 5/5, profile unchanged')


with sync_playwright() as pw:
    for engine in ['chromium','firefox','webkit']:
        browser=getattr(pw,engine).launch(executable_path=os.getenv('CHROME') if engine=='chromium' else None)
        exercise(browser,engine)
        browser.close()
