"""Offline quiz controls, unscored retry and persistence receipts."""
import json, os, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from playwright.sync_api import expect, sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check(page):
    ev, loc = page.evaluate, page.locator
    ev("applyProfile({...fresh(),name:'Essai',ready:true,level:'A1',sound:false})")
    assert ev("""()=>corpus.every(x=>[x.pt,...(alternatives[x.key]||[])].every(s=>
      accepts(x,s) && accepts(x,s.normalize('NFD')) && accepts(x,norm(s))))""")
    for k, text, expected in [
        (204, 'A avô', 'contrast'), (204, 'A avo', 'spelling'),
        (660, 'A minha avô fazia calulu aos domingos.', 'contrast'),
        (25, 'Percebo', 'negation'), (25, 'Entendo', 'negation'),
        (25, 'EU NAO ENTENDO!', 'variant'), (26, 'Pôde repetir?', 'contrast'),
        (466, 'Eu não posso ir contigo.', 'variant'), (466, 'Não posso ir com ele.', 'unknown'),
        (466, 'Posso ir contigo.', 'negation'), (25, 'Não percebo nunca.', 'unknown'),
        (25, 'Não percebo 水', 'unknown'), (182, 'EU NÃO QUERO!', 'variant')]:
        assert ev('([k,t])=>classifyAnswer(corpus[k],t).reason', [k,text]) == expected, (k,text)
    assert ev("norm('avô')===norm('avó')")
    print('PASS models and variants, NFD, accent omission, contrast, negation and person')

    def retry():
        snapshot = "()=>JSON.stringify([p,quiz.answers,localStorage.getItem(profileKey)])"
        before = ev(snapshot)
        summary = loc('.retry-practice summary')
        summary.focus()
        page.keyboard.press('Enter')
        field = loc('#retry-text')
        expect(field).to_be_visible()
        for value in ['Percebo', 'Eu nao entendo', 'Não percebo']:
            field.fill(value)
            loc('.retry-practice form button').click()
            expect(loc('.retry-practice [role=status]')).to_contain_text(
                'négation' if value=='Percebo' else 'sans points')
            assert ev(snapshot)==before
            assert ev('document.documentElement.scrollWidth<=innerWidth')
        loc('.retry-practice .ghost').click()
        expect(loc('#feedback .primary')).to_be_focused()
        expect(field).to_have_value('')

    # Exercise all controls from the course entry. Only item order is seeded.
    loc('.hero .primary').click()
    ev("""()=>{start(5);quiz.items=[25,26,27,28,29].map(k=>corpus[k])}""")
    loc('.discovery > .primary').click()
    loc('#answers .opt').nth(ev("""[...document.querySelectorAll('#answers .opt')]
        .findIndex(b=>b.textContent!==quiz.x.fr)""")).click()
    retry()
    page.reload()
    ev('start(5)')
    assert ev('quiz.answers.length===1 && !quiz.answers[0].ok')
    for i in range(2):
        loc('#answers .opt').first.click()
        loc('#feedback .primary').click()
    for word in ev("quiz.x.pt.split(' ')"):
        page.get_by_role('button',name='Ajouter '+word,exact=True).click()
    loc('#answers .primary').click()
    loc('#feedback .primary').click()
    # Use a fresh lesson to test the last written answer and a storage failure.
    ev("""()=>{go('home'); start(5); quiz.items=[26,27,28,29,25].map(k=>corpus[k])
      quiz.answers=quiz.items.slice(0,4).map(x=>({k:x.key,ok:true}));ask()}""")
    old = ev('localStorage.getItem(profileKey)')
    ev("()=>{Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')}}")
    loc('#reply').fill('Entendo')
    loc('#answers .primary').click()
    expect(loc('.written-note')).to_contain_text('négation')
    loc('.tutor-help summary').click()
    expect(loc('.exercise-reference')).to_have_count(0)
    loc('.tutor-help').get_by_role('button',name='Sélectionner la référence de cet exercice').click()
    reference=loc('.exercise-reference')
    expect(reference).to_be_focused()
    version=loc('meta[name="application-version"]').get_attribute('content')
    expect(reference).to_have_value(f'LusoFlow {version} · expression 25 · écriture · négation')
    assert reference.evaluate('e=>e.readOnly && !e.selectionStart && e.selectionEnd===e.value.length')
    loc('.tutor-help summary').click()
    print('PASS opt-in reference without learner text or identity')
    retry()
    loc('#feedback .primary').click()
    expect(loc('#session-save')).to_contain_text('non confirmée')
    assert ev('localStorage.getItem(profileKey)')==old
    with page.expect_download() as download:
        loc('#session-save button').click()
    backup = json.loads(Path(download.value.path()).read_text())
    assert len(backup['logs'])==1 and backup['logs'][0]['answers'][-1]=={'k':25,'ok':False}
    assert ev('total(p.logs).xp===40 && valid(p)')
    print('PASS retry before/after completion, offline resume, quota failure, saved copy and 40 XP')
    snapshot=ev('JSON.stringify(p)')
    loc('#retry-session').click()
    expect(loc('#session-answers')).to_be_hidden()
    expect(loc('#free-recall h2')).to_be_focused()
    loc('#retry-text').fill('Não percebo')
    loc('#free-recall form button').click()
    expect(loc('#free-recall [role=status]')).to_contain_text('Essai réussi')
    page.get_by_text('Retour au bilan',exact=True).click()
    expect(loc('#retry-session')).to_be_focused()
    assert ev('JSON.stringify(p)')==snapshot and ev('localStorage.getItem(profileKey)')==old
    print('PASS practice from recap preserves original result and previous disk profile')
    page.reload()
    ev("applyProfile({...fresh(),name:'Essai',ready:true,level:'Pré-A1',sound:false})")
    for n in range(12):
        loc('.hero .primary').click()
        loc('.discovery > .primary').click()
        for i in range(5):
            loc('#answers .opt').first.click()
            loc('#feedback .primary').click()
        expect(loc('#session-save')).to_have_text('Séance enregistrée sur cet appareil.')
        assert ev('p.logs.length') == n+1
        loc('.recap-actions .primary').click()
    page.reload()
    assert ev('valid(p) && p.logs.length===12 && p.logs.every(l=>l.answers.length===5)')
    print('PASS 12 consecutive sessions from the course, 60 answers, no payment or account')


with sync_playwright() as pw:
    for engine in ['chromium','firefox','webkit']:
        with ThreadingHTTPServer(('127.0.0.1',0),Quiet) as server:
            threading.Thread(target=server.serve_forever,daemon=True).start()
            browser=getattr(pw,engine).launch(executable_path=os.getenv('CHROME') if engine=='chromium' else None)
            page=browser.new_page(viewport={'width':320,'height':568},reduced_motion='reduce')
            page.set_default_timeout(5000)
            url=f'http://127.0.0.1:{server.server_port}/'
            errors, external=[], []
            page.on('pageerror',lambda exc:errors.append(str(exc)))
            page.on('request',lambda r:external.append(r.url) if r.url.startswith('http') and not r.url.startswith(url) else None)
            page.goto(url)
            page.wait_for_function('()=>!!navigator.serviceWorker.controller')
            server.shutdown()
        page.reload()
        print(engine,browser.version)
        check(page)
        assert not errors and not external, (errors,external)
        browser.close()
