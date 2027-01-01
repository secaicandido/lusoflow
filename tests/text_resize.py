"""Stress layouts with doubled text metrics. This is not native OS text zoom."""
import os
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


# Read all metrics before doubling them so descendants do not scale twice.
# Check visible controls separately: a card can clip text without widening the page.
CHECK = """()=>{
  const root=document.querySelector('dialog[open]') || document.body
  const nodes=[...root.querySelectorAll('*:not(svg,svg *,script,style)')]
    .filter(el=>el.offsetWidth)
  const sizes=nodes.map(el=>[el.style.fontSize,parseFloat(getComputedStyle(el).fontSize)])
  nodes.forEach((el,i)=>el.style.fontSize=2*sizes[i][1]+'px')
  const issues=[]
  if(document.documentElement.scrollWidth>innerWidth+1) issues.push('document')
  if(root.scrollWidth>root.clientWidth+1) issues.push(root.tagName)
  for(const el of nodes){
    if(!el.matches('button,summary,h1,h2,.big,.lexicon-pages,.intro form > .row,nav')) continue
    if(!el.textContent.trim() || el.closest('.sr-only')) continue
    if(el.scrollWidth>el.clientWidth+2) issues.push([el.tagName,el.innerText.slice(0,40),el.scrollWidth-el.clientWidth])
  }
  nodes.forEach((el,i)=>el.style.fontSize=sizes[i][0])
  return issues
}"""


def exercise(page, width):
    page.set_viewport_size(dict(width=width, height=640))
    ev = page.evaluate
    ev('p=fresh();stage=p.level;quiz=null')
    count = 0

    def check(action):
        nonlocal count
        ev(action)
        issues = ev(CHECK)
        assert not issues, (width, action, issues[:5])
        count += 1

    for step in range(5):
        check(f'step={step};intro()')
    check("applyProfile({...fresh(),name:'Marine',ready:true,sound:false,level:'C1'})")
    check("profile()")
    check("account()")
    ev('dialog.close()')
    for route in ['book', 'stats', 'assessment', 'grammar', 'literacy', 'dialogue', 'pronunciation']:
        check(f"go('{route}')")
    check("go('book');freeRecall()")
    check("p.studyPlan=true;go('home');document.querySelector('[aria-controls=plan-choices]').click()")
    check("start(289)")
    for _ in range(5):
        check('ask()')
        check('answer(false)')
    check('ask()')
    check("document.querySelector('#retry-session').click()")
    return count


with ThreadingHTTPServer(('127.0.0.1', 0), Quiet) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    for engine in sys.argv[1:] or ['chromium', 'firefox', 'webkit']:
        browser = getattr(pw, engine).launch(
            executable_path=os.getenv('CHROME') if engine == 'chromium' else None)
        page = browser.new_page(reduced_motion='reduce')
        page.goto(f'http://127.0.0.1:{server.server_port}/')
        page.evaluate('document.fonts.ready')
        count = sum(exercise(page, width) for width in (320, 390, 680, 768, 1024))
        print('PASS', engine, count, 'screen/width combinations at simulated 200% text', flush=True)
        browser.close()
    server.shutdown()
