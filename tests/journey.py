"""Interactive path, mobile shortcuts, Kiala, recap and persistence on all three engines."""
import os
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright, expect
from shell_assets import check_shell


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


with sync_playwright() as pw:
    for engine in sys.argv[1:] or ['chromium', 'firefox', 'webkit']:
        server = ThreadingHTTPServer(('127.0.0.1', 0), Quiet)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/'
        browser = getattr(pw, engine).launch(
            executable_path=os.getenv('CHROME') if engine == 'chromium' else None)
        ctx = browser.new_context(viewport={'width': 390, 'height': 800}, reduced_motion='reduce')
        page = ctx.new_page()
        errors = []
        external = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        ctx.on('request', lambda r: external.append(r.url)
               if r.url.startswith('http') and not r.url.startswith(url) else None)
        page.goto(url)
        page.wait_for_function('()=>!!navigator.serviceWorker.controller')
        ev = page.evaluate
        loc = page.locator
        print(engine, browser.version)
        for width in (320, 360, 390, 480, 680, 681, 768, 850, 851, 1024, 1440):
            page.set_viewport_size({'width': width, 'height': 820})
            assert ev("""()=>{
              for(step=0;step<5;step++){
                intro()
                if(document.documentElement.scrollWidth>innerWidth) return false
              }
              return true
            }"""), width
        ev("""()=>{step=0;applyProfile({...fresh(),name:'Camille',ready:true,sound:false})}""")
        for width in (320, 360, 390, 480, 680, 681, 768, 850, 851, 1024, 1440):
            page.set_viewport_size({'width': width, 'height': 820})
            assert ev("""()=>levels.every(level=>{
              stage=level
              go('home')
              document.querySelectorAll('.unit').forEach(unit=>unit.open=true)
              return document.documentElement.scrollWidth<=innerWidth &&
                document.querySelectorAll('.unit').length===Math.ceil(byLevel.get(level).length/5) &&
                document.querySelectorAll('.unit .path-stop').length===byLevel.get(level).length &&
                [...document.querySelectorAll('.unit button')].every(b=>b.getBoundingClientRect().height>=44)
            })"""), width
        print('PASS 11 widths, five onboarding steps and six levels with all groups expanded')

        page.set_viewport_size({'width': 320, 'height': 720})
        ev("stage=p.level;go('home')")
        saved = ev('localStorage.getItem(profileKey)')
        for i, target in enumerate(['daily-title', 'workshop-title', 'review-title', 'plan-title']):
            loc('.shortcuts button').nth(i).click()
            assert ev('document.activeElement.id') == target
            loc('.return-path').click()
            assert ev('document.activeElement.id') == 'path-title'
        summary = loc('.unit summary').nth(1)
        second = loc('.unit').nth(1).locator('button').first
        expect(second).to_be_hidden()
        summary.focus()
        page.keyboard.press('Enter')
        page.keyboard.press('Tab')
        expect(second).to_be_focused()
        assert ev('localStorage.getItem(profileKey)') == saved
        page.keyboard.press('Enter')
        assert ev('quiz.id===37')
        ev("go('home')")
        loc('.levels').get_by_role('button', name='C1', exact=True).click()
        expect(loc('.levels [aria-pressed=true]')).to_be_focused()
        assert ev("stage==='C1' && p.level==='C1'")
        assert loc('.unit').count() == 8
        page.reload()
        assert ev("stage==='C1' && p.level==='C1'")
        loc('.levels').get_by_role('button', name='B2', exact=True).click()
        expect(loc('.levels [aria-pressed=true]')).to_be_focused()
        assert ev("stage==='B2' && p.level==='B2'")
        assert loc('.unit').count() == 16
        print('PASS mobile shortcuts, focus, keyboard and persisted level selection')

        ev("""()=>{
          const list=orderedLessons('B2')
          p.logs=list.slice(0,75).map(l=>({id:l.id,date:day(),sec:10,
            answers:l.items.map(x=>({k:x.key,ok:true}))}))
          save()
          go('home')
        }""")
        expect(loc('.unit[open]')).to_have_count(1)
        loc('.unit[open] summary').click()
        loc('.jump-current').click()
        expect(loc('[aria-current=step]')).to_be_focused()
        assert ev("document.activeElement.closest('ol').start===76")
        loc('[aria-current=step]').click()
        page.get_by_text('Passer au quiz', exact=True).click()
        loc('#answers .opt').first.click()
        pending = ev('quiz.id')
        page.get_by_role('button', name='Quitter', exact=True).click()
        saved = ev('localStorage.getItem(profileKey)')
        # Disable the origin itself. Playwright's offline toggle can also block
        # service worker navigation in WebKit.
        server.shutdown()
        server.server_close()
        if engine != 'webkit':
            ctx.set_offline(True)
        page.reload()
        check_shell(page)
        expect(loc('.paused')).to_be_visible()
        loc('.paused').click()
        assert ev('quiz.id') == pending and ev('quiz.answers.length===1 && !quiz.lock')
        assert ev('localStorage.getItem(profileKey)') == saved
        print('PASS jump to lesson 76, real interrupted B2 session and offline resume')

        ev("""()=>{go('home');applyProfile({...fresh(),ready:true,name:'Test',sound:false});start(32);ask()}""")
        ev('answer(false)')
        expect(loc('.reaction .encourage')).to_be_visible()
        assert not loc('.confetti').count()
        ev('ask();answer(true)')
        expect(loc('.reaction .cheer')).to_be_visible()
        ev("()=>{for(let i=0;i<3;i++){ask();answer(true)}ask()}")
        expect(loc('.new-badges span')).to_have_text('Premier pas')
        assert ev("total(p.logs).xp===40 && document.getAnimations().length===0")
        ev("()=>{start(32);for(let i=0;i<5;i++){ask();answer(true)}ask()}")
        expect(loc('.new-badges span')).to_have_text('Sans faute')
        ev("()=>{start(32);for(let i=0;i<5;i++){ask();answer(i===0)}ask()}")
        expect(loc('.new-badges span')).to_have_text('100 XP')
        ev("()=>{start(32);for(let i=0;i<5;i++){ask();answer(false)}ask()}")
        assert not loc('.confetti,.new-badges').count()
        assert ev("total(p.logs).xp===100 && p.logs.length===4")
        if engine == 'chromium':
            page.emulate_media(reduced_motion='no-preference')
            assert ev("""()=>{
              start(32)
              for(let i=0;i<5;i++){ask();answer(true)}
              ask()
              const effects=document.getAnimations()
              return effects.some(e=>e.animationName==='shower') &&
                     effects.some(e=>e.animationName==='hop') &&
                     effects.every(e=>e.effect.getTiming().iterations===1 ||
                       e.effect.getTiming().iterations===2)
            }""")
            assert not loc('.new-badges').count()
        ev("""()=>{
          const perfect=p.logs[1]
          p.logs=Array.from({length:6},(_,i)=>{
            const d=new Date()
            d.setDate(d.getDate()-6+i)
            return {...perfect,date:day(d)}
          })
          start(32)
          for(let i=0;i<5;i++){ask();answer(true)}
          ask()
        }""")
        expect(loc('.new-badges span')).to_have_text('7 jours')
        ev("()=>{start(32);for(let i=0;i<5;i++){ask();answer(true)}ask()}")
        assert not loc('.new-badges').count()
        assert not errors, errors
        assert not external, external
        print('PASS reactions, badge thresholds, no duplicate awards, reduced motion and no external requests')
        browser.close()
