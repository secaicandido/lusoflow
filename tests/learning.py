"""Opt-in, recommendations, real routes and data integrity."""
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
    ctx=browser.new_context(viewport={'width':320,'height':720},reduced_motion='reduce')
    page=ctx.new_page()
    errors=[]; external=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:external.append(r.url) if r.url.startswith('http') and not r.url.startswith(url) else None)
    page.goto(url)
    ev=page.evaluate
    page.wait_for_function('()=>!!navigator.serviceWorker.controller')
    ev("applyProfile({...fresh(),ready:true,name:'Chloé',level:'A2',time:15,goal:3,sound:false})")
    assert page.locator('#study-plan li').count()==0
    before=ev('JSON.stringify(p)')
    page.locator('#plan-toggle').focus()
    page.keyboard.press('Enter')
    assert ev("p.studyPlan && document.activeElement.id==='plan-title' && JSON.stringify({...p,studyPlan:undefined})")==before
    assert ev("sanitizeProfile({...p,studyPlan:'true'}).studyPlan===undefined && sanitizeProfile(p).studyPlan")
    assert ev("""()=>{
      for(const level of levels)for(let goal=0;goal<4;goal++)for(const time of [5,10,15,20,30]){
        const plan=buildStudyPlan({...p,level,goal,time},level)
        if(plan.steps.length!==Math.min(3,time/5))return false
        const first=plan.steps[0]
        if(first.kind!=='lesson'||first.action!=='start('+orderedLessons(level,goal)[0].id+')')return false
        if(new Set(plan.steps.map(x=>x.action)).size!==plan.steps.length)return false
      }
      return true
    }""")
    print('PASS opt-in, 100 level/goal/budget combinations and unique choices')
    page.locator('#study-plan [data-kind=lesson] button').click()
    assert ev('lessons[quiz.id].g===3 && lessons[quiz.id].level===stage')
    ev("ask();answer(true);go('home')")
    assert ev("document.querySelector('#study-plan li').dataset.kind==='resume'")
    page.locator('#study-plan li button').first.click()
    assert ev('quiz.answers.length===1')
    ev("""()=>{
      const l=byLevel.get(stage)[0]
      window.row=(n,date=day(),sec=5)=>({id:l.id,date,sec,answers:l.items.map((x,i)=>({k:x.key,ok:i<n}))})
      applyProfile({...p,drafts:{},logs:[row(1),row(2)]})
    }""")
    assert ev("buildStudyPlan(p,stage).steps.map(x=>x.kind).join(',')==='review,support,lesson'")
    assert ev("""()=>{
      const plan=logs=>buildStudyPlan({...p,logs},stage)
      return plan([row(5,day(),900)]).steps.length===0 &&
        plan([row(5,reviewDate(reviewOrdinal(day())+1),900)]).steps[0].kind==='lesson' &&
        !plan([row(3),row(3)]).steps.some(x=>x.kind==='support') &&
        plan(byLevel.get(stage).map(l=>({id:l.id,date:day(),sec:1,answers:l.items.map(x=>({k:x.key,ok:true}))}))).steps[0].kind==='level'
    }""")
    saved=ev('localStorage.getItem(profileKey)')
    page.locator('#study-plan [data-kind=support] button').click()
    assert ev("route==='pronunciation' && labLesson.id===p.logs[0].id")
    ev("go('home')")
    page.locator('#study-plan [data-kind=review] button').click()
    assert ev('quiz.id===-1')
    assert ev('localStorage.getItem(profileKey)')==saved
    print('PASS draft, due review, help threshold, time target, future dates and completed level')
    for mode,route in enumerate(['literacy','pronunciation','dialogue','grammar','literacy']):
        ev("""m=>{
          const plan=assessmentPlan(stage)
          const a={uid:'sample',version:1,level:stage,created:Date.now(),finished:Date.now(),plan,
            answers:plan.map(q=>({assisted:false,ok:q.mode!==m}))}
          applyProfile({...p,logs:[],assessments:[a]})
        }""",mode)
        assert ev("""()=>{
          const a=structuredClone(p.assessments[0])
          a.finished=Date.now()-31*86400000
          return !skillSuggestion({assessments:[a]},stage,day()) && !skillSuggestion(p,'B2',day())
        }""")
        if mode==2:
            assert ev("""()=>{const q=structuredClone(p)
              q.assessments[0].answers.forEach(a=>{if(!a.ok)a.assisted=true})
              return !skillSuggestion(q,stage,day())
            }""")
        assert ev('document.documentElement.scrollWidth<=innerWidth')
        page.locator('#study-plan [data-kind=skill] button').click()
        assert ev('route')==route
    ev("go('assessment');assessmentStart(2);assessmentAnswer(false,0);go('home')")
    page.locator('#study-plan [data-kind=assessment] button').click()
    assert ev('assessmentView.n===1')
    saved=ev('localStorage.getItem(profileKey)')
    ctx.set_offline(True)
    page.reload()
    assert ev("p.studyPlan && localStorage.getItem(profileKey)")==saved
    page.locator('#study-plan summary').click()
    page.locator('#plan-toggle').click()
    page.reload()
    assert ev("!p.studyPlan && p.assessmentDraft.answers.length===1 && p.assessments.length===1")
    assert not errors,errors
    assert not external,external
    print('PASS five skills, expiry, assisted listening, assessment resume, offline opt-out and no external requests')
    browser.close()
server.shutdown()
