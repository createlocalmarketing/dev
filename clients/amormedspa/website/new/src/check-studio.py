"""Exercise the St. George utility bar with a visitor in another time zone."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlsplit
import os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as f:
 b=f.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 p=b.new_page(timezone_id='Europe/Paris',reduced_motion='reduce',viewport={'width':1440,'height':890})
 errors=[]
 p.route('https://**/*',lambda r:r.abort())
 def local(route):
  file=(root/urlsplit(route.request.url).path.lstrip('/')).resolve()
  if file.is_dir():file=file/'index.html'
  if file.is_relative_to(root) and file.is_file():route.fulfill(path=file)
  else:route.abort()
 p.route('https://preview.test/**',local)
 p.on('pageerror',lambda e:errors.append(str(e)))
 for when,time,status in [
  ('2026-07-15T16:15:00Z','10:15 AM MDT','Open until 5 pm'),
  ('2026-12-24T18:25:00Z','11:25 AM MST','Closed · Opens Monday at 10 am'),
  ('2026-12-21T09:44:00Z','2:44 AM MST','Closed · Opens today at 10 am')]:
  p.clock.set_fixed_time(when)
  p.goto('https://preview.test/')
  assert ' '.join(p.locator('#local-time').inner_text().split())==time
  assert p.locator('.now-hours').inner_text()==p.locator('footer .open-now').inner_text()==status
 for attached in [False,True]:
  p.evaluate("signed=>document.documentElement.dataset.accountStatus=signed?'signed-in':'signed-out'",attached)
  p.evaluate("document.querySelector('#weather b').textContent='43°F · Mostly Cloudy with Light Rain'")
  assert p.locator('aside .account-link').inner_text().strip()==('My Account' if attached else 'Sign In')
  for w in [320,355,375,390,420,480,533,610,645,646,741,768,844,900,901,970,1000,1030,1050,1051,1101,1180,1181,1250,1320,1440,1560,1920]:
   p.set_viewport_size({'width':w,'height':890});p.wait_for_timeout(35)
   q=p.evaluate("""()=>{const rows=['.studio-hours','.studio-address','#weather','.studio-time','.studio-tools .account-link','.studio-tools .contactlink','#contact-toggle'].map(sel=>[sel,document.querySelector(sel).getBoundingClientRect()])
   const errors=[]
   for(const [s,r] of rows){
    if(!r.width||r.left<0||r.right>innerWidth)errors.push([s,Math.round(r.left),Math.round(r.right)])
    for(const [s2,r2] of rows)if(r!=r2&&r.left<r2.right&&r.right>r2.left&&r.y<r2.bottom&&r.bottom>r2.y)errors.push([s,'overlap',s2])
   }
   if(document.body.scrollWidth>innerWidth+1)errors.push(['horizontal overflow',document.body.scrollWidth])
   if(rows[2][1].width<65)errors.push(['narrow weather',rows[2][1].width])
   return errors}""")
   assert not q,(w,attached,q)
   assert p.locator('aside .contactlink').get_attribute('href')=='contact/'
   assert p.locator('aside .contactlink').inner_text().strip()=='Contact Us'
   assert p.locator('aside #contact-toggle').is_visible()
   assert p.locator('aside #contact-options a[href="tel:+14352186340"]').count()==1
   assert p.locator('aside #contact-options a[href="tel:+14352503151"]').count()==1
 p.locator('aside .account-link').click()
 assert p.url=='https://preview.test/account/',p.url
 assert not errors,errors
 b.close()
 print('Local time, holiday schedule, signed-in destination and 28 layout widths passed in both account states')
