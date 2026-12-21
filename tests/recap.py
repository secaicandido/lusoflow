"""Seven-day recap, keyboard, animation lifecycle and offline replay."""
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
        ev("""()=>{applyProfile({...fresh(),name:'Camille',ready:true,sound:false}); go('stats')}""")
        expect(loc('.week-empty')).to_be_visible()
        expect(loc('.week-picks')).to_have_count(0)
        ev("""()=>{start(32);for(let i=0;i<5;i++){ask();answer(false)}ask()}""")
        expect(page.get_by_role('heading', name='Continua !', exact=True)).to_be_visible()
        page.get_by_role('button', name='Voir ma semaine').tap()
        expect(loc('.week-replay')).to_be_hidden()
        score = loc('.week-scene.show .week-copy b')
        choices = loc('.week-picks button')
        status = loc('.week [role=status]')
        expect(score).to_have_text('1')
        expect(status).to_contain_text('1 jour de pratique. 1 séance terminée.')
        choices.nth(1).tap()
        expect(score).to_have_text('0')
        choices.nth(2).tap()
        expect(score).to_have_text('0 %')
        assert ev('document.getAnimations().length===0')
        print('PASS no history, lesson shortcut, one day, no correct answers, reduced motion')

        # Sessions on both limits of the window, a repeated expression in a review,
        # two sessions today and two sessions that must not enter this window.
        ev("""()=>{
          const log=(offset,right,review=false)=>({
            id:review?-1:0, date:reviewDate(reviewOrdinal(day())+offset), sec:21,
            answers:lessons[0].items.slice(0,review?1:5).map((x,i)=>({k:x.key,ok:i<right}))
          })
          p.logs=[log(-7,5),log(-6,2),log(0,3),log(0,1,true),log(1,5)]
          save();go('stats')
        }""")
        before = ev("localStorage.getItem(profileKey)")
        expect(status).to_contain_text('2 jours de pratique. 3 séances terminées.')
        expect(loc('.week-tiles .studied')).to_have_count(2)
        expect(loc('.week-tiles > div')).to_have_count(7)
        if engine == 'chromium':
            ev(Path(os.environ['NODE_PATH'], 'axe-core/axe.min.js').read_text()+'\n;void 0')
        for i, value in enumerate(['2', '60', '55 %']):
            btn = choices.nth(i)
            btn.focus()
            page.keyboard.press('Enter')
            expect(btn).to_be_focused()
            expect(btn).to_have_attribute('aria-pressed', 'true')
            expect(loc('.week-picks [aria-pressed=true]')).to_have_count(1)
            expect(score).to_have_text(value)
            if i == 1:
                expect(status).to_contain_text('60 XP gagnés. 3 expressions réussies.')
            if i == 2:
                expect(status).to_contain_text('55 % de réussite. 6 bonnes réponses sur 11.')
            if engine == 'chromium':
                issues = ev("""async()=> (await axe.run(document.querySelector('.week'),{
                   runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']
                })).violations.map(v=>[v.id,v.nodes[0].target])""")
                assert not issues, issues
        print('PASS window, reviews, distinct expressions, rounding, keyboard and labels')

        page.emulate_media(reduced_motion='no-preference')
        # Observe actual animation frames and exact control bounds, including 100%.
        ev("""()=>{p.logs=p.logs.slice(0,1).map(l=>({...l,date:day()})); go('stats')}""")
        for width in [320, 390, 650, 651, 768, 1280]:
            page.set_viewport_size({'width': width, 'height': 760})
            assert ev("""()=>{
              const buttons = [...document.querySelectorAll('.week-picks button')]
              const positions = () => buttons.map(b=>b.getBoundingClientRect())
              const origin = positions()
              return buttons.every(b=>{
                b.click()
                return document.documentElement.scrollWidth<=innerWidth && positions().every((r,i)=>
                  r.width>=44 && r.height>=44 && Math.abs(origin[i].top-r.top)<1 &&
                  Math.abs(origin[i].left-r.left)<1)
              })
            }"""), width
        expect(score).to_have_text('100 %')
        page.set_viewport_size({'width': 360, 'height': 720})
        # WebKit's offline toggle can also block a cached navigation. Make
        # the HTTP origin unavailable to all engines, including WebKit.
        Quiet.offline = True
        if engine != 'webkit':
            ctx.set_offline(True)
        page.reload()
        ev("go('stats')")
        expect(loc('.week-replay')).to_be_visible()
        assert ev("""()=>{
          const names=()=>document.getAnimations().map(a=>a.animationName)
          const controls=document.querySelectorAll('.week-picks button')
          if (!names().includes('tile-drop')) return false
          controls[1].click()
          if (!names().includes('coin-flip')) return false
          controls[2].click()
          return names().includes('trace') && document.getAnimations().every(
            a=>a.effect.getTiming().iterations<Infinity)
        }""")
        expect(score).to_have_text('55 %')
        assert ev("""async()=>{
          const button = document.querySelector('.week-replay')
          const status = document.querySelector('.week [role=status]')
          const observer = new MutationObserver(()=>changed=true)
          let changed=false
          observer.observe(status,{subtree:true,childList:true,characterData:true})
          button.focus();button.click()
          const value=()=>parseInt(document.querySelector('.week-scene.show b').textContent)
          const start=value()
          await new Promise(requestAnimationFrame)
          observer.disconnect()
          return start===0 && !changed && document.activeElement===button
        }""")
        expect(score).to_have_text('55 %')
        ev("""()=>{const buttons=document.querySelectorAll('.week-picks button')
          for(const i of [0,1,2,1,0,2,1])buttons[i].click()
        }""")
        page.emulate_media(reduced_motion='reduce')
        expect(score).to_have_text('60')
        page.wait_for_function('()=>document.getAnimations().length===0')
        assert ev('localStorage.getItem(profileKey)') == before
        print('PASS six widths, offline scenes, replay, rapid changes, motion disabled mid-count and unchanged profile')

        page.emulate_media(reduced_motion='no-preference')
        assert ev("""()=>{
          go('stats');document.querySelectorAll('.week-picks button')[1].click()
          go('home');step=0;intro()
          return document.getAnimations().some(a=>a.animationName==='letter-wave')
        }""")
        assert ev("""()=>{
          start(0);for(let i=0;i<5;i++){ask();answer(true)}ask()
          const names=document.getAnimations().map(a=>a.animationName)
          return names.includes('letter-wave') && names.includes('result-in')
        }""")
        expect(page.get_by_role('heading', name='Muito bem !', exact=True)).to_be_visible()
        # The text must keep its full contrast, including the first frame.
        assert ev('''()=>{
          start(0);ask();answer(true)
          const result=document.querySelector('.reaction b')
          const motion=result.getAnimations().find(a=>a.animationName==='result-in')
          return !!motion && motion.effect.getKeyframes().every(k=>k.opacity===undefined || Number(k.opacity)===1)
        }''')
        assert not errors and not external, (errors, external)
        print('PASS cancellation on leaving, greetings, recap, single accessible heading and local resources')
        browser.close()
        Quiet.offline = False
    server.shutdown()
