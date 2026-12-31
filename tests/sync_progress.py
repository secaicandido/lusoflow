"""Optional account contract with in-memory responses only. No account or external calls."""
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def exercise(page):
    ev = page.evaluate
    ev("""()=>{
      localStorage.setItem('other-app','test')
      window.dispatchEvent(new StorageEvent('storage',{key:null,storageArea:localStorage}))
      window.dispatchEvent(new StorageEvent('storage',{key:profileKey,storageArea:sessionStorage}))
      if(storageConflict) throw Error('Unrelated storage blocked onboarding')
      applyProfile({...fresh(),ready:true,name:'Test',sound:false})
      window.remote = structuredClone(p)
      window.posts = []
      window.asks = []
      window.approve = true
      window.fetch = async (url, opts) => {
        if(url.includes('token?')) return Response.json({access_token:'test',user:{id:'1'}})
        if(opts.method==='POST') {
          posts.push(JSON.parse(opts.body).data)
          return Response.json({})
        }
        return Response.json(remote ? [{data:remote}] : [])
      }
      window.confirm = msg => { asks.push(msg); return approve }
      window.send = async () => {
        if(dialog.open) dialog.close()
        modal('<form><input id="email"><input id="pass"><button></button></form><p id="notice"></p>')
        await connect({target:$('dialog form'),submitter:{value:'login'},preventDefault(){}})
      }
      start(20);ask();answer(true)
    }""")
    saved = ev('localStorage.getItem(profileKey)')
    ev('approve=false;send()')
    assert ev("asks.length===1 && !posts.length && $('#notice').innerText.includes('annulée')")
    assert ev('localStorage.getItem(profileKey)') == saved
    ev('approve=true;send()')
    assert ev("posts.length===1 && p.drafts[20].answers.length===1 && posts[0].drafts[20]")
    ev("""()=>{
      dialog.close()
      window.before = structuredClone(p)
      start(20);answer(true)
      start(21);ask();answer(false)
      go('assessment');assessmentStart(0)
      before.assessmentDraft=structuredClone(p.assessmentDraft)
      remote=structuredClone(before)
      remote.drafts[20].ms=45000
      assessmentAnswer(true,0)
    }""")
    ev('send()')
    assert ev("""posts.length===2 && p.drafts[20].answers.length===2 && p.drafts[20].ms>=45000 &&
      p.drafts[21].answers.length===1 && p.assessmentDraft.answers.length===1 &&
      posts[1].assessmentDraft.answers.length===1 &&
      mergeProgress(p,before).assessmentDraft.answers.length===1""")
    saved = ev('localStorage.getItem(profileKey)')
    for change in ('remote.drafts[20].keys.splice(3,2,...remote.drafts[20].keys.slice(3).reverse())',
                   'remote.drafts[20].answers[0].ok=false',
                   'remote.assessmentDraft.uid="different"',
                   'remote.assessmentDraft.answers[0].ok=false'):
        ev('remote=structuredClone(p);' + change)
        ev('send()')
        assert ev("posts.length===2 && $('#notice').innerText.includes('incompatibles')"), change
        assert ev('localStorage.getItem(profileKey)') == saved
    ev("""()=>{
      dialog.close()
      go('assessment');assessmentQuestion()
      while(assessmentView.mode!==2) assessmentAnswer(true,assessmentView.n)
      remote=structuredClone(p)
      assessmentReveal()
    }""")
    assert ev('mergeProgress(p,remote).assessmentDraft.revealed')
    assert ev('mergeProgress(remote,p).assessmentDraft.revealed')
    ev("""()=>{
      remote=structuredClone(p)
      while(p.assessmentDraft) assessmentAnswer(true,assessmentView.n)
    }""")
    assert ev('!mergeProgress(remote,p).assessmentDraft && mergeProgress(p,remote).assessments.length===1')
    ev("remote=null;approve=false;send()")
    assert ev("posts.length===2 && $('#notice').innerText.includes('annulée')")
    page.reload()
    assert ev('p.drafts[20].answers.length===2 && p.assessments.length===1')


with ThreadingHTTPServer(('127.0.0.1', 0), Quiet) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    for engine in ('chromium', 'firefox', 'webkit'):
        browser = getattr(pw, engine).launch(
            executable_path=os.getenv('CHROME') if engine == 'chromium' else None)
        page = browser.new_page(service_workers='block', reduced_motion='reduce')
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(f'http://127.0.0.1:{server.server_port}/')
        exercise(page)
        assert not errors, errors
        print('PASS', engine, 'consent, resumable quizzes, assessments and divergent drafts')
        browser.close()
    server.shutdown()
