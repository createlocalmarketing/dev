"""Check the comparison register and exercise both feedback finders offline.

Run python3 src/check-comparisons.py with Playwright's Chromium or set CHROMIUM.
"""
from collections import Counter
from hashlib import sha256
import json
import os
from pathlib import Path
from urllib.parse import unquote, urlsplit

from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

SRC = Path(__file__).resolve().parent
ROOT = SRC.parent
ORIGIN = 'http://preview.test/'
LIBRARIES = ('about/reviews/', 'about/featured-customers/')
KINDS = {'Patient review': 'Review', 'Patient story': 'Story', 'Studio case': 'Studio Case'}


def load(key):
    return json.loads((SRC / (key + '.json')).read_text())


def content(path):
    return BeautifulSoup((ROOT / path / 'index.html').read_text(), 'lxml').main


def only(node, selector):
    found = node.select(selector)
    assert len(found) == 1, (selector, len(found), node.get('id'))
    return found[0]


def feedback():
    cards = {}
    widgets = []
    for path in LIBRARIES:
        main = content(path)
        widget = only(main, '#find-reviews')
        widgets.append(widget)
        for item in only(main, '#patient-library').select('article.voice-tile'):
            key = path + '#' + item['id']
            assert key not in cards, key
            cards[key] = (KINDS[item['data-voice-kind']], item.h3.get_text(strip=True))
    assert Counter(v[0] for v in cards.values()) == {'Review': 6, 'Story': 5, 'Studio Case': 1}
    for box in widgets:
        links = box.select('#rf-list a')
        assert Counter(a['href'] for a in links) == Counter(cards.keys())
        for a in links:
            assert (a['data-format'], a.b.get_text(strip=True)) == cards[a['href']], a['href']
            assert a.get('data-service') and 'data-treatments' in a.attrs
    return cards


def photos(node, cases):
    ids = []
    for link in node.select('.cp-photo'):
        key = link['data-case']
        case = cases[key]
        assert link.name == 'a' and link['href'] == case['src'], key
        assert link['data-evidence'] == case['source'] and link['data-note'] == case['caption'], key
        assert link['data-name'] == case['name'] == link.b.get_text(strip=True), key
        business = 'Ink Lovers' if urlsplit(case['source']).hostname == 'www.inklovers.com' else 'Amor Med Spa'
        assert case['type'] + ' · ' + business in link.get_text(' ', strip=True), key
        ids.append(key)
    assert len(ids) == len(set(ids)), ('Repeated case within one section', ids)
    return ids


def audit():
    data = load('comparisons')
    cases, pages = data['cases'], data['pages']
    expected = set(load('collections')) | set(load('injectables'))
    assert len(expected) == 69
    expected.update(('events/cashmere-veil-facial', 'memberships/laser-hair-removal'))
    assert set(pages) == expected, expected.symmetric_difference(pages)
    cards = feedback()
    # A source portfolio can contain several different images. Each asset has
    # one record, even when multiple pages link to that record.
    seen = set()
    for key, case in cases.items():
        url = urlsplit(case['source'])
        assert url.scheme == 'https' and url.hostname in {
            'amormedspa.com', 'www.amormedspa.com', 'www.inklovers.com', 'realafters.com'
        }, key
        assert key in pages[case['route']]['cases'] and case['caption'].strip(), key
        image = ROOT / case['src']
        assert image.is_file() and image.stat().st_size and ROOT in image.resolve().parents, image
        digest = sha256(image.read_bytes()).digest()
        assert digest not in seen, ('Duplicate comparison asset', image.name)
        seen.add(digest)
    assert seen
    board = only(content('about/gallery'), '#before-after')
    assert Counter(photos(board, cases)) == Counter(cases.keys())
    slots, claimed = set(), set()
    links = 0
    for path, page in pages.items():
        section = only(content(path), '#results-reviews')
        assert section.get('data-comparison') == path and page['caption'] in section.get_text(strip=True), path
        pair = only(section, '.cp-pair')
        figures = pair.select('figure')
        assert [x.figcaption.get_text(strip=True) for x in figures] == ['Before', 'After'], path
        for stage, figure in zip(('before', 'after'), figures):
            gap = only(figure, '.shot-gap[data-shot]')
            shot = gap['data-shot']
            assert shot and shot not in slots and gap['id'] == 'shot-' + shot, (path, shot)
            assert page[stage] in gap.get_text(strip=True), (path, stage)
            slots.add(shot)
        assert photos(section, cases) == page['cases'], path
        siblings = [a['href'] for a in section.select('a[href$="#results-reviews"]')]
        assert siblings == [child + '/#results-reviews' for child in page['children']], path
        assert all(x != path and x in pages for x in page['children']), path
        items = [a for a in section.select('a[href]') if a['href'].startswith(LIBRARIES)]
        expected_feedback = page['feedback']
        assert [a['href'] for a in items] == [f['href'] for f in expected_feedback], path
        assert len(items) == len({a['href'] for a in items}), path
        for item, evidence in zip(items, expected_feedback):
            assert item.get_text(strip=True) == evidence['label'] and cards[item['href']][0] == evidence['type'], path
            claimed.add(item['href'])
            links += 1
    assert claimed == set(cards), set(cards) - claimed
    print(len(pages), 'routes,', len(slots), 'photo slots,', len(cases), 'distinct cases,', links, 'feedback links')


def local(route):
    # Serve the checked-in files in memory. Block all non-preview requests,
    # including weather services and the linked third-party review sites.
    url = route.request.url
    if url.startswith(ORIGIN):
        path = (ROOT / unquote(urlsplit(url).path).lstrip('/')).resolve()
        if path.is_dir():
            path /= 'index.html'
        if ROOT in path.parents and path.is_file():
            route.fulfill(path=path)
            return
    route.abort()


def exercise(p, width, path):
    p.set_viewport_size({'width': width, 'height': 880})
    p.goto(ORIGIN + path + '#find-reviews')
    box = p.locator('#find-reviews')
    links = box.locator('#rf-list a:visible')
    service = box.locator('[data-rf=service]')
    treatment = box.locator('[data-rf=treatment]')
    service.wait_for(state='visible')
    assert links.count() == 4
    box.locator('.rf-more').click()
    assert links.count() == 12 and box.evaluate('e => e.scrollWidth <= e.clientWidth + 1')
    box.locator('.rf-more').click()
    service.select_option('skin-care')
    assert links.count() == 1 and links.first.get_attribute('href').endswith('#home-routine')
    service.select_option('permanent-makeup')
    assert links.count() == 2
    box.locator('[data-rf=format]').select_option('studio-case')
    assert links.count() == 1 and links.first.get_attribute('href').endswith('#brow-restoration')
    box.locator('.rf-clear').click()
    assert links.count() == 4
    # Exercise a same-page jump with the target hidden by the original
    # library controls, then navigate to the opposite library.
    p.locator('#patient-library [data-voice-filter="First visits"]').click()
    for destination in (path, next(x for x in LIBRARIES if x != path)):
        review = destination == LIBRARIES[0]
        anchor = 'injectables' if review else 'lip-color'
        treatment.select_option('botox' if review else 'lip-blushing')
        assert links.count() == 1
        links.first.click()
        p.wait_for_url(ORIGIN + destination + '#' + anchor)
        p.locator('#patient-library #' + anchor).wait_for(state='visible')
    p.goto(ORIGIN + path + '?treatment=botox#find-reviews')
    service.wait_for(state='visible')
    assert links.count() == 1 and links.first.get_attribute('href') == LIBRARIES[0] + '#injectables'
    print(width, path, 'finder passed')


if __name__ == '__main__':
    audit()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        page = browser.new_page(reduced_motion='reduce', service_workers='block')
        page.set_default_timeout(4500)
        page.route('**/*', local)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        for size in (390, 1440):
            for library in LIBRARIES:
                exercise(page, size, library)
        browser.close()
        assert not errors, errors
