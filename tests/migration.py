"""Upgrade an actual earlier checkout on the same origin. Set LUSO_PREVIOUS."""
import argparse, os, shutil, tempfile, threading
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from playwright.sync_api import sync_playwright
from shell_assets import ASSETS, CACHE, check_shell

class Handler(SimpleHTTPRequestHandler):
    offline = False
    def do_GET(self):
        if self.offline:
            return self.send_error(503)
        super().do_GET()
    def log_message(self,*args): pass
    def end_headers(self):
        self.send_header('Cache-Control','no-store')
        super().end_headers()

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--engine', choices=('chromium','firefox','webkit'), default='chromium')
engine = parser.parse_args().engine
old=Path(os.environ['LUSO_PREVIOUS']).resolve()
assert old != Path.cwd() and (old/'sw.js').is_file()
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    root=Path(tmp)/'lusoflow'
    root.mkdir()
    def deploy(folder):
        for f in folder.iterdir():
            if f.suffix in ('.js','.html','.css','.webmanifest','.ttf','.svg'):
                shutil.copyfile(f,root/f.name)
    deploy(old)
    # Exercise a real audio pack when present in both checkouts.
    pack=Path('audio/pt-pt-1/c0.bin')
    with_audio=(old/pack).is_file() and pack.is_file()
    if with_audio:
        (root/pack).parent.mkdir(parents=True)
        shutil.copyfile(old/pack,root/pack)
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=tmp))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/lusoflow/'
    browser=getattr(pw,engine).launch(executable_path=os.getenv('CHROME') if engine=='chromium' else None)
    print(engine,browser.version,flush=True)
    ctx=browser.new_context()
    def offline(value):
        # WebKit's offline emulation also disables some service worker navigations.
        # Refuse origin requests independently, including fetches from the worker.
        Handler.offline=value
        if engine!='webkit':
            ctx.set_offline(value)
    page=ctx.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url)
    ev=page.evaluate
    page.wait_for_function('()=>!!navigator.serviceWorker.controller')
    page.reload()  # Reopen under the installed controller before starting the session.
    version=page.locator('meta[name=application-version]').get_attribute('content')
    previous_cache=ev("async()=>(await caches.keys()).filter(k=>/^lusoflow-[0-9]+$/.test(k))")
    assert len(previous_cache)==1 and previous_cache[0]!=CACHE
    previous_keys=ev("corpus.map(x=>[x.key,x.id,lessons[x.id].level,x.pt])")
    if with_audio:
        clip_size=ev("async()=>(await loadClip(corpus[0],new AbortController().signal)).size")
        assert clip_size>0 and ev("async()=>!!(await (await caches.open(audioCache)).match(audioFolder+'c0.bin'))")
    ev("""()=>{
      applyProfile({...fresh(),name:'Mado',ready:true,sound:false})
      start(0);ask()
      for(let i=0;i<5;i++){answer(i!==1);ask()}
      if (typeof medals!=='undefined' && medals.cleanFavorites) {
        p.favoriteMedals=['kiala']
        save()
      }
      start(1);ask();answer(true)
      if (levels.includes('C1')) {
        start(251)
        quiz.items = [...quiz.items.filter(x=>x.key!==1257),corpus[1257]]
        for(let i=0;i<4;i++){ask();answer(true)}
      }
      go('assessment');assessmentStart(4);assessmentAnswer(false,0)
    }""")
    had_c1=ev("levels.includes('C1')")
    had_favorites=ev("p.favoriteMedals?.[0]==='kiala'")
    if had_c1:
        assert ev("p.drafts[251].answers.length===4 && p.drafts[251].keys[4]===1257")
    before=ev("localStorage.getItem(profileKey)")
    with page.expect_download() as download:
        ev('backup()')
    backup=Path(tmp)/'backup.json'
    download.value.save_as(backup)
    deploy(Path.cwd())
    ev("""async()=>{
        const sw=navigator.serviceWorker
        const previous=sw.controller
        window.updated=false
        sw.addEventListener('controllerchange',()=>{window.updated=sw.controller!==previous})
        await (await sw.ready).update()
    }""")
    page.wait_for_function("()=>window.updated && navigator.serviceWorker.controller.state==='activated'")
    assert ev("async cache=>(await caches.keys()).includes(cache)",CACHE)
    assert not ev("cache=>caches.has(cache)",previous_cache[0])
    if page.locator('#new-release').count():
        page.locator('#new-release').wait_for(state='visible')
    assert ev("localStorage.getItem(profileKey)")==before
    offline(True)
    page.close()
    page=ctx.new_page()
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url)
    check_shell(page)
    ev=page.evaluate
    if version in ('3.4.1', '3.5.0', '3.6.0-rc.1'):
        assert ev("corpus.map(x=>[x.key,x.id,lessons[x.id].level,x.pt])")[:len(previous_keys)]==previous_keys
        print('PASS',len(previous_keys),'existing expression keys, lesson IDs, levels and Portuguese texts')
    if with_audio:
        assert ev("async()=>(await loadClip(corpus[0],new AbortController().signal)).size")==clip_size
        print('PASS cached audio pack available offline after upgrade')
    if had_favorites:
        assert page.locator('.favorite-home li').inner_text()=='Kiala · Bronze'
    ev("go('stats')")
    assert page.locator('#medal-0').get_attribute('data-tier')=='1'
    assert page.locator('.insights').is_visible()
    assert page.locator('.mission-tally strong').inner_text()=='4 / 12'
    assert ev("localStorage.getItem(profileKey)")==before
    assert ev("p.name==='Mado' && total(p.logs).xp===40 && p.assessmentDraft.answers.length===1 && p.drafts[1].answers.length===1")
    ev('start(1)')
    assert ev("quiz.answers.length===1 && quiz.items[1].key===p.drafts[1].keys[1]")
    ev("go('assessment');assessmentQuestion()")
    assert page.get_by_text('B2 · 2/20',exact=True).is_visible()
    offline(False)
    other=browser.new_page()
    other.goto(url)
    other.evaluate('account()')
    other.locator('input[type=file]').set_input_files(backup)
    other.wait_for_function("()=>p.ready && p.name==='Mado'")
    assert other.evaluate('JSON.stringify(sanitizeProfile(p))')==ev('JSON.stringify(sanitizeProfile(p))')
    if had_c1:
        offline(True)
        ev("go('home');start(251)")
        assert ev("quiz.x.key===1257 && quiz.answers.length===4")
        page.fill('textarea#reply','Terias percebido se me tivesses ouvido até ao fim.')
        page.locator('#answers .primary').click()
        page.reload()
        assert ev("total(p.logs).xp===90 && !p.drafts[251] && p.drafts[1].answers.length===1 && p.assessmentDraft.answers.length===1 && valid(p)")
        print('PASS previous C1 draft, new variant accepted offline, +50 XP once, A1 and B2 drafts intact')
    assert not errors, errors
    print('PASS upgrade from',version,previous_cache[0],'to',CACHE,'offline reopen, 40 XP, lesson and assessment resume, old export restored')
    browser.close()
    server.shutdown()
