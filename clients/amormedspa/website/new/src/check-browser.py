"""Render every preview page locally. Use a Playwright-installed Chromium or pass CHROMIUM."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
errors=[]
def verify(ok,*context):
 if not ok:errors.append(context)
with sync_playwright() as w:
 browser=w.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
 p=browser.new_page(reduced_motion="reduce")
 p.route('https://**/*',lambda r:r.abort())
 p.on('pageerror',lambda e:errors.append((p.url,str(e))))
 # Compare against the Mary Love page using the same viewport and font environment.
 layout = {}
 for page in ('index.html', 'about/team/mary-love/index.html'):
  p.goto((root/page).as_uri())
  for width in (320,375,390,530,531,740,741,844,1001,1101,1440,1920):
   p.set_viewport_size(dict(width=width,height=920))
   p.wait_for_timeout(60)
   result=p.evaluate("""async()=>{
    const el=s=>document.querySelector(s)
    const box=e=>e.getBoundingClientRect()
    const logo=el('.brand'), label=el('.studio-name'), tag=label.firstElementChild
    await logo.querySelector('img').decode()
    const pink=getComputedStyle(tag).backgroundColor
    const items=['.mast','.brand','.studio-name','header','.banner-stage','.topic-shortcuts']
    const metrics=items.map(s=>[el(s).offsetWidth,el(s).offsetHeight])
    const typo=['small','h2','.subtitle','p:not(.subtitle)','.actions .outline','.actions .btn'].map(s=>{
     const style=getComputedStyle(el('.slide:not([hidden]) '+s))
     return [style.font,style.letterSpacing,style.color,style.backgroundColor]
    })
    const correct=box(label).top>box(logo).bottom && box(label).bottom<box(el('header')).top &&
      Math.abs(box(logo).left+box(logo).width/2-innerWidth/2)<1 &&
      getComputedStyle(logo.querySelector('img')).filter==='brightness(0)' &&
      pink==='rgb(242, 206, 202)' && getComputedStyle(tag).borderRadius==='5px' &&
      el('.showcase .subtitle') && getComputedStyle(el('.showcase .subtitle')).fontStyle==='italic'
    return [correct,metrics,typo]
   }""")
   verify(result[0],page,width,'Brand placement, label or subtitle')
   if page=='index.html':
    layout[width]=result[1:]
    verify(p.locator('h1.studio-name').count()==1 and not p.locator('.home-page-title').count(),'Homepage heading')
   else:
    verify(result[1:]==layout[width],page,width,'Shared header or banner mismatch',layout[width],result[1:])
 print('Checked the homepage and Mary Love page at',len(layout),'widths')
 p.goto((root/'index.html').as_uri())
 for size in (320,375,390,700,960,1001,1060,1130,1250,1271,1381,1450,1930):
  p.set_viewport_size({'width':size,'height':890})
  for y in (0,1550,0):
   p.evaluate('n=>scrollTo({top:n,behavior:"instant"})',y);p.wait_for_timeout(90)
   a=p.evaluate("""()=>[document.body.scrollWidth,document.querySelectorAll('.brand').length,!!document.querySelector('.bar>.brand'),document.querySelector('.brand').getBoundingClientRect().width]""")
   verify(a[0]<=size+1 and a[1]==1 and a[2]==bool(y>0) and a[3]>10,size,y,a)
 p.set_viewport_size({'width':1560,'height':980})
 p.evaluate('''async()=>{const prev=window.fetch;window.fetch=async()=>({ok:true,json:async()=>({properties:{temperature:{value:7},timestamp:new Date().toISOString(),textDescription:'Clear'}})});await localWeather();window.fetch=prev}''')
 verify(p.locator('#weather svg').is_visible() and '45°F' in p.locator('#weather').inner_text(),'Weather update')
 for i in range(6):
  p.locator('[data-person]').nth(i).click()
  verify(p.locator('.profile:visible .portrait').evaluate("e=>e.offsetWidth===78 && e.offsetHeight===92 && getComputedStyle(e).overflow==='hidden'"),'Portrait',i)

 p.locator('[data-panel=services]').click()
 verify(p.locator('#menu-services').is_visible(),'Menu')
 p.wait_for_timeout(300)
 verify(p.locator('#menu-services').is_visible(),'Menu stays open')
 verify(p.evaluate("""async()=>{for(const i of document.querySelectorAll('.mega img')){i.loading='eager';await i.decode()}return true}"""),'Menu photos')
 p.keyboard.press('Escape')
 p.locator('aside a[href="account/"]').click()
 verify(p.locator('#member [data-choice]').count()==5 and p.locator('#member').is_visible(),'Account preview')
 p.keyboard.press('Escape')
 # Check all three account affordances, including hidden mobile navigation.
 lock=p.locator('aside .account-link path').get_attribute('d')
 for host in ('document.documentElement.dataset.accountStatus="signed-in"','document.body.classList.add("logged-in")'):
  for signed in (True,False):
   p.evaluate(host if signed else 'delete document.documentElement.dataset.accountStatus;document.body.classList.remove("logged-in")')
   state=p.locator('.account-link').evaluate_all("els=>els.map(e=>[e.textContent.trim(),e.querySelector('path').getAttribute('d'),e.getAttribute('aria-haspopup')])")
   verify(len(state)==3 and all(name==('My Account' if signed else 'Sign In') and (icon!=lock)==signed and popup==(None if signed else 'dialog') for name,icon,popup in state),'Account icon or label',host,signed)
 for sel in ('.treatment-link','.card .card-action','.slide .outline','.slide .btn','.mast .btn'):
  q=p.locator(sel).first
  fn="""e=>{const s=getComputedStyle(e),a=getComputedStyle(e,'::after');return [s.color,s.backgroundColor,s.boxShadow,a.content,a.borderRightWidth]}"""
  old=q.evaluate(fn);q.hover();p.wait_for_timeout(320);new=q.evaluate(fn)
  print(sel,old,new)
  verify(old[1]!=new[1] and new[0]!=new[1] and new[2]=='none' and new[4]=='2px',sel,'Rollover or chevron')
 p.locator('footer [data-search-footer]').click()
 verify(p.locator('dialog').first.is_visible(),'Search')
 p.keyboard.press('Escape')
 for page in sorted(root.rglob('index.html')):
  if 'http-equiv="refresh"' in page.read_text():continue # check redirect targets separately via HTTP
  p.goto(page.as_uri(),wait_until='domcontentloaded')
  absent=p.evaluate("""async()=>{const missing=[];for(const i of document.querySelectorAll('main img,footer img,.brand img,.profile img')){i.loading='eager';try{await i.decode()}catch{missing.push(i.src)}};return missing}""")
  verify(not absent,page,absent)
  for width in (360,768,1440):
   p.set_viewport_size({'width':width,'height':860})
   bad=p.evaluate("""()=>document.body.scrollWidth-innerWidth""")
   verify(bad<=2,page.relative_to(root),width,bad)
 print('Errors',len(errors));print(*errors[:24],sep='\n')
 if errors:raise SystemExit(1)
