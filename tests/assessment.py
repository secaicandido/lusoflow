"""End-to-end tests for the offline, non-certifying level assessment."""
import os, threading, json, tempfile, re
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from shell_assets import CACHE
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as pw, tempfile.TemporaryDirectory() as tmp:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    page=browser.new_page(viewport={'width':320,'height':760},reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url)
    ev=page.evaluate
    ev("""()=>{applyProfile({...fresh(),name:'Camille',ready:true,logs:[],sound:false});}""")
    page.wait_for_function("()=>navigator.serviceWorker.controller!==null")
    assert ev("async()=>Boolean(await (await caches.open('" + CACHE + "')).match('assessment.js'))")
    assert page.get_by_text('Évaluation de fin de niveau',exact=True).is_visible()
    page.get_by_role('button',name='Évaluations',exact=True).click()
    assert page.get_by_role('heading',name='Mes évaluations').is_visible()
    assert ev("""()=>levels.every(level=>{
      const signatures=new Set()
      for(let i=0;i<25;i++){
        const plan=assessmentPlan(level), a={version:1,uid:'test',created:0,level,plan,answers:[]}
        if (!validAssessment(a,false)) return false
        signatures.add(plan.map(q=>q.k).join(','))
      }
      return signatures.size>1
    })""")
    print('PASS 150 random balanced plans, unique keys, five modes and four goals')
    # Answer by interacting with real rendered controls, including repeated words.
    solve="""(correct)=> {
      const d=p.assessmentDraft,n=d.answers.length,q=d.plan[n],x=corpus[q.k],v=assessmentView
      if(document.documentElement.scrollWidth>innerWidth) throw Error('Overflow '+d.level+' '+q.mode)
      if(!correct){document.querySelector('.assessment-panel .card > .ghost').click();return}
      if(q.mode<3){
        if(q.mode===2) assessmentReveal()
        const text=q.mode===1?x.pt:x.fr
        const b=[...document.querySelectorAll('#evaluation-answers button')].find(b=>b.textContent===text)
        if(!b)throw Error('Missing answer')
        b.click()
      }else if(q.mode===3){
        for(const word of x.pt.split(' ')){
          const b=[...document.querySelectorAll('#evaluation-tokens > .row:last-child button')].find(b=>b.textContent===word)
          if(!b)throw Error('Missing word '+word)
          b.click()
        }
        document.querySelector('#evaluation-answers .primary').click()
      }else{
        document.querySelector('#evaluation-reply').value=d.level==='C1'?alternatives[x.key][0]:x.pt
        document.querySelector('#evaluation-answers form').requestSubmit()
      }
    }"""
    page.get_by_role('button',name='Pré-A1 · Commencer').click()
    # Ensure use of transcript before reload is retained on this exact question.
    while ev('assessmentView.mode!==2'): ev(solve,True)
    page.get_by_text('Afficher la transcription',exact=True).click()
    saved=ev("p.assessmentDraft")
    page.context.set_offline(True)
    page.reload()
    page.get_by_role('button',name='Reprendre ou consulter').click()
    page.get_by_role('button',name='Reprendre l’évaluation').click()
    assert ev("p.assessmentDraft")==saved
    assert page.locator('#evaluation-transcript').is_visible()
    assert ev('assessmentView.assisted')
    while ev('!!p.assessmentDraft'): ev(solve,True)
    assert ev("p.assessments.length===1 && assessmentSummary(p.assessments[0]).score===100 && p.assessments[0].answers.filter(a=>a.assisted).length===4 && !p.logs.length")
    assert page.get_by_text('Objectif atteint · Parabéns !',exact=True).is_visible()
    page.reload()
    page.get_by_role('button',name='Évaluations',exact=True).click()
    assert page.get_by_text('Pré-A1 · 100 %',exact=True).is_visible()
    page.context.set_offline(False)
    print('PASS offline cache, interrupted assessment, transcript flag and completed result persistence')
    for level in ['A1','A2','B1','B2','C1']:
        page.get_by_role('button',name=level+' · Commencer').click()
        while ev('!!p.assessmentDraft'): ev(solve,True)
        assert ev('assessmentSummary(p.assessments.at(-1)).passed')
        assert ev('assessmentSummary(p.assessments.at(-1)).skills.every(s=>s.ok===4)')
        assert ev('assessmentSummary(p.assessments.at(-1)).topics.every(s=>s.ok===5)')
        assert ev('document.documentElement.scrollWidth<=innerWidth')
        page.get_by_role('button',name='Toutes les évaluations').click()
    assert ev('p.assessments.length===6 && p.logs.length===0 && total(p.logs).xp===0')
    print('PASS 120 real prompts through rendered controls, six perfect assessments, no lesson XP')
    # Failure despite 80%+ overall if one type of task is weak.
    page.get_by_role('button',name='B2 · Repasser').click()
    while ev('!!p.assessmentDraft'):
        ev(solve,ev('assessmentView.mode!==4'))
    assert ev('assessmentSummary(p.assessments.at(-1)).score===80 && !assessmentSummary(p.assessments.at(-1)).passed')
    assert page.get_by_text('À consolider · Continua !',exact=True).is_visible()
    assert page.locator('.eval-correction').count()==4
    page.locator('.eval-correction button').first.click()
    assert page.get_by_text('Passer au quiz').is_visible()
    assert ev('p.logs.length===0')
    print('PASS 80% with weak skill fails, four explanations and targeted lesson links')
    ev("go('assessment')")
    page.get_by_role('button',name='B2 · Repasser').click()
    while ev('!!p.assessmentDraft'): ev(solve,False)
    assert ev('assessmentSummary(p.assessments.at(-1)).score===0 && !assessmentSummary(p.assessments.at(-1)).passed')
    assert page.locator('.eval-correction').count()==20
    for width in [320,375,768,1024,1440]:
        page.set_viewport_size({'width':width,'height':760})
        assert ev('document.documentElement.scrollWidth<=innerWidth')
    page.set_viewport_size({'width':320,'height':760})
    print('PASS zero score, 20 corrections and five viewport widths')
    # A browser without synthesis or MP3 playback must provide transcript automatically and mark its use.
    ev("go('assessment');assessmentStart(0)")
    while ev('assessmentView.mode!==2'): ev(solve,False)
    ev("Object.defineProperty(window,'speechSynthesis',{configurable:true,value:undefined});Object.defineProperty(window,'Audio',{configurable:true,value:undefined});assessmentAudio()")
    assert page.locator('#evaluation-transcript').is_visible()
    assert ev('p.assessmentDraft.revealed===true')
    ev("delete window.speechSynthesis;delete window.Audio;delete p.assessmentDraft;save();go('assessment')")
    print('PASS missing synthesis and audio player falls back to marked transcript')
    # Check boundary threshold, malformed imports and merging independent histories.
    assert ev("""()=>{
      const a=structuredClone(p.assessments[0])
      a.answers=a.answers.map(x=>({...x,ok:true}))
      for(let mode=0;mode<4;mode++)a.answers[a.plan.findIndex(q=>q.mode===mode)].ok=false
      if(!assessmentSummary(a).passed)return false
      a.answers[a.plan.findIndex(q=>q.mode===4)].ok=false
      if(assessmentSummary(a).passed)return false
      const bad=structuredClone(a);bad.plan[1]=bad.plan[0]
      const bad2=structuredClone(a);bad2.uid="<script>";bad2.answers[0].ok="true"
      const profile=cleanAssessments({...structuredClone(p),assessments:[a,bad,bad2,a],assessmentDraft:{uid:'bad'}})
      if(profile.assessments.length!==1||profile.assessmentDraft)return false
      const merged=mergeAssessments({assessments:[p.assessments[0]]},{assessments:p.assessments},{})
      return merged.assessments.length===8
    }""")
    page.get_by_role('button',name='B2 · Repasser').click()
    ev(solve,True)
    draft=ev('JSON.stringify(p.assessmentDraft)')
    page.get_by_role('button',name='Quitter et garder').click()
    page.once('dialog',lambda d:d.dismiss())
    page.get_by_role('button',name='A1 · Repasser',exact=True).click()
    assert ev('JSON.stringify(p.assessmentDraft)')==draft
    page.once('dialog',lambda d:d.accept())
    page.get_by_role('button',name='Abandonner').click()
    assert ev('!p.assessmentDraft && p.assessments.length===8')
    print('PASS exact threshold, malformed records, merge/deduplication, confirmed discard')
    # Real export/import into another browser context.
    page.get_by_role('button',name='Profil').click()
    page.get_by_text('Compte et sauvegarde',exact=True).click()
    with page.expect_download() as info: page.get_by_text('Exporter mon profil',exact=True).click()
    path=Path(tmp)/'profile.json';info.value.save_as(path)
    assert len(json.loads(path.read_text())['assessments'])==8
    other=browser.new_page(service_workers='block')
    other.on('pageerror',lambda e:errors.append(str(e)))
    other.goto(url);other.get_by_role('button',name='Importer',exact=True).click()
    other.locator('input[type=file]').set_input_files(path)
    other.wait_for_function('()=>p.ready && p.assessments.length===8')
    assert other.evaluate('p.logs.length===0')
    print('PASS actual export/import into isolated browser')
    # Mock actual optional sync endpoint and round-trip assessment histories.
    mock=browser.new_page(service_workers='block')
    mock.on('pageerror',lambda e:errors.append(str(e)))
    template=re.sub(r"""const endpoint\s*=\s*['"]['"],\s*publicKey\s*=\s*['"]['"]""","const endpoint='https://mock.invalid',publicKey='test'",Path('sync.js').read_text())
    mock.route('**/sync.js',lambda r:r.fulfill(body=template,content_type='application/javascript'))
    remote=other.evaluate('structuredClone(p)')
    remote['assessments']=remote['assessments'][:1]
    store=[{'data':remote}]
    def fixture(route):
        req=route.request
        if req.method=='OPTIONS':data={}
        elif '/token?' in req.url:data={'user':{'id':'test'},'access_token':'fixture'}
        elif req.method=='GET':data=store
        else:store[:]=[req.post_data_json];data={}
        route.fulfill(json=data,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'POST,GET,OPTIONS'})
    mock.route('https://mock.invalid/**',fixture)
    mock.route(url,lambda r:r.fulfill(body=Path('index.html').read_text().replace('https://*.supabase.co','https://mock.invalid'),content_type='text/html'))
    mock.goto(url)
    mock.evaluate('v=>applyProfile(v)',other.evaluate('p'))
    mock.on('dialog',lambda d:d.accept())
    mock.get_by_role('button',name='Profil').click()
    mock.get_by_text('Compte et sauvegarde',exact=True).click()
    mock.fill('#email','test@example.invalid');mock.fill('#pass','fixture-only')
    mock.click('button[value=login]')
    mock.wait_for_selector('text=Progression synchronisée')
    assert len(store[0]['data']['assessments'])==8
    assert mock.evaluate('p.assessments.length')==8
    print('PASS simulated sync combines histories without duplicates')
    assert not errors,errors
    browser.close()
server.shutdown()
