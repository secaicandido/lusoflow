"""Offline three-scene journey using existing dialogue activities."""
import os, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import expect, sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def exercise(page):
    ev,loc=page.evaluate,page.locator
    ev("""()=>{
      applyProfile({...fresh(),ready:true,level:'Pré-A1',name:'Essai',sound:false})
      start(32);ask();answer(false);go('home')
    }""")
    before=ev("JSON.stringify([p,localStorage.getItem(profileKey)])")
    def click(label):
        page.get_by_role('button',name=label,exact=True).click()
    def fits():
        assert ev("document.documentElement.scrollWidth<=innerWidth+1")
    page.get_by_role('button',name='Explorer les dialogues').click()
    click('Commencer la matinée')
    for scene,title in enumerate(['Saluer dans le bairro','Prendre un candongueiro','À l’école']):
        expect(loc('main h1')).to_have_text(title)
        expect(loc('main h1')).to_be_focused()
        for step in range(3):
            fits()
            loc('#dialogue-reveal').click()
            expect(loc('#dialogue-transcript')).to_be_visible()
            if scene==1 and step==1:
                loc('#dialogue-skip').click()
            elif step==1:
                loc('#dialogue-dictation').fill(ev('dialogueSession.x.dictation[0]'))
                loc('#dialogue-form button').click()
            else:
                loc('#dialogue-choices button').first.click()
            expect(loc('#dialogue-feedback button')).to_be_focused()
            fits()
            loc('#dialogue-feedback button').click()
        if scene==0:
            click('Scène suivante · 2 / 3')
        elif scene==1:
            click('Scène suivante · 3 / 3')
        else:
            click('Sur le chemin du retour')
    for phrase,reason in [('Estou bem.','comment tu vas'),('Pode ajudar-me?','aide'),('Quanto custa?','Boa')]:
        click(phrase)
        expect(loc('#morning-feedback')).to_contain_text(reason)
        fits()
    click('Rejouer la matinée')
    expect(loc('main h1')).to_have_text('Saluer dans le bairro')
    loc('.dialogue-panel > .ghost').click()
    loc('.dialogue-panel .grid button').first.click()
    assert ev("dialogueSession.scene===null")
    assert ev("JSON.stringify([p,localStorage.getItem(profileKey)])")==before
    page.reload()
    assert ev('p.drafts[32].answers.length===1 && !p.logs.length')


with sync_playwright() as pw:
    for engine in ('chromium','firefox','webkit'):
        browser=getattr(pw,engine).launch(executable_path=os.getenv('CHROME') if engine=='chromium' else None)
        page=browser.new_page(viewport={'width':320,'height':480},reduced_motion='reduce')
        page.set_default_timeout(5000)
        errors,requests=[],[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        with ThreadingHTTPServer(('127.0.0.1',0),Quiet) as server:
            threading.Thread(target=server.serve_forever,daemon=True).start()
            page.goto(f'http://127.0.0.1:{server.server_port}/')
            page.wait_for_function('()=>!!navigator.serviceWorker.controller')
            server.shutdown()
        page.reload()
        page.on('request',lambda r:requests.append(r.url) if r.url.startswith('http') and r.resource_type!='document' else None)
        exercise(page)
        assert not errors and not [u for u in requests if '/audio/' in u or not u.startswith('http://127.0.0.1:')], (errors,requests)
        print('PASS',engine,'9 activities, transfer choices, replay, exit, offline text and draft')
        browser.close()
