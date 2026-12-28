"""Weekly/monthly targets, calendar rollover, stamp album and offline lessons."""
from datetime import datetime, timezone
import os
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    offline = False

    def do_GET(self):
        if self.offline:
            return self.send_error(503)
        super().do_GET()

    def log_message(self, *args):
        pass


with ThreadingHTTPServer(('127.0.0.1', 0), Quiet) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    for engine in sys.argv[1:] or ['chromium', 'firefox', 'webkit']:
        browser = getattr(pw, engine).launch(
            executable_path=os.getenv('CHROME') if engine == 'chromium' else None)
        ctx = browser.new_context(viewport={'width': 320, 'height': 690},
                                  has_touch=True, timezone_id="Africa/Luanda", reduced_motion='reduce')
        page = ctx.new_page()
        errors, external = [], []
        page.on('pageerror', lambda error: errors.append(str(error)))
        ctx.on('request', lambda r: external.append(r.url)
               if r.url.startswith('http') and not r.url.startswith(url) else None)
        page.clock.install(time=datetime(2026,12,31,21,30,tzinfo=timezone.utc))
        page.goto(url)
        page.wait_for_function('()=>!!navigator.serviceWorker.controller')
        ev, loc = page.evaluate, page.locator
        ev('document.fonts.ready')
        print(engine, browser.version)
        page.set_default_timeout(6000)
        assert ev("day()")=='2026-12-31'
        assert ev("""()=>{
          const span=(kind,d)=>{const {from,to}=missions.period(kind,d);return from+' '+to}
          return span('week','2027-01-03')==='2026-12-28 2027-01-03' &&
            span('week','2027-01-04')==='2027-01-04 2027-01-10' &&
            span('month','2024-02-12')==='2024-02-01 2024-02-29' &&
            span('month','2026-02-28')==='2026-02-01 2026-02-28' &&
            span('month','2026-12-31')==='2026-12-01 2026-12-31' &&
            span('month','2026-04-01')==='2026-04-01 2026-04-30'
        }""")
        assert ev("""()=>{
          const limits=[[10,5],[12,6],[15,8],[20,10],[25,12],[30,15]]
          window.makeLesson=(l,date,n=5)=>({date,id:l.id,sec:45,
            answers:l.items.map((x,i)=>({k:x.key,ok:i<n}))})
          for (const [i,level] of levels.entries()) {
            const list=orderedLessons(level,0)
            const [w,m]=limits[i]
            const review=list.flatMap(l=>l.items).slice(0,w).map(x=>({
              date:day(),id:-1,sec:10,answers:[{k:x.key,ok:true}]}))
            const validated=list.slice(0,m).map(l=>makeLesson(l,day(),4))
            for (const [kind,limit,logs] of [['week',w,review],['month',m,validated]]) {
              const preview=missions.report(new Map(),day(),level)[kind]
              if(preview.goal!==limit || preview.steps.join()!==[Math.ceil(limit/3),Math.ceil(2*limit/3),limit].join())return false
              for (const step of preview.steps) {
                for (const size of [step-1,step]) {
                  const subset=logs.slice(0,size)
                  const result=missions.report(groupHistory([...subset,...subset]),day(),'C1',true)
                  const row=result[kind]
                  if(row.level!==level || row.keys.size!==size || !!row.won!==(size===limit) ||
                    result.album.filter(r=>r.kind===kind).length!==Number(size===limit))return false
                  if(kind==='week' && result.month.keys.size!==0)return false
                }
              }
            }
          }
          const a=orderedLessons('Pré-A1',0)[0], b=orderedLessons('B2',0)[0]
          const mix={date:'2026-12-28',id:-1,sec:10,
            answers:[{k:a.items[0].key,ok:true},{k:b.items[0].key,ok:false}]}
          const logs=[makeLesson(a,day(),3),mix,makeLesson(b,'2027-01-01'),mix,makeLesson(a,'2026-12-15')]
          const view=missions.report(groupHistory(logs),day(),'C1')
          return view.week.keys.size===3 && view.week.level==='B2' &&
            view.month.level==='Pré-A1' && view.month.keys.size===1
        }""")
        print('PASS local calendar, leap year, all 36 milestones, mixed reviews, duplicates, frozen targets')
        ev("applyProfile({...fresh(),ready:true,sound:false,name:'Camille'})")
        buttons=loc('.mission-switch button')
        action=loc('.mission-go')
        score=loc('.mission-tally strong')
        album=loc('.mission-album')
        stamps=loc('.mission-earned')
        loc('.mission-album summary').click()
        expect(album).to_contain_text('premier timbre')
        buttons.last.press('Space')
        expect(buttons.last).to_be_focused()
        expect(score).to_have_text('0 / 5')
        expect(loc('.missions [role=status]')).to_contain_text('Mois')
        buttons.first.tap()
        expect(score).to_have_text('0 / 10')
        action.tap()
        page.get_by_text('Passer au quiz',exact=True).click()
        first=ev("quiz.id")
        ev("answer(true);go('home')")
        expect(score).to_have_text('0 / 10')
        expect(action).to_contain_text('Reprendre')
        action.click()
        assert ev("quiz.id")==first and ev("quiz.answers.length===1")
        ev("()=>{for(let i=1;i<5;i++){answer(true);ask()}}")
        expect(score).to_have_text('5 / 10')
        assert ev("total(p.logs).xp===50")
        print('PASS empty album, keyboard and touch, draft excluded then resumed, real XP')
        # Three earlier lessons and one in this week. The next valid lesson
        # reaches both targets. Those three already won a weekly stamp. Nine more weeks give 12 stamps in all.
        assert ev("""()=>{
          const list=orderedLessons('Pré-A1',0)
          const logs=list.slice(0,4).map((l,i)=>makeLesson(l,i<3?'2026-12-05':'2026-12-30'))
          for(let i=0;i<9;i++){
            const date=reviewDate(reviewOrdinal('2026-11-20')-7*i)
            for(const l of list.slice(0,2))logs.push(makeLesson(l,date))
          }
          const profile={...fresh(),ready:true,name:'Joël',logs,sound:false}
          if(!valid(profile))return false
          applyProfile(profile)
          return true
        }""")
        expect(score).to_have_text('5 / 10')
        buttons.last.click()
        expect(score).to_have_text('4 / 5')
        action.click()
        assert ev("quiz.id===orderedLessons('Pré-A1')[4].id")
        ev("()=>{for(let i=0;i<5;i++){ask();answer(true)}ask()}")
        expect(loc('.mission-prize')).to_have_count(2)
        assert ev("!document.querySelector('#mission-receipt').getAnimations({subtree:true}).length")
        assert ev('total(p.logs).xp===1150')
        buttons.last.click()
        action.click()
        expect(stamps).to_have_count(6)
        expect(stamps.nth(1)).to_be_focused()
        expect(stamps.nth(1)).to_contain_text('Mois')
        loc('.mission-album button').click()
        expect(stamps).to_have_count(12)
        expect(stamps.nth(6)).to_be_focused()
        ev("()=>{start(orderedLessons('Pré-A1')[4].id);for(let i=0;i<5;i++){ask();answer(true)}ask()}")
        expect(loc('.mission-prize')).to_have_count(0)
        assert ev('total(p.logs).xp===1200 && missions.report(groupHistory(p.logs),day(),stage,true).album.length===12')
        print('PASS two simultaneous awards, no repeat award, album pagination and focus')
        saved=ev("localStorage.getItem(profileKey)")
        ev("go('stats')")
        if engine=='chromium':
            ev(Path(os.environ['NODE_PATH'],'axe-core/axe.min.js').read_text()+'\n;void 0')
        action.tap()
        loc('.mission-rules summary').click()
        for width in [320,375,768,1440]:
            page.set_viewport_size({'width':width,'height':740})
            for i in [0,1]:
                buttons.nth(i).click()
                assert ev("""()=>{
                  const root=document.querySelector('.missions')
                  return [root,...root.querySelectorAll('button,summary,.mission-earned')].every(
                    e=>e.scrollWidth<=e.clientWidth+1)
                }"""),(width,i)
                if engine=='chromium' and width==320:
                    issues=ev("""async()=>(await axe.run(document.querySelector('.missions'),{
                      runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']
                    })).violations.map(v=>[v.id,v.nodes[0].target])""")
                    assert not issues,issues
        assert ev("localStorage.getItem(profileKey)")==saved
        Quiet.offline=True
        if engine!='webkit':
            ctx.set_offline(True)
        page.reload()
        buttons.last.click()
        action.click()
        expect(stamps).to_have_count(6)
        buttons.last.focus()
        page.clock.fast_forward(2*60*60*1000)
        expect(loc('.missions')).to_have_attribute('data-today','2027-01-01')
        expect(buttons.last).to_be_focused()
        expect(score).to_have_text('0 / 5')
        expect(stamps).to_have_count(6)
        buttons.first.click()
        expect(score).to_have_text('10 / 10')
        page.clock.fast_forward(3*24*60*60*1000)
        expect(loc('.missions')).to_have_attribute('data-today','2027-01-04')
        expect(score).to_have_text('0 / 10')
        assert ev("localStorage.getItem(profileKey)")==saved
        assert not errors and not external,(errors,external)
        print('PASS four widths, offline New Year and Monday, unchanged profile, no external requests')
        browser.close()
        Quiet.offline=False
    server.shutdown()
