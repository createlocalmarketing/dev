"""Exercise the static demonstration using only synthetic visitor details."""
import json,os,fitz
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
guides=json.loads((root/'src/treatment-guides.json').read_text())
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 p=b.new_page(reduced_motion='reduce',accept_downloads=True)
 p.set_default_timeout(5500)
 p.route('https://**/*',lambda r:r.abort())
 errors=[];posts=[];downloads=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 p.on('request',lambda req:posts.append(req.url) if req.method=='POST' else None)
 p.on('download',lambda download:downloads.append(download.suggested_filename))
 for i,k in enumerate([*guides,'treatment-guides']):
  directory=k=='treatment-guides'
  item=guides.get(k,{})
  url=(root/item.get('path','med-spa-services/')/'index.html').as_uri()
  p.set_viewport_size({'width':[390,1440,320][i%3],'height':850})
  p.goto(url+'#'+('treatment-guides' if directory else 'patient-guide'))
  if directory:
   cards=p.locator('.guide-list li')
   assert cards.count()==8
   for size in (320,390,768,1060,1250,1440,1920):
    p.set_viewport_size({'width':size,'height':900})
    assert p.evaluate('document.body.scrollWidth<=innerWidth+1'),size
    rows={}
    for rect in cards.evaluate_all("""items=>items.map(c=>{
     const rect=s=>c.querySelector(s).getBoundingClientRect()
     return [c.offsetTop,c.offsetWidth,c.offsetHeight,rect('figure').height,rect('button').top,c.scrollWidth]
    })"""):
     y,width,height,pic,action,scroll=rect
     assert pic>80 and scroll<=width+1,(size,rect)
     assert all(abs(a-b)<=1 for a,b in zip(rows.setdefault(y,rect),rect)),(size,rows[y],rect)
   for index,(slug,guide) in enumerate(guides.items()):
    card=cards.nth(index)
    assert card.locator('a').get_attribute('href')==guide['path']+'#patient-guide'
    btn=card.locator('button')
    assert btn.get_attribute('data-guide')==slug
    btn.click()
    assert p.locator('#amor-guide-title').inner_text()==guide['name']
    p.keyboard.press('Escape')
    p.locator('#amor-guide-dialog').wait_for(state='detached')
  else:
   assert p.locator('.guide-answers summary').count()==4
   assert p.locator('.guide-prepare li').count()==6
  btn=p.locator('button[data-guide="'+k+'"]')
  btn.click()
  dlg=p.locator('#amor-guide-dialog')
  assert dlg.locator('label').all_text_contents()==['Name','Phone','Email','ZIP Code']
  assert dlg.locator('input[required]').count()==4
  send=dlg.locator('[type="submit"]')
  send.click()
  assert dlg.locator('[aria-invalid="true"]').count()==4
  values=['Test Visitor','(435) 555-0142','example@example.com','01234-6789']
  for idx,v in enumerate(['  ','bad','wrong','123']):
   dlg.locator('input').nth(idx).fill(v)
  send.click()
  assert dlg.locator('[aria-invalid="true"]').count()==4
  assert not p.locator('script[src*="guide-preview"]').count()
  assert len(downloads)==i
  for idx,v in enumerate(values):
   dlg.locator('input').nth(idx).fill(v)
  with p.expect_download() as got:send.click()
  dl=got.value
  filename='treatment-guides.pdf' if directory else k+'-guide.pdf'
  assert dl.suggested_filename==filename
  with fitz.open(stream=Path(dl.path()).read_bytes(),filetype='pdf') as doc:
   assert len(doc)==(16 if directory else 2)
   assert all('PREVIEW' in ''.join(pg.get_text().upper().split()) for pg in doc)
   assert 'What to Bring' in doc[0].get_text() and 'Frequently Asked Questions' in doc[1].get_text()
   if not directory:assert item['title'] in ' '.join(doc[0].get_text().split())
  p.keyboard.press('Escape')
  dlg.wait_for(state='detached')
  assert btn.evaluate('b=>b===document.activeElement')
  assert not any(v in p.url for v in values)
  print(filename,'OK')
 assert not posts and not errors,(posts,errors)
 assert len(downloads)==len(guides)+1
 b.close()
