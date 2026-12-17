"""Keyboard, reflow, persistence and throttled cold-start checks."""
import os, threading, sys, time
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw:
    for engine in sys.argv[1:] or ['chromium','firefox','webkit']:
        browser=getattr(pw,engine).launch(executable_path=os.getenv('CHROME') if engine=='chromium' else None)
        print(engine,browser.version,flush=True)
        page=browser.new_page(reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        ev=page.evaluate
        if engine=='chromium':
            session=page.context.new_cdp_session(page)
            session.send('Network.enable')
            session.send('Network.emulateNetworkConditions',dict(offline=False,latency=150,downloadThroughput=125000,uploadThroughput=62500))
            session.send('Emulation.setCPUThrottlingRate',{'rate':4})
        start=time.monotonic()
        page.goto(url)
        page.locator('#name').wait_for()
        print('cold load to name field, seconds',round(time.monotonic()-start,2),flush=True)
        if engine=='chromium':
            session.detach()
        def activate(selector):
            for i in range(120):
                if ev('s=>document.activeElement.matches(s)',selector):
                    page.keyboard.press('Enter')
                    return
                page.keyboard.press('Tab')
            raise AssertionError(selector)
        for _ in range(30):
            if ev("document.activeElement.id==='name'"):break
            page.keyboard.press('Tab')
        assert ev("document.activeElement.id==='name'")
        page.keyboard.type('Test')
        for _ in range(5):activate('form .primary')
        activate('main .hero .primary')
        activate('main .primary')
        for _ in range(5):
            activate('#answers button.opt')
            if _ == 0:
                activate('.tutor-help summary')
                assert page.locator('.tutor-help h3').is_visible()
                page.keyboard.press('Shift+Tab')
                assert ev("document.activeElement.matches('#feedback .primary')")
            activate('#feedback .primary')
        assert ev('p.logs.length===1')
        saved=ev('localStorage.getItem(profileKey)')
        for width in (640,320):
            page.set_viewport_size(dict(width=width,height=width*3//4))
            for route in ['home','book','stats','assessment','pronunciation','dialogue','grammar','literacy']:
                ev('r=>go(r)',route)
                assert ev('document.documentElement.scrollWidth<=innerWidth'),(engine,width,route)
        for action,button,target in [
            ("go('grammar');grammarStudy(0);grammarPractice()", 'grammar-help','grammar-hint'),
            ("go('dialogue');dialogueStart(0)",'dialogue-reveal','dialogue-transcript'),
            ("go('literacy');literacyStart(0)",'literacy-translate','literacy-translation')]:
            ev(action)
            activate('#'+button)
            assert ev('document.activeElement.id')==target,target
            assert ev('document.documentElement.scrollWidth<=innerWidth'),target
        page.reload()
        assert ev('localStorage.getItem(profileKey)')==saved
        assert not errors,errors
        print('PASS keyboard onboarding, lesson, tutor help, recap, reflow, three labs and persistence',flush=True)
        browser.close()
server.shutdown()
