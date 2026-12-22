"""Check direct parent links, separate menu toggles and sticky/touch navigation."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PARENTS = {
    'services': 'med-spa-services/', 'injectables': 'injectables/', 'skin': 'skin-care/',
    'pierce': 'piercings/', 'pmu': 'permanent-makeup/', 'reviews': 'about/reviews/',
    'shop': 'shop/', 'news': 'health-and-beauty-news/', 'training': 'training/', 'about': 'about/'
}
LABELS = dict(zip(PARENTS, [
    'Med Spa', 'Injectables', 'Skin Care', 'Piercings', 'Permanent Makeup',
    'Reviews & Results', 'Shop', 'News & Events', 'Training', 'About'
]))
errors = []


def hrefs(links):
    return set(links.evaluate_all("els=>els.map(a=>a.getAttribute('href'))"))


def check_markup(page):
    assert page.locator('nav [data-panel]').count() == len(PARENTS)
    assert page.locator('nav .pair').count() == len(PARENTS)
    assert page.locator('nav [data-panel]').evaluate_all('buttons=>buttons.map(b=>b.dataset.panel)') == list(PARENTS)
    assert not page.locator('nav a[href="events/"],nav a[href="contact/"]').count()
    assert page.locator('aside .contactlink[href="contact/"]').inner_text().strip() == 'Contact Us'
    assert page.locator('aside #contact-toggle').get_attribute('aria-controls') == 'contact-options'
    assert page.locator('#menu-news a[href="events/"]').count()
    assert page.locator('#menu-reviews .tile').count()
    assert page.locator('header .mega').count() == len(PARENTS)
    assert not page.locator('header .mega :is(.mt,[data-close],[title])').count()
    for name, path in PARENTS.items():
        title, toggle, panel = controls(page, name)
        assert title.count() == toggle.count() == panel.count() == 1, name
        assert title.get_attribute('href') == path and title.text_content().strip() == LABELS[name], name
        assert title.locator('svg').count() >= 1, (name, 'category icon')
        assert toggle.get_attribute('aria-controls') == 'menu-' + name, name
        assert toggle.get_attribute('aria-label') == LABELS[name] + ' submenu', name
        assert toggle.locator('svg').count() == 1, (name, 'chevron')
    assert not page.locator('#menu-services a[href^="injectables/"]').count()
    assert page.locator('#menu-injectables .inj-grid .tile img').count() == 3
    paths = hrefs(page.locator('#menu-injectables a[href^="injectables/"]'))
    assert {'injectables/neurotoxins/', 'injectables/neurotoxins/botox/',
            'injectables/neurotoxins/dysport/', 'injectables/dermal-fillers/juvederm/',
            'injectables/biostimulators/'} <= paths
    assert paths | {'injectables/'} == hrefs(page.locator('footer .inj-footer a'))


def check_cards(page):
    # Preserve sizes across menus even in an incomplete row or a long label.
    sizes, errors = page.evaluate("""()=>{
        const sizes=new Set(), errors=[], rect=e=>e.getBoundingClientRect()
        const middle=e=>rect(e).y+rect(e).height/2
        for (const menu of document.querySelectorAll('header .mega')) {
            menu.hidden=false
            for(const a of menu.querySelectorAll('a.tile')){
                const photo=a.querySelector('figure'), copy=a.querySelector('section')
                const button=a.querySelector('.card-action')
                sizes.add([a.offsetHeight,photo.offsetWidth,photo.offsetHeight,button.offsetHeight].join(','))
                const row=a.parentElement, perRow=innerWidth<=740?1:innerWidth>=1320?Math.min(3,row.children.length):2
                if(Math.abs(rect(a).width*perRow+14*(perRow-1)-rect(row).width)>1)errors.push('width '+a.getAttribute('href'))
                if(Math.abs(middle(photo)-middle(copy))>1 ||
                   [...copy.children].some(e=>Math.abs(rect(e).left-rect(copy).left)>1) ||
                   [a,button,copy,...copy.children].some(e=>e.scrollWidth>e.clientWidth+1 || e.scrollHeight>e.clientHeight+1))
                    errors.push(a.getAttribute('href'))
            }
            for(const action of menu.querySelectorAll('.section-actions a')){
                const group=action.closest('.group')
                const intro=group.querySelector('.row'), track=group.querySelector('.tiles')
                const stacked=innerWidth<=990, gap=rect(action).top-rect(intro).bottom
                const tileAction=track.querySelector('.card-action')
                if(!stacked && (Math.abs(rect(action).bottom-rect(tileAction).bottom)>1 || Math.abs(rect(action).height-rect(tileAction).height)>1))errors.push('action alignment '+action.textContent)
                if(group.querySelector('a[href]')!==action || Math.abs(rect(action).right-rect(intro).right)>1 || gap<10 || gap>15 ||
                   (stacked ? rect(track).top<rect(action).bottom : rect(track).left<rect(intro).right) ||
                   [...track.children].some(a=>Math.abs(rect(a).top-rect(track).top)>1) ||
                   getComputedStyle(action).backgroundColor!=='rgb(17, 17, 17)') errors.push(action.textContent)
            }
            menu.hidden=true
        }
        return [[...sizes],errors]
    }""")
    assert len(sizes)==1 and not errors,(page.viewport_size,sizes,errors)


def check_geometry(page, width, touch):
    marks = page.locator('nav button[data-panel] > svg').evaluate_all("""icons=>icons.map(icon=>{
        const style=getComputedStyle(icon)
        return [parseFloat(style.width),parseFloat(style.height),
                style.borderWidth,style.borderStyle,style.borderRadius]
    })""")
    assert len(marks) == len(PARENTS)
    for diameter, height, edge, line, radius in marks:
        assert (edge,line,radius) == ('1px','solid','50%'), (width,'circle border',marks)
        assert abs(diameter-height) < .05, (width,'round chevron',marks)
        assert (diameter==12 if touch else 9<=diameter<=10.5), (width,'diameter',marks)
    targets = page.locator('nav button[data-panel]').evaluate_all(
        'els=>els.map(b=>[b.offsetWidth,b.offsetHeight])')
    assert all(w >= (50 if touch else 23) and h >= (50 if touch else 40)
               for w,h in targets), (width, 'dropdown hit areas', targets)
    assert page.locator('nav').evaluate('n=>n.scrollWidth<=n.clientWidth+1'), (width, 'menu overflow')
    if not touch:
        assert page.locator('nav .pair').evaluate_all('''pairs=>{
            const rects=pairs.map(el=>el.getBoundingClientRect())
            return rects.every((r,i)=>r.left>=0 && r.right<=innerWidth &&
                Math.abs(r.y-rects[0].y)<1 && (!i || r.left>=rects[i-1].right-0.5))
        }'''), (width, 'horizontal links overlap or wrap')
    assert page.evaluate('()=>document.body.scrollWidth<=innerWidth+1'), (width,'page overflow')


def controls(page, name):
    pair = page.locator(f'nav .pair:has(> button[data-panel="{name}"])')
    return pair.locator(':scope > a'), pair.locator(':scope > button[data-panel]'), page.locator('#menu-' + name)


def follow(page, link, method):
    # The site uses directory links. Open their index locally without a web server.
    url = link.evaluate('a=>a.href')
    if url.startswith('file:') and url.endswith('/'):
        url += 'index.html'
        link.evaluate("a=>a.href+='index.html'")
    if method == 'tap':
        link.tap()
    elif method == 'keyboard':
        link.press('Enter')
    else:
        link.click()
    page.wait_for_url(url, wait_until='domcontentloaded')


def check_panel(page, name, touch, width):
    title, toggle, panel = controls(page, name)
    context = name, width
    before = page.url
    if touch:
        toggle.tap()
    else:
        title.hover()
        panel.wait_for(state='visible')
        toggle.click()  # Pin the hover-open panel rather than immediately closing it.
        if name=='injectables' and width==1120:
            controls(page,'skin')[0].hover()
            page.wait_for_timeout(240)
            assert panel.is_visible(), (context,'a crossed label displaced a pinned menu')
        page.mouse.move(width // 2, panel.bounding_box()['y'] + 36, steps=4)
    assert page.url == before and panel.is_visible(), (context, 'open without navigation')
    assert page.locator('.mega:visible').count() == 1 and toggle.get_attribute('aria-expanded') == 'true'
    box = panel.locator('.menu-scroll')
    dims = box.evaluate('b=>[b.scrollWidth-b.clientWidth,b.clientHeight,b.scrollHeight]')
    assert dims[0] <= 2 and dims[1] > 90, (context, 'scroll area', dims)
    assert panel.evaluate('m=>m.getBoundingClientRect().bottom<=innerHeight+2'), (context, 'bottom')
    panel.locator('.tile').first.click(trial=True)
    for group in panel.locator('.group').all():
        track=group.locator('.tiles')
        assert group.locator('.menu-pager').is_visible()==track.evaluate(
          "e=>e.scrollWidth>e.clientWidth+1"), (context,'unexpected paging controls')
    if name=='services' and dims[1]>170:
        group=panel.locator('.group').nth(1)
        track=group.locator('.tiles')
        pager=group.locator('.menu-pager')
        next_button=pager.locator('button').last
        prev_button=pager.locator('button').first
        assert prev_button.get_attribute('aria-disabled')=='true'
        next_button.tap() if touch else next_button.click()
        page.wait_for_function("()=>document.querySelector('#section-menu-services-2 .tiles').scrollLeft>0")
        page.wait_for_function("()=>document.querySelector('#section-menu-services-2 .menu-pager button').getAttribute('aria-disabled')==='false'")
        prev_button.tap() if touch else prev_button.click()
        page.wait_for_function("()=>document.querySelector('#section-menu-services-2 .tiles').scrollLeft<1")
        if not touch:
            track.locator('.tile').first.press('End')
            assert track.locator('.tile').last.evaluate("a=>document.activeElement===a && a.getBoundingClientRect().right<=a.parentElement.getBoundingClientRect().right+1")
            track.locator('.tile').last.press('Home')
        box.evaluate("e=>e.scrollTop=0")
        page.wait_for_timeout(65)
    more = panel.locator('[data-more]')
    if more.is_enabled():
        more.click()
        page.wait_for_timeout(65)
        assert box.evaluate('e=>e.scrollTop>0'), (context, 'scroll')
        panel.locator('[data-up]').click()
        page.wait_for_timeout(65)
        assert box.evaluate('e=>e.scrollTop<1'), (context, 'back to top')
    if touch:
        panel.locator('.rail [data-back]').tap()
        assert page.locator('nav').is_visible() and title.is_visible(), (context, 'back to menu')
    else:
        toggle.click()
        assert not panel.is_visible(), (context, 'toggle off')
        for target in (title, toggle):
            target.press('ArrowDown')
            assert box.locator('a[href]').first.evaluate('a=>document.activeElement===a'), (context, 'first link')
            page.keyboard.press('Escape')
            assert toggle.evaluate('b=>document.activeElement===b'), (context, 'restore focus')
            assert not panel.is_visible(), (context, 'escape')
    assert not panel.is_visible() and toggle.is_visible(), (context, 'closed')
    assert toggle.get_attribute('aria-expanded') == 'false' and page.url == before


def check_outside(page, touch):
    # At the top of the page, the backdrop covers the strip above the header.
    _, trigger, menu = controls(page, 'services')
    if touch:
        page.locator('#toggle').tap()
        trigger.tap()
    else:
        trigger.click()
    assert menu.is_visible()
    assert page.evaluate("()=>document.elementFromPoint(4,4)===document.getElementById('shade')")
    if touch:
        page.touchscreen.tap(4, 4)
    else:
        page.mouse.click(4, 4)
    assert not menu.is_visible() and not page.locator('#shade').is_visible()


with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    for width, height, touch in [(1331,1471,False), (1520,920,False), (1120,770,False), (390,844,True), (320,650,True), (844,390,True)]:
        p = browser.new_page(viewport=dict(width=width,height=height), has_touch=touch,
                             is_mobile=touch, reduced_motion='reduce')
        p.set_default_timeout(3300)
        p.route('https://**/*', lambda r:r.abort())
        p.on('pageerror', lambda e:errors.append((p.url,str(e))))
        p.goto((ROOT/'index.html').as_uri())
        check_markup(p)
        check_cards(p)
        check_outside(p, touch)
        for offset in (0, 2400):
            p.evaluate('y=>scrollTo({top:y,behavior:"instant"})', offset)
            p.wait_for_timeout(95)
            if touch:
                p.locator('#toggle').tap()
            check_geometry(p, width, touch)
            for name in PARENTS:
                check_panel(p, name, touch, width)
            if touch:
                controls(p, 'services')[1].tap()
                p.locator('#toggle').tap()
                assert not p.locator('.mega:visible,nav.open').count(), (width, 'close mobile navigation')
            print(width, offset, 'all ten disclosures passed', flush=True)

        # Follow every category label to its own actual page, then use that page's header.
        for name, path in PARENTS.items():
            title, _, panel = controls(p, name)
            if touch:
                p.locator('#toggle').tap()
            elif width == 1520:
                title.hover()
                panel.wait_for(state='visible')
            assert title.get_attribute('href') == path, name
            follow(p, title, 'tap' if touch else 'mouse' if width==1520 else 'keyboard')
            assert p.url == (ROOT/path/'index.html').as_uri(), (name,p.url)
            check_markup(p)
        if touch:
            p.locator('#toggle').tap()
        controls(p, 'services')[1].click()
        follow(p, p.locator('#menu-services .tile').first, 'tap' if touch else 'mouse')
        p.locator('#search').click()
        p.locator('dialog[open] [data-close]').click()
        assert not p.locator('dialog[open]').count()
        p.close()
        print(width, 'all ten direct links passed', flush=True)
    print('Runtime errors', errors)
    assert not errors
