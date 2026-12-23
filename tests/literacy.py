"""Actual reading/writing studio: 24 original texts, 96 activities and local-only drafts."""
import os, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from shell_assets import CACHE
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    ctx=browser.new_context(viewport={'width':320,'height':760},reduced_motion='reduce')
    page=ctx.new_page(); errors=[]; requests=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:requests.append(r.url))
    page.goto(url);ev=page.evaluate
    ev("""()=>{p={...fresh(),name:'Lecture',ready:true,level:'B2',goal:3,
    logs:[{id:179,date:day(),sec:30,answers:lessons[179].items.map(x=>({k:x.key,ok:false}))}]};
    p.drafts={1:{id:1,keys:lessons[1].items.map(x=>x.key),answers:[{k:lessons[1].items[0].key,ok:false}],ms:500}};
    stage=p.level;save();go('home');window.snapshot=localStorage.getItem(profileKey);window.baseline=JSON.stringify(p);
    window.schedule=JSON.stringify([...reviewSchedule(p.logs).states]);
    window.micCalls=0;navigator.mediaDevices.getUserMedia=()=>{micCalls++;throw Error('Unexpected mic request')}
    }""")
    assert ev("""()=>literacyTexts.length===24&&levels.every(l=>goals.every((g,i)=>literacyTexts.filter(x=>x.level===l&&x.goal===i).length===1))&&
    literacyTexts.every(x=>x.pt&&x.fr&&x.questions.length===2&&x.questions.every(q=>q[0]&&q[2]&&q[1].length===3&&new Set(q[1].map(literacyNorm)).size===3)&&
    x.cloze[1].length&&x.writing[2].length===3&&literacyWordCount(x.writing[3])>=x.writing[1][0]&&literacyWordCount(x.writing[3])<=x.writing[1][1]&&
    x.writing[2].every(Boolean))&&levels.slice(1).every((l,i)=>Math.min(...literacyTexts.filter(x=>x.level===l).map(x=>literacyWordCount(x.pt)))>Math.max(...literacyTexts.filter(x=>x.level===levels[i]).map(x=>literacyWordCount(x.pt))))""")
    assert ev(r"literacyWordCount('  um  dois\n três ')===3&&literacyWordCount('  ')===0&&literacyNorm('à')==='à'&&literacyNorm('a')!==literacyNorm('à')")
    page.get_by_role('button',name='Explorer les textes').click()
    assert page.locator('#literacy-level').input_value()=='B2'
    assert 'Contester une facture' in page.locator('.literacy-panel .grid button').first.inner_text()
    assert '5 expression(s) de la leçon à revoir' in page.locator('.literacy-panel .grid button').first.text_content()
    page.locator('.literacy-panel .grid button').first.click()
    assert page.locator('#literacy-translation').is_hidden()
    # Hovering 1 px above the lower edge used to move the button out
    # from under the pointer on alternate frames, preventing a click.
    choice=page.locator('#literacy-choices button').first
    choice.evaluate("el=>el.scrollIntoView({block:'center'})")
    rect=choice.bounding_box()
    page.mouse.move(rect['x']+rect['width']/2,rect['y']+rect['height']-1)
    assert choice.evaluate("""async (el,y)=>{
      for(let i=0;i<12;i++){
        await new Promise(requestAnimationFrame)
        if(!el.matches(':hover') || Math.abs(el.getBoundingClientRect().top-y)>0.5) return false
      }
      return true
    }""",rect['y'])
    print('PASS pointer remains on the same answer at the lower edge for 12 frames')
    page.click('#literacy-choices button[onclick="literacyAnswer(0)"]')
    page.click('#literacy-feedback button')
    page.click('#literacy-translate')
    assert page.locator('#literacy-translation').is_visible()
    page.click('#literacy-choices button[onclick="literacyAnswer(0)"]')
    page.click('#literacy-feedback button')
    page.fill('#literacy-input',ev('literacySession.x.cloze[1][0]'))
    page.locator('#literacy-form button').click()
    page.click('#literacy-feedback button')
    assert page.locator('#literacy-compare').is_disabled()
    page.fill('#literacy-draft','   ')
    assert page.locator('#literacy-compare').is_disabled()
    page.fill('#literacy-draft','<img src=x onerror=alert(1)> texto pessoal')
    assert '5 mot(s)' in page.locator('#literacy-count').inner_text()
    assert not page.locator('main img').count()
    page.click('#literacy-compare')
    page.locator('.literacy-checks input').first.check()
    assert ev('literacySession.checks[0]')
    page.fill('#literacy-draft','Texto revisto pessoal.')
    assert page.locator('#literacy-review').is_hidden()
    assert ev('literacySession.checks.every(x=>!x)')
    page.click('#literacy-compare')
    page.locator('.literacy-checks input').nth(1).check()
    page.locator('#literacy-review button').click()
    assert '3 / 3 activités corrigées' in page.locator('main').inner_text()
    assert page.locator('main').inner_text().count('traduction consultée')==2
    assert '3 mot(s) · 1 / 3 critères' in page.locator('main').inner_text()
    assert ev("literacySession.draft===''&&!JSON.stringify(literacySession).includes('Texto revisto pessoal')")
    assert page.get_by_role('button',name='Ouvrir les révisions du jour').is_visible()
    print('PASS 24 balanced documents and increasing text length, models in suggested ranges, due-first recommendation, translation assistance, word count, escaped input, checklist reset and separate recap')
    page.get_by_role('button',name='Textes').click()
    for level in ['Pré-A1','A1','A2','B1','B2','C1']:
        page.select_option('#literacy-level',level)
        assert page.locator('.literacy-panel .grid button').count()==4
        for j in range(4):
            page.locator('.literacy-panel .grid button').nth(j).click()
            assert page.locator('.literacy-source').inner_text()==ev('literacySession.x.pt')
            for k in range(2):
                page.click('#literacy-choices button[onclick="literacyAnswer(0)"]')
                page.click('#literacy-feedback button')
            page.fill('#literacy-input',ev('literacySession.x.cloze[1][0]'))
            page.locator('#literacy-form button').click();page.click('#literacy-feedback button')
            page.fill('#literacy-draft',ev('literacySession.x.writing[3]'))
            page.click('#literacy-compare')
            assert page.locator('.literacy-checks input').count()==3
            for box in page.locator('.literacy-checks input').all():box.check()
            page.locator('#literacy-review button').click()
            assert '3 / 3 activités corrigées' in page.locator('main').inner_text()
            assert '3 / 3 critères déclarés vérifiés' in page.locator('main').inner_text()
            page.get_by_role('button',name='Textes').click()
    print('PASS all 96 activities through rendered UI: 48 comprehension, 24 cloze, 24 guided writing tasks')
    page.locator('.literacy-panel .grid button').first.click()
    page.click('#literacy-choices button[onclick="literacyAnswer(1)"]')
    assert 'À retravailler' in page.locator('#literacy-feedback').inner_text()
    page.click('#literacy-feedback button');page.click('#literacy-skip');page.click('#literacy-feedback button')
    page.fill('#literacy-input','réponse incorrecte')
    page.locator('#literacy-form button').click();assert 'À retravailler' in page.locator('#literacy-feedback').inner_text()
    page.click('#literacy-feedback button')
    page.fill('#literacy-draft','Privado e temporário')
    for width in [320,375,768,1024,1440]:
        page.set_viewport_size({'width':width,'height':760})
        assert ev('document.documentElement.scrollWidth<=innerWidth')
    page.click('#literacy-skip')
    assert '0 / 3 activités corrigées' in page.locator('main').inner_text()
    assert 'Passée' in page.locator('main').inner_text() and ev("literacySession.draft===''")
    page.get_by_role('button',name='Relire le texte').click()
    for j in range(3):
        page.click('#literacy-skip');page.click('#literacy-feedback button')
    page.fill('#literacy-draft','Private draft sentinel')
    assert ev("literacySession.draft==='Private draft sentinel'")
    page.get_by_role('button',name='Textes').click()
    assert ev('literacySession===null')
    assert ev("micCalls===0&&localStorage.getItem(profileKey)===snapshot&&JSON.stringify(p)===baseline&&JSON.stringify([...reviewSchedule(p.logs).states])===schedule")
    print('PASS wrong answers, skipped writing, replay, draft deletion on completion/exit, five widths, no mic, exact profile and SRS')
    page.wait_for_function('()=>navigator.serviceWorker.controller!==null')
    assert ev("async()=>Boolean(await(await caches.open('" + CACHE + "')).match('literacy.js'))")
    saved=ev('snapshot')
    ctx.set_offline(True);page.reload()
    page.get_by_role('button',name='Explorer les textes').click()
    page.locator('.literacy-panel .grid button').first.click()
    page.click('#literacy-choices button[onclick="literacyAnswer(0)"]')
    assert 'Muito bem' in page.locator('#literacy-feedback').inner_text()
    assert ev("localStorage.getItem(profileKey)")==saved
    assert not [r for r in requests if not r.startswith(url) and not r.startswith('blob:')],requests
    assert not errors,errors
    print('PASS offline reading, exact stored profile, no external HTTP requests or uncaught errors')
    browser.close()
server.shutdown()
