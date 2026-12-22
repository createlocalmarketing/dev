"""Audit the checked-in static preview, including the shared navigation."""
from pathlib import Path
from header import sync
from bs4 import BeautifulSoup
from urllib.parse import urlsplit,unquote
import csv,json,re,sys,collections
from hashlib import sha256
from PIL import Image,ImageOps
import numpy as np
from scipy.fft import dctn
from xml.etree import ElementTree as ET
D=Path(__file__).resolve().parents[1]
sync()
def read(f):return (D/f).read_text(encoding="utf-8")
def txt(e):
 if e and e.find('sup') and e.name in ('h1','h2','h3','h4','h5','h6','strong'):return ' '.join(e.get_text().split())
 return re.sub(' ([®™])',r'\1',e.get_text(' ',strip=True)) if e else ''
def soup(raw):return BeautifulSoup(raw,'lxml')
shots={};outside=[];errors=[]; seen={};rows=[];inventory=[];manifest={};hashes={};signatures=[];links=collections.defaultdict(set);refs=collections.defaultdict(set);by_meta=collections.defaultdict(list)
def require(ok,*reason):
 if not ok:errors.append(' | '.join(map(str,reason)))
def inspectpic(im,page):
 p=im['src']; alt=im.get('alt','').strip(); container=im.find_parent(['section','article','a','li']) or im.find_parent(class_='visit-guide')
 label=txt(container and container.select_one('h1,h2,h3,strong')) or 'Shared header'
 require(alt and (page=='Shared menu' or im.get('title')),page,'Missing image description',p)
 require(p not in seen,'Repeated image',page,p,seen.get(p))
 seen[p]=page
 rows.append([page,label,p,alt])
 f=D/p;require(f.is_file(),'Missing image',p)
 if not f.is_file():return
 if p.endswith('.svg'):
  root=ET.parse(f).getroot()
  for tag in list(root):
   if tag.tag.endswith('title'):root.remove(tag)
  data=ET.tostring(root)
 else:
  pix=ImageOps.exif_transpose(Image.open(f)).convert('RGB')
  data=pix.tobytes()
  def sig(im):
   gray=np.asarray(im.resize((32,32),Image.Resampling.LANCZOS).convert('L'),dtype=float)
   c=dctn(gray,type=2,norm='ortho')[:8,:8].ravel()[1:]
   return c>np.median(c)
  variants=[sig(pix),sig(ImageOps.mirror(pix))]
  for ar in [1,1.33,1.5,1.78]:
   variants.append(sig(ImageOps.fit(pix,(int(256*ar),256))))
  signatures.append((p,np.array(variants)))
 key=sha256(data).hexdigest()
 require(key not in hashes,'Matching decoded images',p,hashes.get(key))
 hashes[key]=p
def checklinks(doc,page):
 for slot in doc.select('.shot-gap'):
  code=slot['data-shot']
  require(code not in shots and txt(slot) and slot['id']=='shot-'+code,page,'Empty or duplicate shot slot',code)
  parent=slot.find_parent(class_='mega')
  kind='Video' if 'video-gap' in slot['class'] else 'Photo'
  pos='Menu' if parent else 'Hero' if slot.find_parent(class_=['intro','slide']) else 'FAQ' if slot.find_parent(class_='qa-context') else 'Review' if slot.find_parent(class_='voice-tile') else 'Card' if slot.find_parent('figure') else 'Section'
  path='?menu='+parent['id'][5:] if parent else page.removesuffix('index.html')
  title=parent['aria-label']+' menu' if parent else txt(doc.h1)
  link='https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/'+path+'#'+slot['id']
  if slot.find_parent(class_='slide'):link=link.replace('#','?media='+code+'#')
  shots[code]=[code,kind,title,pos,txt(slot),link]
 for el in doc.select('a[href]'):
  href=el['href'];u=urlsplit(href)
  if u.netloc and u.netloc!='createlocalmarketing.github.io':
   outside.append(href)
   require(el.get('target')=='_blank' and {'nofollow','noopener'}.issubset(el.get('rel',[])),page,'Off-site link policy',href)
  if u.scheme or u.netloc:continue
  f=unquote(u.path).removeprefix('./') or ''
  if f.endswith('/') or not f:f+='index.html'
  links[(f,u.fragment)].add(page)
raw=read('app.js').split(".insertAdjacentHTML('beforeend',",1)[1]
nav=soup(json.JSONDecoder().raw_decode(raw)[0])
for i in nav.select('img'):inspectpic(i,'Shared menu')
checklinks(nav,'menu')
require(not nav.select('.mt, [title], [data-close]'),'Menus','Duplicate row, close control or hover tooltip')
require(not nav.select('.group .row a') and len(nav.select('.group > .section-actions:last-child > a.btn'))==len(nav.select('.group')),'Menus','Group action after cards')
require(not nav.select('.mega a:not(.tile):not(.section-actions > a)'),'Menus','All directory links must be full cards')
require(len(nav.select('.mega'))==10 and len(nav.select('.mega .group'))>=30,'Menus','Missing panel or section')
for section in nav.select('.mega .group'):
 require(section.select_one(':scope > .row .group-icon path') and txt(section.select_one(':scope > .row h3')) and txt(section.select_one(':scope > .row .group-intro')), 'Menus','Section icon, heading or subtitle missing',txt(section.h3))
for tile in nav.select('.mega a.tile'):
 require(all(tile.select_one(sel) for sel in ('figure :is(img,.shot-gap)','section small','section strong','section p','.card-action')),tile['href'],'Incomplete menu card')
for family in nav.select('#menu-injectables .group'):
 if family.h3.text.endswith(' Brands'):
  require(all('®' in tile.strong.text for tile in family.select('.tile')),family.h3.text,'Brand symbol missing')
for f in sorted(D.rglob('index.html')):
 page=f.relative_to(D).as_posix()
 s=soup(f.read_text())
 if s.find("meta", attrs={"http-equiv":"refresh"}):
  dest=s.select_one("link[rel=canonical]")["href"].split("/website/new/")[-1]
  require((D/dest/"index.html").is_file() and dest!=page.removesuffix("index.html") and (f.parent/s.a['href']).resolve()==(D/dest).resolve(),page,'Invalid legacy redirect')
  continue
 ids=[e['id'] for e in s.select('[id]')]
 manifest[page]=set(ids)
 require(len(ids)==len(set(ids)),page,'Repeated IDs',[k for k,v in collections.Counter(ids).items() if v>1])
 pairs=s.select('nav .pair')
 require(len(pairs)==10 and all(pair.select_one(':scope > a[href] + button[data-panel]') and nav.find(id=pair.button['aria-controls']) for pair in pairs),page,'Category link and dropdown button')
 require(len(s.select('.brand'))==1,page,'Only one logo allowed')
 require(s.select_one('nav a[href="med-spa-services/"] svg.service-check circle') and s.select_one('footer .service-check circle'),page,'Services icon')
 require(len(s.select('footer .ft-logo'))==1 and len(s.select('footer [data-ams-day]'))==7 and len(s.select('footer .link-columns strong svg'))==21,page,'Footer brand, icons, or schedule')
 require(s.select_one('aside .studio-bar > .studio-hours:first-child + .studio-address + #weather + .studio-time #local-time'),page,'Utility bar order or clock')
 require(txt(s.select_one('footer #dopl'))=='DOPL #' and s.select_one('footer #dopl svg rect') and not s.select_one('aside a[href*="secure.utah.gov"]'),page,'License lookup')
 require(any(txt(p)=='Free Treatment Consultations' for p in s.select('.mast p')),page,'Consultation label')
 for region in ('aside','.mobile','footer'):
  link=s.select_one(region+' a.account-link[href="account/"]')
  require(txt(link)=='Sign In' and link.select_one('svg path') and link.get('aria-haspopup')=='dialog',page,'Sign-in control',region)
 require(len(s.select('h1'))==1,page,'Expected one H1')
 require(len(s.select('.profile .portrait img'))==6,page,'Missing carousel photo')
 head=[(i['src'],i['alt']) for i in s.select('.profile img')]
 if not inventory:
  fixed=head
  for im in s.select('.profile img'):inspectpic(im,'Shared carousel')
 else:require(head==fixed,page,'Inconsistent carousel')
 for im in s.select('main img'):inspectpic(im,page)
 for e in s.select('main h1,main h2,main h3,main h4'):
  block=e.find_parent(['section','article','main'])
  require(block.select_one('img,video,.shot-gap') is not None,page,'Unillustrated section',txt(e))
 for e in s.select('main .treatment,main .boxed,main .slide,main .voice-tile,.place-list article,main .spread'):
  require(e.select_one('img,.shot-gap') and e.select_one('small,.tag,.badge') and e.select_one('p,blockquote') and e.select_one('a[href],button'),page,'Incomplete card',txt(e)[:48])
 if page=='med-spa-services/index.html':
  require(len(s.select('.guide-list > li'))==8 and len(s.select('.guide-list h3 a[href$="#patient-guide"]'))==8,page,'Guide directory links')
 if s.select_one('html[data-guide-mode]'):
  require(len(s.select('main .guide-feature,main .guide-directory,main .guide-related'))==1,page,'Missing or duplicate guide')
 for card in s.select('main .guide-list > li,main .guide-feature,main .guide-related'):
  picture=card.select_one('figure.guide-image img') or ('guide-related' in card.get('class',[]) and card.select_one('figure.guide-image .shot-gap[data-shot]'))
  action=card.select_one('button.guide-download[data-guide][data-label]')
  fields=[txt(card.select_one('.guide-copy '+selector)) for selector in ('small.guide-subtitle',':is(h2,h3)','p')]
  require(picture and all(fields) and action and re.fullmatch('Download .+ PDF',txt(action)),page,'Incomplete treatment guide',card.get('id'),fields[1])
 for e in s.select('main a'):
  require(not re.fullmatch(r'(view more|learn more|read more|read the guide|more|details|view details)',txt(e),re.I),page,'Generic link',txt(e))
 urls={a['href'] for a in s.select('header a[href],aside a[href],.mast a[href]')+nav.select('a[href]')}
 dests={a['href'] for a in s.select('footer a[href]')}
 require(not urls-dests,page,'Missing footer links',sorted(urls-dests))
 require(len(s.select('footer .credits a[href]'))==5,page,'Marketing credits')
 require(s.select_one('meta[name=robots]')['content']=='noindex,follow',page,'Preview indexing')
 checklinks(s,page)
 require(not s.select('img[src$=".svg"]') and not s.select('meta[content$=".svg"]'),page,'Retired illustration')
 require(len(s.select('footer .fo-local a[href^="areas-we-serve/"]'))==17,page,'Missing service area')
 require(len(s.select('footer .fo-local a[href^="payment-plans/"]'))>=7,page,'Missing payment details')
 require(s.select_one('aside a[href*="0x80ca45951a7baa53:0x31961980a2df9fe1"]'),page,'Business listing')
 require(s.select_one('#weather svg') and 'udm=50' in s.select_one('#weather')['href'],page,'Weather')
 meta=s.select_one('meta[name=description]')['content']
 for k,v in [('title',txt(s.title)),('description',meta),('canonical',s.select_one('link[rel=canonical]')['href'])]:by_meta[(k,v)].append(page)
 schemas=[o for el in s.select('script[type="application/ld+json"]') for o in json.loads(el.string)['@graph']]
 inventory.append([page,s.select_one('link[rel=canonical]')['href'],txt(s.title),meta,txt(s.h1),','.join(str(o['@type']) for o in schemas),len(txt(s.main).split()),len(s.select('main .qa details')),len(s.select('main img'))])
require('media/script-tattoo-removal-ink-lovers.webp' not in seen,'Retired tattoo close-up')
require(not {'media/microneedling-visit-amor.webp','media/microneedling-skinpen-amor.webp'}.issubset(seen),'Duplicate microneedling crops')
for (category,item),locations in by_meta.items():require(len(locations)==1 and item,'Duplicate or absent '+category,locations)
for (f,fragment),pages in links.items():
 require((D/f).is_file() and (not fragment or fragment in manifest.get(f,{})),f+'#'+fragment,'Missing target',len(pages),min(pages))
for a,(f,x) in enumerate(signatures):
 for g,y in signatures[:a]:
  diff=np.count_nonzero(x[:,None,:]!=y[None,:,:],axis=2).min()
  require(diff>5,'Near match, verify pixels',int(diff),f,g)
print('Open media slots',len(shots),'External anchors',len(outside))
print(len(inventory),'pages',len(rows),'image placements',len(signatures),'raster images',len(links),'internal destinations',len(errors),'errors')
for e,n in collections.Counter(errors).most_common()[:50]:print(n,e)
if errors:sys.exit(1)
for file,labels,lines in [('pages.csv','page canonical title description H1 schema words FAQs images',inventory),('placements.csv','page section source alt',rows)]:
 with (D/'src'/file).open('w',newline='') as out:
  w=csv.writer(out);w.writerow(labels.split());w.writerows(lines)

with (D/'src'/'shot-list.csv').open('w',newline='') as out:
 w=csv.writer(out);w.writerow(['ID','Needed','Page','Placement','Subject','Preview'])
 w.writerows(sorted(shots.values()))
