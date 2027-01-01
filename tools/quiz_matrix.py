"""Render every expression in every quiz slot. Run from the repository root."""
import argparse
from collections import Counter
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
import threading
from playwright.sync_api import sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


# Use all five cyclic orders, keeping each complete lesson together for scoring.
# Only the order is forced. The app still picks distractors and handles answers.
RUN = """({id,rotations,errors})=>{
  const lesson=lessons[id], modes={}, problems=[], keys=new Set()
  const all=s=>Array.from(document.querySelectorAll(s))
  const issue=(at,detail)=>problems.push([id,quiz.x?.key,quiz.answers.length,at,detail])
  function layout(stage) {
    if(document.documentElement.scrollWidth>innerWidth+1)
      issue(stage,'horizontal overflow '+document.documentElement.scrollWidth)
    for (const e of all('.big,#answers button,#feedback button,.reaction b')){
      if(e.clientWidth && e.scrollWidth>e.clientWidth+2)
        issue(stage,e.tagName+' '+e.textContent.slice(0,30)+' '+(e.scrollWidth-e.clientWidth))
    }
  }
  function focus(stage) {
    const target=document.activeElement
    const r=target.getBoundingClientRect()
    if(!target.matches(stage==='ask'?'.practice h2':'.reaction b,#feedback .primary') ||
       r.bottom<=0 || r.top>=innerHeight || !r.height) issue(stage,'focus '+target.tagName+' '+r.top)
  }
  for(let offset=0;offset<rotations;offset++){
    p.logs=[]
    p.drafts={}
    start(id)
    quiz.items=lesson.items.slice(offset).concat(lesson.items.slice(0,offset))
    if(offset===0) layout('lesson')
    for(let slot=0;slot<5;slot++){
      ask()
      const x=quiz.x
      keys.add(x.key)
      const kind=$('#reply')?'write':$('#tokens')?'order':$('#heard')?'listen':
        $('.big [lang="pt-AO"]')?'read':'translate'
      modes[kind]=(modes[kind]||0)+1
      layout('ask')
      focus('ask')
      let expected=!errors
      if(kind==='listen'){
        const speaker=$('.big button.round')
        if(speaker.hasAttribute('aria-labelledby')||speaker.getAttribute('aria-label')!=='Écouter')
          issue('listen','unexpected prompt name')
        $('#heard').click()
        if($('#heard').textContent!==x.pt) issue('listen','wrong transcript')
        layout('transcript')
      }
      if(kind==='write'){
        $('#reply').value=errors?'zzz zzz zzz':x.pt
        $('#answers .primary').click()
      } else if(kind==='order'){
        const words=x.pt.split(' ')
        if(errors) words.reverse()
        expected=accepts(x,words.join(' '))
        for(const word of words){
          const item=all('#tokens .row:last-child button').find(b=>b.textContent===word)
          if(!item) throw Error('Missing token for '+x.key)
          item.click()
        }
        layout('ordered')
        $('#answers .primary').click()
      } else {
        const value=kind==='translate'?x.pt:x.fr
        const options=all('#answers .opt')
        if(options.filter(b=>b.textContent===value).length!==1) throw Error('Choices for '+x.key)
        options.find(b=>(b.textContent===value)===expected).click()
      }
      if(quiz.answers.length!==slot+1 || quiz.answers[slot].ok!==expected ||
          quiz.answers[slot].k!==x.key) throw Error('Unexpected result for '+x.key)
      if($('#feedback [lang="pt-AO"]').textContent!==x.pt) issue('feedback','wrong phrase')
      layout('feedback')
      focus('feedback')
    }
    const saved=JSON.parse(localStorage.getItem(profileKey))
    if(saved.logs.length!==1 || saved.drafts?.[id] || saved.logs[0].id!==id ||
        JSON.stringify(saved.logs[0].answers)!==JSON.stringify(quiz.answers) ||
        !valid(saved)) throw Error('Checkpoint '+id)
  }
  return {modes,problems,count:keys.size}
}"""


def run(browser, options, url):
    page = browser.new_page(viewport={'width': options.width, 'height': options.height},
                            reduced_motion='reduce', has_touch=True)
    errors = []
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.goto(url)
    page.evaluate('document.fonts.ready')
    page.evaluate("applyProfile({...fresh(),name:'Essai',ready:true,sound:false})")
    if options.spacing:
        page.add_style_tag(content='*{line-height:1.5!important;letter-spacing:.12em!important;'
                                   'word-spacing:.16em!important}p{margin-bottom:2em!important}')
    ids = page.evaluate("level=>lessons.filter(l=>!level||l.level===level).map(l=>l.id)", options.level)
    assert ids
    modes, count, failures = Counter(), 0, 0
    for number, lesson_id in enumerate(ids, 1):
        result = page.evaluate(RUN, dict(id=lesson_id, errors=options.errors,
                                         rotations=options.rotations))
        modes.update(result['modes'])
        count += result['count']
        for problem in result['problems']:
            failures += 1
            if failures <= 12:
                print('FAIL', problem, flush=True)
        if number % 25 == 0:
            print(number, 'lessons,', failures, 'issues', flush=True)
    print(options.engine, browser.version, options.width, options.height,
          'negative' if options.errors else 'positive', 'spacing', options.spacing,
          count, 'entries,', sum(modes.values()), 'answers', dict(modes), flush=True)
    assert count == 5 * len(ids) and sum(modes.values()) == count * options.rotations
    assert not failures and not errors, (failures, errors[:5])
    print('PASS rotated quiz, answer controls, focus, width and saved logs')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--engine', choices=['chromium', 'firefox', 'webkit'], default='chromium')
    parser.add_argument('--level', choices=['Pré-A1', 'A1', 'A2', 'B1', 'B2', 'C1'])
    parser.add_argument('--width', type=int, default=320)
    parser.add_argument('--height', type=int, default=568)
    parser.add_argument('--rotations', type=int, choices=range(1, 6), default=5)
    parser.add_argument('--errors', action='store_true')
    parser.add_argument('--spacing', action='store_true')
    options = parser.parse_args()
    with ThreadingHTTPServer(('127.0.0.1', 0), Quiet) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        browser = getattr(pw, options.engine).launch(
            executable_path=os.getenv('CHROME') if options.engine == 'chromium' else None)
        run(browser, options, f'http://127.0.0.1:{server.server_port}/')
        browser.close()
        server.shutdown()
