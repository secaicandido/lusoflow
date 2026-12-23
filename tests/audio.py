"""Exercise the real MP3 player, including the first Pré-A1 quiz, without a system voice."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
import sys
import threading

from playwright.sync_api import sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    offline = False

    def do_GET(self):
        if self.offline:
            return self.send_error(503)
        if not self.path.startswith('/lusoflow/'):
            return self.send_error(404)
        self.path = self.path[len('/lusoflow'):]
        super().do_GET()

    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(('127.0.0.1', 0), Quiet)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}/lusoflow/'


def exercise(engine, browser):
    page = browser.new_page(viewport={'width': 320, 'height': 640}, reduced_motion='reduce')
    requests, errors = [], []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: requests.append(r.url))
    page.set_default_timeout(12000)
    # Headless Firefox on Linux has no audio sink. Observe real media events
    # with its player muted. The actual PCM is checked separately below.
    if engine == 'firefox':
        page.add_init_script("window.muteOutput = true")
    page.add_init_script("""{
      const OriginalAudio = window.Audio
      window.plays = []
      window.finished = []
      window.Audio = class extends OriginalAudio {
        constructor(src) {
          super()
          this.muted = !!window.muteOutput
          this.src = src
          this.addEventListener('playing', () => plays.push(this.playbackRate), {once:true})
          this.addEventListener('ended', () => finished.push(this.currentTime), {once:true})
          window.lastPlayer = this
        }
      }
      Object.defineProperty(window,'speechSynthesis',{configurable:true,value:undefined})
    }""")
    page.goto(url)
    ev = page.evaluate
    wait = page.wait_for_function
    wait("()=>!!navigator.serviceWorker.controller")
    ev("applyProfile({...fresh(),ready:true,name:'Test',sound:false})")
    ev("()=>{window.saved=localStorage.getItem(profileKey); start(32);quiz.items=lessons[32].items.slice();[quiz.items[0],quiz.items[1]]=[quiz.items[1],quiz.items[0]];ask()}")
    assert ev("quiz.x.pt==='Não.'")
    assert not any('/audio/' in r for r in requests)
    page.locator('.big .round').click()
    wait("()=>plays.length===1")
    wait("()=>!currentSpeech")
    assert ev('finished.length===1 && finished[0]>0.2 && plays[0]===1'), ev('[finished,plays,lastPlayer.error?.message]')
    assert ev("""()=>!dialog.open &&
        !lastPlayer.hasAttribute('src') && $('.voice-note').innerText.includes('pt-PT') &&
        document.documentElement.scrollWidth<=innerWidth && localStorage.getItem(profileKey)===saved""")
    assert ev("async()=>!!(await (await caches.open(audioCache)).match(audioFolder+'c6.bin'))")
    assert [r for r in requests if '/audio/' in r] == [url+'audio/pt-pt-1/c6.bin']
    print('PASS',engine,'Pré-A1 Não. decoded, no modal, only one pack requested')
    # WebKit's offline emulation can also block service worker navigations.
    Quiet.offline = True
    if engine != 'webkit':
        page.context.set_offline(True)
    page.reload()
    ev('openPronunciation(32);labMove(1)')
    page.select_option('#lab-rate','0.65')
    page.click('#lab-play')
    wait('()=>plays.length===1')
    assert ev('plays[0]<1')
    page.click('#lab-play + button')
    assert ev('!currentSpeech && lastPlayer.paused && !lastPlayer.hasAttribute("src")')
    ev("()=>{start(0);ask();answer(true);ask();answer(true);ask()}")
    page.locator('.big .round').click()
    wait("()=>$('#heard').textContent===quiz.x.pt")
    assert ev("!dialog.open && !currentSpeech")
    print('PASS',engine,'offline reload, slow rate, stop, uncached offline transcript')
    Quiet.offline = False
    if engine != 'webkit':
        page.context.set_offline(False)
    ev("""()=>{go('dialogue');dialogueStart(0)}""")
    page.click('#dialogue-play')
    wait("()=>dialogueSession.heard",timeout=20000)
    assert ev('plays.length===4 && finished.length===3 && !dialogueSession.assisted')
    ev("go('assessment');assessmentStart(0)")
    while ev('assessmentView.mode!==2'):
        ev('assessmentAnswer(false,assessmentView.n)')
    page.locator('.big .round').click()
    wait("()=>plays.length===5")
    assert ev("!assessmentView.assisted && !p.assessmentDraft.revealed && $('#evaluation-transcript').hidden")
    ev("""()=>{
      window.Audio.prototype.play = () => Promise.reject(new DOMException('Blocked','NotAllowedError'))
      assessmentAudio()
    }""")
    page.locator('audio.voice-player[controls]').wait_for()
    assert ev("!assessmentView.assisted && !p.assessmentDraft.revealed && $('#evaluation-transcript').hidden")
    assert ev('document.documentElement.scrollWidth<=innerWidth')
    ev("delete window.Audio.prototype.play;go('home')")
    assert ev("lastPlayer.paused && !currentSpeech && !$('.voice-player')")
    print('PASS',engine,'dialogue plays in sequence, blocked autoplay keeps assessment unassisted, exit stops audio')
    verify_voice_selection(page, requests)
    if engine == 'chromium':
        verify_clips(page)
    assert not [r for r in requests if not (r.startswith(url) or r.startswith('blob:'))]
    assert not errors, errors
    page.close()


def verify_voice_selection(page, requests):
    ev = page.evaluate
    before = len(requests)
    ev("""()=>{
      window.voices=[]
      window.spoken=[]
      window.SpeechSynthesisUtterance=class {constructor(t){this.text=t}}
      const synth=new EventTarget()
      synth.getVoices=()=>voices
      synth.speak=u=>{spoken.push(u);u.onstart?.()}
      synth.cancel=()=>{}
      Object.defineProperty(window,'speechSynthesis',{value:synth,configurable:true})
      start(32)
      document.querySelector('.discovery .round').click()
      voices=[{lang:'pt-AO',localService:false},{lang:'pt',localService:true},
              {lang:'pt-PT',localService:true},{lang:'pt_AO',localService:true}]
      synth.dispatchEvent(new Event('voiceschanged'))
    }""")
    assert ev("spoken.length===1 && spoken[0].lang==='pt_AO' && spoken[0].text==='Sim.' && !dialog.open")
    ev("voices.splice(2);document.querySelectorAll('.discovery .round')[1].click()")
    assert ev("spoken.length===2 && spoken[1].lang==='pt' && spoken[1].text==='Não.' && !spoken[0].onend")
    ev("voices=[];document.querySelector('.discovery .round').click();go('home')")
    page.wait_for_timeout(550)
    assert ev("!currentSpeech && !dialog.open && spoken.length===2")
    assert not [r for r in requests[before:] if '/audio/' in r]
    ev("""()=>{
      voices=[{lang:'pt-AO',localService:true}]
      go('book')
      document.querySelector('#results .round').click()
      spoken.at(-1).onerror({error:'synthesis-failed'})
    }""")
    page.wait_for_function("()=>plays.length===6")
    assert ev("$('.voice-note').innerText.includes('pt-PT')")
    ev("search('não')")
    assert ev("lastPlayer.paused && !currentSpeech")
    # A network-only speech engine must never receive even the static lesson text.
    ev("""()=>{
      voices=[{lang:'pt-AO',localService:false}]
      Object.defineProperty(window,'caches',{value:undefined, configurable:true})
      start(32);ask();answer(true)
      document.querySelector('#feedback .round').click()
    }""")
    page.wait_for_function("()=>plays.length===7")
    assert ev("spoken.length===3 && !dialog.open")
    ev("window.dispatchEvent(new Event('pagehide'))")
    assert ev("lastPlayer.paused && !currentSpeech")
    print('PASS late pt-AO, generic pt, cancellation, lexicon recovery, remote rejection, no cache')


def verify_clips(page):
    count = page.evaluate("""async()=>{
      const decoder=new OfflineAudioContext(1,1,22050)
      const groups=new Map()
      function add(pack,text){
        if (!groups.has(pack)) groups.set(pack,[])
        groups.get(pack).push(text)
      }
      corpus.forEach(x=>add('c'+Math.floor(x.key/25), x.pt))
      dialogues.forEach(d=>[...d.lines,d.dictation,d.prompt].forEach(([pt])=>add('d'+Math.floor(d.id/5),pt)))
      let total=0
      for (const [pack,phrases] of groups) {
        const data=await (await fetch(audioFolder+pack+'.bin')).arrayBuffer()
        await Promise.all(phrases.map(async text=>{
          const blob=extractClip(data,text)
          const audio=await decoder.decodeAudioData(await blob.arrayBuffer())
          if (audio.duration<0.2 || !audio.getChannelData(0).some(v=>Math.abs(v)>0.02))
            throw Error('Empty audio: '+text)
          total++
        }))
      }
      return total
    }""")
    assert count == 1570
    print('PASS 1450 course clips and 120 spoken dialogue lines decoded with non-silent PCM')


with sync_playwright() as pw:
    for engine in sys.argv[1:] or ['chromium', 'firefox', 'webkit']:
        options = {}
        if engine == 'chromium':
            options['executable_path'] = os.getenv('CHROME')
        browser = getattr(pw, engine).launch(**options)
        exercise(engine, browser)
        browser.close()
server.shutdown()
