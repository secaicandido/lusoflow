"""Check titles and in-place speech controls. Hold synthetic voices until stopped."""
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import expect, sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def exercise(page):
    ev = page.evaluate
    loc = page.locator
    expect(page).to_have_title('Premiers pas · 1/5 · LusoFlow')
    loc('#name').fill('Nom privé')
    loc('form .primary').tap()
    expect(page).to_have_title('Premiers pas · 2/5 · LusoFlow')
    ev("""()=>{
      const synth=new EventTarget()
      synth.getVoices=()=>[{lang:'pt-AO',localService:true}]
      window.calls=[]
      window.cancelled=0
      synth.speak=u=>{calls.push(u);u.onstart?.()}
      synth.cancel=()=>cancelled++
      Object.defineProperty(window,'speechSynthesis',{value:synth,configurable:true})
      window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}}
      applyProfile({...fresh(),name:'Nom privé',ready:true,sound:true})
    }""")
    for route, title in [('home','Mon parcours'), ('stats','Mes progrès'),
                         ('grammar','Grammaire'), ('literacy','Lecture et écriture'),
                         ('pronunciation','Prononciation'), ('dialogue','Conversations'),
                         ('assessment','Mes évaluations'), ('book','Mon lexique')]:
        ev('r=>go(r)', route)
        expect(page).to_have_title(title + ' · LusoFlow')
    loc('#lexicon-search').fill('agua')
    loc('.profile').tap()
    expect(page).to_have_title('Mon lexique · LusoFlow')
    page.keyboard.press('Escape')
    speaker = loc('#results .round').first
    phrase = loc('#results b[lang=pt-AO]').first.inner_text()
    speaker.tap()
    expect(speaker).to_have_accessible_name('Arrêter la lecture ' + phrase)
    speaker.tap()
    expect(speaker).to_have_accessible_name('Écouter ' + phrase)
    assert ev('calls.length===1 && cancelled===1 && !currentSpeech')
    speaker.tap()
    ev('calls.at(-1).onend()')
    expect(speaker).to_have_accessible_name('Écouter ' + phrase)
    assert ev('calls.length===2 && !currentSpeech')
    ev('start(32)')
    assert page.title().startswith('Découverte · ')
    ev('ask();answer(true);ask();answer(true);ask()')
    expect(page).to_have_title('Quiz · 3/5 · LusoFlow')
    speaker = loc('.big .round')
    expect(speaker).to_have_accessible_name('Arrêter la lecture')
    saved = ev("localStorage.getItem(profileKey)")
    speaker.focus()
    page.keyboard.press('Enter')
    expect(speaker).to_be_focused()
    expect(speaker).to_have_accessible_name('Écouter')
    expect(loc('#heard')).to_have_text('Afficher la phrase')
    assert ev('!currentSpeech && quiz.answers.length===2')
    assert saved == ev("localStorage.getItem(profileKey)")
    page.keyboard.press('Space')
    expect(speaker).to_have_accessible_name('Arrêter la lecture')
    ev('answer(true);ask();answer(true);ask();answer(true);ask()')
    expect(page).to_have_title('Bilan de la séance · LusoFlow')
    ev("go('assessment');assessmentStart(0)")
    while ev('assessmentView.mode!==2'):
        ev('assessmentAnswer(false,assessmentView.n)')
    saved = ev("localStorage.getItem(profileKey)")
    assert page.title() == 'Évaluation · ' + str(ev('assessmentView.n+1')) + '/20 · LusoFlow'
    expect(speaker).to_have_accessible_name('Arrêter la lecture')
    speaker.tap()
    expect(speaker).to_have_accessible_name('Écouter')
    assert ev("!currentSpeech && !assessmentView.assisted && !p.assessmentDraft.revealed")
    expect(loc('#evaluation-transcript')).to_be_hidden()
    assert saved == ev("localStorage.getItem(profileKey)")


with ThreadingHTTPServer(('127.0.0.1', 0), Quiet) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    for engine in ('chromium', 'firefox', 'webkit'):
        browser = getattr(pw, engine).launch(
            executable_path=os.getenv('CHROME') if engine == 'chromium' else None)
        page = browser.new_page(viewport={'width': 320, 'height': 568},
                                reduced_motion='reduce', has_touch=True)
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(f'http://127.0.0.1:{server.server_port}/')
        exercise(page)
        assert not errors, errors
        print('PASS', engine, 'page titles, keyboard and touch stop, replay and unassisted assessment')
        browser.close()
    server.shutdown()
