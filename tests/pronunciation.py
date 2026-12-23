"""Exercise the actual local lab with synthetic voices and a virtual mic."""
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
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])
    ctx=browser.new_context(viewport={'width':320,'height':760},reduced_motion='reduce')
    page=ctx.new_page(); errors=[]; requests=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:requests.append(r.url))
    page.goto(url); ev=page.evaluate
    ev("""()=>{p={...fresh(),name:'Test',ready:true,level:'B2',logs:[{id:0,date:day(),sec:30,answers:lessons[0].items.map(x=>({k:x.key,ok:true}))}]};p.drafts={1:{id:1,keys:lessons[1].items.map(x=>x.key),answers:[{k:lessons[1].items[0].key,ok:false}],ms:500}};stage=p.level;save();go('home');
    window.originalMic=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices)
    window.micCalls=0
    navigator.mediaDevices.getUserMedia=(...args)=>{micCalls++;return originalMic(...args)}
    window.snapshot=localStorage.getItem(profileKey)
    window.baseline=JSON.stringify(p)
    window.schedule=JSON.stringify([...reviewSchedule(p.logs).states])
    window.voices=[{lang:'pt-AO',localService:false},{lang:'pt-BR',localService:true},{lang:'pt-PT',localService:true},{lang:'pt-AO',localService:true}]
    window.spoken=[]
    speechSynthesis.getVoices=()=>voices
    speechSynthesis.speak=u=>spoken.push({voice:u.voice,lang:u.lang,rate:u.rate,text:u.text})
    window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}}
    }""")
    page.get_by_role('button',name='Pratiquer à l’oral').click()
    assert page.locator('#lab-level').input_value()=='B2'
    assert ev('micCalls===0')
    assert 'pt-AO' in page.locator('#lab-voice').inner_text()
    page.select_option('#lab-rate','0.65'); page.click('#lab-play')
    assert ev("spoken[0].lang==='pt-AO'&&spoken[0].rate===0.65&&spoken[0].voice.localService&&spoken[0].text===labLesson.items[labIndex].pt")
    ev("voices.pop();labVoiceStatus()")
    assert 'pas un modèle angolais' in page.locator('#lab-voice').inner_text()
    page.select_option('#lab-rate','0.86');page.click('#lab-play')
    assert ev("spoken[1].lang==='pt-PT'&&spoken[1].rate===0.86")
    ev("voices.pop();labVoiceStatus()");page.click('#lab-play')
    assert ev("spoken[2].lang==='pt-BR'")
    ev("voices.pop();labVoiceStatus()")
    assert page.locator('#lab-play').is_enabled()
    assert 'Voix de secours pt-PT' in page.locator('#lab-voice').inner_text()
    print('PASS pt-AO > pt-PT > pt-BR; remote rejected; slow/normal rates; static fallback offered')
    for level,count in [('Pré-A1',20),('A1',40),('A2',50),('B1',60),('B2',80),('C1',40)]:
        page.select_option('#lab-level',level)
        assert page.locator('#lab-lesson option').count()==count
    assert ev("""()=>{let seen=new Set();for(const level of levels){labChangeLevel(level);for(const l of byLevel.get(level)){labChangeLesson(l.id);for(let j=0;j<5;j++){const x=l.items[j];if($('#lab-phrase').textContent!==x.pt||!$('.lab-exercise').textContent.includes(x.fr))return false;seen.add(x.key);if(j<4)labMove(1)}if(!$('.lab-exercise .row:last-child button:last-child').disabled)return false}}return seen.size===1450}""")
    for width in [320,375,768,1024,1440]:
        page.set_viewport_size({'width':width,'height':760})
        assert ev('document.documentElement.scrollWidth<=innerWidth')
    page.get_by_role('button',name='Précédente').click()
    assert ev('labIndex===3')
    print('PASS all 290 lessons and 1450 expressions rendered with French translation, six levels and mobile/desktop widths')
    page.click('#mic');page.wait_for_function('()=>activeRecording!==null')
    ev('window.tracks=activeRecording.stream.getTracks()')
    page.wait_for_timeout(450);page.click('#mic')
    page.wait_for_selector('#listen:visible')
    page.wait_for_function("()=>$('#listen').readyState>=1")
    assert ev("tracks.every(t=>t.readyState==='ended')&&$('#listen').src.startsWith('blob:')")
    ev("window.recorded=$('#listen').src")
    page.click('#lab-delete')
    assert ev("$('#listen').hidden&&!$('#listen').getAttribute('src')&&$('#lab-delete').disabled")
    assert ev("async()=>{try{await fetch(recorded);return false}catch{return true}}")
    page.click('#mic');page.wait_for_function('()=>activeRecording!==null')
    ev('window.tracks=activeRecording.stream.getTracks()')
    page.wait_for_function("()=>activeRecording===null&& !$('#listen').hidden",timeout=16000)
    assert ev("tracks.every(t=>t.readyState==='ended')")
    page.click('#lab-delete')
    print('PASS virtual mic, playable local recording, 12-second automatic stop, tracks closed, deletion and blob revocation')
    page.click('#mic');page.wait_for_function('()=>activeRecording!==null')
    ev('window.tracks=activeRecording.stream.getTracks()')
    page.get_by_role('button',name='Suivante').click()
    assert ev("tracks.every(t=>t.readyState==='ended')&&activeRecording===null&&$('#listen').hidden")
    page.click('#mic');page.wait_for_function('()=>activeRecording!==null')
    ev("window.tracks=activeRecording.stream.getTracks();Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'))")
    assert ev("tracks.every(t=>t.readyState==='ended')&&$('#listen').hidden")
    ev("()=>{delete document.hidden;navigator.mediaDevices.getUserMedia=()=>Promise.reject(Error('denied'))}")
    page.click('#mic')
    page.wait_for_function("()=>$('#lab-record-status').textContent.includes('refusé')")
    assert page.locator('#mic').is_enabled()
    ev("()=>{navigator.mediaDevices.getUserMedia=()=>new Promise(r=>window.grant=r)}")
    page.click('#mic');page.wait_for_function('()=>typeof grant==="function"')
    page.get_by_role('button',name='Parcours',exact=True).last.click()
    ev("async()=>{const s=await originalMic({audio:true});window.late=s.getTracks();grant(s)}")
    page.wait_for_function("()=>late.every(t=>t.readyState==='ended')")
    assert ev("activeRecording===null&&localStorage.getItem(profileKey)===snapshot&&JSON.stringify(p)===baseline&&JSON.stringify([...reviewSchedule(p.logs).states])===schedule")
    print('PASS cleanup on phrase change, hidden tab, denied permission retry, late permission after exit; exact progress and SRS unchanged')
    page.wait_for_function('()=>navigator.serviceWorker.controller!==null')
    assert ev("async()=>Boolean(await(await caches.open('" + CACHE + "')).match('pronunciation.js'))")
    saved=ev('snapshot')
    ctx.set_offline(True);page.reload()
    page.get_by_role('button',name='Pratiquer à l’oral').click()
    assert page.locator('#lab-phrase').is_visible()
    assert ev("localStorage.getItem(profileKey)")==saved
    assert not [r for r in requests if not r.startswith(url) and not r.startswith('blob:')],requests
    assert not errors,errors
    print('PASS offline reload, local profile unchanged, no external requests or uncaught errors')
    browser.close()
server.shutdown()
