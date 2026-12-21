"""Run the legacy injectables links through Chromium on a loopback HTTP server.

Run python3 src/check-redirects.py with Playwright's Chromium, or set CHROMIUM.
No live network requests are permitted.
"""
import csv
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from urllib.parse import urljoin, urlsplit
from urllib.request import urlopen

from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PREVIEW = 'https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/'
PREFIX = urlsplit(PREVIEW).path
QUERY = '?utm_source=legacy%20link&ref=care%26pricing'
HASH = '#common-questions'


class Preview(SimpleHTTPRequestHandler):
    def do_GET(self):
        if not self.path.startswith(PREFIX):
            self.send_error(404)
            return
        self.path = '/' + self.path[len(PREFIX):]
        super().do_GET()

    def log_message(self, *args):
        pass


def metadata(html, route, target):
    soup = BeautifulSoup(html, 'html.parser')
    robots = soup.select_one('meta[name="robots"]')
    canonical = soup.select_one('link[rel="canonical"]')
    assert robots and 'noindex' in robots['content'].lower().replace(' ', '').split(','), route
    assert canonical and canonical['href'] == PREVIEW + target, route
    if route != target:
        # The meta refresh and visible link must still work without JavaScript.
        fallback = soup.select_one('meta[http-equiv="refresh"]')['content'].split('=', 1)[1]
        for href in [fallback, soup.select_one('body a')['href']]:
            assert urljoin(PREVIEW + route, href) == PREVIEW + target, (route, href)


def audit(server):
    origin = f'http://127.0.0.1:{server.server_port}'
    base = origin + PREFIX
    with (ROOT / 'src/redirects.csv').open(newline='') as manifest:
        redirects = list(csv.reader(manifest))[1:]
    assert len(redirects) == len(set(old for old, _ in redirects)) == 6, redirects
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        page = browser.new_page(reduced_motion='reduce')
        page.set_default_timeout(8000)
        page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
        for old, new in redirects:
            source = base + old + QUERY + HASH
            expected = base + new + QUERY + HASH
            with urlopen(source, timeout=5) as response:
                metadata(response.read(), old, new)
            page.goto(source, wait_until='commit')
            page.wait_for_url(expected, wait_until='domcontentloaded')
            assert page.url == expected, (source, expected, page.url)
            assert page.locator('main ' + HASH).count() == 1, (new, HASH)
            assert page.locator('main h1').count() == 1, new
            metadata(page.content(), new, new)
            print(old, '->', new)
        browser.close()
    print(f'{len(redirects)} redirects preserved the query and fragment. All sources and targets are noindex.')


if __name__ == '__main__':
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Preview, directory=ROOT)) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            audit(server)
        finally:
            server.shutdown()
            thread.join()
