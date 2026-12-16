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
    ev("()=>{p={...fresh(),name:'Test',ready:true,level:'B2',sound:false};stage=p.level;save()}")
    for route in ['home','book','stats','assessment','pronunciation','dialogue','grammar','literacy']:
        ev('r=>go(r)',route)
        issues=ev("""async()=> (await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']})).violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target,v.nodes[0].failureSummary])""")
        assert not issues,(route,issues)
        print("PASS axe",route,flush=True)
        if route=='book':
            page.get_by_role('button',name='Suivant').first.tap()
            assert ev("document.activeElement===document.querySelector('#results h2')")
            assert 'Page 2' in page.locator('#search-status').text_content()
            page.get_by_label('Rechercher').fill('água')
        subprocess.run(['node','tests/reader.cjs'],input=page.content(),text=True,check=True)
    browser.close()
server.shutdown()
