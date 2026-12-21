"""Exercise each category on desktop and touch screens, including the sticky bar."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os
root=Path(__file__).resolve().parents[1]
errors=[]
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
 for width,height,touch in [(1520,920,False),(1120,770,False),(390,844,True),(320,650,True),(844,390,True)]:
  p=b.new_page(viewport=dict(width=width,height=height),has_touch=touch,is_mobile=touch,reduced_motion='reduce')
  p.set_default_timeout(2600)
  p.route('https://**/*',lambda r:r.abort())
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto((root/'index.html').as_uri())
  names=p.eval_on_selector_all('[data-panel]','buttons=>buttons.map(b=>b.dataset.panel)')
  assert len(names)==9 and "injectables" in names
  injectables = p.locator('#menu-injectables')
  assert not p.locator('#menu-services a[href^="injectables/"]').count()
  assert injectables.locator('.inj-grid .tile img').count()==3
  paths=set(injectables.locator('a[href^="injectables/"]').evaluate_all("els=>els.map(a=>a.getAttribute('href'))"))
  assert {'injectables/', 'injectables/neurotoxins/', 'injectables/neurotoxins/botox/',
          'injectables/neurotoxins/dysport/', 'injectables/dermal-fillers/juvederm/',
          'injectables/biostimulators/'} <= paths
  assert paths==set(p.locator('footer .inj-footer a').evaluate_all("els=>els.map(a=>a.getAttribute('href'))"))
  for offset in [0,2400]:
   p.evaluate('y=>scrollTo({top:y,behavior:"instant"})',offset);p.wait_for_timeout(95)
   if touch:
    p.locator('#toggle').tap()
    assert p.locator('nav').evaluate('n=>n.scrollWidth<=n.clientWidth+1')
   for name in names:
    bt=p.locator('[data-panel="'+name+'"]');menu=p.locator('#menu-'+name)
    if touch:bt.tap()
    else:
     bt.hover();p.wait_for_timeout(330)
     assert menu.is_visible(),(name,width,'hover')
     bt.click()
     p.mouse.move(width//2,menu.bounding_box()['y']+36,steps=4)
    assert menu.is_visible() and p.locator('.mega:visible').count()==1,(name,width,'open')
    assert bt.get_attribute('aria-expanded')=='true'
    box=menu.locator('.menu-scroll')
    dims=box.evaluate('b=>[b.scrollWidth-b.clientWidth,b.clientHeight,b.scrollHeight]')
    assert dims[0]<=2 and dims[1]>90,(name,width,dims)
    assert menu.evaluate('m=>m.getBoundingClientRect().bottom<=innerHeight+2'),(name,width,'bottom')
    target=menu.locator('.tile').first
    target.click(trial=True)
    nxt=menu.locator('[data-more]')
    if nxt.is_enabled():
     nxt.click();p.wait_for_timeout(50)
     assert box.evaluate('e=>e.scrollTop>0'),(name,width,'scroll')
     menu.locator('[data-up]').click()
     p.wait_for_timeout(60)
     assert box.evaluate('e=>e.scrollTop<1'),(name,width,'back')
    if touch:menu.locator('[data-close]').tap()
    else:
     p.keyboard.press('Escape')
     bt.press('ArrowDown')
     assert menu.locator('.mt a').evaluate('a=>document.activeElement===a')
     p.keyboard.press('Escape')
    assert not menu.is_visible() and bt.is_visible(),(name,width,'close')
   if touch:p.locator('#toggle').tap()
   print(width,offset,'all nine categories passed',flush=True)
  if touch:p.locator('#toggle').tap()
  p.locator('[data-panel=services]').click()
  link=p.locator('#menu-services .tile').first
  url=link.evaluate('a=>a.href')
  if url.startswith('file:') and url.endswith('/'):
   link.evaluate("a=>a.href+='index.html'")
  link.click();p.wait_for_url(url+'*')

  p.locator('#search').click();p.locator('dialog[open] [data-close]').click()
  assert not p.locator('dialog[open]').count()
  p.close()
 print('Runtime errors',errors)
 assert not errors
