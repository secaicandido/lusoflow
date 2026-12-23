"""C1 discovery, interpretation, writing, offline profile and assessment."""
import os
import sys
import threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright, expect


class Origin(SimpleHTTPRequestHandler):
    offline = False

    def log_message(self, *args):
        pass

    def do_GET(self):
        if self.offline:
            return self.send_error(503)
        super().do_GET()


with ThreadingHTTPServer(('127.0.0.1', 0), Origin) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    for engine in sys.argv[1:] or ['chromium','firefox','webkit']:
        Origin.offline = False
        browser = getattr(pw,engine).launch(
            executable_path=os.getenv('CHROME') if engine=='chromium' else None)
        ctx=browser.new_context(viewport={'width':320,'height':720},reduced_motion='reduce')
        page=ctx.new_page()
        errors, external=[], []
        page.on('pageerror',lambda err:errors.append(str(err)))
        ctx.on('request',lambda req:external.append(req.url)
               if req.url.startswith('http') and not req.url.startswith(url) else None)
        page.goto(url)
        page.wait_for_function('()=>!!navigator.serviceWorker.controller')
        ev,loc=page.evaluate,page.locator
        print(engine,browser.version)
        page.fill('#name','Mado')
        for i in range(2):
            loc('form .primary').click()
        page.get_by_role('button',name='C1 · Je veux saisir',exact=False).click()
        for i in range(3):
            loc('form .primary').click()
        assert ev("stage==='C1' && p.level===stage && p.ready")
        ev("p.sound=sound=false;save()")
        saved=ev('localStorage.getItem(profileKey)')
        Origin.offline=True
        if engine!='webkit':
            ctx.set_offline(True)
        page.reload()
        assert ev("""()=>{
            const list=byLevel.get('C1')
            return stage==='C1' && list.length===40 && list.every((l,i)=>
              l.id===250+i && l.g===Math.floor(i/10) &&
              l.items.every((x,j)=>x.key===1250+i*5+j)) &&
              new Set(list.map(l=>l.task)).size===40 &&
              new Set(list.map(l=>l.model[0])).size===40 &&
              new Set(list.map(l=>l.model[1])).size===40 &&
              new Set(list.map(l=>l.nuance[0])).size===40
        }""")
        loc('.hero .primary').click()
        loc('.nuance summary').focus()
        page.keyboard.press('Enter')
        page.keyboard.press('Tab')
        assert ev("document.activeElement.matches('.nuance input')")
        page.keyboard.press('Space')
        page.keyboard.press('Tab')
        expect(loc('.nuance button')).to_be_focused()
        page.keyboard.press('Enter')
        expect(loc('.nuance [role=status]')).not_to_be_empty()
        model=loc('.production-model')
        expect(model.locator('[lang="pt-AO"]')).not_to_be_visible()
        model.locator('summary').focus()
        page.keyboard.press('Enter')
        expect(model.locator('[lang="pt-AO"]')).to_be_visible()
        if engine=='chromium':
            ev(Path(os.environ['NODE_PATH'],'axe-core/axe.min.js').read_text()+'\n;void 0')
            issues=ev("""async()=> (await axe.run(document,{
                runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']
              })).violations.map(v=>[v.id,v.nodes[0].target])""")
            assert not issues,issues
        assert ev("""()=>{
          for(const lesson of byLevel.get('C1')){
            start(lesson.id)
            const panel=$('.production-model')
            if(!panel || panel.open)return 'premature model '+lesson.id
            panel.querySelector('summary').click()
            if(!panel.open || panel.querySelector('[lang="pt-AO"]').textContent!==lesson.model[0] ||
                !panel.innerText.includes(lesson.model[1]))return 'model '+lesson.id
            $('.nuance summary').click()
            const [quote,question,choices,why]=lesson.nuance
            const result=$('.nuance [role=status]')
            if(!$('.nuance').innerText.includes(quote)||!$('.nuance').innerText.includes(question)||
              !main.innerText.includes(practiceTask(lesson)))return lesson.id
            for(const i of [1,2,0]){
              const radio=document.querySelector('.nuance input[value="'+i+'"]')
              if (radio.parentElement.textContent.trim()!==choices[i])return 'choice '+lesson.id
              radio.click()
              if(result.textContent)return 'reset '+lesson.id
              $('.nuance button').click()
              if(!result.textContent.endsWith(why) || (i && (!result.textContent.includes(choices[0]) ||
                 !/[.!?…] $/.test(result.textContent.slice(0,-why.length)))) ||
                 result.textContent.startsWith('Bien vu')!==(i===0) || quiz.answers.length ||
                 document.documentElement.scrollWidth>innerWidth)return 'result '+lesson.id
            }
          }
          return true
        }""") is True
        assert ev("localStorage.getItem(profileKey)") == saved
        print('PASS offline C1, 40 tasks and annotated models, 120 inference choices, no extra XP or profile writes')
        ev("()=>{start(289);for(let i=0;i<4;i++){ask();answer(true)}ask()}")
        page.reload()
        ev('start(289)')
        loc('textarea#reply').fill(ev('alternatives[quiz.x.key][0]'))
        loc('#answers .primary').click()
        expect(loc('#reply')).to_be_disabled()
        expect(loc('.written-note')).to_contain_text('Ta formulation est acceptée')
        loc('#feedback .primary').click()
        assert ev("p.logs.length===1 && total(p.logs).xp===50 && valid(p)")
        ev("go('assessment');assessmentStart(levels.indexOf('C1'))")
        assert ev("""()=>{
           const plan=p.assessmentDraft.plan
           return plan.every(q=>q.k>=1250) && new Set(plan.map(q=>q.k)).size===20 &&
             [0,1,2,3,4].every(m=>plan.filter(q=>q.mode===m).length===4)
        }""")
        ev('assessmentAnswer(true,0)')
        page.reload()
        assert ev("p.assessmentDraft.level==='C1' && p.assessmentDraft.answers.length===1 && valid(p)")
        ev("go('home');start(249)")
        expect(loc('.nuance')).to_have_count(0)
        expect(model).to_have_count(0)
        assert not errors and not external,(errors,external)
        print('PASS offline fifth answer, 50 XP once, C1 assessment resume and B2 isolation')
        browser.close()
    server.shutdown()
