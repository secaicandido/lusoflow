"""Study trends from completed sessions, filters, recommendation and offline access."""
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
                                  has_touch=True, reduced_motion='reduce')
        page = ctx.new_page()
        errors, external = [], []
        page.on('pageerror', lambda error: errors.append(str(error)))
        ctx.on('request', lambda r: external.append(r.url)
               if r.url.startswith('http') and not r.url.startswith(url) else None)
        page.goto(url)
        page.wait_for_function('()=>!!navigator.serviceWorker.controller')
        ev, loc = page.evaluate, page.locator
        ev('document.fonts.ready')
        print(engine, browser.version)
        ev("""()=>{
          applyProfile({...fresh(),name:'Camille',ready:true,level:'C1',sound:false})
          go('stats')
          window.sessionAt = (offset,...pairs) => ({
            date:reviewDate(reviewOrdinal(day())+offset),sec:20,id:-1,
            answers:pairs.map(([k,ok])=>({k,ok:!!ok}))
          })
        }""")
        expect(loc('.insights')).to_have_count(0)
        ev("p.logs=[sessionAt(-70,[0,0])];go('stats')")
        expect(loc('.insight-detail')).to_be_hidden()
        picks = loc('.insight-head button')
        views = loc('.insight-detail .insight-picks button')
        rows = loc('.insight-plot li')
        lesson = loc('.insight-lesson')
        picks.nth(2).tap()
        expect(loc('.insight-data strong').first).to_have_text('0 %')
        expect(lesson).to_be_visible()
        picks.first.tap()
        expect(lesson).to_have_count(0)
        expect(rows).to_have_count(0)
        ev("p.logs=[sessionAt(0,[1,1])];go('stats')")
        expect(loc('.insight-totals')).to_contain_text('Aucun essai pendant')
        expect(lesson).to_have_count(0)
        expect(loc('.insight-next')).to_contain_text('Toutes tes réponses')
        assert ev("""()=>{
          const log=sessionAt(0,[0,1])
          const logs=Array.from({length:1500},(_,i)=>({...log,date:reviewDate(reviewOrdinal('2024-03-01')-i)}))
          const week=studyReport(groupHistory(logs),7,'2024-03-01')
          const all=studyReport(groupHistory(logs),0,'2024-03-01')
          return week.from==='2024-02-24' && week.bins[5].from==='2024-02-29' &&
            week.current.n===7 && week.previous.n===7 && all.sessions===1500 &&
            all.bins.length===7 && all.bins.reduce((n,b)=>n+b.n,0)===1500
        }""")
        # Mixed reviews, unequal session lengths and out-of-order days.
        # A future entry must never resolve an error from this period.
        assert ev("""()=>{
          const [a,b,c]=lessons[250].items.map(x=>x.key)
          const [x,y]=lessons.find(l=>l.level==='B2' && l.g===1).items.map(t=>t.key)
          p.logs=[
            sessionAt(-60,[a,0]), sessionAt(-59,[a,1]), sessionAt(-30,[x,1],[y,0]),
            sessionAt(-29,[b,1]), sessionAt(-13,[a,0],[x,0]), sessionAt(-7,[c,1]),
            sessionAt(0,[a,1],[b,0],[c,0],[x,0]),
            sessionAt(-6,[a,0],[b,0],[x,1]),
            sessionAt(0,[b,0],[y,1]), sessionAt(1,[b,1],[c,1])
          ]
          const r=studyReport(groupHistory(p.logs),7)
          const tie=studyReport(groupHistory([sessionAt(0,[b,0],[x,0])]),7)
          if (tie.target[0]!==corpus[x].id || r.target[0]!==250 || r.target[1]!==2 ||
            r.seen!==5 || r.sessions!==3 || r.active!==2 || r.seconds!==60 ||
            r.missed!==4 || r.recovered!==1 || r.current.n!==9 || r.current.ok!==3 ||
            r.previous.n!==3 || r.previous.ok!==1 || !valid(p)) return false
          applyProfile(p)
          go('stats')
          return true
        }""")
        saved = ev('localStorage.getItem(profileKey)')
        expect(loc('.insight-data strong')).to_have_text(['38 %','5','5'])
        expect(loc('.insight-totals')).to_contain_text('5/13')
        expect(loc('.insight-trend')).to_contain_text('−29 points')
        expect(loc('.insight-trend')).to_contain_text('2/3')
        expect(rows).to_have_count(6)
        picks.nth(1).press('Enter')
        expect(picks.nth(1)).to_be_focused()
        expect(picks.nth(1)).to_have_attribute('aria-pressed','true')
        expect(loc('.insight-trend')).to_contain_text('Précision stable')
        expect(loc('.insight-totals')).to_contain_text('30 XP')
        expect(rows).to_have_count(7)
        expect(rows.nth(1)).to_contain_text('Aucun essai')
        expect(rows.last).to_contain_text('2 / 6')
        expect(loc('.insight-next')).to_contain_text('1 sur 4')
        views.nth(1).press('Space')
        expect(views.nth(1)).to_be_focused()
        expect(rows).to_have_count(2)
        expect(rows.first).to_contain_text('B2')
        expect(rows.last).to_contain_text('C1')
        expect(loc('.insight-count')).to_have_text(['2 / 3','1 / 6'])
        expect(loc('.insights [role=status]')).to_contain_text('Précision par niveau')
        views.nth(2).tap()
        expect(rows.first).to_contain_text('Vie quotidienne')
        expect(rows.last).to_contain_text('Voyage')
        expect(loc('.insight-count')).to_have_text(['1 / 6','2 / 3'])
        picks.last.tap()
        expect(loc('.insight-totals')).to_contain_text('7/17')
        expect(loc('.insight-trend')).to_have_count(0)
        expect(rows.last).to_contain_text('Voyage')
        print('PASS empty intervals, leap day, 1500 sessions, period boundaries, mixed reviews and keyboard')

        if engine == 'chromium':
            ev(Path(os.environ['NODE_PATH'], 'axe-core/axe.min.js').read_text()+'\n;void 0')
        loc('.insight-method summary').click()
        for width in [320,375,768,1440]:
            page.set_viewport_size({'width':width,'height':720})
            for view in range(3):
                views.nth(view).click()
                assert ev("""()=>{
                  const root=document.querySelector('.insights')
                  return root.scrollWidth<=root.clientWidth+1 &&
                    [...root.querySelectorAll('button,li')].every(x=>x.scrollWidth<=x.clientWidth+1) &&
                    root.getAnimations({subtree:true}).length===0
                }"""), (width,view)
                if engine == 'chromium' and width == 320:
                    issues = ev("""async()=> (await axe.run(document.querySelector('.insights'),{
                      runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']
                    })).violations.map(v=>[v.id,v.nodes[0].target])""")
                    assert not issues, issues
        assert ev('localStorage.getItem(profileKey)') == saved
        print('PASS four widths, three views, reduced motion, unchanged profile')
        Quiet.offline = True
        if engine != 'webkit':
            ctx.set_offline(True)
        page.reload()
        ev("go('stats')")
        picks.nth(1).click()
        expect(lesson).to_contain_text('Revoir')
        lesson.click()
        assert ev('quiz.id===250 && !quiz.answers.length')
        ev("ask();answer(true);go('stats')")
        expect(loc('.insight-totals')).to_contain_text('5/13')
        expect(lesson).to_contain_text('Reprendre')
        lesson.click()
        assert ev('quiz.id===250 && quiz.answers.length===1 && p.logs.length===10')
        assert not errors and not external, (errors,external)
        print('PASS offline reload, lesson, draft resume, no external requests')

        # A full course split across all six levels and four themes must
        # give exactly the same denominator in every view.
        assert ev("""()=>{
          const logs=lessons.map((l,id)=>({id, date:reviewDate(reviewOrdinal(day())-id),sec:60,
             answers:l.items.map((x,i)=>({k:x.key,ok:i<4}))}))
          const data={...fresh(),name:'Marie',ready:true,sound:false,level:'C1',logs}
          if(!valid(data)) return false
          applyProfile(data)
          return true
        }""")
        saved=ev('localStorage.getItem(profileKey)')
        page.get_by_role('button',name='Progrès',exact=True).click()
        loc('.insight-head button').last.click()
        expect(loc('.insight-data strong')).to_have_text(['80 %','290','1450'])
        expect(loc('.insight-totals')).to_contain_text('1160/1450')
        for i,n in enumerate([7,6,4]):
            loc('.insight-detail .insight-picks button').nth(i).click()
            rows=loc('.insight-count').all_text_contents()
            totals=[sum(values) for values in zip(*(map(int,row.split('/')) for row in rows))]
            assert totals==[1160,1450] and len(rows)==n
        assert ev('localStorage.getItem(profileKey)')==saved and not errors and not external
        print('PASS menu, 290 lessons and 1160/1450 in each breakdown')
        browser.close()
        Quiet.offline = False
    server.shutdown()
