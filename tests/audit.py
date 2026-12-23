"""Launch from the repository root using Python and Playwright."""
import os, threading, json, tempfile
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from shell_assets import CACHE
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:%s/'%server.server_port
with sync_playwright() as pw, tempfile.TemporaryDirectory() as work:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])
    page=browser.new_page(viewport={'width':320,'height':760},reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_default_timeout(5000)
    page.goto(url)
    ev=page.evaluate
    click=page.click
    def fits():
        assert ev("document.documentElement.scrollWidth<=innerWidth"),page.inner_text('main')[:70]
    ev("localStorage.setItem('luso-v1','{')")
    page.reload()
    assert page.is_visible('#storage')
    ev('localStorage.clear()')
    page.reload()
    click('.primary')
    assert page.is_visible('#name')
    page.fill('#name','   ')
    click('.primary')
    assert page.is_visible('#name')
    page.fill('#name','Élodie <test>')
    for i in range(5):
        page.locator('.avatar').nth(i).click()
        assert ev('p.avatar')==i
    click('.primary')
    click('text=Français et une autre langue')
    click('.primary')
    fits()
    click('text=Je ne sais pas')
    for _ in range(2):click('dialog > .ghost:last-child')
    assert 'conseillé · Pré-A1' in page.inner_text('dialog')
    click('text=Compris')
    for band in range(6):
        for split in [False,True]:
            result=ev("""([target, split])=>{
              assess()
              for(let i=0;i<target;i++){
                assess(current[2])
                if(split) assess(-1)
                assess(current[2])
              }
              if(target<5){
                assess(-1)
                if(split) assess(current[2])
                assess(-1)
              }
              dialog.close()
              return [p.level,asked]
            }""",[band,split])
            assert result==[['Pré-A1','A1','A2','B1','B2','C1'][band],min(5,band+1)*(3 if split else 2)]
    page.get_by_role("button",name="Je pars de zéro · Pré-A1").click()
    click('.primary')
    click('text=Travail')
    click('.primary')
    click('text=15 minutes')
    click('.primary')
    fits()

    assert ev("p.goal===3 && p.time===15 && stage==='Pré-A1' && !document.querySelector('test')")
    print('PASS onboarding, avatars, adaptive placement, escapes')
    click('.hero .primary')
    click('#mic')
    page.wait_for_function("()=>document.querySelector('#mic').textContent.includes('Arrêter')")
    page.wait_for_timeout(450)
    click('#mic')
    page.wait_for_selector('#listen:visible')
    page.wait_for_function("()=>document.querySelector('#listen').readyState>=1")
    click('.primary')
    for i in range(5):
        fits()
        assert page.locator('#answers button').count()==3
        click('#answers button')
        if i<4:click('#feedback .primary')
    assert ev("JSON.parse(localStorage.getItem('luso-v1')).logs.length") == 1
    click('#feedback .primary')
    assert ev('p.logs.length')==1
    fits()
    print('PASS recording (virtual microphone), beginner quiz, final answer autosave')
    click('nav .profile')
    click('text=Sons ·')
    click('text=Modifier mon parcours')
    page.fill('#name','Lost')
    click('text=Annuler')
    assert ev('p.name')=='Élodie <test>'
    click('nav button[aria-label=Parcours]')
    page.get_by_role('button',name='B2',exact=True).click()
    page.reload()
    assert ev("!sound && stage==='B2'")
    assert 'Négocier' in page.inner_text('.hero')
    click('nav button[aria-label=Lexique]')
    page.fill('input','agua')
    assert 'água' in page.inner_text('#results')
    page.fill('input','xxxxxxx')
    assert 'Aucune' in page.inner_text('#results')
    print('PASS profile editing, level persistence, priority, search')
    for width in [320,375,768,1024,1440]:
        page.set_viewport_size({'width':width,'height':820})
        for route in ['home','stats','book']:
            ev("r=>go(r)",route)
            fits()
        ev('start(26)')
        fits()
        ev("go('home')")
    print('PASS responsive layouts')
    run_course="""()=>{
      p.logs=[];sound=false
      for(const l of lessons){
        start(l.id);ask()
        for(let i=0;i<5;i++){
          const x=quiz.x
          if(!x||!x.pt||!x.fr)throw Error('Missing phrase')
          if($('#reply')){
            $('#reply').value=norm(x.pt)
            $('#answers form').requestSubmit()
          }else if($('#tokens')){
            if(!$('#answers .primary').disabled)throw Error('Empty order')
            for(const w of x.pt.split(' ')){
              const el=[...document.querySelectorAll('#tokens .row:last-child button')].find(b=>b.textContent===w)
              el.click()
            }
            $('#answers .primary').click()
          }else{
            if($('#heard'))$('#heard').click()
            const options=[...document.querySelectorAll('#answers button')]
            options.find(b=>[x.pt,x.fr].includes(b.textContent)).click()
          }
          if(!quiz.answers[i]?.ok)throw Error('Failed '+x.pt)
          $('#feedback .primary').click()
        }
      }
      return [p.logs.length,total(p.logs).xp,total(p.logs).words,due().length,valid(p)]
    }"""
    count=ev("lessons.length")
    assert count==290
    assert ev("corpus.length")==1450
    result=ev(run_course)
    assert result==[count,count*50,count*5,0,True],result
    print('PASS all',count*5,'prompts via DOM, validation, XP, totals')
    assert ev("""()=>{
      let copy=structuredClone(p),first=p.logs[0]
      first.answers[0].ok=false
      if(due().length!==1)return false
      start(-1);answer(true);ask()
      if(due().length)return false
      p.logs=[...Array(7)].map((_,i)=>{let d=new Date();d.setDate(d.getDate()-i);return {...first,uid:'d'+i,date:day(d)}}).reverse()
      let ok=streak()===7&&longest()===7
      p=copy;save();go('home');return ok
    }""")
    click('nav .profile')
    click('text=Compte et sauvegarde')
    path=Path(work)/'profile.json'
    with page.expect_download() as download:click('text=Exporter mon profil')
    download.value.save_as(path)
    ev('localStorage.clear()')
    page.reload()
    click('.login')
    invalid=json.loads(path.read_text())
    invalid['logs'][0]['date']='2026-02-30'
    broken=Path(work)/'bad.json'
    broken.write_text(json.dumps(invalid))
    page.set_input_files('input[type=file]',str(broken))
    page.wait_for_function("()=>document.querySelector('#notice').textContent.includes('invalide')")
    page.set_input_files('input[type=file]',str(path))
    page.wait_for_selector('.hero')
    assert ev("p.logs.length") == count
    ev('navigator.serviceWorker.ready.then(()=>true)')
    page.context.set_offline(True)
    page.reload()
    page.wait_for_selector('.hero')
    assert ev("p.logs.length") == count
    print('PASS revision, streak, export, invalid/valid import, offline reload')
    page.context.set_offline(False)
    ev("""()=>{
      const legacy={name:'Ana',avatar:1,lang:'Français',goal:2,level:'A1',time:10,ready:true,
      logs:[{id:0,sec:45,date:'2026-01-01',answers:[0,1,2,3,4].map(k=>({k,ok:true}))}]}
      localStorage.setItem('luso-v1',JSON.stringify(legacy))
    }""")
    page.reload()
    assert ev("p.level==='A1' && total(p.logs).xp===50 && lessons[0].title==='Saluer à Luanda' && due().length===5")
    assert ev("""()=>{
     const saveAs=Storage.prototype.setItem
     Storage.prototype.setItem=()=>{throw Error()}
     save();const warned=!$('#storage').hidden
     Storage.prototype.setItem=saveAs;save()
     return warned && $('#storage').hidden
    }""")
    ev("""()=>{
      Object.defineProperty(window,'speechSynthesis',{value:undefined})
      Object.defineProperty(window,'Audio',{value:undefined})
      start(0);ask();answer(true);ask();answer(true);ask()
    }""")
    assert ev("$('#heard').textContent===quiz.x.pt")
    ev("go('home');start(3);ask();answer(false);ask();answer(false);ask();answer(false);ask();answer(false);ask()")
    click('#answers button.ghost')
    assert '…' in page.inner_text('#answers button.ghost')
    page.fill('#reply','   ')
    click('#answers .primary')
    assert not ev('quiz.lock')
    ev('go("home")')
    assert ev('p.logs.length')==1
    print('PASS v1 migration, storage quota, missing audio, hints, blank input, exit')
    # Test only the client contract, with no outgoing requests or actual account.
    mock=browser.new_page(service_workers='block')
    mock.on('pageerror',lambda e:errors.append(str(e)))
    mock.set_default_timeout(4500)
    template=Path('sync.js').read_text()
    import re
    template=re.sub(r"""const endpoint\s*=\s*['"]['"],\s*publicKey\s*=\s*['"]['"]""","const endpoint='https://mock.invalid',publicKey='test'",template)
    mock.route('**/sync.js',lambda r:r.fulfill(body=template,content_type='application/javascript'))
    store=[]
    def fixture(route):
        req=route.request
        if req.method=='OPTIONS':data={}
        elif '/signup' in req.url:data={'user':{'id':'test'}}
        elif '/token?' in req.url:data={'user':{'id':'test'},'access_token':'fixture'}
        elif req.method=='GET':data=store
        else:
            store[:]=[req.post_data_json]
            data={}
        route.fulfill(json=data,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'POST,GET,OPTIONS'})
    mock.route('https://mock.invalid/**',fixture)
    mock.route(url,lambda r:r.fulfill(body=Path('index.html').read_text().replace('https://*.supabase.co','https://mock.invalid'),content_type='text/html'))
    mock.goto(url)
    mock.evaluate("v=>applyProfile(v)",ev('p'))
    mock.on('dialog',lambda d:d.accept())
    def login():
        mock.click('nav .profile')
        mock.click('text=Compte et sauvegarde')
        mock.fill('#email','test@example.invalid')
        mock.fill('#pass','fixture-only')
    login()
    mock.click('button[value=signup]')
    mock.wait_for_function("()=>document.querySelector('#notice').textContent.includes('mail')")
    mock.click('button[value=login]')
    mock.wait_for_selector('text=Progression synchronisée')
    assert len(store[0]['data']['logs'])==1
    mock.reload()
    login()
    mock.click('button[value=login]')
    mock.wait_for_selector('text=Progression synchronisée')
    assert len(store[0]['data']['logs'])==1
    print('PASS simulated signup, sign-in, push, pull, deduplication')
    # Exercise a real interruption after four answers, including offline reload.
    ev("""()=>{
      p.drafts={};p.logs=[];sound=false;save();go('home');start(4);ask()
      for(let i=0;i<4;i++){answer(false);ask()}
    }""")
    assert ev("tips.length===corpus.length && tips.every(t=>t.trim())")
    expected=ev("quiz.x.key")
    page.context.set_offline(True)
    page.reload()
    assert ev("!p.logs.length && p.drafts[4].answers.length===4")
    click('text=Reprendre · À table')
    assert ev('quiz.x.key')==expected
    page.fill('#reply',ev('alternatives[quiz.x.key]?.[0] || quiz.x.pt'))
    click('#answers .primary')
    assert 'Boa !' in page.inner_text('#feedback')
    page.reload()
    assert ev("p.logs.length===1 && total(p.logs).xp===10 && !p.drafts[4]")
    ev("start(-1);answer(false)")
    assert 'À retenir' in page.inner_text('#feedback')
    page.reload()
    click('text=Reprendre · Révision')
    assert ev('quiz.answers.length===1 && quiz.id===-1')
    ev("go('home');p.drafts[0]={id:0,keys:[0,0,1,2,3],ms:1,answers:[{k:0,ok:true}]};save()")
    page.reload()
    assert ev("!p.drafts[0] && p.drafts[-1] && p.logs.length===1")
    assert ev("""()=>Object.entries(alternatives).every(([k,values]) =>
      values.every(s=>accepts(corpus[k],s)) && !accepts(corpus[k],'xyz')) &&
      accepts(corpus[25],'NAO ENTENDO!') && !accepts(corpus[25],'Entendo')""")
    page.context.set_offline(False)
    page.on('dialog',lambda d:d.accept())
    click('text=Recommencer')
    assert ev("!p.drafts[-1] && !quiz.answers.length")
    print('PASS offline resume, single XP credit, review, restart, corrupt draft, alternatives')
    # A successful refresh replaces stale data.
    ev("""async()=>{
      const c=await caches.open('"""+CACHE+"""')
      await c.put('icon.svg',new Response('stale'))
      navigator.serviceWorker.controller.postMessage('refresh')
    }""")
    page.wait_for_function("""async()=> (await (await caches.match('icon.svg')).text()).includes('<svg')""")
    print('PASS background cache refresh')
    # Published key -> expression mapping, independent of teaching order.
    import hashlib
    # Reconstruct published strings using only explicitly recorded editorial corrections.
    changes=json.loads(Path('tests/editorial_changes.json').read_text())
    current=ev("corpus.map(x=>[x.key,x.id,lessons[x.id].level,x.pt,x.fr])")
    for key, change in changes.items():
        row=current[int(key)]
        assert row[3:]==change['after'][1:3],key
        row[3:]=change['before'][1:3]
    mapping=json.dumps(current[:190],ensure_ascii=False,separators=(',',':'))
    assert hashlib.sha256(mapping.encode()).hexdigest()=='637333f272c71f9c5e741a7ab2248aef8df49ebd3bca93224ada53019c424a27'
    prior=json.dumps(current[:890],ensure_ascii=False,separators=(',',':'))
    assert hashlib.sha256(prior.encode()).hexdigest()=='e1375fe762cd9d76a7285a73f6d0cfd096df125d727536f7c27d02a3a08053d3'
    assert ev("""()=>{
      const reordered = buildCurriculum([...courseData].reverse())
      if(!corpus.every(x => reordered.corpus[x.key].pt === x.pt)) return false
      const corruptions = [
        rows => rows[0].id = rows[1].id,
        rows => rows[0].entries.pop(),
        rows => rows[0].level = 'XYZ',
        rows => rows[0].entries[0][0] = rows[0].entries[1][0],
        rows => rows[0].entries[0][2] = ' ',
        rows => rows[0].entries[0][3] = '',
        rows => rows[0].entries[0][4] = [null],
        rows => rows[0].entries[1][1] = rows[0].entries[0][1]
      ]
      return corruptions.every(change=>{
        const rows=structuredClone(courseData)
        change(rows)
        try{buildCurriculum(rows)}catch(e){return e.message.startsWith('Invalid curriculum')}
        return false
      })
    }""")
    print('PASS legacy mapping, reordered curriculum, rejection of malformed lessons')

    # Pré-A1 has a common foundation regardless of the learner's goal.
    page.set_viewport_size({'width':320,'height':760})
    assert ev("""()=>{
      const beginner=byLevel.get('Pré-A1')
      const added=corpus.slice(190,260)
      if(beginner.length!==20 || added.length!==70 ||
         new Set(added.map(x=>tips[x.key])).size!==70 ||
         added.some(x=>corpus.some(y=>y.key<x.key && y.pt===x.pt)))return false
      p={...fresh(),ready:true,name:'Test',sound:false}
      stage=p.level
      return goals.every((_,i)=>{
        p.goal=i
        go('home')
        const cards=[...document.querySelectorAll('.grid button')]
        return cards.length===20 && beginner.every((l,j)=>
          l.id===32+j && cards[j].textContent.endsWith(l.title))
      })
    }""")
    # Simulate an existing learner who finished the six original lessons.
    ev("""()=>{
      p.logs=lessons.slice(32,38).map(l=>({
        id:l.id,sec:10,date:day(),answers:l.items.map(x=>({k:x.key,ok:true}))
      }))
      save()
    }""")
    page.context.set_offline(True)
    page.reload()
    assert ev("total(p.logs).xp===300 && $('.hero h2').textContent===lessons[38].title")
    click('.hero .primary')
    click('main .primary')
    click('#answers button')
    old=ev("quiz.items[1].key")
    page.reload()
    click('text=Reprendre · Compter de six à dix')
    assert ev("quiz.x.key")==old
    assert ev("""()=>{
      if(total(p.logs).xp!==300 || quiz.answers.length!==1)return false
      p.drafts={}
      for(let id=38;id<=51;id++){
        start(id)
        if(document.documentElement.scrollWidth>innerWidth)return false
        ask()
        for(let n=0;n<5;n++){
          const options=[...document.querySelectorAll('#answers button')]
          if(options.length!==3)return false
          const x=quiz.x
          options.find(b=>![x.pt,x.fr].includes(b.textContent)).click()
          if(!$('#feedback .hint')?.textContent.includes(tips[x.key]) ||
             document.documentElement.scrollWidth>innerWidth)return false
          $('#feedback .primary').click()
        }
      }
      return due().length===70 && total(p.logs).xp===300 && valid(p)
    }""")
    page.reload()
    assert ev("due().length===70 && p.logs.length===20")
    ev("go('book')")
    page.fill('input','paragem')
    assert 'L’arrêt' in page.inner_text('#results')
    page.context.set_offline(False)
    print('PASS Pré-A1 order for all goals, six-lesson migration, offline resume, 70 tips and reviews at 320px')

    # Exercise the full beginner transition and the original A1 profile offline.
    ev("""()=>{
      p={...fresh(),ready:true,name:'Ana',sound:false}
      p.logs=byLevel.get('Pré-A1').map(l=>({
        id:l.id,date:day(),sec:30,answers:l.items.map(x=>({k:x.key,ok:true}))
      }))
      save()
    }""")
    page.context.set_offline(True)
    page.reload()
    click('text=Passer au niveau A1')
    assert ev("stage==='A1' && total(p.logs).xp===1000")
    assert ev("""()=>{
      const rows=byLevel.get('A1')
      return rows.length===40 && goals.every((goal,g)=>{
        p.goal=g
        go('home')
        const priority=rows.filter(l=>l.g===g)
        const cards=[...document.querySelectorAll('.grid button')]
        return cards.length===40 && priority.length===10 &&
          priority.every((l,i)=>cards[i].textContent.endsWith(l.title))
      })
    }""")
    ev("""()=>{
      p.goal=0
      for(const l of lessons.slice(0,8))p.logs.push({
        id:l.id,date:day(),sec:10,answers:l.items.map(x=>({k:x.key,ok:true}))
      })
      save()
    }""")
    page.reload()
    assert ev("$('.hero h2').textContent===lessons[52].title && total(p.logs).xp===1400")
    click('.hero .primary')
    click('main .primary')
    ev("for(let i=0;i<4;i++){answer(true);ask()}")
    last=ev("quiz.x.key")
    page.reload()
    click('text=Reprendre · Mes coordonnées')
    assert ev("quiz.x.key") == last
    assert ev("total(p.logs).xp===1400 && quiz.answers.length===4")
    page.fill('#reply',ev('alternatives[quiz.x.key][0]'))
    click('#answers .primary')
    page.reload()
    assert ev("total(p.logs).xp===1450 && !p.drafts[52] && p.logs.length===29")
    error_path="""([startId,endId])=>{
      const seen=new Set()
      for(const l of lessons.slice(startId,endId)){
        start(l.id)
        if(document.documentElement.scrollWidth>innerWidth)return 'intro '+l.id
        // Choose a token-order question with an actually incorrect reversal.
        // Since phase 3.1 a reversed two-word phrase may be a valid variant.
        const candidate=quiz.items.findIndex(x=>x.pt.includes(' ') &&
          !accepts(x,x.pt.split(' ').reverse().join(' ')))
        if(candidate<0)return 'no invalid ordering '+l.id
        ;[quiz.items[3],quiz.items[candidate]]=[quiz.items[candidate],quiz.items[3]]
        ask()
        for(let i=0;i<5;i++){
          const x=quiz.x
          seen.add(x.key)
          if($('#reply')){
            $('#reply').value='xyz'
            $('#answers form').requestSubmit()
          }else if($('#tokens')){
            quiz.order=[]
            for(const word of x.pt.split(' ').reverse()){
              const index=quiz.words.findIndex((w,j)=>w===word&&!quiz.order.includes(j))
              quiz.order.push(index)
            }
            if(accepts(x,quiz.order.map(j=>quiz.words[j]).join(' ')))return 'valid reversal '+x.key
            tokens()
            $('#answers .primary').click()
          }else{
            const choices=[...document.querySelectorAll('#answers button')]
            choices.find(b=>![x.pt,x.fr].includes(b.textContent)).click()
          }
          if(!$('#feedback .hint')?.textContent.includes(tips[x.key]))return 'feedback '+x.key
          if(document.documentElement.scrollWidth>innerWidth)return 'width '+x.key
          $('#feedback .primary').click()
        }
      }
      return [seen.size,due().length,total(p.logs).xp,valid(p)]
    }"""
    checks=ev(error_path,[52,84])
    assert checks==[160,160,1450,True],checks
    page.reload()
    assert ev("due().length===160 && total(p.logs).xp===1450")
    ev("""()=>{
      for(const l of lessons.slice(53,84)){
        start(l.id);ask()
        for(let i=0;i<5;i++){answer(true);ask()}
      }
      go('home')
    }""")
    click('text=Passer au niveau A2')
    page.reload()
    assert ev("stage==='A2' && total(p.logs).xp===3000")
    page.context.set_offline(False)
    print('PASS A1 goals, offline transitions, original XP, fifth answer, 160 error explanations and reviews')

    # Replay an upgrade from each original eight-lesson course with no network.
    def upgrade(level, next_level, first, stop, sizes, translations):
        page.context.set_offline(True)
        assert ev("""([level,first,stop,sizes])=>{
          const rows=byLevel.get(level)
          const added=corpus.slice(first*5,stop*5)
          const count=sizes.reduce((a,b)=>a+b,0)
          if(stage!==level || rows.length!==count || added.length!==(stop-first)*5 ||
            new Set(added.map(x=>tips[x.key])).size!==added.length ||
            added.some(x=>corpus.slice(0,x.key).some(y=>norm(x.pt)===norm(y.pt))))return false
          return goals.every((_,g)=>{
            p.goal=g
            go('home')
            const priority=rows.filter(l=>l.g===g)
            const cards=[...document.querySelectorAll('.grid button')]
            return cards.length===count && priority.length===sizes[g] &&
              priority.every((l,i)=>cards[i].textContent.endsWith(l.title))
          })
        }""",[level,first,stop,sizes])
        old_count=ev("""level=>{
          p.goal=0
          p.logs=lessons.filter(l=>levels.indexOf(l.level)<levels.indexOf(level) ||
            (l.level===level && l.id<32)).map(l=>({
              id:l.id,date:day(),sec:20,answers:l.items.map(x=>({k:x.key,ok:true}))
            }))
          save()
          return p.logs.length
        }""",level)
        assert old_count=={'A2':68,'B1':118,'B2':178,'C1':250}[level]
        old_xp=old_count*50
        page.reload()
        assert ev("id=>$('.hero h2').textContent===lessons[id].title",first)
        assert ev('total(p.logs).xp')==old_xp
        click('.hero .primary')
        click('main .primary')
        ev("for(let i=0;i<4;i++){answer(true);ask()}")
        last=ev('quiz.x.key')
        page.reload()
        page.get_by_role('button',name='Reprendre · '+ev('id=>lessons[id].title',first)).click()
        assert ev('quiz.x.key')==last
        assert ev('[quiz.answers.length,total(p.logs).xp]')==[4,old_xp]
        page.fill('#reply',ev('alternatives[quiz.x.key][0]'))
        click('#answers .primary')
        page.reload()
        xp=old_xp+50
        assert ev("id=>[total(p.logs).xp,!p.drafts[id],p.logs.length]",first)==[xp,True,old_count+1]
        checks=ev(error_path,[first,stop])
        prompts=(stop-first)*5
        assert checks==[prompts,prompts,xp,True],checks
        page.reload()
        assert ev("[due().length,total(p.logs).xp]")==[prompts,xp]
        ev("go('book')")
        for query,expected in translations:
            page.fill('input',query)
            assert expected in page.inner_text('#results')
        ev("""([first,stop])=>{
          for(const l of lessons.slice(first,stop)){
            start(l.id);ask()
            for(let i=0;i<5;i++){answer(true);ask()}
          }
          go('home')
        }""",[first,stop])
        xp+=prompts*10
        assert ev("[due().length,total(p.logs).xp,valid(p)]")==[0,xp,True]
        if next_level:
            click('text=Passer au niveau '+next_level)
            page.reload()
            assert ev("[stage,total(p.logs).xp]")==[next_level,xp]
        else:
            assert ev("$('.hero small').textContent.includes('Niveau terminé')"),page.inner_text('.hero')
            click('text=Voir mes progrès')
            assert ev("route==='stats' && stage==='C1'")
            page.reload()
            assert ev("[stage,total(p.logs).xp]")==['C1',xp]
        page.context.set_offline(False)
        print('PASS',level,'offline from',old_xp,'to',old_xp+50,'XP,',prompts,
              'tips and reviews, lexicon, goals and transition to',next_level or 'final statistics')

    upgrade('A2','B1',84,126,[13,13,12,12],[('encomenda','colis'),('plombier','canalizador')])
    upgrade('B1','B2',126,178,[15,15,15,15],[('atalho','raccourci'),('réfrigérateur','frigorífico')])

    upgrade('B2','C1',178,250,[20,20,20,20],[('subtileza','subtilité'),('procès-verbaux','actas')])
    upgrade('C1',None,250,290,[10,10,10,10],[('enviesamento','biais'),('belvédère','miradouro')])

    # Full real curriculum, without test-only injected lessons.
    large=browser.new_page(service_workers='block',viewport={'width':320,'height':760})
    large.on('pageerror',lambda e:errors.append(str(e)))
    large.set_default_timeout(5000)
    large.goto(url)
    le=large.evaluate
    le("""()=>{
      const legacy={...fresh(),ready:true,name:'Ana',sound:false,
        logs:[{id:0,date:'2025-01-01',sec:10,answers:[0,1,2,3,4].map(k=>({k,ok:true}))}],
        drafts:{32:{id:32,keys:[160,161,162,163,164],ms:30,answers:[{k:160,ok:true}]}}}
      applyProfile(legacy)
    }""")
    large.reload()
    large.get_by_text('Reprendre · Mes tout premiers mots',exact=False).click()
    assert le("quiz.x.key===161 && quiz.x.pt==='Não.' && total(p.logs).xp===50 && due().length===5")
    assert le("""()=>{
      p.drafts={}
      return levels.map(level=>{
        chooseLevel(level)
        return document.querySelectorAll('.grid button').length
      })
    }""")==[20,40,50,60,80,40]
    le("go('book')")
    assert le("document.documentElement.scrollWidth<=innerWidth")
    large.get_by_text('Suivant',exact=True).click()
    assert 'Page 2 / 29' in large.inner_text('#results')
    large.get_by_text('Précédent',exact=True).click()
    assert 'Page 1 / 29' in large.inner_text('#results')
    assert le("""()=>{
      const titles=new Set(), keys=new Set()
      for(let i=0;i<29;i++){
        showPage(i)
        const cards=document.querySelectorAll('#results .card h2')
        if(cards.length!==10)return false
        cards.forEach(card=>titles.add(card.textContent))
        const audio=[...document.querySelectorAll('#results button[aria-label=Écouter]')]
        if(audio.length!==50)return false
        for(const b of audio)keys.add(Number(b.getAttribute('onclick').split('[')[1].split(']')[0]))
      }
      return titles.size===290 && keys.size===1450 && corpus.every(x=>keys.has(x.key))
    }""")
    last=le('corpus[1449]')
    large.fill('input',last['pt'])
    assert last['fr'] in large.inner_text('#results')
    large.fill('input',last['fr'])
    assert last['pt'] in large.inner_text('#results')
    assert le(run_course)==[290,14500,1450,0,True]
    large.reload()
    assert le("p.logs.length===290 && total(p.logs).xp===14500 && valid(p)")
    large.close()
    print('PASS real 290 lessons, 1450 prompts, lexicon, legacy draft, persistence')
    assert not errors,errors
    browser.close()
server.shutdown()
