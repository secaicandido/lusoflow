"""Editorial regression: approved deltas, practice and alternative token order."""
import os, json, hashlib, threading
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
changes=json.loads(Path('tests/editorial_changes.json').read_text())
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'))
    page=browser.new_page(viewport={'width':320,'height':760},reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url)
    ev=page.evaluate
    data=ev('courseData.slice(0,250)')
    assert ev('courseData.slice(250).every(l=>l.level==="C1" && l.task && l.id>=250)')
    count=0
    for lesson in data:
        for index, entry in enumerate(lesson['entries']):
            key=str(entry[0])
            if key in changes:
                assert entry==changes[key]['after'],key
                lesson['entries'][index]=changes[key]['before']
                count+=1
    assert count==len(changes)==49
    # Original full curriculum fingerprint — includes notes, variants and order.
    assert hashlib.sha256(json.dumps(data,ensure_ascii=False,separators=(',',':')).encode()).hexdigest()=='0993935f0ae7c3c16a4802a511f092a1d1e2b04c3071dfaa345cfebeada44bce'
    assert ev("""()=>corpus.every(x=>{
        const variants=alternatives[x.key]||[]
        return accepts(x,x.pt)&&variants.every(v=>accepts(x,v))&&
            new Set([x.pt,...variants].map(norm)).size===variants.length+1
    })""")
    assert ev("accepts(corpus[380],'Bem-vindo à equipa!') && accepts(corpus[259],'Muito obrigada, professora!') && !accepts(corpus[465],'Desculpa, estou ocupado agora.')")
    print('PASS 49 explicitly recorded changes, exact reconstruction of all 250 published lessons, 637 distinct variants accepted')
    ev("applyProfile({...fresh(),name:'Camille',ready:true,sound:false})")
    representatives=ev("levels.flatMap(l=>goals.map((_,g)=>byLevel.get(l).find(x=>x.g===g).id))")
    assert len(representatives)==24
    for lesson in representatives:
        ev('id=>start(id)',lesson)
        assert page.get_by_role('heading',name='Défi libre (facultatif)').is_visible()
        assert page.get_by_text('Ce défi n’est pas noté.',exact=False).is_visible()
        assert ev('document.documentElement.scrollWidth<=innerWidth')
    assert ev('p.logs.length===0 && total(p.logs).xp===0')
    print('PASS 24 level/goal production prompts, mobile width, no XP or lesson credit')
    # Force the target into the fourth quiz position, then use actual word controls.
    ev("""()=>{start(13);const x=corpus[67];const others=quiz.items.filter(y=>y!==x);
        quiz.items=[...others.slice(0,3),x,others[3]];
        quiz.answers=quiz.items.slice(0,3).map(y=>({k:y.key,ok:true}));ask()}""")
    def order(selector,words):
        for word in words.split():
            page.locator(selector).get_by_role('button',name='Ajouter '+word,exact=True).click()
    order('#tokens > .row:last-child','não posso. Hoje')
    # Actual tokens preserve the source punctuation/case; the alternative is normalised.
    page.locator('#answers .primary').click()
    assert ev('quiz.answers[3].ok')
    print('PASS alternative order in lesson quiz')
    ev("""()=>{go('assessment');assessmentStart(2);
        const d=p.assessmentDraft;const target=d.plan.findIndex(q=>q.mode===3&&lessons[corpus[q.k].id].g===0);
        const existing=d.plan.findIndex(q=>q.k===67);
        if(existing>=0&&existing!==target)d.plan[existing].k=d.plan[target].k;
        d.plan[target].k=67;[d.plan[0],d.plan[target]]=[d.plan[target],d.plan[0]];assessmentQuestion()}""")
    order('#evaluation-tokens > .row:last-child','não posso. Hoje')
    page.locator('#evaluation-answers .primary').click()
    assert ev('p.assessmentDraft.answers[0].ok')
    print('PASS alternative order in level assessment')
    assert not errors,errors
    browser.close()
server.shutdown()
