"""Run from project root with NODE_PATH pointing to the audit dependencies."""
import os, threading, subprocess
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    page=browser.new_page(**pw.devices['Pixel 5'])
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    ev=page.evaluate
    ev(Path(os.environ['NODE_PATH'],'axe-core/axe.min.js').read_text()+'\n;void 0')
    failures=[]
    def check(route):
        issues=ev("""async()=> (await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']})).violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target,v.nodes[0].failureSummary])""")
        if issues: failures.append((route,issues))
        print(route,issues,flush=True)
    for i in range(5):
        ev('i=>{step=i;intro()}',i)
        check('intro'+str(i))
        if i:
            assert page.locator('.stack [aria-pressed]').count() > 0
        else:
            page.locator('.choices button').nth(1).focus()
            page.keyboard.press('Enter')
            assert ev("document.activeElement.matches('.choices [aria-pressed=true]')")
            assert ev("document.getAnimations().every(a=>a.effect.getTiming().iterations!==Infinity)")
    ev('()=>{step=2;intro();assess()}')
    check('placement question')
    ev('assess(-1);assess(-1)')
    check('placement recommendation')
    page.locator('dialog .primary').tap()
    page.wait_for_function("()=>document.activeElement.matches('.intro .selected')")
    ev('()=>{step=0;intro()}')
    ev("()=>{p={...fresh(),name:'Test',ready:true,level:'B2',sound:false};stage=p.level;save()}")
    for route in ['home','book','stats','assessment','pronunciation','dialogue','grammar','literacy']:
        ev('r=>go(r)',route)
        check(route)
        if route=='book':
            page.get_by_role('button',name='Suivant').first.tap()
            assert ev("document.activeElement===document.querySelector('#results h2')")
            assert 'Page 2' in page.locator('#search-status').text_content()
            page.get_by_label('Rechercher').fill('água')
        subprocess.run(['node','tests/reader.cjs'],input=page.content(),text=True,check=True)
    ev("go('home')")
    page.locator('#plan-toggle').click()
    page.locator('#study-plan summary').click()
    page.locator('.challenge summary').click()
    check('expanded plan and challenges')
    assert page.get_by_role('region',name='Suggestions personnalisées').is_visible()
    assert page.get_by_role('region',name='Défi du jour').is_visible()
    ev("go('home');profile()")
    check('profile')
    page.keyboard.press('Escape')
    assert not page.locator('dialog').is_visible()
    page.set_viewport_size({'width':320,'height':640})
    ev('css=>document.styleSheets[0].insertRule(css)','* {line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}')
    ev("document.styleSheets[0].insertRule('p{margin-bottom:2em!important}')")
    for route in ['home','book','stats','assessment','pronunciation','dialogue','grammar','literacy']:
        ev('r=>go(r)',route)
        assert ev('document.documentElement.scrollWidth<=innerWidth'),route
    ev("start(20)")
    check('lesson')
    ev("()=>{start(20);quiz.items=lessons[20].items.slice();quiz.answers=[];ask()}")
    check('quiz')
    page.locator('#answers button').first.click()
    check('feedback')
    page.locator('.tutor-help summary').click()
    check('offline tutor help')
    assert ev('document.documentElement.scrollWidth<=innerWidth')
    ev("""()=>{LusoFlow.installTutor({name:'Exemple',mode:'local',explain:()=> 'Un exemple.'})}""")
    page.locator('.tutor-help summary').click()
    page.locator('.tutor-option button').click()
    page.locator('.tutor-result').get_by_text('Un exemple.').wait_for()
    check('optional tutor')
    assert ev('document.documentElement.scrollWidth<=innerWidth')
    ev("""()=>{
        applyProfile({...fresh(),ready:true,name:'Test',sound:false})
        start(32)
        for(let i=0;i<5;i++){ask();answer(true)}
        ask()
    }""")
    assert page.locator('.new-badges').is_visible()
    check('recap with new badges')
    ev("go('home')")
    page.locator('.unit summary').nth(1).click()
    check('two open lesson groups')
    assert ev("document.documentElement.scrollWidth<=innerWidth")
    page.set_viewport_size({'width':568, 'height':250})
    ev("()=>{start(249);quiz.items=lessons[249].items.slice();ask();answer(false)}")
    check('B2 landscape feedback')
    page.set_viewport_size({'width':320, 'height':240})
    ev('ask();answer(false)')
    check('B2 short viewport feedback')
    assert ev("document.activeElement.matches('#feedback .reaction b')")
    assert ev('document.documentElement.scrollWidth<=innerWidth')
    assert not failures,failures
    browser.close()
server.shutdown()
