"""Check banner shortcuts, focus, contact options, menu fragments and studio identity."""
import json
import os
from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
HOME = (ROOT / 'index.html').as_uri()
INK = 'https://www.inklovers.com/#ink-lovers'
ROSTER = ['amber-foster', 'brooklyn-callahan', 'monica-kirby',
          'addison-robinson', 'ashley-curran', 'carolyn-hansen']

def read(file):
    return BeautifulSoup(file.read_text(), 'lxml')

def audit():
    banners = costs = 0
    for file in sorted(ROOT.rglob('index.html')):
        html = read(file)
        if not html.select_one('main .showcase'):
            continue
        banners += 1
        links = html.select('main .topic-shortcuts .topic-links > a')
        prices = html.select('main .topic-quick a[href*="#member-pricing"]')
        costs += len(prices)
        assert len(links) == 5, file
        assert len({a.svg['data-topic'] for a in links}) == 5, file
        for link in links + prices:
            path, anchor = link['href'].split('#')
            assert ROOT / path / 'index.html' == file and html.main.find(id=anchor), (file, anchor)
            assert len(link.select('svg.shortcut-icon[aria-hidden=true] path')) == 1, file
            assert link.get_text(strip=True), file
        if file.parent.name in ROSTER:
            nodes = json.loads(html.select_one('script[type="application/ld+json"]').string)['@graph']
            person = next(n['mainEntity'] for n in nodes if n['@type']=='ProfilePage')
            assert person['worksFor']['@id'] == INK and any(n['@id']==INK for n in nodes), file
            assert html.select_one('main .slide img') and html.select_one('main a[href="tel:+14352503151"]'), file
    assert banners >= 124 and costs >= 69
    print(banners, 'banners,', 5*banners, 'links,', costs, 'cost shortcuts')

def controls(p, width):
    p.set_viewport_size({'width':width,'height':920})
    p.goto(HOME)
    p.locator('.topic-shortcuts').evaluate('e=>e.scrollIntoView({block:"center"})')
    p.wait_for_timeout(120)
    visible = p.locator('[data-dot]:visible').last
    visible.click()
    assert visible.evaluate("""d=>{const s=getComputedStyle(d)
      return d.getAttribute('aria-current')==='true' && s.backgroundColor==='rgba(0, 0, 0, 0)'
        && !parseFloat(s.borderRadius) && s.boxShadow==='none'}""")
    p.keyboard.press('Shift+Tab')
    assert p.evaluate("""()=>document.activeElement.matches('[data-dot]:focus-visible')
        && parseFloat(getComputedStyle(document.activeElement,'::after').height)>=2""")
    links=p.locator('.topic-shortcuts a')
    assert links.evaluate_all("""els=>els.length===5&&els.every(a=>{
        const s=getComputedStyle(a)
        return parseInt(s.borderWidth)>=1&&s.borderStyle==='solid'&&a.querySelector('svg').clientWidth>=20&&
        a.scrollWidth<=a.clientWidth+1&&a.clientHeight>=44})""")
    links.nth(1).hover()
    assert links.nth(1).evaluate("a=>getComputedStyle(a).backgroundColor==='rgb(242, 206, 202)'")
    p.mouse.move(1,1)
    for menu,group in [('about',3),('reviews',1),('news',1)]:
        p.goto(HOME+f'?menu={menu}&group={group}')
        p.wait_for_timeout(160)
        assert p.locator(f'#menu-{menu} .menu-scroll').evaluate("""(b,n)=>{
            const a=b.querySelectorAll('.group h3')[n-1].getBoundingClientRect()
            return a.y>=b.getBoundingClientRect().y && a.bottom<=b.getBoundingClientRect().bottom}""",group), (width,menu,group)
    p.goto(HOME+'?contact-check=1')
    assert p.locator('nav .contactlink, nav #contact-toggle').count()==0
    assert p.locator('aside .contactlink').get_attribute('href')=='contact/'
    trigger=p.locator('aside #contact-toggle')
    assert trigger.is_visible()
    trigger.focus()
    trigger.press('Enter')
    panel=p.locator('#contact-options')
    assert panel.is_visible() and panel.locator('a[href^="tel:"]').count()==2
    assert panel.locator('a[href="contact/"]').count()==1
    assert panel.locator('a[href*="/maps/place/"][target="_blank"][rel~="nofollow"]').count()==2
    assert panel.locator('a[href="book/"]').count()==1
    assert panel.locator('[data-contact-hours]').count()==0
    assert panel.evaluate("p=>p.getBoundingClientRect().left>=0 && p.getBoundingClientRect().bottom<=innerHeight")
    trigger.press('Escape')
    assert not panel.is_visible() and trigger.evaluate('el=>el===document.activeElement')
    trigger.press('ArrowDown')
    assert panel.locator('a').first.evaluate('a=>a===document.activeElement')
    p.keyboard.press('Escape')
    assert trigger.evaluate('a=>a===document.activeElement') and not panel.is_visible()
    p.locator('aside .contactlink').hover()
    panel.wait_for(state='visible',timeout=1500)
    p.mouse.move(2,2)
    panel.wait_for(state='hidden',timeout=1500)
    p.evaluate('window.scrollBy(0,640)')
    p.wait_for_timeout(300)
    assert p.locator('.call-sticky[href="tel:+14352186340"]').is_visible()
    print('Desktop or mobile checks passed',width)

if __name__ == '__main__':
    audit()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        page=browser.new_page(reduced_motion='reduce')
        page.route('https://**/*',lambda route:route.abort())
        for width in [1440,390,320]:
            controls(page,width)
        browser.close()
