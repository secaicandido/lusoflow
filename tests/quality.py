"""Release audit: real browser privacy, accessibility, cache and data integrity."""
import os, threading, json
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from shell_assets import ASSETS, check_shell
from playwright.sync_api import sync_playwright

failed_refresh = threading.Event()
fail_course = False
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def do_GET(self):
        if fail_course and self.path.split('?')[0].endswith('/cours.js'):
            self.send_error(503); failed_refresh.set(); return
        try: super().do_GET()
        except (BrokenPipeError,ConnectionResetError): pass  # refresh deliberately aborted
server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])
    ctx=browser.new_context(viewport={'width':320,'height':760},reduced_motion='reduce')
    page=ctx.new_page(); errors=[]; external=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    ctx.on('request',lambda req:external.append(req.url) if not req.url.startswith(url) and req.url.startswith('http') else None)
    page.goto(url)
    ev=page.evaluate
    page.wait_for_function('()=>navigator.serviceWorker.controller!==null')
    check_shell(page)
    manifest=json.loads(Path('manifest.webmanifest').read_text())
    assert manifest['start_url']=='./' and manifest['scope']=='./' and manifest['display']=='standalone'
    assert all(Path(i['src']).is_file() for i in manifest['icons'])
    assets=ASSETS+['sw.js']
    size=sum(Path(f).stat().st_size for f in assets)
    print(f'PASS PWA shell, {len(ASSETS)} cached URLs, {size} bytes of first-party assets')
    # Verify actual runtime all-content structure independent of pedagogical ordering.
    info=ev("""()=>{
      const duplicates=[], variants=[]
      for(const l of lessons){
        for(const prop of ['pt','fr']){
          if(new Set(l.items.map(x=>norm(x[prop]))).size!==5)duplicates.push(l.id)
        }
        for(const x of l.items)for(const v of alternatives[x.key]||[]){
          if(l.items.some(y=>y.key!==x.key&&norm(y.pt)===norm(v)))variants.push(x.key)
        }
      }
      return {levels:levels.map(l=>byLevel.get(l).length),complete:corpus.length===1450&&corpus.every((x,i)=>x.key===i&&norm(x.pt)&&norm(x.fr)&&tips[i].trim()),duplicates,variants,variantCount:Object.values(alternatives).flat().length}
    }""")
    assert info=={'levels':[20,40,50,60,80,40],'complete':True,'duplicates':[],'variants':[],'variantCount':797}
    print('PASS all 1450 entries, 290 lessons, 797 variants, zero normalised option collisions')
    # CSP must stop external code and unapproved network endpoints, without weakening inline-event policy.
    reached=[]
    def block_probe(route):
        reached.append(route.request.url);route.abort()
    ctx.route('https://blocked.invalid/**',block_probe)
    assert ev("""async()=>{
      const violations=[];document.addEventListener('securitypolicyviolation',e=>violations.push(e.violatedDirective))
      const s=document.createElement('script');s.src='https://blocked.invalid/probe.js'
      document.head.append(s)
      try{await fetch('https://blocked.invalid/secret')}catch{}
      await new Promise(r=>setTimeout(r,100))
      return violations.some(x=>x.startsWith('script-src'))&&violations.some(x=>x.startsWith('connect-src'))
    }""")
    assert not reached,reached
    external.clear()  # browser records a blocked attempt, not a network transfer
    print('PASS CSP blocks external script and unapproved connection')
    # Imported untrusted name rendered literally, unknown fields stripped recursively.
    payload={"name":"<img src=x onerror=alert(1)>","avatar":0,"lang":"Français","level":"A1","goal":0,"time":10,"ready":True,"logs":[{"id":0,"date":"2026-12-15","sec":2,"answers":[{"k":k,"ok":True,"secret":"discard"} for k in range(5)],"unexpected":"discard"}],"secret":"discard"}
    page.get_by_role('button',name='Importer',exact=True).click()
    page.locator('input[type=file]').set_input_files({'name':'profile.json','mimeType':'application/json','buffer':json.dumps(payload).encode()})
    page.wait_for_function('()=>p.ready')
    assert page.locator('main h1').inner_text()=='Olá, <img src=x onerror=alert(1)> !'
    assert ev("!p.secret && !p.logs[0].unexpected && !p.logs[0].answers[0].secret && total(p.logs).xp===50")
    assert ev("document.querySelector('nav [aria-current=page]').getAttribute('aria-label')==='Parcours'")
    assert ev("document.activeElement===document.querySelector('main h1')")
    print('PASS malicious-looking name escaped, extraneous profile fields discarded, active navigation + heading focus')
    # Accessible names and horizontal bounds on relevant screens.
    check="""()=>{
      const visible=e=>e.getClientRects().length>0
      const missing=[...document.querySelectorAll('button,progress, input:not([type=hidden]),select')].filter(visible).filter(e=>!(e.getAttribute('aria-label')||e.innerText?.trim()||e.labels?.length||e.title))
      return [document.documentElement.scrollWidth<=innerWidth,missing.map(e=>e.outerHTML.slice(0,120))]
    }"""
    for width in [320,375,768,1024,1440]:
        page.set_viewport_size({'width':width,'height':760})
        for route in ['home','book','stats','assessment']:
            ev('r=>go(r)',route); assert ev(check)==[True,[]],(width,route,ev(check))
    ev("start(0);ask()");assert ev(check)==[True,[]]
    page.get_by_role('button',name='Quitter',exact=True).click()
    print('PASS named controls and no horizontal overflow on 20 route/viewport combinations + quiz')
    # Real virtual microphone stops immediately on navigation.
    ev("start(0)")
    page.get_by_role('button',name='Enregistrer ma voix').click()
    page.wait_for_function('()=>activeRecording!==null')
    ev('window.auditStream=activeRecording.stream')
    page.get_by_role('button',name='Parcours',exact=True).click()
    assert ev("activeRecording===null && auditStream.getTracks().every(t=>t.readyState==='ended')")
    print('PASS navigation immediately releases virtual microphone tracks')
    # A remote speech voice must never be selected; local Portuguese priority.
    assert ev("""()=>{
      Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[
        {lang:'pt-AO',localService:false},{lang:'pt-BR',localService:true},{lang:'pt-PT',localService:true}],cancel(){}}})
      const ok=localPortugueseVoice().lang==='pt-PT'
      Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'pt-AO',localService:false}],cancel(){}}})
      const noRemote=localPortugueseVoice()===null
      delete window.speechSynthesis
      return ok&&noRemote
    }""")
    print('PASS local-only Portuguese voice selection and rejection of remote voice')
    # Two tabs: an older screen cannot silently overwrite a newer saved profile.
    other=ctx.new_page();other.goto(url)
    ev('profile()')
    other.evaluate("chooseLevel('B2')")
    page.wait_for_function('()=>storageConflict')
    # The stale tab must not be able to erase the new profile, even if a
    # confirmation would be accepted. Warnings must be inside the open dialog.
    assert 'autre onglet' in page.locator('#profile-warning').inner_text()
    confirms = []
    def accept_dialog(d):
        confirms.append(d.message)
        d.accept()
    page.on('dialog', accept_dialog)
    page.get_by_role('button',name='Effacer mes données locales').click()
    page.remove_listener('dialog', accept_dialog)
    assert not confirms and ev("JSON.parse(localStorage.getItem(profileKey)).level==='B2'")
    page.keyboard.press('Escape')
    ev("chooseLevel('A2')")
    assert ev("JSON.parse(localStorage.getItem(profileKey)).level==='B2'")
    page.reload()
    assert ev("stage==='B2' && !storageConflict")
    # A suspended page can miss the storage notification. Simulate restoration
    # after a same-origin change without delivering a storage event.
    ev('profile()')
    ev("""()=>{
      localStorage.setItem(profileKey,JSON.stringify({...p,level:'C1'}))
      window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))
    }""")
    assert 'autre onglet' in page.locator('#profile-warning').inner_text()
    assert ev("stage==='B2' && JSON.parse(localStorage.getItem(profileKey)).level==='C1'")
    page.keyboard.press('Escape')
    page.reload()
    assert ev("stage==='C1' && !storageConflict")
    other.close()
    print('PASS stale-tab write protection and reload recovery')
    # Failed refresh must retain cached curriculum; explicit offline reload.
    fail_course=True
    ev("navigator.serviceWorker.controller.postMessage('refresh')")
    assert failed_refresh.wait(8)
    page.wait_for_timeout(350)
    ctx.set_offline(True);page.reload()
    assert ev('corpus.length===1450 && stage==="C1"')
    ctx.set_offline(False);fail_course=False
    print('PASS failed refresh preserves 1450-entry offline shell')
    # Deletion is deliberate and scoped to application keys.
    ev("localStorage.setItem('unrelated','keep')")
    page.get_by_role('button',name='Profil').click()
    page.once('dialog',lambda d:d.dismiss())
    page.get_by_role('button',name='Effacer mes données locales').click()
    assert ev('p.ready && localStorage.getItem(profileKey)!==null')
    page.once('dialog',lambda d:d.accept())
    page.get_by_role('button',name='Effacer mes données locales').click()
    assert ev("!p.ready && localStorage.getItem(profileKey)===null && localStorage.getItem('unrelated')==='keep'")
    page.reload();assert ev("!p.ready")
    print('PASS cancel and confirm local data deletion, unrelated data preserved')
    assert not errors,errors
    assert not external,external
    print('PASS no external HTTP requests during default local workflow')
    browser.close()
server.shutdown()
