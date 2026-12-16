"""Integrated keyboard, history complexity, data preservation and offline checks."""
import os, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    ctx=browser.new_context(viewport={'width':320,'height':760},reduced_motion='reduce')
    page=ctx.new_page(); errors=[]; external=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:external.append(r.url) if r.url.startswith('http') and not r.url.startswith(url) else None)
    page.goto(url);ev=page.evaluate
    page.keyboard.press('Tab')
    assert page.locator('.skip-link').evaluate('(e)=>e===document.activeElement')
    page.keyboard.press('Enter')
    assert ev("document.activeElement.id==='main-content'")
    assert ev('lexicon===null')
    ev("()=>{p={...fresh(),name:'Audit',ready:true,level:'B2',sound:false};stage=p.level;save();go('home')}")
    page.get_by_role('button',name='Lexique').click()
    assert ev('lexicon.length===250')
    page.get_by_label('Rechercher').fill('água')
    assert 'água' in page.locator('#results').inner_text().lower()
    print('PASS skip link via keyboard, focus target, lazy lexicon index and accented search')
    # Large, deterministic history with repeated dates; compare grouped totals to the old algorithm.
    assert ev("""()=>{
      const logs=[]
      for(let i=0;i<1500;i++) {
        const date=reviewDate(reviewOrdinal('2024-01-01')+Math.floor(i/2))
        logs.push({id:0,date,sec:10,answers:lessons[0].items.map((x,j)=>({k:x.key,ok:(i+j)%3!==0}))})
      }
      let visits=0
      const tracked={*[Symbol.iterator](){for(const l of logs){visits++;yield l}}}
      const groups=groupHistory(tracked)
      const same=[...groups].every(([d,rows])=>JSON.stringify(total(rows))===JSON.stringify(total(logs.filter(l=>l.date===d))))
      p.logs=logs;save();go('stats')
      return visits===logs.length&&groups.size===750&&same
    }""")
    assert page.locator('#daily-history .card').count()==30
    assert 'Page 1 / 25' in page.locator('#daily-history').text_content()
    page.locator('#daily-history').get_by_role('button',name='Suivant').click()
    assert 'Page 2 / 25' in page.locator('#daily-history').text_content()
    assert ev("document.activeElement.id==='history-title'")
    ev('showHistoryPage(24)')
    assert page.locator('#daily-history .card').count()==30
    assert 'Page 25 / 25' in page.locator('#daily-history').text_content()
    print('PASS 1,500 sessions / 750 days grouped in one pass, identical metrics, paginated history and focus')
    # Exercise the actual word-order controls entirely with the keyboard.
    ev("""()=>{
      const items=lessons[20].items, x=items.find(a=>a.pt.split(' ').length>=3)
      quiz={id:0,items:[items[0],items[1],items[2],x,items[4]],answers:[{k:0,ok:true},{k:1,ok:true},{k:2,ok:true}],ms:0,since:Date.now()}
      ask()
    }""")
    assert page.locator('#tokens').is_visible()
    first=page.locator('#tokens .row:last-child button').first
    first.focus();page.keyboard.press('Enter')
    assert ev("quiz.order.length===1 && document.activeElement.getAttribute('onclick').startsWith('quiz.order.push(')")
    page.locator('#tokens .selected').first.focus();page.keyboard.press('Enter')
    assert ev("quiz.order.length===0 && document.activeElement.getAttribute('onclick').startsWith('quiz.order.push(')")
    for _ in range(ev('quiz.words.length')):
        page.keyboard.press('Enter')
    assert ev("quiz.order.length===quiz.words.length && document.activeElement===document.querySelector('#answers .primary') && !document.activeElement.disabled")
    assert 'Phrase' not in page.locator('#token-status').text_content() or ev('quiz.order.length===0')
    print('PASS keyboard word selection, removal, live status and focus on verification')
    # Assessment construction uses the same keyboard/focus behaviour.
    ev("""()=>{go('assessment');assessmentStart(2);
      const d=p.assessmentDraft, i=d.plan.findIndex(q=>q.mode===3);
      if(i<0) throw Error('No word-order question');
      [d.plan[0],d.plan[i]]=[d.plan[i],d.plan[0]];assessmentQuestion()
    }""")
    page.locator('#evaluation-tokens .row:last-child button').first.focus()
    page.keyboard.press('Enter')
    assert ev("assessmentView.order.length===1 && document.activeElement.getAttribute('onclick')?.endsWith(',false)')")
    page.locator('#evaluation-tokens .selected').first.focus();page.keyboard.press('Enter')
    assert ev("assessmentView.order.length===0 && document.activeElement.getAttribute('onclick')?.endsWith(',false)')")
    for _ in range(ev('assessmentView.words.length')):
        page.keyboard.press('Enter')
    assert ev("document.activeElement===document.querySelector('#evaluation-answers .primary') && !document.activeElement.disabled")
    print('PASS assessment word selection and removal retain keyboard focus')
    ev("go('home')")
    saved=ev("localStorage.getItem(profileKey)")
    ev("localStorage.setItem('luso-refresh','1')")
    page.wait_for_function('()=>navigator.serviceWorker.controller!==null')
    page.reload()
    assert ev("localStorage.getItem('luso-refresh')==='1'")
    assert ev("localStorage.getItem(profileKey)")==saved
    ctx.set_offline(True);page.reload()
    assert ev("p.logs.length===1500 && localStorage.getItem(profileKey)") == saved
    for width in [320,375,768,1024,1440]:
        page.set_viewport_size({'width':width,'height':760})
        for route in ['home','book','stats','assessment','pronunciation','dialogue','grammar','literacy']:
            ev('r=>go(r)',route)
            assert ev('document.documentElement.scrollWidth<=innerWidth'),(width,route)
            unnamed=ev("""()=>[...document.querySelectorAll('button,input:not([type=hidden]),select,textarea,progress')]
              .filter(e=>e.getClientRects().length && getComputedStyle(e).visibility!=='hidden')
              .filter(e=>!(e.getAttribute('aria-label')||e.innerText.trim()||e.labels?.length||e.title)).map(e=>e.outerHTML.slice(0,300))""")
            assert not unnamed,(width,route,unnamed)
    assert not external,external
    assert not errors,errors
    print('PASS 40 route/viewport combinations, named controls, offline reload, unchanged profile and no daily refresh')
    browser.close()
server.shutdown()
