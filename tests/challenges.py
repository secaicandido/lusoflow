"""Deterministic daily challenges, weekly badges and genuine quiz checkpoints."""
import os, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    ctx=browser.new_context(viewport={'width':320,'height':640},timezone_id='Africa/Luanda',reduced_motion='reduce')
    page=ctx.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.clock.install(time=1704067200)
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    ev=page.evaluate
    page.wait_for_function('()=>!!navigator.serviceWorker.controller')
    assert ev("""()=>{
      const row={answers:lessons[0].items.map(x=>({k:x.key,ok:true}))}
      const repeated={answers:[row.answers[0]]}
      const samples=[0,1,2,3].map(i=>reviewDate(20000+i))
      const rows=[repeated,repeated,repeated,repeated]
      return samples.every(d=>!challengeDay(d,[]).complete && challengeDay(d,[row,row]).complete)
        && samples.map(d=>challengeDay(d,rows).count).join(',')==='1,1,4,4'
        && !challengeDay(samples[0],rows).complete
        && !challengeDay(samples[1],rows).complete
        && !challengeDay(samples[3],[row]).complete
    }""")
    ev("applyProfile({...fresh(),ready:true,name:'Mado',sound:false})")
    page.locator('.challenge summary').click()
    assert page.locator('.week-strip li').count()==7
    assert ev('document.documentElement.scrollWidth<=innerWidth')
    for _ in range(2):
        if not page.locator('.challenge button').count(): break
        page.locator('.challenge button').click()
        page.get_by_text('Passer au quiz').click()
        for i in range(5):
            ev("""()=>{const x=quiz.x
              document.querySelectorAll('#answers button').forEach(b=>{
                if(b.textContent===x.fr||b.textContent===x.pt)b.click()
              })
            }""")
            if not i:
                assert ev('p.drafts[quiz.id].answers.length===1')
                ev("go('home')")
                page.locator('.challenge button').click()
                assert ev("quiz.answers.length===1")
            else: page.locator('#feedback .primary').click()
        ev("go('home')")
    assert ev("challengeSummary(groupHistory(p.logs)).current.complete && total(p.logs).xp===p.logs.length*50")
    saved=ev('localStorage.getItem(profileKey)')
    ctx.set_offline(True)
    page.reload()
    assert page.locator('.challenge button').count()==0
    assert ev('localStorage.getItem(profileKey)')==saved
    date=ev('day()')
    page.clock.fast_forward(86400000)
    assert ev('day()')!=date and page.locator('.challenge').get_attribute('data-today')==ev('day()')
    assert page.locator('.challenge button').count()==1
    assert ev('localStorage.getItem(profileKey)')==saved
    assert ev("""()=>{
      const logs=[]
      for(let n=-7;n<=1;n++)for(let i=0;i<2;i++)logs.push({...p.logs[0],date:reviewDate(reviewOrdinal(day())+n)})
      const groups=groupHistory(logs)
      const view=challengeSummary(groups)
      return view.wins===7 && view.active===7 && view.week.length===7
        && challengeCard(groups).split('class="earned"').length===4
    }""")
    assert not errors,errors
    print('PASS four targets, repeated keys, quiz and resume, XP, offline, midnight Luanda, seven-day window and three badges')
    browser.close()
server.shutdown()
