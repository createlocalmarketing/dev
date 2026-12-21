"""Exercise visit steps, comparison actions and preparation checklists locally.

Run python3 src/check-interactions.py with CHROMIUM set to an executable or
use Playwright's installed Chromium. Optional arguments are site directories.
"""
from collections import Counter
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
import os
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit, unquote

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
class LocalPage(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


# A new page can increase coverage. Deleting a component must not pass silently.
BASELINE = dict(visits=24, comparisons=34, actions=47, checklists=41, items=149, faq=117, search=98, categories=80, guides=368, readers=4)
INK, BLUSH = 'rgb(17, 17, 17)', 'rgb(242, 206, 202)'

EXERCISE = r"""() => {
  const errors = []
  function check(ok, message) { if (!ok) errors.push(message) }
  const all = (root,selector) => Array.from(root.querySelectorAll(selector))
  const visible = el => !!el?.getClientRects().length && getComputedStyle(el).visibility !== 'hidden'
  function fits(root) {
    const controls = all(root,'button,a.compare-link,.iv-rail,.visit-copy,.iv-label,.ac-tools,.ac-item')
    for (const el of [root,...controls].filter(visible)) {
      const box = el.getBoundingClientRect()
      check(box.left >= -1 && box.right <= innerWidth+1 && el.scrollWidth <= el.clientWidth+1,
            'overflow in '+el.className+' '+el.textContent.trim().slice(0,45))
    }
  }
  const visits = all(document,'main .options[data-visit]')
  const comparisons = all(document,'main :is(.service-comparison,.detail-comparison)')
  const checks = all(document,'main .amor-check')
  const ids = all(document,'[id]').map(el=>el.id)
  check(new Set(ids).size === ids.length, 'duplicate IDs')
  check(document.body.scrollWidth <= innerWidth+1, 'page overflow')
  for (const root of visits) {
    const cards = all(root,'.visit-copy > section')
    const pickers = all(root,'.iv-picker')
    const [back,next,mode] = ['.iv-back','.iv-next','.iv-mode'].map(s=>root.querySelector(s))
    const selected = i => cards.filter(visible).length === 1 && visible(cards[i]) &&
      pickers.every((b,j)=>b.getAttribute('aria-pressed') === String(i===j)) &&
      back.disabled === (i===0) && mode.getAttribute('aria-pressed') === 'false'
    const expanded = () => cards.every(visible) && !visible(next) && mode.getAttribute('aria-pressed')==='true'
    check(pickers.length === cards.length && cards.length>=2,'picker count')
    pickers.forEach((b,i)=>{
      check(b.getAttribute('aria-controls')===cards[i].id && b.querySelector('.iv-icon path,.iv-icon rect'),
            'picker label or icon '+i)
      b.click()
      check(selected(i),'picker '+i)
      fits(root.querySelector('.visit-stage'))
    })
    next.click()
    check(expanded(),'last step review')
    mode.click()
    check(selected(cards.length-1),'restore single step')
    back.click()
    check(selected(cards.length-2),'previous step')
    next.click()
    check(selected(cards.length-1),'next step')
    for (const [key,index] of [['Home',0],['ArrowRight',1],['ArrowLeft',0],['ArrowLeft',cards.length-1],['ArrowRight',0],['End',cards.length-1]]) {
      const current = pickers.find(b=>b.getAttribute('aria-pressed')==='true')
      current.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}))
      check(selected(index) && document.activeElement===pickers[index],'keyboard '+key)
    }
    mode.click()
    check(expanded(),'show all')
    fits(root.querySelector('.visit-stage'))
    mode.click()
    pickers[0].click()
  }
  for (const root of comparisons) {
    const rows = all(root,'tbody > tr')
    const filters = all(root,'.iv-filter')
    const mode = root.querySelector('.iv-view')
    const selected = i => rows.every((r,j)=>visible(r)===(i===j)) &&
      filters.every((f,j)=>f.getAttribute('aria-pressed')===String(i===j))
    check(filters.length === rows.length && rows.length>=2,'comparison controls')
    check(mode.getAttribute('aria-expanded')==='true' && rows.every(visible),'initial comparison')
    mode.click()
    check(selected(0) && mode.getAttribute('aria-expanded')==='false','focus first row')
    for (let i=1;i<filters.length;i++) {
      filters[i].click()
      check(filters[i].getAttribute('aria-controls')===rows[i].id && selected(i),'row switch '+i)
      fits(root)
    }
    mode.click()
    check(rows.every(visible) && !filters.some(visible),'restore all rows')
    fits(root)
    if (root.matches('.service-comparison')) {
      check(root.querySelectorAll('.compare-actions > a.compare-link').length>=2,'missing actions')
      check(!root.querySelector('a.under'),'old action style')
    }
  }
  let items = 0
  check(checks.length===document.querySelectorAll('main ol').length,'unmapped checklist')
  for (const root of checks) {
    const boxes = all(root,'input[type=checkbox]')
    const controls = all(root,'.ac-control')
    const reset = controls.at(-1)
    const status = root.querySelector('.ac-status')
    const details = all(root,'.ac-details')
    if (details.length) {
      check(details.filter(visible).length===1,'starting step')
      controls[0].click()
      check(details.every(visible) && details.every(el=>el.querySelector('.ac-description')?.textContent.trim()),'missing step description')
    }
    check(boxes.length===root.querySelectorAll('li').length && boxes.every(visible),'missing checkboxes')
    items+=boxes.length
    fits(root)
    boxes.forEach((box,i)=>{
      box.click()
      check(status.textContent.startsWith((i+1)+' of '+boxes.length),'progress '+i)
    })
    reset.click()
    check(reset.disabled && !boxes.some(b=>b.checked) && status.textContent.startsWith('0 of '),'reset')
  }
  check(all(document,'.safety-copy').every(visible),'clinical notice hidden')
  const tools = all(document,'.iv-faq-tools')
  for (const bar of tools) {
    const answers = all(bar.parentElement,':scope > details')
    const toggle = all(bar,'button').at(-1)
    const input = bar.querySelector('input')
    if (input) {
      input.value='zzznomatch'
      input.dispatchEvent(new Event('input'))
      check(toggle.disabled && !answers.some(visible),'FAQ no results')
      input.value=answers[0].querySelector('summary').innerText
      input.dispatchEvent(new Event('input'))
      check(visible(answers[0]),'FAQ match')
      bar.querySelector('button').click()
      check(answers.every(visible) && !input.value,'FAQ reset')
    }
    toggle.click()
    check(answers.every(d=>d.open),'open answers')
    toggle.click()
    check(answers.every(d=>!d.open),'close answers')
    fits(bar)
  }
  const tabs = all(document,'main .explorer .choose a')
  let guides = 0
  for (const tab of tabs) {
    tab.click()
    const panel = document.getElementById(tab.getAttribute('aria-controls'))
    check(tab.querySelector('svg') && visible(panel),'category icon or panel')
    for (const link of all(panel,'td a.under')) {
      guides++
      check(visible(link) && link.querySelector('svg') && link.offsetHeight>=44 &&
            link.scrollWidth<=link.clientWidth+1 && getComputedStyle(link).backgroundColor==='rgb(242, 206, 202)',
            'city visit guide action '+link.innerText)
    }
  }
  const readers = all(document,'.reader-panel .iv-view')
  for (const toggle of readers) {
    const rows = all(toggle.closest('.reader-panel'),'tbody tr')
    toggle.click()
    check(rows.filter(visible).length===1,'focus editorial table')
    toggle.click()
    check(rows.length>=2 && rows.every(visible),'restore editorial table')
  }
  const actions = all(document,'main a.compare-link')
  check(actions.every(a=>visible(a) && a.querySelector('svg') && a.offsetHeight>=44 &&
    getComputedStyle(a).textDecorationLine==='none' && getComputedStyle(a,'::after').borderRightWidth==='2px'),
    'missing comparison label, button or icon')
  return {errors, counts:{visits:visits.length,comparisons:comparisons.length,actions:actions.length,
                          checklists:checks.length,items,faq:tools.length,search:all(document,'.iv-find input').length,
                          categories:tabs.length,guides,readers:readers.length}}
}"""


def test_actions(page):
    """Use the browser's own pointer and keyboard focus states for every CTA."""
    links = page.locator('main a.compare-link')
    page.mouse.move(1, 1)
    page.keyboard.press('Tab')
    for link in links.all():
        destination = urlsplit(link.evaluate('e=>e.href'))
        if destination.netloc == urlsplit(page.url).netloc:
            path = (ROOT / unquote(destination.path).lstrip('/')).resolve()
            assert path.is_relative_to(ROOT) and (path/'index.html' if path.is_dir() else path).is_file(), path
        else:
            assert destination.scheme=='https' and destination.hostname, destination
            assert link.get_attribute('target')=='_blank' and {'nofollow','noopener','noreferrer'} <= set(link.get_attribute('rel').split()), destination
        color = 'e=>getComputedStyle(e).backgroundColor'
        assert link.evaluate(color)==INK, ('initial color', destination)
        link.focus()
        assert link.evaluate("e=>e.matches(':focus-visible')") and link.evaluate(color)==BLUSH, ('focus', destination)
        link.evaluate('e=>e.blur()')
        link.hover()
        assert link.evaluate(color)==BLUSH, ('hover', destination)
        page.mouse.move(1, 1)


def run(base):
    counts = Counter()
    failures = []
    files = [ROOT / name.strip('/') / 'index.html' for name in sys.argv[1:]] or sorted(ROOT.rglob('index.html'))
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        page = browser.new_page(reduced_motion='reduce')
        page.route(re.compile('^https?://'), lambda route:
                   route.continue_() if route.request.url.startswith(base) else route.abort())
        page.on('pageerror', lambda e: failures.append((page.url,str(e))))
        page.set_default_timeout(4000)
        for file in files:
            if 'http-equiv="refresh"' in file.read_text():
                continue
            path = str(file.relative_to(ROOT))
            url = base + path.removesuffix('index.html')
            try:
                page.goto(url, wait_until='domcontentloaded')
                for width in (320,768,1440):
                    page.set_viewport_size(dict(width=width,height=920))
                    result = page.evaluate(EXERCISE)
                    for issue in set(result['errors']):
                        failures.append((path,width,issue))
                counts.update(result['counts'])
                counts['pages']+=1
                test_actions(page)
                for step in page.locator('.visit-copy > section:nth-of-type(2), #visit-step-2, #guide-step-2').all():
                    target = step.get_attribute('id')
                    page.goto(url+'#'+target,wait_until='domcontentloaded')
                    page.wait_for_function("""id=>{
                      const row=document.getElementById(id)
                      return !!row?.offsetHeight && !row.querySelector('.ac-details[hidden]')
                    }""",arg=target)
                    counts['deep links']+=1
            except Exception as e:
                failures.append((path,str(e)[:450]))
        browser.close()
    if not sys.argv[1:]:
        for key, minimum in BASELINE.items():
            if counts[key] < minimum:
                failures.append(('coverage', key, counts[key], minimum))
    print(dict(counts), 'Errors', len(failures))
    if failures:
        print(*failures[:30],sep='\n')
        raise SystemExit(1)


if __name__=='__main__':
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(LocalPage, directory=ROOT)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            run(f'http://127.0.0.1:{server.server_port}/')
        finally:
            server.shutdown()
