"""Exercise cancellation, deletion, denial and stale callbacks in an actual lesson."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
import threading
from playwright.sync_api import expect, sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


with ThreadingHTTPServer(('127.0.0.1', 0), Quiet) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME'), args=[
        '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'])
    page = browser.new_page(viewport={'width': 320, 'height': 480},
                            reduced_motion='reduce', has_touch=True)
    errors, transfers = [], []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.wait_for_function('()=>!!navigator.serviceWorker.controller')
    ev = page.evaluate
    ev("""()=>{
      applyProfile({...fresh(),name:'Camille',level:'Pré-A1',ready:true,sound:false})
      start(32)
      window.realMic=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices)
      window.requests=0
      navigator.mediaDevices.getUserMedia=()=>new Promise(resolve=>{
        requests++
        window.grant=resolve
      })
    }""")
    saved = ev('JSON.stringify(localStorage)')
    page.on('request', lambda r: transfers.append((r.method, r.url))
            if r.url.startswith('http') else None)
    mic = page.locator('#mic')
    discard = page.locator('#lab-delete')
    player = page.locator('#listen')
    status = page.locator('#lab-record-status')
    mic.focus()
    page.keyboard.press('Enter')
    expect(mic).to_be_focused()
    expect(mic).to_be_disabled()
    page.keyboard.press('Enter')
    assert ev('requests') == 1
    page.keyboard.press('Tab')
    expect(discard).to_be_focused()
    expect(discard).to_have_text('Annuler la demande')
    page.keyboard.press('Enter')
    expect(mic).to_be_focused()
    ev("""async()=>{
      const stream=await realMic({audio:true})
      window.late=stream.getTracks()
      grant(stream)
    }""")
    page.wait_for_function("()=>late.length>0 && late.every(t=>t.readyState==='ended')")
    assert ev('activeRecording===null')
    expect(player).to_be_hidden()
    print('PASS keyboard cancellation, single request and late permission discarded')
    # A permission prompt can outlive the page. Resolve it only after the
    # simulated return, when the original controls are visible again.
    page.keyboard.press('Enter')
    assert ev('requests') == 2
    ev("""async()=>{
      window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}))
      window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))
      const stream=await realMic({audio:true})
      window.returnTracks=stream.getTracks()
      grant(stream)
    }""")
    page.wait_for_function("()=>returnTracks.length>0 && returnTracks.every(t=>t.readyState==='ended')")
    assert ev('activeRecording===null && !storageConflict')
    expect(mic).to_be_enabled()
    expect(mic).to_be_focused()
    expect(discard).to_be_disabled()
    expect(player).to_be_hidden()
    expect(status).to_have_text('Aucun enregistrement conservé.')
    print('PASS simulated page restoration discards late permission without stealing focus')
    ev("()=>{navigator.mediaDevices.getUserMedia=async()=>{throw Error('denied')}}")
    page.keyboard.press('Enter')
    expect(status).to_contain_text('refusé')
    expect(mic).to_be_enabled()
    expect(mic).to_be_focused()
    expect(discard).to_be_disabled()
    ev("()=>{navigator.mediaDevices.getUserMedia=realMic}")
    mic.tap()
    expect(discard).to_have_text('Annuler et effacer')
    ev('window.tracks=activeRecording.stream.getTracks()')
    discard.tap()
    expect(mic).to_be_focused()
    assert ev("activeRecording===null && tracks.every(t=>t.readyState==='ended')")
    expect(status).to_have_text('Aucun enregistrement conservé.')
    expect(player).to_be_hidden()
    print('PASS denied mic, retry and discard during capture')
    mic.tap()
    page.wait_for_function('()=>!!activeRecording')
    # Wait for actual synthetic audio before stopping the recorder.
    page.wait_for_timeout(450)
    mic.tap()
    expect(player).to_be_visible()
    expect(player).to_have_accessible_name('Réécouter ma voix')
    page.wait_for_function("()=>document.querySelector('#listen').readyState>=1")
    ev("window.clipURL=document.querySelector('#listen').src")
    expect(discard).to_have_text('Effacer mon enregistrement')
    assert ev('document.documentElement.scrollWidth<=innerWidth')
    discard.tap()
    expect(player).to_be_hidden()
    expect(mic).to_be_focused()
    assert ev("async()=>{try{await fetch(clipURL);return false}catch{return true}}")
    assert saved == ev('JSON.stringify(localStorage)')
    assert not errors and not transfers, (errors, transfers)
    print('PASS playable audio, revocation, no HTTP transfers or localStorage changes')
    browser.close()
    server.shutdown()
