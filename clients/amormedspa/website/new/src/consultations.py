"""Build consultation actions and distinct, noindex request confirmations.
Run before content.py --write and header.py --write. Never collect visitor data on Pages.
"""
from pathlib import Path
from bs4 import BeautifulSoup
from html import escape as h
from shortcuts import PATHS
import re,json,collections,csv
root=Path(__file__).resolve().parents[1]
src=root/'src'
config=json.loads((src/'consultations.json').read_text())
studios=config['studios']; topics=config['topics']
book=config['book']
def svg(k):
 return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+PATHS[k]+'"/></svg>'
def link(href,label,cls=''):
 target=' target="_blank" rel="nofollow noopener noreferrer"' if href.startswith('https://') else ''
 return f'<a class="{cls}" href="{h(href)}"{target}>{h(label)}</a>'
def data(keys):
 cfg=dict(studios=studios,topics={k:{a:b for a,b in topics[k].items() if a not in ['know','bring','ask','faq']}for k in sorted(keys)})
 return '<script id="consultation-config" type="application/json">'+json.dumps(cfg,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')+'</script>'
assets='<link href="consultations.css?v=auto" rel="stylesheet"/><script defer="" src="consultations.js?v=auto"></script>'
def intent(route,a):
 text=a.get_text(' ',strip=True)
 href=a['href']
 # Keep dedicated phone quotes and provider selection as their own actions.
 if re.match('Call (?:for |to Request )',text,re.I) or (re.match('(?:Choose|Select).*Provider',text) and not a.find_parent(class_='topic-quick')):
  if a.has_attr('data-consult'):
   del a['data-consult']
   del a['aria-label']
  return
 if text=='Book With Iris, RN' and a.find_parent(class_='topic-quick'):return 'about/team/iris-wright'
 if a.has_attr('data-consult'):return a['data-consult']
 if href.startswith('tel:') and re.match(r'call about\b',text,re.I):
  if route=='about/jobs':
   a.string='Contact Amor About Careers';return
  if 'cashmere veil' in text.lower():return 'events/cashmere-veil-facial'
  if text.lower()=='call about laser education':return 'training/laser-and-skin-training'
  assert route in topics,(route,text)
  return route
 if not 'btn' in a.get('class',[]):return
 if href=='book/':
  specific={'Book a Skin Consultation':'skin','Book a Laser Consultation':'laser',
   'Book a Laser Consult':'laser','Book a Light and Laser Consult':'laser',
   'Book a Removal Consult':'tattoo','Book a Facial Consultation':'facials',
   'Book an Injector Consult':'inj','Book an Injector Consultation':'inj',
   'Plan a BBL® Consultation':'bbl','Book a BBL® Consultation':'bbl'}
  if text in specific:return book[specific[text]]
 if route in topics:
  if a.find_parent(id='results-reviews') and (href.startswith('book/') or href.startswith('tel:')):return route
  if route in ('events/cashmere-veil-facial','memberships/laser-hair-removal') and href.startswith('book/') and 'jamie' not in href:return route
  if href.startswith('book/?service='):
   target=book[href.split('=')[-1]]
   # Explicit provider and direct calendar links retain their original booking path.
   if text in ('Open the Calendar','Check Appointment Times'):return
   if target==route and ('consult' in text.lower() or a.find_parent(class_='topic-quick')):return target
   if re.search('consult',text,re.I):return target
  if href=='book/' and (re.search('consult',text,re.I) or route in ('about/team','about/team/med-spa-team')):return route
  if href.startswith('tel:') and not re.search('[0-9]',text) and re.search('estimate|quote|pricing|schedule|dates|session|piercing|training|jewelry|jaw concerns|neck bands|academy|appointment|tattoo|liner review|facial times|request darcy',text,re.I):return route
 if href.startswith('book/?service=') and 'consult' in text.lower():return book[href.split('=')[-1]]
 if href=='book/' and re.fullmatch(r'Book a (?:Free )?(?:Med Spa |Spa )?Consult(?:ation)?',text,flags=re.I):return 'med-spa-services'
def transform(route):
 p=root/route/'index.html'
 raw=p.read_text()
 m=re.search(r'<main\b.*?</main>',raw,re.S)
 soup=BeautifulSoup(m[0],'html.parser')
 keys=set()
 if route in topics:
  qa=soup.select_one('#common-questions') or soup.select_one('.qa')
  assert qa,(route,'FAQ')
  if not qa.get('id'):qa['id']='common-questions'
  assert qa['id']=='common-questions',route
 for a in soup.select('main a[href]'):
  key=intent(route,a)
  if not key:continue
  keys.add(key);counts[key]+=1
  d=topics[key]
  quick=a.find_parent(class_='topic-quick') and not a.find(class_='cr-cta')
  if not a.get('data-consult') or quick:
   a['data-consult']=key
   # Preserve legitimate non-script destinations and actual scheduling links.
   a['aria-label']='Book Now · Free '+d['name']+' Consultation'+(' with '+d['provider'] if d.get('provider') else '')
   if not quick and not re.match(r'call (?:about|ink lovers about|the academy)|(?:Choose|Select).*Provider',a.get_text(' ',strip=True),re.I) and not (a.find_parent(id='results-reviews') or 'consult' in a.get_text(' ',strip=True).lower()):
    a['aria-label']=a.get_text(' ',strip=True)+' · Free '+d['name']+' Consultation'
    continue
   a['class']=a.get('class',[])+['cr-book']
   a.clear()
   line='Free Training Consultations' if key.startswith('training') else 'Free Treatment Consultations'
   a.append(BeautifulSoup(f'<span class="cr-cta">{svg("calendar")}<span class="cr-label"><span class="cr-note">{line}</span><b>Book Now</b></span></span>','html.parser').span)
 assert not [a for a in soup.select('a') if re.match(r'call about\b',a.get_text(' ',strip=True),re.I)],route
 if keys or route in topics or route=='about/jobs':
  raw=raw[:m.start()]+str(soup)+raw[m.end():]
  raw=re.sub(r'<script id="consultation-config".*?</script>', '',raw,flags=re.S)
  if keys:
   if 'src="consultations.js?' not in raw:raw=raw.replace('</head>',assets+'</head>')
   raw=raw.replace('</head>',data(keys)+'</head>')
  p.write_text(raw)
 return len(keys)
def line(icon,title,text,season=''):
 return f'<div class="cr-line"{season}><h3>{svg(icon)}{h(title)}</h3><p>{h(text)}</p></div>'
def card(icon,name,text,label,url):
 return f'<div class="cr-card"><h3>{svg(icon)}{h(name)}</h3><p>{h(text)}</p>{link(url,label)}</div>'
def pair(items):
 return '<div class="cr-controls">'+''.join(link(*v)for v in items)+'</div>'
def specials(ink):
 if ink:
  return line('brow','Ink Lovers Model Opportunities','Interested in student work? Ask about current model openings and costs for brows, lip blushing or eyeliner under instructor supervision. Model appointments are separate from your consultation.')+line('palette','Artist Pricing & Touch-Ups','Ask the studio which artist has availability, what the quote covers and when a touch-up is priced separately.')+pair([('https://www.inklovers.com/contact-8','Check Model Openings'),('tel:+14352503151','Ask About Ink Lovers Offers')])
 season=' data-start="2026-12-05" data-end="2026-12-31" hidden'
 return line('gift','20% Gift Card Bonus','Buy a $100 Amor gift card and receive a separate $20 bonus. Contact Amor to claim the bonus after purchase. December 5–31, 2026.',season)+line('bottle','20% Off Skin Care','Check your product and size with Amor before pickup. December 5–31, 2026. Ask about exclusions and membership pricing.',season)+'<div id="offers-empty">'+line('tag','Amor Med Spa Specials','Check the current dates and participating products with Amor before you buy.')+'</div>'+pair([('special-offers/','See Dates & Terms'),('https://amormedspa.repeatmd.app','Open Amor Rewards')])
def friends(ink):
 local=[('jewel','Groupie Love','Buy two single earrings and get one free. Check the discount in your cart before paying.','Shop Single Earrings','https://groupielove.com/collections/all'),('gift','Minky Couture','Qualifying orders over $199 after discounts ship free in one package within the contiguous U.S. Exclusions apply.','Check Shipping Terms','https://www.softminkyblankets.com/pages/faqs'),('calendar','Station II','Check the Sunday brunch menu in downtown St. George. Brunch runs until 2 pm. Ages 21 and up.','See the Brunch Menu','https://zionbrewery.com/station_ii/'),('home','Jerry Love, Realtor','Planning a move in Southern Utah? Meet Jerry and explore St. George homes with Be At Home Utah.','Meet Jerry Love','https://beathomeutah.com/jerry-love-realtor/')]
 cross=('tag','Amor Med Spa','Check monthly skin care and gift card offers at Amor on East City Center Street.','Explore Amor Specials','special-offers/') if ink else ('brow','Ink Lovers Studio','See current model opportunities for permanent makeup at the Bluff Street studio.','Check Model Openings','https://www.inklovers.com/contact-8')
 local.extend([cross,('calendar','Saints & Sinners','Check the weekly live music calendar and menus before a night out on Bluff Street.','View Music & Menus','https://saintsandsinnersstg.com/home-sinners/')])
 return ''.join(card(*c) for c in local)
def confirmation(key,d):
 office=studios[d['studio']];ink=d['studio']=='ink'
 name=d['name'];title='Free '+name+' Consultation';team=d['team']
 base='../'*(key.count('/')+1)
 origin=(root/key/'index.html').read_text()
 # Use the exact same shared masthead, navigation, account and footer.
 header=origin[origin.index('<body'):origin.index('<main')]
 header=re.sub(r'(<a [^>]*class="skip[^"]*"[^>]*href=")[^"]+',r'\g<1>'+d['receipt']+'#main',header)
 footer=origin[origin.index('<footer'):]
 style=''.join(f'<link href="{a}.css?v=auto" rel="stylesheet"/>' for a in ('style','inject-nav','inside','interactions'))
 scripts=''.join(f'<script defer="" src="{a}.js?v=auto"></script>'for a in ('catalog','app','interactions'))
 intro=h('Success! Thank You for Your '+name+' Consultation Request')
 person=''
 if d.get('provider'):person=' You asked to meet with '+h(d['provider'])+'.'
 faq=d['faq']
 second=(key+'/#results-reviews','Before & After') if 'id="results-reviews"' in origin else (key+'/','Visit Details')
 if key.startswith('training'):second=(key+'/','Training Details')
 if key=='shop' or key.startswith('skin-care/skin-care-products') or key.endswith('skin-care-app'):second=(key+'/','Review Products & Plans')
 if 'id="patient-guide"' in origin:second=(key+'/#patient-guide','Read the Guide')
 details=pair([(faq,name+' FAQs'),second])
 output=f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"/><base href="{base}"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="robots" content="noindex,nofollow"/><meta name="referrer" content="no-referrer"/>
<title>{h(title)} Request | {h(office['name'])}</title>{style}{scripts}{data([key])}{assets}</head>
{header}<main id="main"><div id="consult-receipt" data-topic="{key}">
<div class="cr-notice"><b>Preview only.</b> This is a sample confirmation. No request was sent and no appointment was scheduled.</div>
<div class="wrap"><div class="cr-intro">
<div class="cr-kicker">{svg("checklist")}{h(office['name'])} · Consultation Request</div>
<h1>{intro}</h1><p>We’ve received your free {h(name)} consultation request.{person} A member of our {h(team)} team will reach out shortly to confirm your appointment.</p>
<div class="cr-band"><span>{svg("calendar")}<span id="consult-preference">Preferred time pending confirmation</span></span><span>{svg("pin")}{h(office['address'])}</span></div></div>
<div class="cr-split">
<section><h2>Getting Ready for Your {h(name)} Consultation</h2>
{line('checklist','What to Bring',d['bring'])}
{line('tips','What to Know',d['know'])}
{line('chat','A Question to Ask',d['ask'])}{details}</section>
<section class="cr-offers"><h2>This Month’s Specials &amp; Offers at {h(office['name'])}</h2>{specials(ink)}</section></div>
<section class="cr-friends"><h2>Specials &amp; Local Picks From Our Friends</h2>
<p>Check each offer with the business before you buy. We’ve also included favorite places to eat and local services in St. George.</p>
<div class="cr-grid">{friends(ink)}</div><div class="cr-return">{link('our-friends/','Explore Our St. George Friends','btn')}</div></section>
</div></div></main>{footer}'''
 (root/d['receipt']).write_text(output)
if __name__=='__main__':
 counts=collections.Counter()
 changed=sum(bool(transform(r['page'].removesuffix('index.html').rstrip('/'))) for r in csv.DictReader((src/'pages.csv').open()))
 print(changed,'pages,',sum(counts.values()),'consultation actions,',len(counts),'unique destinations. Unlinked:',set(topics)-set(counts))
 for key,d in topics.items():confirmation(key,d)
