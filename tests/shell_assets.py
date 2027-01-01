"""Independent release expectations shared by local browser suites."""
VERSION = '3.6.0-rc.1'
REVISION = 33
CACHE = f'lusoflow-{REVISION}'
ASSETS = ['index.html','app.js','speech.js','journey.js','recap.js','insights.js','medals.js','tutor.js','learning-plan.js','missions.js','challenges.js','srs.js','pronunciation.js','dialogues.js',
          'grammar.js','literacy.js','art.js','cours.js','assessment.js','sync.js',
          'style.css','manifest.webmanifest','icon.svg','400Regular.ttf','700Bold.ttf']

def check_shell(page):
    assert page.locator('meta[name=application-version]').get_attribute('content') == VERSION
    urls = page.evaluate("""async cache=>{
      const reg=await navigator.serviceWorker.ready
      return (await (await caches.open(cache)).keys()).map(req=>req.url.slice(reg.scope.length))
    }""", CACHE)
    assert sorted(urls)==sorted(ASSETS),urls
