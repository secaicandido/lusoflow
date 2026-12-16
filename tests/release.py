"""Production-like smoke test under a GitHub Pages project subdirectory."""
import os, threading, tempfile, shutil
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

with tempfile.TemporaryDirectory() as temp:
    root=Path(temp)/'lusoflow'
    root.mkdir()
    for name in ['index.html','app.js','srs.js','pronunciation.js','dialogues.js','grammar.js','literacy.js','art.js','cours.js','assessment.js','sync.js','style.css','sw.js','manifest.webmanifest','icon.svg','400Regular.ttf','700Bold.ttf','.nojekyll']:
        shutil.copyfile(name,root/name)
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=temp))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/lusoflow/'
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.getenv('CHROME'))
        ctx=browser.new_context(viewport={'width':375,'height':812},reduced_motion='reduce')
        page=ctx.new_page()
        errors=[]; failed=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('response',lambda r:failed.append((r.url,r.status)) if r.status>=400 else None)
        assert page.goto(url).status==200
        assert page.locator('meta[name=application-version]').get_attribute('content')=='2.7.0'
        page.wait_for_function('()=>navigator.serviceWorker.controller!==null')
        assert page.evaluate("""async()=>{const reg=await navigator.serviceWorker.ready;return reg.scope.endsWith('/lusoflow/')&&(await(await caches.open('lusoflow-13')).keys()).length===16}""")
        page.evaluate("applyProfile({...fresh(),name:'Camille',ready:true,level:'Pré-A1',sound:false})")
        page.locator('.hero .primary').click()
        page.get_by_text('Passer au quiz').click()
        for _ in range(5):
            page.evaluate("""()=>{const x=quiz.x;const b=[...document.querySelectorAll('#answers button')].find(b=>b.textContent===x.pt||b.textContent===x.fr);b.click();document.querySelector('#feedback .primary').click()}""")
        assert page.evaluate('p.logs.length===1 && total(p.logs).xp===50')
        page.evaluate("go('assessment');assessmentStart(4)")
        page.get_by_role('button',name='Passer cette question').click()
        ctx.set_offline(True)
        page.reload()
        assert page.evaluate("p.name==='Camille' && corpus.length===1250 && lessons.length===250 && p.assessmentDraft.answers.length===1 && total(p.logs).xp===50")
        page.get_by_role('button',name='Reprendre ou consulter').click()
        page.get_by_role('button',name='Reprendre l’évaluation').click()
        assert page.get_by_text('B2 · 2/20',exact=True).is_visible()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert not errors,errors
        assert not failed,failed
        print('PASS version 2.7.0 at /lusoflow/, first-party resources, scoped PWA cache, quiz, XP, assessment and offline resume')
        browser.close()
    server.shutdown()
