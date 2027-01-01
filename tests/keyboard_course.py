"""Keyboard-only attempts after opening one lesson per level in a short viewport."""
import os
import argparse
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import TimeoutError as PlaywrightTimeout, sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def exercise(page, full):
    ev = page.evaluate
    key = page.keyboard.press
    ev("applyProfile({...fresh(),name:'Test',ready:true,sound:false})")
    lessons = ev('levels.map(level=>lessons.filter(l=>l.level===level).at(-1).id)')
    if full:
        lessons = ev('levels.flatMap(level=>lessons.filter(l=>l.level===level).map(l=>l.id))')
    assert len(set(lessons)) == (290 if full else 6)
    actions = 0

    def reach(selector):
        nonlocal actions
        for _ in range(80):
            probe = """s=>{
              const e=document.activeElement, r=e.getBoundingClientRect()
              const x=(Math.max(0,r.left)+Math.min(innerWidth,r.right))/2
              const y=(Math.max(0,r.top)+Math.min(innerHeight,r.bottom))/2
              return [e.matches(s),e.contains(document.elementFromPoint(x,y)),
                e.outerHTML.slice(0,85),r.top,r.bottom]
            }"""
            state = ev(probe, selector)
            if not state[1]:
                # Some engines scroll inputs asynchronously after a Tab.
                try:
                    page.wait_for_function('s=>(' + probe + ')(s)[1]', arg=selector, timeout=2500)
                except PlaywrightTimeout as exc:
                    raise AssertionError((completed, idx, page.title(), selector,
                                          state, ev(probe, selector))) from exc
                state = ev(probe, selector)
            assert state[1], (page.title(), selector, state)
            if state[0]:
                actions += 1
                return
            key('Tab')
        raise AssertionError((page.title(), selector, state))

    def activate(selector):
        reach(selector)
        key('Enter')

    def reopen():
        saved = ev('localStorage.getItem(profileKey)')
        page.reload()
        page.evaluate('document.fonts.ready')
        assert ev('localStorage.getItem(profileKey)') == saved

    for completed, idx in enumerate(lessons, start=1):
        ev('id=>start(id)', idx)
        activate('.discovery > .primary')
        for question in range(5):
            assert ev('quiz.answers.length') == question
            if page.locator('#tokens').count():
                activate('#tokens button')
                reach('#tokens button:not(.selected)')
                key('Shift+Tab')
                activate('#tokens .selected')
                assert ev('quiz.order.length===0 && !document.activeElement.disabled')
                for _ in range(ev('quiz.words.length')):
                    activate('#tokens button:not(.selected)')
                assert ev("document.activeElement.matches('#answers .primary')")
                activate('#answers .primary')
            elif page.locator('#reply').count():
                reach('#reply')
                page.keyboard.insert_text(ev('quiz.x.pt'))
                activate('#answers .primary')
                assert ev('quiz.answers.at(-1).ok')
            else:
                activate('#answers .opt')
            assert ev('quiz.answers.length') == question + 1
            if full and question == 2:
                # Simulate being interrupted after a listening answer, before
                # Continue. Reopen the same lesson using its stored checkpoint.
                earlier = ev('quiz.answers')
                reopen()
                ev('id=>start(id)', idx)
                assert ev('quiz.answers') == earlier
            else:
                activate('#feedback .primary')
        reach('.recap h1')
        assert ev('id=>p.logs.at(-1).id===id && !p.drafts[id]', idx)
        if full and (completed%10 == 0 or completed == 1):
            print(completed, 'lessons,', actions, 'targets', flush=True)
    reopen()
    assert ev('ids=>p.logs.length===ids.length && p.logs.every((l,i)=>l.id===ids[i] && l.answers.length===5)', lessons)
    return actions, len(lessons)


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--all', action='store_true', help='All lessons with a reload after each third answer')
parser.add_argument('engines', nargs='*', default=['chromium', 'firefox', 'webkit'])
args = parser.parse_args()
with sync_playwright() as pw:
    for engine in args.engines:
        browser = getattr(pw, engine).launch(
            executable_path=os.getenv('CHROME') if engine == 'chromium' else None)
        page = browser.new_page(viewport={'width': 568, 'height': 250},
                                reduced_motion='reduce', forced_colors='active')
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        with ThreadingHTTPServer(('127.0.0.1', 0), Quiet) as server:
            threading.Thread(target=server.serve_forever, daemon=True).start()
            page.goto(f'http://127.0.0.1:{server.server_port}/')
            page.wait_for_function('()=>!!navigator.serviceWorker.controller')
            server.shutdown()
        if engine != 'webkit':
            page.context.set_offline(True)
        page.reload()
        page.evaluate('document.fonts.ready')
        count, size = exercise(page, args.all)
        assert not errors, errors
        print('PASS', engine, count, 'keyboard targets,', size, 'lessons,', size*5, 'responses, offline reload',
              'forced colors:', page.evaluate("matchMedia('(forced-colors: active)').matches"))
        browser.close()
