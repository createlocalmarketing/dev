"""Exercise every consultation request and receipt over loopback with only dummy data."""
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit
import json, os, re
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "src/consultations.json").read_text())
TOPICS = DATA["topics"]


def check_links():
    count, booked, pages = 0, 0, 0
    for path in ROOT.rglob("index.html"):
        raw = path.read_text()
        if "<main" not in raw:
            continue
        soup = BeautifulSoup(raw, "lxml")
        key = path.parent.relative_to(ROOT).as_posix()
        assert not any(re.match("call about\\b", a.get_text(" ", strip=True), re.I)
                       for a in soup.main.select("a,button")), key
        links = soup.main.select("[data-consult]")
        if key in TOPICS:
            assert any(a["data-consult"] == key for a in links), key
            assert len(soup.select("#common-questions")) == 1, key
        if not links:
            continue
        pages += 1
        cfg = json.loads(soup.select_one("#consultation-config").string)
        assert set(cfg["topics"]) == {a["data-consult"] for a in links}, key
        for link in links:
            target = link["data-consult"]
            d = TOPICS[target]
            assert cfg["topics"][target]["receipt"] == d["receipt"]
            assert cfg["topics"][target]["studio"] == d["studio"]
            if link["href"].startswith("tel:"):
                assert link["href"] == "tel:+1" + DATA["studios"][d["studio"]]["phone"].replace("-", ""), (key, target, link)
            if "cr-book" in link.get("class", []):
                kind = "Training" if target.startswith("training") else "Treatment"
                assert link.get_text(" ", strip=True) == f"Free {kind} Consultations Book Now", key
                booked += 1
            count += 1
    print(pages, "pages,", count, "consultation actions including", booked, "two-line buttons")
    assert set(ROOT.rglob("consultation-confirmation.html")) == {ROOT / d["receipt"] for d in TOPICS.values()}
    for key, d in TOPICS.items():
        soup = BeautifulSoup((ROOT / d["receipt"]).read_text(), "lxml")
        assert "noindex" in soup.select_one('meta[name="robots"]')["content"]
        assert soup.base["href"] == "../" * (key.count("/") + 1)
        assert len(soup.select("h1")) == 1 and d["name"] in soup.h1.get_text()
        assert d["faq"] == key + "/#common-questions"
        assert soup.main.find("a", href=d["faq"])
        for field in ("bring", "know", "ask", "team"):
            assert d[field] in soup.main.get_text(), (key, field)
        for a in soup.main.select("a"):
            loc = urlsplit(a["href"])
            if loc.scheme == "https":
                assert a["target"] == "_blank" and set(a["rel"]) >= {"nofollow", "noopener", "noreferrer"}
            elif not loc.scheme:
                page = ROOT / loc.path / "index.html"
                assert page.exists(), (page, key)
                if loc.fragment:
                    assert f'id="{loc.fragment}"' in page.read_text(), (page, loc.fragment)
        assert len(soup.select(".cr-split > section")) == 2
        assert len(soup.select(".cr-friends .cr-card")) >= 5


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check_requests(base):
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
        p = browser.new_page(reduced_motion="reduce", timezone_id="Asia/Tokyo")
        p.set_default_timeout(5500)
        p.clock.set_fixed_time(datetime(2026, 12, 21, 20, tzinfo=timezone.utc))
        p.on("pageerror", lambda e: errors.append((p.url, str(e))))
        p.on("request", lambda r: errors.append(r.url) if r.method != "GET" or "visitor%40" in r.url or "555-0100" in r.url else None)
        p.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
        for i, (key, d) in enumerate(TOPICS.items()):
            ink = d["studio"] == "ink"
            office = DATA["studios"][d["studio"]]
            w = [390, 1440, 320, 880][i % 4]
            p.set_viewport_size(dict(width=w, height=880))
            p.goto(base + key + "/?consult=" + key, wait_until="domcontentloaded")
            popup = p.locator("#consult-popup[open]")
            popup.wait_for()
            assert d["name"] in p.inner_text("#cr-title") and office["name"] in p.text_content("#cr-studio"), key
            assert office["address"] in p.inner_text("#cr-where") and d.get("provider", "") in p.inner_text("#cr-title"), key
            assert popup.evaluate("el=>el.scrollWidth<=el.clientWidth+1"), (key, w)
            assert p.is_checked("#cr-consent") and not popup.locator("input[name]").count()
            assert popup.locator("input[required]").count() == 5
            assert p.is_disabled('[data-day="2026-12-20"]') and p.is_disabled('[data-day="2026-12-27"]'), key
            assert p.is_enabled('[data-day="2026-12-26"]') == ink, key
            assert p.is_enabled('[data-day="2026-12-24"]') == ink, key
            if i == 0:
                p.click("#cr-forward")
                assert p.is_disabled('[data-day="2027-01-01"]')
                p.click("#cr-back")
                p.keyboard.press("Escape")
                popup.wait_for(state="hidden")
                p.locator('main a[data-consult="' + key + '"]').first.click()
                p.uncheck("#cr-consent")
                assert p.is_visible("#cr-email-only")
                p.click('[data-day="2026-12-21"]')
                assert not p.locator('#cr-time option[value="780"]').count()
                assert p.locator('#cr-time option[value="810"]').count()
            p.click('[data-day="2026-12-22"]')
            hours = p.locator("#cr-time option").evaluate_all("els=>els.slice(1).map(o=>+o.value)")
            assert hours == list(range(600, 1020, 30)), key
            p.select_option("#cr-time", "660")
            assert not popup.locator("form").evaluate("f=>f.checkValidity()")
            p.click("#cr-sample")
            if i == 0:
                p.fill("#cr-phone", "999")
                p.click("#cr-submit")
                assert p.locator("#cr-phone").evaluate("v=>!v.validity.valid")
                p.click("#cr-sample")
            p.click("#cr-submit")
            p.wait_for_url(base + d["receipt"] + "#preview-2026-12-22-660", wait_until="domcontentloaded")
            assert d["name"] in p.inner_text("h1") and "11:00 am" in p.inner_text("#consult-preference"), key
            assert p.is_visible("#consult-receipt .cr-notice")
            assert p.locator("#consult-receipt [data-start]:visible").count() == (0 if ink else 2), key
            assert p.evaluate("document.documentElement.scrollWidth-innerWidth") <= 1, key
            assert not errors, errors
            if (i+1) % 20 == 0:
                print(i+1, "sample requests passed")
        p.clock.set_fixed_time(datetime(2027, 1, 5, 20, tzinfo=timezone.utc))
        p.goto(base + TOPICS["med-spa-services"]["receipt"], wait_until="domcontentloaded")
        assert p.is_visible("#offers-empty") and not p.locator("#consult-receipt [data-start]:visible").count()
        browser.close()
    assert not errors, errors
    print(len(TOPICS), "forms, time preferences, confirmation pages and offer date checks passed")


if __name__ == "__main__":
    os.chdir(ROOT)
    check_links()
    with ThreadingHTTPServer(("127.0.0.1", 0), Quiet) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            check_requests(f"http://127.0.0.1:{server.server_port}/")
        finally:
            server.shutdown()
