"""Exercise the standalone participant form with synthetic responses only."""
import os
import tempfile
from pathlib import Path
from playwright.sync_api import expect, sync_playwright
from shell_assets import VERSION

source = Path('docs/essai-mobile.html').resolve().as_uri()
axe = Path(os.environ['NODE_PATH'], 'axe-core/axe.min.js').read_text()
with sync_playwright() as pw, tempfile.TemporaryDirectory() as folder:
    for engine in ['chromium', 'firefox', 'webkit']:
        browser = getattr(pw, engine).launch(
            executable_path=os.getenv('CHROME') if engine == 'chromium' else None)
        page = browser.new_page(viewport={'width': 320, 'height': 568}, has_touch=True)
        errors, requests = [], []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda r: requests.append(r.url) if r.url.startswith('http') else None)
        page.goto(source)
        loc = page.locator
        expect(loc('#tasks fieldset')).to_have_count(8)
        expect(loc('#count')).to_contain_text('0 / 8')
        assert VERSION in loc('#report').input_value()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        page.get_by_label('Android', exact=True).tap()
        page.get_by_label('TalkBack', exact=True).tap()
        page.get_by_label('Avec aide', exact=True).first.tap()
        page.get_by_label('Bloqué', exact=True).last.tap()
        expect(loc('#count')).to_contain_text('2 / 8')
        content = loc('#report').input_value()
        assert 'Android' in content and 'TalkBack' in content and '1. Premiers pas — Avec aide' in content
        assert content.count('Non essayé') == 6 and '8. Reprendre sans réseau — Bloqué' in content
        if engine == 'chromium':
            page.evaluate(axe + '\n;void 0')
            violations = page.evaluate("""async()=> (await axe.run(document, {
                runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']
            })).violations.map(v=>[v.id,v.nodes[0].target])""")
            assert not violations, violations
        with page.expect_download(timeout=8000) as info:
            loc('#save').tap()
        report = Path(folder, engine + '.txt')
        info.value.save_as(report)
        assert report.read_text() == content
        page.once('dialog', lambda d: d.dismiss())
        loc('#clear-sheet').tap()
        expect(loc('#report')).to_have_value(content)
        page.once('dialog', lambda d: d.accept())
        loc('#clear-sheet').tap()
        expect(loc('#count')).to_contain_text('0 / 8')
        assert loc('#report').input_value().count('Non essayé') == 8
        assert not requests and not errors, (requests, errors)
        print('PASS', engine, 'standalone pilot, 320px, touch, matching local export, reset, zero HTTP requests')
        browser.close()
