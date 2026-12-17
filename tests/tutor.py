"""Test the optional tutor contract with in-memory adapters only."""
import os, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright, expect

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    ctx=browser.new_context(viewport={'width':320,'height':760},reduced_motion='reduce')
    page=ctx.new_page()
    page.clock.install()
    errors=[]; external=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    ctx.on('request',lambda r:external.append(r.url) if r.url.startswith('http') and not r.url.startswith(url) else None)
    page.goto(url)
    page.wait_for_function('()=>!!navigator.serviceWorker.controller')
    ev=page.evaluate
    ev("""()=>{
      applyProfile({...fresh(),ready:true,name:'Private name',level:'A1',sound:false})
      start(32)
      const item=corpus[162]
      quiz.items=[item,...quiz.items.filter(x=>x.key!==item.key)]
      ask()
    }""")
    summary=page.locator('.tutor-help summary')
    trigger=page.locator('.tutor-option button')
    status=page.locator('.tutor-result')
    assert not summary.count()
    ev('answer(true)')
    saved=ev('localStorage.getItem(profileKey)')
    summary.focus()
    page.keyboard.press('Enter')
    expect(page.locator('.tutor-help li').first).to_have_text('Se faz favor.')
    assert ev("document.querySelector('.tutor-help').innerText.includes(tips[162])")
    assert ev("document.querySelector('.tutor-help').innerText.includes(practiceTask(lessons[32]))")
    assert not trigger.count()
    assert ev("""()=>corpus.every(x=>{
      // Check the curriculum inputs without touching the active feedback.
      return !!(tips[x.key] && lessons[x.id].note && practiceTask(lessons[x.id]))
    })""")
    assert ev("""()=>[null, '', {}, {name:'a',mode:'invalid',explain:()=>''},
        {name:' ',mode:'local',explain:()=>''}].every(a=>{
        try {LusoFlow.installTutor(a);return false} catch(e){return e instanceof TypeError}
    })""")
    print('PASS local help after correction, keyboard, variants and practice inputs across 1,250 entries')
    ev("""()=>{
      window.calls=[]
      window.releaseA=LusoFlow.installTutor({name:'<i>Exemple</i>',mode:'remote',
        explain:(input,options)=>{
          calls.push({input,options})
          return '<img src=x onerror=alert(1)>'
        }})
    }""")
    summary.click()
    expect(trigger).to_be_visible()
    assert ev("calls.length===0 && !document.querySelector('.tutor-option i')")
    assert page.locator('.tutor-example').all_text_contents()==['Por favor.','S’il vous plaît.']
    trigger.focus()
    page.keyboard.press('Enter')
    expect(status).to_have_text('<img src=x onerror=alert(1)>')
    assert not status.locator('img').count()
    assert ev("""()=>{
      const {input,options}=calls[0]
      return calls.length===1 && Object.isFrozen(input) && Object.isFrozen(options)
        && Object.keys(input).sort().join(',')==='fr,pt'
        && input.pt===corpus[162].pt && input.fr===corpus[162].fr
        && Object.keys(options).sort().join(',')==='signal,version'
        && options.version===1 && options.signal instanceof AbortSignal
    }""")
    summary.click()
    expect(trigger).to_have_count(0)
    summary.click()
    expect(status).to_be_empty()
    ctx.set_offline(True)
    page.wait_for_function('()=>!navigator.onLine')
    trigger.click()
    expect(status).to_contain_text('Hors ligne')
    assert ev('calls.length===1')
    print('PASS one explicit action, data allowlist, plain text rendering, offline remote block')
    ev("""()=>{
      window.installLocal=fn=>LusoFlow.installTutor({name:'Test local',mode:'local',explain:fn})
      window.slow=()=>installLocal((input,{signal})=>{
        window.lastSignal=signal
        return new Promise(resolve=>{window.sendLate=resolve})
      })
      installLocal(()=>Promise.resolve('Exemple local'))
      releaseA()
    }""")
    summary.click()
    trigger.click()
    expect(status).to_have_text('Exemple local')
    assert ev("document.documentElement.scrollWidth<=innerWidth")
    for code in ['()=>null', '()=>({text:"test"})', '()=>" "', '()=>"é".repeat(801)',
                 '()=>{throw Error("confidentiel")}', '()=>Promise.reject(Error("secret"))']:
        ev('()=>{installLocal('+code+')}')
        summary.click()
        trigger.click()
        expect(status).to_contain_text('indisponible')
        assert 'secret' not in status.inner_text()
    print('PASS offline local adapter, invalid/oversized output and provider errors')
    def pending():
        ev('()=>{slow()}')
        summary.click()
        trigger.click()
        expect(trigger).to_have_text('Annuler la demande')
        assert ev('lastSignal.aborted===false')
    pending()
    trigger.click()
    assert ev('lastSignal.aborted')
    ev("sendLate('obsolete')")
    expect(status).to_contain_text('annulée')
    pending()
    page.clock.fast_forward(11000)
    assert ev('lastSignal.aborted')
    expect(status).to_contain_text('Délai dépassé')
    pending()
    summary.click()
    expect(trigger).to_have_count(0)
    assert ev('lastSignal.aborted')
    pending()
    ev('LusoFlow.removeTutor()')
    assert ev('lastSignal.aborted')
    summary.click()
    assert not trigger.count()
    pending()
    assert ev('localStorage.getItem(profileKey)')==saved
    page.locator('#feedback .primary').click()
    assert ev('lastSignal.aborted')
    ev("sendLate('obsolete')")
    assert 'obsolete' not in page.locator('main').inner_text()
    assert ev('localStorage.getItem(profileKey)')==saved
    print('PASS cancel, timeout, collapse, removal, advance, late response and unchanged storage')
    ctx.set_offline(False)
    page.wait_for_function('()=>navigator.onLine')
    ev("""()=>{LusoFlow.installTutor(x=>{calls.push(x);return 'Legacy'});answer(false)}""")
    assert page.locator('#feedback .hint').is_visible()
    summary.click()
    assert ev('calls.length===1')
    trigger.click()
    expect(status).to_have_text('Legacy')
    assert ev("calls.length===2 && Object.keys(calls[1]).sort().join(',')==='fr,pt'")
    ev("""()=>{LusoFlow.installTutor({name:'Test réseau',mode:'remote',
        explain:(input,{signal})=>{window.lastSignal=signal;return new Promise(()=>{})}})}""")
    summary.click()
    trigger.click()
    assert ev('!lastSignal.aborted')
    ctx.set_offline(True)
    expect(status).to_contain_text('Hors ligne')
    assert ev('lastSignal.aborted')
    ctx.set_offline(False)
    page.wait_for_function('()=>navigator.onLine')
    pending()
    ev("()=>{installLocal(()=>{calls.push('new');return 'Nouvelle aide'})}")
    assert ev('lastSignal.aborted && !document.querySelector(".tutor-help").open')
    ev("sendLate('obsolete')")
    summary.click()
    expect(trigger).to_be_visible()
    expect(status).to_be_empty()
    assert ev('calls.length===2')
    pending()
    page.get_by_role('button',name='Quitter',exact=True).click()
    assert ev('lastSignal.aborted && !quiz')
    ev("go('assessment');assessmentStart(1)")
    assert not summary.count()
    ev("""()=>{go('home');p.logs=[{id:32,date:day(),sec:10,
        answers:lessons[32].items.map(x=>({k:x.key,ok:false}))}];save();start(-1);answer(true)}""")
    assert ev('quiz.id===-1')
    pending()
    saved=ev('localStorage.getItem(profileKey)')
    ev("window.dispatchEvent(new Event('pagehide'))")
    assert ev('lastSignal.aborted')
    ctx.set_offline(True)
    page.reload()
    assert ev('localStorage.getItem(profileKey)')==saved
    ev('start(-1);answer(true)')
    summary.click()
    assert not trigger.count()
    assert page.locator('.tutor-help h3').is_visible()
    assert not errors,errors
    assert not external,external
    print('PASS legacy registration, exit, assessment exclusion, review, offline reload and zero external requests')
    # Simulate a partial first load before the offline cache is installed.
    fallback=browser.new_page(service_workers='block')
    fallback.on('pageerror',lambda error:errors.append(str(error)))
    fallback.route('**/tutor.js',lambda route:route.abort())
    fallback.goto(url)
    fallback.evaluate("""()=>{
      applyProfile({...fresh(),ready:true,name:'Test',sound:false})
      start(32);ask();answer(false)
    }""")
    assert fallback.locator('#feedback .hint').is_visible()
    fallback.locator('#feedback .primary').click()
    assert fallback.evaluate('quiz.answers.length===1 && !quiz.lock')
    assert not errors,errors
    print('PASS the course and corrections remain usable if tutor.js is unavailable')
    browser.close()
server.shutdown()
