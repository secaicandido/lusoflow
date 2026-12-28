"""Retroactive collection, tier boundaries, private browsing and offline awards."""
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
          applyProfile({...fresh(),name:'Camille',ready:true,sound:false})
          go('stats')
        }""")
        tiles = loc('.medal-tile')
        expect(tiles).to_have_count(6)
        expect(loc('.medal-head span')).to_have_text('0 / 24')
        assert ev("Array.from(document.querySelectorAll('.medal-tile'), t=>t.dataset.tier)")==['0']*6
        # Independent expected thresholds. Test just below and at every rank.
        assert ev("""()=>{
          const today='2026-06-03'
          const log=(i,answers,id=-1)=>({date:reviewDate(reviewOrdinal(today)-i),id,answers,sec:10})
          const ans=(k,ok=true)=>({k,ok})
          const lesson=(i,n)=>log(0,lessons[i].items.map((x,j)=>ans(x.key,j<n)),i)
          const samples=[
            [[1,10,50,150],i=>[lesson(i,4)]],
            [[3,10,30,90],i=>[log(i,[ans(1,false)])]],
            [[1,5,25,100],i=>[lesson(i,5)]],
            [[10,100,500,1000],i=>[log(0,[ans(i)])]],
            [[1,5,20,50],i=>[log(1,[ans(i,false)]),log(0,[ans(i)])]],
            [[1,10,30,100],i=>[log(0,[ans(i)])]]
          ]
          for(const [index,[limits,make]] of samples.entries()){
            for(const [rank,limit] of limits.entries()){
              for(const size of [limit-1,limit]){
                const logs=Array.from({length:size},(_,i)=>make(i)).flat()
                const row=medals.collect(groupHistory([...logs,...logs]),today)[index]
                if(row.value!==size || row.dates.length!==rank+Number(size===limit)) return false
              }
            }
          }
          const logs=[log(-1,[ans(0)]),log(0,[ans(2),ans(3,false)]),
            log(2,[ans(2,false)]),log(0,[ans(3),ans(2,false)]),log(1,[ans(1)])]
          const rows=medals.collect(groupHistory(logs),today)
          return rows[0].value===0 && rows[1].dates[0]===today && rows[2].value===0 &&
            rows[3].value===3 && rows[4].value===2 && rows[4].dates[0]===today &&
            rows[5].value===3 && rows[5].dates[0]==='2026-06-02'
        }""")
        print('PASS all 24 rank thresholds, duplicates, same-day and out-of-order history, future dates')

        ev("start(0);for(let i=0;i<4;i++){ask();answer(true)}go('stats')")
        expect(loc('.medal-head span')).to_have_text('0 / 24')
        ev("start(0);answer(true);ask()")
        expect(loc('.medal-win .medal-tile')).to_have_count(2)
        expect(loc('.medal-head span')).to_have_text('2 / 24')
        expect(loc('#award-0')).to_contain_text('Kiala')
        assert ev('document.getAnimations().length===0 && total(p.logs).xp===50')
        loc('#award-0').press('Enter')
        expect(loc('dialog h2')).to_be_focused()
        expect(loc('.medal-won')).to_have_count(1)
        page.keyboard.press('Escape')
        expect(loc('#award-0')).to_be_focused()
        ev("start(0);for(let i=0;i<5;i++){ask();answer(true)}ask()")
        expect(loc('.medal-win')).to_have_count(0)
        assert ev("p.logs.length===2 && total(p.logs).xp===100")
        page.emulate_media(reduced_motion='no-preference')
        assert ev("""()=>{
          start(1)
          for(let i=0;i<5;i++){ask();answer(true)}
          ask()
          return document.getAnimations().some(a=>a.animationName==='medal-arrive' &&
            a.effect.getTiming().iterations===1)
        }""")
        expect(loc('#award-3')).to_contain_text('Lua')
        page.emulate_media(reduced_motion='reduce')
        print('PASS draft resume, first unlock, no repeat award, focus return, reduced motion, XP')

        saved = ev("""()=>{
          const logs=[]
          for(let id=0;id<200;id++){
            const date=reviewDate(reviewOrdinal(day())-200+id)
            const answers=lessons[id].items.map(x=>({k:x.key,ok:true}))
            if(id<20) logs.push({id,date,sec:5,answers:answers.map(({k})=>({k,ok:false}))})
            logs.push({id,date,sec:30,answers})
            if(id<20) logs.push({id:-1,date,sec:20,answers})
          }
          const data={...fresh(),ready:true,sound:false,name:'Nadia',logs}
          if(!valid(data)) throw Error('Invalid legacy profile')
          applyProfile(JSON.parse(JSON.stringify(data)))
          go('stats')
          return localStorage.getItem(profileKey)
        }""")
        expect(loc('.medal-head span')).to_have_text('24 / 24')
        expect(loc('.medal-count')).to_have_text(['×4']*6)
        expect(loc('.medal-step')).to_have_text(['Maximum']*6)
        expect(loc('.medal-win')).to_have_count(0)
        if engine=='chromium':
            ev(Path(os.environ['NODE_PATH'],'axe-core/axe.min.js').read_text()+'\n;void 0')
        for width in [320,375,768,1440]:
            page.set_viewport_size({'width':width,'height':720})
            for selector in ['.medal-case','dialog']:
                if selector=='dialog':
                    tiles.nth(1).tap()
                    expect(loc('.medal-won')).to_have_count(4)
                    expect(loc('dialog h2')).to_have_text('Imbondeiro')
                assert ev("""s=>{
                  const root=document.querySelector(s)
                  return [root,...root.querySelectorAll('button,li')].every(x=>x.scrollWidth<=x.clientWidth+1)
                }""",selector), (width,selector)
                if engine=='chromium' and width==320:
                    issues=ev("""async s=>(await axe.run(document.querySelector(s),{
                      runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']
                    })).violations.map(v=>[v.id,v.nodes[0].target])""",selector)
                    assert not issues,issues
                if selector=='dialog':
                    page.get_by_role('button',name='Fermer',exact=True).click()
                    expect(loc('dialog')).not_to_be_visible()
        assert ev("localStorage.getItem(profileKey)")==saved
        print('PASS retroactive 24/24, no replay, four widths, touch and unchanged profile')
        Quiet.offline=True
        if engine!='webkit':
            ctx.set_offline(True)
        page.reload()
        page.get_by_role('button',name='Progrès',exact=True).click()
        for i in range(6):
            tiles.nth(i).press('Space')
            expect(loc('.medal-won')).to_have_count(4)
            assert ev("new Set([...document.querySelectorAll('[id]')].map(x=>x.id)).size===document.querySelectorAll('[id]').length")
            page.keyboard.press('Escape')
            expect(tiles.nth(i)).to_be_focused()
        assert ev("localStorage.getItem(profileKey)")==saved
        assert not errors and not external,(errors,external)
        print('PASS all six details offline, no duplicate IDs, no external requests')
        browser.close()
        Quiet.offline=False
    server.shutdown()
