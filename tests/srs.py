"""Deterministic schedule invariants and offline review through actual controls."""
import os, threading, json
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
    page=ctx.new_page(); errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url); ev=page.evaluate
    assert ev("""()=>{
      const rows=[], at='2024-01-01', base=reviewOrdinal(at)
      const log=(d,ok)=>({date:reviewDate(base+d),answers:[{k:0,ok}]})
      const state=(d)=>reviewSchedule(rows,reviewDate(base+d)).states.get(0)
      const expected=[1,3,7,14,30,60,90,90]
      let d=0
      for(let i=0;i<expected.length;i++){
        rows.push(log(d,true));let s=state(d)
        if(s.interval!==expected[i] || s.due!==base+d+expected[i])return false
        rows.push(log(d,true))
        if(state(d).due!==s.due || state(d).stage!==s.stage)return false
        if(expected[i]>1){
          rows.push(log(d+1,true))
          if(state(d+1).due!==s.due)return false
        }
        d+=expected[i]
      }
      return true
    }""")
    print('PASS intervals 1/3/7/14/30/60/90/90; no postponement from same-day or early success')
    assert ev("""()=>{
      const base=reviewOrdinal('2024-02-28')
      const log=(d,ok)=>({date:reviewDate(base+d),answers:[{k:0,ok}]})
      const rows=[log(0,false),log(0,false),log(0,true)]
      let s=reviewSchedule(rows,'2024-02-28').states.get(0)
      if(s.stage!==1||s.difficulty!==1||reviewDate(s.due)!=='2024-02-29')return false
      rows.push(log(1,false),log(1,true),log(2,true))
      s=reviewSchedule(rows,'2024-03-01').states.get(0)
      if(s.stage!==2||s.difficulty!==2||s.interval!==1)return false
      rows.push(log(3,true))
      s=reviewSchedule(rows,'2024-03-02').states.get(0)
      if(s.stage!==3||s.difficulty!==1||s.interval!==5)return false
      rows.push(log(4,false))
      s=reviewSchedule(rows,'2024-03-03').states.get(0)
      return s.stage===0&&s.failed&&s.due===base+4&&s.difficulty===2
        &&reviewDate(reviewOrdinal('2024-03-30')+2)==='2024-04-01'
        &&reviewDate(reviewOrdinal('2025-12-31')+1)==='2026-01-01'
    }""")
    print('PASS lapses reset, one difficulty increment per day, recovery, shorter interval, leap/month/year boundaries')
    assert ev("""()=>{
      const date='2026-01-01', old='2025-12-31'
      const log=(date,keys,ok)=>({date,answers:keys.map(k=>({k,ok}))})
      const rows=[log(old,[0,1,2,3,4],false),log(old,[5,6,7,8,9],false)]
      const before=JSON.stringify(rows)
      const list=()=>reviewSchedule(rows,date).queue.map(x=>x.k)
      const first=list().slice(0,5); rows.push(log(date,first,false))
      const second=list().slice(0,5)
      if(second.some(k=>first.includes(k)))return false
      rows.push(log(date,second,false));const third=list().slice(0,5)
      if(third.some(k=>second.includes(k)))return false
      const future=log('2026-01-02',[99],true)
      return !reviewSchedule([...rows,future],date).states.has(99)
        &&JSON.stringify(rows.slice(0,2))===before
        &&reviewSchedule([log(date,[2],true),log(old,[2],false)],date).states.get(2).stage===1
    }""")
    print('PASS fair rotation across ten difficult terms, pure replay, future dates ignored, chronological sort')
    # Construct an old profile with ten due expressions, with no new saved structure.
    profile=ev("""()=>{
      const date=reviewDate(reviewOrdinal(day())-1)
      return {...fresh(),name:'Camille',ready:true,sound:false,level:'A1',
        logs:[[0,1,2,3,4],[5,6,7,8,9]].map(keys=>({id:-1,date,sec:10,answers:keys.map(k=>({k,ok:false}))}))}
    }""")
    assert ev('data=>valid(data)',profile)
    ev('data=>applyProfile(data)',profile)
    assert ev('p.logs')==profile['logs']
    assert ev("total(p.logs).xp===0 && due().length===10")
    page.wait_for_function('()=>navigator.serviceWorker.controller!==null')
    page.get_by_role('button',name='Révision du jour · 10 expressions',exact=False).click()
    first=ev('quiz.items.map(x=>x.key)')
    assert len(first)==5
    def solve(correct):
        ev("""correct=>{
          const x=quiz.x
          const buttons=[...document.querySelectorAll('#answers button.opt')]
          const b=buttons.find(b=>(b.textContent===x.pt)===correct)
          if(!b)throw Error('missing choice')
          b.click()
        }""",correct)
    solve(False)
    assert ev('p.logs.length===2 && p.drafts[-1].answers.length===1')
    assert page.get_by_text('À revoir aujourd’hui',exact=False).is_visible()
    ctx.set_offline(True);page.reload()
    page.get_by_role('button',name='Reprendre · Révision',exact=False).click()
    assert ev('quiz.items.map(x=>x.key)')==first and ev('quiz.answers.length')==1
    for _ in range(4):
        solve(False);page.locator('#feedback .primary').click()
    assert ev('p.logs.length===3 && total(p.logs).xp===0 && !p.drafts[-1] && due().length===10')
    page.get_by_role('button',name='Retour au parcours').click()
    page.get_by_role('button',name='Révision du jour · 10 expressions',exact=False).click()
    second=ev('quiz.items.map(x=>x.key)')
    assert not set(first)&set(second)
    for _ in range(5):
        solve(True)
        assert page.get_by_text('Prochaine révision :',exact=False).first.is_visible()
        page.locator('#feedback .primary').click()
    assert ev('p.logs.length===4 && total(p.logs).xp===50 && due().length===5 && reviewSchedule(p.logs).scheduled===5')
    page.reload()
    assert ev("total(p.logs).xp===50 && due().length===5 && valid(p)")
    assert page.get_by_role('heading',name='Mes révisions').is_visible()
    for width in [320,375,768,1024,1440]:
        page.set_viewport_size({'width':width,'height':760})
        for route in ['home','stats']:
            ev('r=>go(r)',route)
            assert ev('document.documentElement.scrollWidth<=innerWidth')
    print('PASS real offline interrupted review, fair batches, XP once, five scheduled, home/stats across five widths')
    # Stable learned expression uses written recall. A saved alternate must be accepted.
    ev("""()=>{
      const date=reviewOrdinal(day())
      applyProfile({...fresh(),name:'Camille',ready:true,sound:false,level:'A1',
        logs:[-14,-13,-10].map(offset=>({id:-1,date:reviewDate(date+offset),sec:10,answers:[{k:25,ok:true}]}))})
    }""")
    assert ev('reviewSchedule(p.logs).states.get(25).stage===3 && due().length===1')
    page.get_by_role('button',name='Révision du jour · 1 expression',exact=False).click()
    assert page.get_by_role('heading',name='Écris en portugais').is_visible()
    page.fill('#reply','Não entendo.')
    page.locator('#answers .primary').click()
    assert ev('quiz.answers[0].ok && total(p.logs).xp===40 && !due().length && reviewSchedule(p.logs).stable===1')
    assert not errors,errors
    print('PASS adaptive written recall, accepted alternative, mature 14-day interval')
    browser.close()
server.shutdown()
