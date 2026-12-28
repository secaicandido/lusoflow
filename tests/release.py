"""Production-like smoke test under a GitHub Pages project subdirectory."""
import os, threading, tempfile, shutil
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from shell_assets import VERSION, ASSETS, check_shell
from playwright.sync_api import sync_playwright

class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

with tempfile.TemporaryDirectory() as temp:
    root=Path(temp)/'lusoflow'
    root.mkdir()
    for name in ASSETS+['sw.js','.nojekyll']:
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

        page.wait_for_function('()=>navigator.serviceWorker.controller!==null')
        check_shell(page)
        assert page.evaluate("async()=> (await navigator.serviceWorker.ready).scope.endsWith('/lusoflow/')")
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
        assert page.evaluate("p.name==='Camille' && corpus.length===1450 && lessons.length===290 && p.assessmentDraft.answers.length===1 && total(p.logs).xp===50")
        # Verify the installed version and all new panels under the actual Pages scope.
        page.get_by_role('button',name='Profil',exact=True).click()
        assert page.locator('#profile-version').inner_text() == f'LusoFlow · Version {VERSION}'
        page.keyboard.press('Escape')
        page.get_by_role('button',name='Progrès',exact=True).click()
        assert page.locator('.week').is_visible() and page.locator('.insights').is_visible()
        assert page.locator('.medal-tile').count()==6
        page.locator('#medal-0').click()
        page.locator('.favorite-pin').click()
        page.keyboard.press('Escape')
        assert page.locator('.mission-tally strong').inner_text()=='5 / 10'
        page.locator('.mission-switch [data-kind=month]').click()
        assert page.locator('.mission-tally strong').inner_text()=='1 / 5'
        page.reload()
        assert page.locator('.favorite-home li').inner_text()=='Kiala · Bronze'
        assert page.evaluate("total(p.logs).xp===50 && p.assessmentDraft.answers.length===1")
        print('PASS version in profile, weekly recap, insights, medals, favourites and missions offline')
        page.get_by_role('button',name='Reprendre ou consulter').click()
        page.get_by_role('button',name='Reprendre l’évaluation').click()
        assert page.get_by_text('B2 · 2/20',exact=True).is_visible()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert not errors,errors
        assert not failed,failed
        print(f'PASS version {VERSION} at /lusoflow/, first-party resources, scoped PWA cache, quiz, XP, assessment and offline resume')
        browser.close()
    server.shutdown()
