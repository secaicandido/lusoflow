"""Touch and accessible names in the offline lexicon. Run from the repository root."""
import os
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import expect, sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def targets(page, selector):
    sizes = page.locator(selector).evaluate_all("""els=>els.map(e=>{
        const {width,height}=e.getBoundingClientRect()
        return [width,height]
    })""")
    assert sizes and all(min(size) >= 44 for size in sizes), (selector, sizes)


def exercise(page):
    loc = page.locator
    ev = page.evaluate
    ev("applyProfile({...fresh(), name:'Test', ready:true, level:'C1', sound:false})")
    before = ev("localStorage.getItem(profileKey)")
    targets(page, '.challenge summary, .return-path')
    ev("go('pronunciation')")
    targets(page, 'main .ghost')
    ev('start(289)')
    targets(page, '.discovery > .ghost, .discovery .round')
    phrase = loc('.discovery b[lang=pt-AO]').first.inner_text()
    expect(loc('.discovery .round').first).to_have_accessible_name('Écouter ' + phrase)
    loc('.discovery > .ghost').tap()
    page.get_by_role('button', name='Lexique', exact=True).tap()
    query = page.get_by_label('Rechercher', exact=True)
    clear = page.get_by_role('button', name='Effacer la recherche')
    status = loc('#search-status')
    expect(status).to_have_text('1450 expressions · Page 1 / 29')
    expect(clear).to_be_hidden()
    targets(page, '#results button')
    for index in (0, 49):
        item = loc('#results b[lang=pt-AO]').nth(index)
        expect(loc('#results .round').nth(index)).to_have_accessible_name(
            'Écouter ' + item.inner_text())
    page.get_by_role('button', name='Page suivante', exact=True).tap()
    expect(status).to_contain_text('Page 2 / 29')
    first = loc('#results h2').first
    expect(first).to_be_focused()
    expect(first).to_be_in_viewport()
    page.get_by_role('button', name='Page précédente', exact=True).tap()
    expect(status).to_contain_text('Page 1 / 29')
    expect(first).to_be_focused()
    page.set_viewport_size({'width': 568, 'height': 250})
    loc('.lexicon-back').tap()
    expect(query).to_be_focused()
    expect(query).to_be_in_viewport(ratio=.99)
    query.fill('agua')
    expect(loc('#results')).to_contain_text('água')
    targets(page, '.lexicon-query button')
    query.fill('zzzzzzzzzz')
    expect(status).to_have_text('Aucune expression trouvée.')
    expect(loc('#results button')).to_have_count(0)
    expect(query).to_be_focused()
    clear.tap()
    expect(query).to_be_focused()
    expect(query).to_have_value('')
    expect(clear).to_be_hidden()
    expect(status).to_contain_text('Page 1 / 29')
    page.set_viewport_size({'width': 320, 'height': 480})
    page.add_style_tag(content='*{line-height:1.5!important;letter-spacing:.12em!important;'
                               'word-spacing:.16em!important} p{margin-bottom:2em!important}')
    ev('showPage(28)')
    expect(status).to_contain_text('Page 29 / 29')
    expect(page.get_by_role('button', name='Page suivante')).to_have_count(0)
    assert ev("document.documentElement.scrollWidth<=innerWidth")
    loc('.lexicon-back').focus()
    page.keyboard.press('Enter')
    expect(query).to_be_focused()
    query.fill(phrase)
    expect(status).to_have_text('1 expression · Page 1 / 1')
    expect(loc('.lexicon-pages')).to_have_count(0)
    expect(loc('#results .round')).to_have_accessible_name('Écouter ' + phrase)
    assert ev("document.documentElement.scrollWidth<=innerWidth")
    assert ev("localStorage.getItem(profileKey)") == before


with sync_playwright() as pw:
    for engine in ['chromium', 'firefox', 'webkit']:
        browser = getattr(pw, engine).launch(
            executable_path=os.getenv('CHROME') if engine == 'chromium' else None)
        page = browser.new_page(viewport={'width': 320, 'height': 480}, has_touch=True,
                                is_mobile=engine != 'firefox', reduced_motion='reduce')
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        # Disable the origin itself. WebKit's offline switch also blocks SW navigation.
        with ThreadingHTTPServer(('127.0.0.1', 0), Quiet) as server:
            threading.Thread(target=server.serve_forever, daemon=True).start()
            page.goto(f'http://127.0.0.1:{server.server_port}/')
            page.wait_for_function("()=>!!navigator.serviceWorker.controller")
            server.shutdown()
        if engine != 'webkit':
            page.context.set_offline(True)
        page.reload()
        page.evaluate("document.fonts.ready")
        exercise(page)
        assert not errors, errors
        print('PASS', engine, browser.version, 'offline search, audio names, touch, focus and profile')
        browser.close()
