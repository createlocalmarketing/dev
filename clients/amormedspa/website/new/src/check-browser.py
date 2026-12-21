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
 p.goto((root/'index.html').as_uri())
 for size in (320,375,390,700,960,1001,1060,1130,1250,1271,1381,1450,1930):
  p.set_viewport_size({'width':size,'height':890})
  for y in (0,1550,0):
   p.evaluate('n=>scrollTo({top:n,behavior:"instant"})',y);p.wait_for_timeout(90)
   a=p.evaluate("""()=>[document.body.scrollWidth,document.querySelectorAll('.brand').length,!!document.querySelector('.bar>.brand'),document.querySelector('.brand').getBoundingClientRect().width]""")
   verify(a[0]<=size+1 and a[1]==1 and a[2]==bool(size<=1000 or y>0) and a[3]>10,size,y,a)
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
  absent=p.evaluate("""async()=>{const missing=[];for(const i of document.querySelectorAll('main img,footer img,header .brand img,.profile img')){i.loading='eager';try{await i.decode()}catch{missing.push(i.src)}};return missing}""")
  verify(not absent,page,absent)
  for width in (360,768,1440):
   p.set_viewport_size({'width':width,'height':860})
   bad=p.evaluate("""()=>document.body.scrollWidth-innerWidth""")
   verify(bad<=2,page.relative_to(root),width,bad)
 print('Errors',len(errors));print(*errors[:24],sep='\n')
 if errors:raise SystemExit(1)
