"""Check the interior banner carousels in Chromium. No external requests.

Run python3 src/check-inside.py to scan all interior carousels. To check a subset,
append the corresponding paths, e.g. skin-care/ injectables/neurotoxins/.
CHROMIUM selects a local executable. Use Playwright's default otherwise.
"""
from collections import Counter
import os
from pathlib import Path
import re
import sys

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
SIZES = (320, 390, 768, 1080, 1440, 1920)
REGION = ".showcase.inside-banners"

# Use the resolved href. Every page uses a <base> element, so a bare #fragment
# can have the right ID and still navigate back to the home page.
CHECK = r"""region => {
  const issues = []
  function test(condition, ...message) {
    if (!condition) issues.push(message.join(' '))
  }
  const all = selector => Array.from(region.querySelectorAll(selector))
  const current = () => region.querySelector('.slide:not([hidden])')
  const pagePath = url => url.pathname.replace(/index\.html$/, '')
  const header = document.querySelector('h1')
  const slides = all('.banner-stage .slide')
  const dots = all('[data-dot]')
  const activeDots = dots.filter(button => !button.hidden)
  const destinations = new Set()
  const titles = new Set()
  const opening = current()
  const featured = slides.find(slide => slide.dataset.featureMonth === '2026-12')
  if (featured) test(opening === featured, 'Scheduled offer did not open first')
  const visible = element => !!element?.getClientRects().length &&
        getComputedStyle(element).visibility === 'visible'
  const measurements = []
  test(document.querySelectorAll('h1').length === 1 && !header?.closest('.slide'),
       'Keep one page H1 outside the rotating slides')
  test(slides.length === 6 && dots.length === 6, 'slide/control count', slides.length, dots.length)
  test(activeDots.length >= 5, 'Missing regular slides')
  test(region.querySelector('[data-rotation]')?.classList.contains('paused'),
       'Reduced motion failed to pause autoplay')
  for (const slide of slides) {
    const key = slide.id
    const title = slide.querySelector('h2,h3')?.textContent.trim()
    const link = slide.querySelector('a.outline')
    const booking = slide.querySelector('a.btn')
    test(key && dots.filter(dot => dot.getAttribute('aria-controls') === key).length === 1,
         key, 'Missing or repeated slide control')
    test(title && !titles.has(title), key, 'Missing or repeated slide title')
    titles.add(title)
    test(link?.textContent.trim() && booking?.textContent.trim() &&
         link.getAttribute('href') && booking.getAttribute('href') && link.href !== booking.href,
         key, 'Missing or identical calls to action')
    if (!link?.href) continue
    const url = new URL(link.href)
    const id = decodeURIComponent(url.hash.slice(1))
    const section = document.getElementById(id)
    test(url.origin === location.origin && pagePath(url) === pagePath(location) &&
         section && !region.contains(section) && section.closest('main'),
         key, 'Explore button misses its section', link.getAttribute('href'))
    test(!destinations.has(id), key, 'Repeated section', id)
    destinations.add(id)
  }
  for (const dot of activeDots) {
    const id = dot.getAttribute('aria-controls')
    dot.click()
    const slide = current()
    test(slide?.id === id && dot.getAttribute('aria-current') === 'true' &&
         all('.slide:not([hidden])').length === 1 && all('[data-dot][aria-current=true]').length === 1,
         id, 'Incorrect selection')
    if (!slide) continue
    test(header === document.querySelector('h1') && visible(header), id, 'Unstable page H1')
    const rect = slide.getBoundingClientRect()
    const image = slide.querySelector('img,.shot-gap,video')
    const media = image?.getBoundingClientRect()
    test(visible(slide) && rect.width > 0 && rect.height > 0, id, 'Empty banner')
    test(visible(image) && media.width > 0 && media.height > 0, id, 'Missing visual')
    if (image && getComputedStyle(image).zIndex < 0) {
      issues.push(id + ' Visual hidden behind slide background')
    }
    test(slide.scrollWidth <= slide.clientWidth + 2 && document.body.scrollWidth <= innerWidth + 2,
         id, 'Horizontal overflow')
    const reference = measurements[0]
    if (reference) {
      test(Math.abs(rect.height - reference.height) < 1 && Math.abs(rect.width - reference.width) < 1,
           id, 'Inconsistent banner size')
    }
    measurements.push(rect)
    const first = slide.querySelector('a.outline')
    const second = slide.querySelector('a.btn')
    if (!first || !second) continue
    const a = first.getBoundingClientRect(), b = second.getBoundingClientRect()
    test(visible(first) && visible(second) && a.width > 0 && Math.abs(a.width - b.width) < 2 &&
         Math.abs(a.height - b.height) < 2, id, 'Unequal or invisible actions')
    test([first,second].every(button => button.scrollWidth <= button.clientWidth + 2),
         id, 'Action text overflow')
    test(getComputedStyle(first).backgroundColor !== 'rgb(242, 206, 202)' &&
         getComputedStyle(second).backgroundColor === 'rgb(242, 206, 202)',
         id, 'Expected outline and pink actions')
    if (media) {
      test([a,b].every(r => media.bottom <= r.top + 2 || media.right <= r.left + 2 ||
                            media.left >= r.right - 2 || media.top >= r.bottom - 2),
           id, 'Photo overlaps action')
    }
  }
  region.querySelector('[data-next]')?.click()
  test(current()?.id === activeDots[0]?.getAttribute('aria-controls'), 'Next did not wrap')
  region.querySelector('[data-previous]')?.click()
  test(current()?.id === activeDots.at(-1)?.getAttribute('aria-controls'), 'Previous did not wrap')
  region.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowRight', bubbles: true}))
  test(current()?.id === activeDots[0]?.getAttribute('aria-controls'), 'Arrow key did not advance')
  dots.find(dot => dot.getAttribute('aria-controls') === opening?.id)?.click()
  return {issues, count: activeDots.length}
}"""


def audit(files):
    errors = []
    stats = Counter()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        page = browser.new_page(reduced_motion='reduce', timezone_id='America/Denver')
        page.route('https://**/*', lambda route: route.abort())
        page.route('http://**/*', lambda route: route.abort())
        page.on('pageerror', lambda exc: errors.append((page.url, 'script', str(exc))))
        page.set_default_timeout(5000)
        # Reproduce the scheduled December campaign independently of the host date.
        page.clock.set_fixed_time('2026-12-20T17:00:00Z')
        for path in files:
            route = path.relative_to(ROOT)
            page.goto(path.as_uri(), wait_until='domcontentloaded')
            page.add_style_tag(content='*{transition:none!important;animation:none!important}')
            page.mouse.move(0, 0)
            region = page.locator(REGION)
            if region.count() != 1:
                errors.append((str(route), 'Expected one interior carousel'))
                continue
            for width in SIZES:
                page.set_viewport_size({'width': width, 'height': 920})
                report = region.evaluate(CHECK)
                errors.extend((str(route), width, issue) for issue in report['issues'])
                stats['slides checked across widths'] += report['count']
            stats['pages'] += 1
            # Rollovers need a real pointer. Use examples with contrasting text lengths.
            if path.parent.name == 'skin-care' or path.parent.name.startswith('botox'):
                for dot in region.locator('[data-dot]:not([hidden])').all():
                    dot.evaluate('dot => dot.click()')
                    for role, color in [('outline', 'rgb(242, 206, 202)'), ('btn', 'rgb(17, 17, 17)')]:
                        action = region.locator('.slide:not([hidden]) a.' + role)
                        if action.count() != 1:
                            continue  # The per-slide structural check already reports it.
                        action.hover()
                        if action.evaluate('a => getComputedStyle(a).backgroundColor') != color:
                            errors.append((str(route), 'Incorrect hover', role))
                        stats['rollovers'] += 1
                        page.mouse.move(0, 0)
        # A controlled clock lets us test both intervals without sleeping 16s.
        example = next((f for f in files if f.parent.name == 'skin-care'), files[0])
        if not errors:
            motion = browser.new_page(reduced_motion='no-preference', timezone_id='America/Denver')
            motion.route('https://**/*', lambda route: route.abort())
            motion.route('http://**/*', lambda route: route.abort())
            motion.clock.install(time='2026-12-20T17:00:00Z')
            motion.clock.pause_at('2026-12-20T17:00:02Z')
            motion.goto(example.as_uri(),wait_until='domcontentloaded')
            region = motion.locator(REGION)
            active = region.locator('.slide:not([hidden])')
            sequence = region.locator('[data-dot]:not([hidden])').evaluate_all(
                "dots => dots.map(dot => dot.getAttribute('aria-controls'))")
            for elapsed, wanted in ((9999, 0), (1, 1), (5999, 1), (1, 2)):
                motion.clock.run_for(elapsed)
                if active.get_attribute('id') != sequence[wanted]:
                    errors.append((str(example.relative_to(ROOT)), 'Unexpected autoplay interval', elapsed, wanted))
                stats['timing'] += 1
            motion.goto(example.as_uri() + '#' + sequence[-1], wait_until='domcontentloaded')
            motion.clock.run_for(11000)
            if active.get_attribute('id') != sequence[-1]:
                errors.append((str(example.relative_to(ROOT)), 'Direct slide link was lost'))
        browser.close()
    print(dict(stats), len(errors), 'errors')
    for error in errors[:25]:
        print(*error)
    if errors:
        raise SystemExit(1)


def interior(path):
    if str(path.relative_to(ROOT)) in ('index.html', 'privacy-policy/index.html', 'terms-of-service/index.html'):
        return False
    return not re.search(r"""<meta\s+http-equiv=["']refresh["']""", path.read_text(), re.I)


if __name__ == '__main__':
    targets = [ROOT / path / 'index.html' for path in sys.argv[1:]] or [
        file for file in sorted(ROOT.rglob('index.html')) if interior(file)
    ]
    if not targets:
        raise SystemExit('No interior carousels found')
    audit(targets)
