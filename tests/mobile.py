"""Touch, focus, interrupted work and animation stability. Run from the project root."""
import os
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

from playwright.sync_api import expect, sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def focused(page, selector):
    """Check the actual focus target and its bounds, not just its presence."""
    el = page.locator(selector)
    expect(el).to_be_focused()
    expect(el).to_be_in_viewport(ratio=0.99)
    assert el.evaluate("""e=>{
        const r=e.getBoundingClientRect()
        return r.width>0 && r.height>0 && r.top>=-1 && r.bottom<=innerHeight+1
    }"""), (selector, el.bounding_box())


def touch_targets(page, selector):
    sizes = page.locator(selector).evaluate_all("""list=>list.map(el=>{
        const r=el.getBoundingClientRect()
        return [r.width,r.height]
    })""")
    assert sizes and all(min(size) >= 44 for size in sizes), (selector, sizes)


def onboarding(page):
    loc = page.locator
    touch_targets(page, '.intro .avatar')
    loc('#name').fill('Camille')
    loc('.intro .avatar').last.tap()
    loc('form .primary').tap()
    loc('form .primary').tap()
    loc('form [aria-label=Retour]').tap()
    focused(page, '.intro h1')
    loc('form .primary').tap()
    loc('.intro .stack button').last.tap()
    for _ in range(2):
        loc('dialog > .ghost').last.tap()
    loc('dialog .primary').tap()
    focused(page, '.intro .selected')
    assert page.evaluate("p.level==='Pré-A1'")
    scene = loc('.welcome .animal').element_handle()
    loc('.intro .stack button').nth(4).tap()
    focused(page, '.intro .selected')
    expect(loc('.intro [aria-pressed=true]')).to_have_count(1)
    assert scene.evaluate("e=>e===document.querySelector('.welcome .animal')")
    for _ in range(3):
        loc('form .primary').tap()
    assert page.evaluate("p.level==='B2' && p.avatar===4")
    touch_targets(page, 'nav button, .levels button, .shortcuts button')
    loc('.profile').tap()
    touch_targets(page, 'dialog .avatar')
    loc('dialog .avatar').nth(2).tap()
    loc('dialog .row .ghost').first.tap()
    focused(page, '.profile')
    assert page.evaluate("JSON.parse(localStorage.getItem(profileKey)).avatar===2")
    print('PASS touch onboarding, placement return, selected controls, avatars and 44 px targets')


def workshops(page):
    loc = page.locator
    for name, index in [('dialogue', 1), ('grammar', 2), ('literacy', 3)]:
        loc('nav button').first.tap()
        loc('.shortcuts button').nth(1).tap()
        loc('.workshop').nth(index).tap()
        loc(f'.{name}-panel .grid button').last.tap()
        focused(page, 'main h1')
        if name == 'grammar':
            loc('main .primary').tap()
            focused(page, 'main h1')
            loc('.profile').tap()
            loc('dialog select').select_option('20')
            page.keyboard.press('Escape')
            focused(page, '.profile')
            expect(loc('#grammar-choices')).to_be_visible()
    for _ in range(3):
        loc('#literacy-skip').tap()
        loc('#literacy-feedback button').tap()
    draft = 'Ensaio privado de redacção em Luanda'
    loc('#literacy-draft').fill(draft)
    loc('.profile').tap()
    loc('dialog select').select_option('15')
    loc('dialog .row .ghost').first.tap()
    focused(page, '.profile')
    expect(loc('#literacy-draft')).to_have_value(draft)
    assert page.evaluate("JSON.parse(localStorage.getItem(profileKey)).time===15")
    assert draft not in page.evaluate('JSON.stringify(localStorage)')
    loc('nav button').first.tap()
    assert page.evaluate("!literacySession && !document.querySelector('#literacy-draft')")
    assert draft not in page.evaluate('JSON.stringify(localStorage)')
    print('PASS workshop titles, goal change during practice and private draft kept only until exit')


def daily_goal(page):
    loc = page.locator
    loc('.unit summary').nth(1).tap()
    loc('#plan-toggle').tap()
    loc('#study-plan summary').tap()
    loc('.profile').tap()
    sound = loc('dialog button').filter(has_text='Sons ·')
    sound.tap()
    expect(sound).to_be_focused()
    expect(sound).to_have_attribute('aria-pressed', 'false')
    loc('dialog select').select_option('30')
    page.keyboard.press('Escape')
    focused(page, '.profile')
    expect(loc('#daily-summary')).to_have_text('0 / 30 min')
    expect(loc('#daily-progress')).to_have_attribute('max', '1800')
    expect(loc('#study-plan details')).to_have_attribute('open', '')
    expect(loc('.plan-budget')).to_contain_text('sur 30')
    expect(loc('.unit[open]')).to_have_count(2)
    page.evaluate("""()=>{
        start(32)
        for(let i=0;i<5;i++){ask();answer(true)}
        ask()
    }""")
    expect(loc('.new-badges')).to_be_visible()
    loc('.profile').tap()
    loc('dialog select').select_option('5')
    page.keyboard.press('Escape')
    focused(page, '.profile')
    expect(loc('.new-badges')).to_be_visible()
    expect(loc('#daily-summary')).to_contain_text('Objectif de 5 min')
    expect(loc('#daily-progress')).to_have_attribute('max', '300')
    assert page.evaluate("p.logs.length===1 && total(p.logs).xp===50")
    print('PASS goal and sound updates preserve expanded units, suggestions, recap and XP')


def feedback(page):
    page.set_viewport_size({'width': 568, 'height': 250})
    page.evaluate('start(249);ask()')
    focused(page, '.practice h2')
    for correct in (False, True):
        # Pick the intended response through its rendered control, despite shuffling.
        answer = page.evaluate("""correct=>[...document.querySelectorAll('#answers .opt')]
            .findIndex(b=>[quiz.x.pt,quiz.x.fr].includes(b.innerText)===correct)""", correct)
        assert answer >= 0
        page.locator('#answers .opt').nth(answer).tap()
        focused(page, '#feedback .primary')
        expect(page.locator('.reaction b')).to_be_in_viewport(ratio=0.99)
        assert page.evaluate('quiz.answers.at(-1).ok') == correct
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.locator('#feedback .primary').tap()
    page.set_viewport_size({'width': 320, 'height': 240})
    page.evaluate('answer(false)')
    focused(page, '.reaction b')
    page.keyboard.press('Tab')
    page.keyboard.press('Tab')
    focused(page, '#feedback .primary')
    assert page.evaluate('document.getAnimations().length===0')
    assert page.evaluate('quiz.answers.length===3 && p.logs.length===1 && total(p.logs).xp===50')
    print('PASS B2 feedback in landscape, short viewport, Tab to continue and reduced motion')


def animation(page):
    page.set_viewport_size({'width': 390, 'height': 820})
    page.emulate_media(reduced_motion='no-preference')
    page.evaluate("p=fresh();stage=p.level;quiz=null;step=0;intro()")
    # Measure button positions on real animation frames, not browser speed.
    samples = page.evaluate("""async()=>{
      await document.fonts.ready
      const sample = async (start, selector) => {
        start()
        const targets = [...document.querySelectorAll(selector)]
        if (!targets.length) throw Error(selector)
        const origin = targets.map(el=>el.getBoundingClientRect())
        let drift=0, frames=0
        const begin=performance.now()
        do {
          await new Promise(requestAnimationFrame)
          frames++
          targets.forEach((el,i)=>{
            const rect=el.getBoundingClientRect()
            drift=Math.max(drift,Math.abs(rect.top-origin[i].top),Math.abs(rect.left-origin[i].left))
          })
        } while (performance.now()-begin<470 || frames<2)
        return {frames,drift}
      }
      const introButtons=await sample(()=>{step=1;intro()},'.intro .stack button')
      const lessons=await sample(()=>applyProfile({...fresh(),name:'Léo',sound:false,ready:true}),'.unit[open] button')
      const answers=await sample(()=>{start(32);ask()},'#answers button.opt')
      return [introButtons,lessons,answers]
    }""")
    assert all(s['drift'] < 1 for s in samples), samples
    page.evaluate("answer(true)")
    assert page.evaluate("""()=>document.getAnimations().some(a=>a.animationName==='hop')""")
    page.emulate_media(reduced_motion='reduce')
    page.wait_for_function('()=>document.getAnimations().length===0')
    print('PASS controls steady during entry, Kiala reacts and motion can be disabled', samples)


with ThreadingHTTPServer(('127.0.0.1', 0), Quiet) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    for engine in sys.argv[1:] or ['chromium', 'firefox', 'webkit']:
        browser = getattr(pw, engine).launch(
            executable_path=os.getenv('CHROME') if engine == 'chromium' else None)
        print(engine, browser.version)
        page = browser.new_page(viewport={'width': 320, 'height': 480}, has_touch=True,
                                is_mobile=engine != 'firefox', reduced_motion='reduce')
        errors, external = [], []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda r: external.append(r.url)
                if r.url.startswith('http') and not r.url.startswith(url) else None)
        page.goto(url)
        page.evaluate('document.fonts.ready')
        onboarding(page)
        workshops(page)
        daily_goal(page)
        feedback(page)
        animation(page)
        assert not errors and not external, (errors, external)
        browser.close()
    server.shutdown()
