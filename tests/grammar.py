"""Actual grammar studio: all topics, exact orthography, token editing and offline."""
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
    ev("""()=>{p={...fresh(),name:'Grammaire',ready:true,level:'B2',goal:3,
    logs:[{id:25,date:day(),sec:30,answers:lessons[25].items.map(x=>({k:x.key,ok:false}))}]};
    p.drafts={1:{id:1,keys:lessons[1].items.map(x=>x.key),answers:[{k:lessons[1].items[0].key,ok:false}],ms:500}};
    stage=p.level;save();go('home');window.snapshot=localStorage.getItem(profileKey);window.baseline=JSON.stringify(p);
    window.schedule=JSON.stringify([...reviewSchedule(p.logs).states]);
    window.micCalls=0;navigator.mediaDevices.getUserMedia=()=>{micCalls++;throw Error('Unexpected mic request')}
    }""")
    assert ev("""()=>grammarTopics.length===30&&levels.every(l=>grammarTopics.filter(x=>x.level===l).length===5)&&
    grammarTopics.every(x=>x.rule&&x.example.length===2&&x.example.every(Boolean)&&x.question[1].length===3&&new Set(x.question[1].map(grammarNorm)).size===3&&
    x.cloze[1].length&&x.order[0].split(' ').length>=3&&grammarTokens(x.order[0]).map(t=>t.word).join(' ')!==x.order[0]&&
    (!x.table||x.table.length===6))&&grammarTopics.filter(x=>x.table).length===9""")
    assert ev("grammarNorm('  TÊM  ')===grammarNorm('têm')&&grammarNorm('tem')!==grammarNorm('têm')&&grammarNorm('a')!==grammarNorm('à')&&grammarNorm('não')===grammarNorm('não')")
    page.get_by_role('button',name='Explorer la grammaire').click()
    assert page.locator('#grammar-level').input_value()=='B2'
    assert 'Hypothèse irréelle' in page.locator('.grammar-panel .grid button').first.inner_text()
    assert '5 expression(s) de la leçon à revoir' in page.locator('.grammar-panel .grid button').first.text_content()
    page.locator('.grammar-panel .grid button').first.click()
    assert page.locator('.grammar-table tbody tr').count()==5
    page.get_by_role('button',name='Commencer les exercices').click()
    page.click('#grammar-help')
    assert page.locator('#grammar-hint').is_visible() and page.locator('#grammar-help').is_disabled()
    page.click('#grammar-choices button[onclick="grammarAnswer(0)"]')
    assert page.locator('#grammar-choices button').first.is_disabled()
    page.click('#grammar-feedback button')
    page.fill('#grammar-input','tivessemos')
    page.locator('#grammar-form button').click()
    assert 'À retravailler' in page.locator('#grammar-feedback').inner_text()
    page.click('#grammar-feedback button')
    assert page.locator('#grammar-check').is_disabled()
    page.locator('#grammar-tokens button').first.click()
    assert page.locator('#grammar-undo').is_enabled()
    page.click('#grammar-undo')
    assert page.locator('#grammar-built').inner_text()=='…'
    page.locator('#grammar-tokens button').first.click();page.click('#grammar-clear')
    assert page.locator('#grammar-built').inner_text()=='…'
    for i in range(ev('grammarSession.tokens.length')):
        page.locator(f'#grammar-tokens button[data-token="{i}"]').click()
    page.click('#grammar-check');page.click('#grammar-feedback button')
    assert '2 / 3' in page.locator('main').inner_text() and 'règle consultée' in page.locator('main').inner_text()
    assert page.get_by_role('button',name='Ouvrir les révisions du jour').is_visible()
    print('PASS 30 balanced topics, 9 conjugation tables, due-first recommendation, accent-sensitive correction, rule assistance, token undo/reset and recap')
    page.get_by_role('button',name='Sujets').click()
    for level in ['Pré-A1','A1','A2','B1','B2','C1']:
        page.select_option('#grammar-level',level)
        assert page.locator('.grammar-panel .grid button').count()==5
        for j in range(5):
            page.locator('.grammar-panel .grid button').nth(j).click()
            page.get_by_role('button',name='Commencer les exercices').click()
            page.click('#grammar-choices button[onclick="grammarAnswer(0)"]')
            page.click('#grammar-feedback button')
            page.fill('#grammar-input',ev('grammarSession.x.cloze[1][0]'))
            page.locator('#grammar-form button').click()
            page.click('#grammar-feedback button')
            for i in range(ev('grammarSession.tokens.length')):
                page.locator(f'#grammar-tokens button[data-token="{i}"]').click()
            page.click('#grammar-check');page.click('#grammar-feedback button')
            assert '3 / 3' in page.locator('main').inner_text()
            page.get_by_role('button',name='Sujets').click()
    print('PASS all 90 activities through rendered controls, 30 topics, six levels, repeated tokens with distinct IDs')
    page.locator('.grammar-panel .grid button').first.click()
    page.get_by_role('button',name='Commencer les exercices').click()
    page.click('#grammar-choices button[onclick="grammarAnswer(1)"]')
    assert 'À retravailler' in page.locator('#grammar-feedback').inner_text()
    page.click('#grammar-feedback button');page.click('#grammar-skip');page.click('#grammar-feedback button')
    for i in reversed(range(ev('grammarSession.tokens.length'))):
        page.locator(f'#grammar-tokens button[data-token="{i}"]').click()
    page.click('#grammar-check');page.click('#grammar-feedback button')
    assert '0 / 3' in page.locator('main').inner_text() and 'Passée' in page.locator('main').inner_text()
    page.get_by_role('button',name='Reprendre le sujet').click()
    page.get_by_role('button',name='Commencer les exercices').click()
    for width in [320,375,768,1024,1440]:
        page.set_viewport_size({'width':width,'height':760})
        assert ev('document.documentElement.scrollWidth<=innerWidth')
    assert ev("micCalls===0&&localStorage.getItem(profileKey)===snapshot&&JSON.stringify(p)===baseline&&JSON.stringify([...reviewSchedule(p.logs).states])===schedule")
    print('PASS wrong answer, skip, reversed order, replay, five widths, no mic, exact profile and SRS')
    page.wait_for_function('()=>navigator.serviceWorker.controller!==null')
    assert ev("async()=>Boolean(await(await caches.open('" + CACHE + "')).match('grammar.js'))")
    saved=ev('snapshot')
    ctx.set_offline(True);page.reload()
    page.get_by_role('button',name='Explorer la grammaire').click()
    page.locator('.grammar-panel .grid button').first.click()
    page.get_by_role('button',name='Commencer les exercices').click()
    page.click('#grammar-choices button[onclick="grammarAnswer(0)"]')
    assert 'Muito bem' in page.locator('#grammar-feedback').inner_text()
    assert ev("localStorage.getItem(profileKey)")==saved
    assert not [r for r in requests if not r.startswith(url) and not r.startswith('blob:')],requests
    assert not errors,errors
    print('PASS offline study and exercise, exact stored profile, no external requests or uncaught errors')
    browser.close()
server.shutdown()
