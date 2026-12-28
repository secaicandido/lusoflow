"""Profile medal choices, earned-only imports, persistence and recovery."""
import json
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
        page.set_default_timeout(5000)
        def stored():
            return ev('JSON.parse(localStorage.getItem(profileKey))')

        def fits():
            assert ev("""()=>{
              const root=document.querySelector('dialog')
              return [root,...root.querySelectorAll('button,li')].every(x=>x.scrollWidth<=x.clientWidth+1)
                && document.documentElement.scrollWidth<=innerWidth
            }""")

        def axe():
            if engine!='chromium':
                return
            issues=ev("""async()=> (await axe.run(document.querySelector('dialog'),{
              runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']
            })).violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])""")
            assert not issues,issues

        if engine=='chromium':
            ev(Path(os.environ['NODE_PATH'],'axe-core/axe.min.js').read_text()+'\n;void 0')
        ev("applyProfile({...fresh(),name:'Nadia',ready:true,sound:false});profile()")
        expect(loc('.favorite-shelf')).to_contain_text('Kiala')
        expect(loc('.favorite-open')).to_have_count(0)
        page.keyboard.press('Escape')
        ev('start(0);for(let i=0;i<5;i++){ask();answer(true)}ask()')
        before=stored()
        loc('#award-0').press('Enter')
        loc('.favorite-pin').press('Space')
        expect(loc('.favorite-pin')).to_have_text('Retirer de mes favorites')
        page.keyboard.press('Escape')
        expect(loc('#award-0')).to_be_focused()
        expect(loc('#award-0')).to_have_class('medal-tile is-favorite')
        assert stored()==dict(before,favoriteMedals=['kiala'])
        ev("go('home')")
        expect(loc('.favorite-home li')).to_have_text('Kiala · Bronze')
        loc('header .profile').click()
        choose=loc('.favorite-open')
        choose.tap()
        choices=loc('.favorite-grid button')
        expect(choices.nth(1)).to_be_disabled()
        expect(choices.nth(0)).to_have_attribute('aria-pressed','true')
        choices.nth(2).tap()
        loc('.favorite-actions .ghost').click()
        expect(choose).to_be_focused()
        assert stored()==dict(before,favoriteMedals=['kiala'])
        page.keyboard.press('Escape')
        ev("go('stats')")
        loc('#medal-1').click()
        expect(loc('.favorite-pin')).to_have_count(0)
        page.keyboard.press('Escape')
        assert ev("""()=>{
          const dirty=['<b>',null,{},'lua','kiala','kiala',1,'kalandula','farol']
          const cleaned=sanitizeProfile({...p,favoriteMedals:dirty})
          return cleaned.favoriteMedals.join()==='kiala,kalandula' &&
            !sanitizeProfile({...p,favoriteMedals:'kiala'}).favoriteMedals
        }""")
        print('PASS empty profile, recap pin, locked medals, keyboard, cancel and invalid preferences')
        ev("""()=>{
          const logs=lessons.slice(0,10).map((l,id)=>({
            id,sec:15,date:reviewDate(reviewOrdinal(day())-10+id),
            answers:l.items.map(x=>({k:x.key,ok:true}))
          }))
          applyProfile({...p,logs:[...logs,...p.logs]})
        }""")
        expect(loc('.favorite-home li')).to_have_text('Kiala · Argent')
        before=stored()
        loc('header .profile').click()
        choose.click()
        choices.nth(3).tap()
        choices.nth(2).tap()
        expect(choices.nth(1)).to_be_disabled()
        assert ev("document.querySelectorAll('.favorite-grid button')[1].click();true")
        expect(loc('.favorite-order:not(:empty)')).to_have_text(['1','3','2'])
        choices.nth(0).press('Space')
        choices.nth(0).press('Space')
        expect(loc('.favorite-order:not(:empty)')).to_have_text(['3','2','1'])
        assert stored()==before
        assert ev("document.getAnimations().length===0")
        axe()
        for width in [320,375,768,1440]:
            page.set_viewport_size({'width':width,'height':690})
            fits()
        page.set_viewport_size({'width':320,'height':690})
        loc('.favorite-actions .primary').click()
        expect(loc('.favorite-shelf li b')).to_have_text(['Lua','Kalandula','Kiala'])
        fits()
        axe()
        page.keyboard.press('Escape')
        expect(loc('.favorite-home li')).to_have_text(['Lua · Bronze','Kalandula · Argent','Kiala · Argent'])
        chosen=dict(before,favoriteMedals=['lua','kalandula','kiala'])
        assert stored()==chosen
        ev("go('stats')")
        expect(loc('.is-favorite')).to_have_count(3)
        loc('#medal-1').click()
        expect(loc('.favorite-pin')).to_be_disabled()
        expect(loc('dialog [role=status]')).to_contain_text('trois places')
        page.keyboard.press('Escape')
        print('PASS earned rank update, ordering, limit, profile, dashboard, four widths and unchanged progress')

        # Actual export and file input. Ignore a fourth earned medal on import.
        with page.expect_download() as download:
            ev('backup()')
        data=json.loads(download.value.path().read_text())
        assert data==chosen
        data['favoriteMedals'].extend(['imbondeiro','<script>'])
        ev('localStorage.clear()')
        page.reload()
        loc('.login').click()
        loc('input[type=file]').set_input_files({
            'name':'profile.json','mimeType':'application/json','buffer':json.dumps(data).encode()})
        expect(loc('.favorite-home li')).to_have_count(3)
        assert stored()==chosen
        Quiet.offline=True
        if engine!='webkit':
            ctx.set_offline(True)
        page.reload()
        expect(loc('.favorite-home li')).to_have_count(3)
        loc('header .profile').click()
        choose.click()
        for i in [0,2,3]:
            choices.nth(i).click()
        submit=loc('.favorite-actions .primary')
        ev("""()=>{
          window.originalSet=Storage.prototype.setItem
          Storage.prototype.setItem=()=>{throw new DOMException('Full','QuotaExceededError')}
        }""")
        submit.click()
        expect(loc('.favorite-edit [role=status]')).to_contain_text('impossible')
        assert stored()==chosen and ev('p.favoriteMedals')==chosen['favoriteMedals']
        ev("()=>{ Storage.prototype.setItem=window.originalSet }")
        submit.click()
        expect(loc('.favorite-shelf li')).to_have_count(0)
        assert 'favoriteMedals' not in stored()
        page.keyboard.press('Escape')
        expect(loc('.favorite-home')).to_have_count(0)
        page.reload()
        assert 'favoriteMedals' not in stored()
        print('PASS real backup and import, offline reload and removal, failed save rollback and retry')

        ev("go('stats')")
        loc('#medal-0').click()
        loc('.favorite-pin').click()
        loc('.favorite-pin').click()
        assert 'favoriteMedals' not in stored()
        page.keyboard.press('Escape')
        loc('header .profile').click()
        choose.click()
        choices.first.click()
        other=ctx.new_page()
        other.goto(url)
        other.evaluate("p.name='Ali';save()")
        page.wait_for_function("()=>storageConflict")
        submit.click()
        expect(loc('.favorite-edit [role=status]')).to_contain_text('autre onglet')
        assert stored()['name']=='Ali' and 'favoriteMedals' not in stored()
        assert not errors and not external,(errors,external)
        print('PASS quick removal, stale-tab protection and no external requests')
        browser.close()
        Quiet.offline=False
    server.shutdown()
