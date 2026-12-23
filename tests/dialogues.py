"""Actual dialogue UI, 24 scenarios, synthetic local speech and offline isolation."""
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
    ev("""()=>{p={...fresh(),name:'Dialogue',ready:true,level:'B2',goal:3,
    logs:[{id:179,date:day(),sec:30,answers:lessons[179].items.map(x=>({k:x.key,ok:false}))}]};
    p.drafts={1:{id:1,keys:lessons[1].items.map(x=>x.key),answers:[{k:lessons[1].items[0].key,ok:false}],ms:500}};
    stage=p.level;save();go('home');
    window.snapshot=localStorage.getItem(profileKey);window.baseline=JSON.stringify(p);
    window.schedule=JSON.stringify([...reviewSchedule(p.logs).states]);
    window.voices=[{lang:'pt-BR',localService:true},{lang:'pt-PT',localService:true},{lang:'pt-AO',localService:false},{lang:'pt-AO',localService:true}];
    window.spoken=[];window.pendingSpeech=[];
    speechSynthesis.getVoices=()=>voices;speechSynthesis.speak=u=>{spoken.push({voice:u.voice,rate:u.rate,text:u.text});pendingSpeech.push(u)};
    window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};
    window.finishSpeech=()=>{while(pendingSpeech.length)pendingSpeech.shift().onend?.()};
    window.micCalls=0;navigator.mediaDevices.getUserMedia=()=>{micCalls++;throw Error('Unexpected mic request')}
    }""")
    assert ev("""()=>dialogues.length===24&&levels.every(l=>goals.every((g,i)=>dialogues.filter(x=>x.level===l&&x.goal===i).length===1))&&
    dialogues.every(x=>x.lines.length===3&&x.lines.every(a=>a.length===2&&a.every(Boolean))&&[x.dictation,x.prompt,x.continuation].every(a=>a.length===2&&a.every(Boolean))&&[x.choices,x.replies].every(a=>a.length===3&&new Set(a.map(norm)).size===3)&&lessons[x.lesson].level===x.level)""")
    page.get_by_role('button',name='Explorer les dialogues').click()
    assert page.locator('#dialogue-level').input_value()=='B2'
    assert 'Contester une facture' in page.locator('.dialogue-panel .grid button').first.inner_text()
    assert '5 expression(s) à revoir' in page.locator('.dialogue-panel .grid button').first.text_content(),page.locator('.dialogue-panel .grid button').first.text_content()
    page.get_by_role('button',name='Contester une facture',exact=False).click()
    assert 'pt-AO' in page.locator('#dialogue-voice').inner_text()
    page.select_option('#dialogue-rate','0.65');page.click('#dialogue-play');ev('finishSpeech()')
    assert ev("spoken.length===3&&spoken.every(u=>u.voice.lang==='pt-AO'&&u.voice.localService&&u.rate===0.65)&&spoken.map(u=>u.text).join('|')===dialogueSession.x.lines.map(x=>x[0]).join('|')")
    ev('voices.pop();dialogueVoice()')
    assert 'pt-PT' in page.locator('#dialogue-voice').inner_text()
    page.select_option('#dialogue-rate','0.86');page.click('#dialogue-play')
    ev('finishSpeech()')
    assert ev("spoken.slice(-3).every(u=>u.voice.lang==='pt-PT'&&u.rate===0.86)")
    ev('voices.splice(1,1);dialogueVoice()')
    assert 'pt-BR' in page.locator('#dialogue-voice').inner_text()
    page.click('#dialogue-play');ev('finishSpeech()')
    assert ev("spoken.slice(-3).every(u=>u.voice.lang==='pt-BR')")
    ev('voices.shift();dialogueVoice()')
    assert page.locator('#dialogue-play').is_enabled()
    assert 'Voix de secours pt-PT' in page.locator('#dialogue-voice').inner_text()
    page.click('#dialogue-reveal');assert page.locator('#dialogue-transcript').is_visible()
    assert 'assistée' in page.locator('#dialogue-assist').inner_text()
    page.click('#dialogue-choices button[onclick="dialogueAnswer(0)"]')
    assert page.locator('#dialogue-choices button').first.is_disabled()
    page.click('#dialogue-feedback button')
    page.click('#dialogue-reveal')
    page.fill('#dialogue-dictation',ev('norm(dialogueSession.x.dictation[0])'))
    page.locator('#dialogue-form button').click()
    page.click('#dialogue-feedback button')
    page.click('#dialogue-choices button[onclick="dialogueAnswer(0)"]')
    page.click('#dialogue-feedback button')
    assert '3 / 3' in page.locator('main').inner_text() and page.locator('main').inner_text().count('assistée par le texte')==2
    assert page.get_by_role('button',name='Ouvrir les révisions du jour').is_visible()
    print('PASS 24 balanced original scenarios, due-first recommendation, sequential local pt-AO/pt-PT/pt-BR, slow/normal, remote rejection, assisted transcription, full recap')
    page.get_by_role('button',name='Situations').click()
    for level in ['Pré-A1','A1','A2','B1','B2','C1']:
        page.select_option('#dialogue-level',level)
        assert page.locator('.dialogue-panel .grid button').count()==4
        for j in range(4):
            page.locator('.dialogue-panel .grid button').nth(j).click()
            page.locator('#dialogue-choices button[onclick="dialogueAnswer(0)"]').click()
            page.click('#dialogue-feedback button')
            page.fill('#dialogue-dictation',ev('dialogueSession.x.dictation[0]'))
            page.locator('#dialogue-form button').click()
            page.click('#dialogue-feedback button')
            page.locator('#dialogue-choices button[onclick="dialogueAnswer(0)"]').click()
            page.click('#dialogue-feedback button')
            assert '3 / 3' in page.locator('main').inner_text() and page.locator('main').inner_text().count('sans écoute complète')==2
            page.get_by_role('button',name='Situations').click()
    print('PASS all 72 activities via rendered controls, all six levels and four goals')
    page.locator('.dialogue-panel .grid button').first.click()
    page.locator('#dialogue-choices button[onclick="dialogueAnswer(1)"]').click()
    assert 'À retravailler' in page.locator('#dialogue-feedback').inner_text()
    page.click('#dialogue-feedback button');page.fill('#dialogue-dictation','faux')
    page.locator('#dialogue-form button').click();assert 'Phrase attendue' in page.locator('#dialogue-feedback').inner_text()
    page.click('#dialogue-feedback button');page.click('#dialogue-skip');page.click('#dialogue-feedback button')
    assert '0 / 3' in page.locator('main').inner_text() and 'Passée' in page.locator('main').inner_text()
    page.get_by_role('button',name='Rejouer la situation').click()
    ev("voices=[{lang:'pt-AO',localService:true}];dialogueVoice()")
    page.click('#dialogue-play');before=ev('spoken.length')
    page.get_by_role('button',name='Situations').click();ev('finishSpeech()')
    assert ev('spoken.length')==before
    page.locator('.dialogue-panel .grid button').first.click()
    page.click('#dialogue-play');before=ev('spoken.length')
    ev("Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));finishSpeech();delete document.hidden")
    assert ev('spoken.length')==before
    for width in [320,375,768,1024,1440]:
        page.set_viewport_size({'width':width,'height':760})
        assert ev('document.documentElement.scrollWidth<=innerWidth')
    assert ev("micCalls===0&&localStorage.getItem(profileKey)===snapshot&&JSON.stringify(p)===baseline&&JSON.stringify([...reviewSchedule(p.logs).states])===schedule")
    print('PASS incorrect/skip feedback, replay, cancellation on navigation and hidden tab, five widths, no mic, exact profile and SRS')
    page.wait_for_function('()=>navigator.serviceWorker.controller!==null')
    assert ev("async()=>Boolean(await(await caches.open('" + CACHE + "')).match('dialogues.js'))")
    saved=ev('snapshot')
    ctx.set_offline(True);page.reload()
    page.get_by_role('button',name='Explorer les dialogues').click()
    page.locator('.dialogue-panel .grid button').first.click()
    page.click('#dialogue-reveal');assert page.locator('#dialogue-transcript').is_visible()
    assert ev("localStorage.getItem(profileKey)")==saved
    assert not [r for r in requests if not r.startswith(url) and not r.startswith('blob:')],requests
    assert not errors,errors
    print('PASS offline dialogue, exact stored profile, no external requests or uncaught errors')
    browser.close()
server.shutdown()
