import json,os,html,re
from pathlib import Path
os.chdir(Path(__file__).parent.parent)
def lines(n):return [x.split('|') for x in Path('src/'+n+'.psv').read_text().splitlines()]
media={k:(n,a,u) for k,n,a,u in lines('media')}
P={};paths={};parent={}
for k,p,t,i,d,q,a,r in lines('pages'):
 parent[k]=p.split('/')[0] if '/' in p.strip('/') else 'home'
 paths[k]='' if p=='/' else paths[parent[k]]+p.split('/')[-1]+'/'
 P[k]=(t,i,d,q,a,r)
base='https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/'
book='https://booking.amormedspa.com/webstoreNew/services/f49b5cc9-8aae-4e15-9c49-5460bb87e616'
rewards='https://amormedspa.repeatmd.app'
phone='tel:+14352186340';ink='tel:+14352503151'
maps='https://www.google.com/maps/dir/?api=1&destination=126+E+City+Center+St+St+George+UT+84770'
def url(k):return paths[k] or './'
def asset(i):return 'media/'+media[i][0]+'.webp'
def img(i,eager=False,alt=None):
 return f'<img src="{asset(i)}" alt="{html.escape(media[i][1] if alt==None else alt)}" '+('fetchpriority="high"' if eager else 'loading="lazy"')+'>'
def link(k,t='',c=''):return f'<a href="{url(k) if k in paths else k}" class="{c}">{t or P[k][0]}</a>'
def btn(k,t,c=''):return link(k,t+' <span aria-hidden="true">→</span>','btn '+c)
def crumb(k):
 chain=[k]
 while chain[0]!='home':chain.insert(0,parent[chain[0]])
 return chain
def studio(k):return 'pmu' in crumb(k) or 'pierce' in crumb(k) or k=='pmued'
def destination(k):
 if studio(k):return ink,'Call Ink Lovers'
 return {'gift':(rewards+'/gift-cards/purchase','Buy a gift card'),'app':(rewards,'Open rewards'),'account':(book,'Open booking portal'),'book':(book,'See appointments'),'jobs':('mailto:office@amormedspa.com?subject=Careers','Email Amor'),'contact':(maps,'Get directions'),'areas':(maps,'Get directions'),'members':(book.replace('services','sales/membership'),'View memberships'),'hairplans':(book.replace('services','sales/membership'),'View plans'),'training':(phone,'Ask about courses'),'lasered':(phone,'Contact the educator'),'shop':('products','Shop skin care'),'events':('seasonal','Explore the facial'),'about':('team','Meet our team'),'team':('book','Choose a provider'),'news':('comparison','Read the guide')}.get(k,(phone,'Check availability') if 'products' in crumb(k) or k=='seasonal' else ('book?service='+k+'/', 'Book a visit'))
def cta(k):
 x,y=destination(k)
 return btn(url('book')+'?service='+k if x.startswith('book?') else x,y)
menus={'services':('Services','inj tox botox filler lips bio','laser bbl moxi hair tattoo','facials amor hydro peel derm micro','guide comparison'),'skin':('Skin Care','treatments facials laser micro','programs custom skinconsult packages','products bright vit sunscreen app','routine'),'pmu':('PMU','brows nano blade powder','plips blush liner tattoo','para scar areola','training'),'pierce':('Piercings','ear nose body','pmu'),'training':('Training','lasered pmued','mary'),'shop':('Shop','products vit toner bright sunscreen','gift members hairplans app','custom'),'about':('About','team mary iris janessa jamie','darcy krystal jobs contact areas','news events','about')}
def header():
 nav=panels=''
 for k,(name,*cols) in menus.items():
  nav+=f'<button data-panel="{k}" aria-expanded="false" aria-controls="menu-{k}">{name}<i></i></button>'
  feat=cols.pop().split()
  group=''.join('<div>'+''.join(link(x) for x in l.split())+'</div>' for l in cols)
  pic=''.join(link(x,img(P[x][1],False,'')+P[x][0]+' →','feature') for x in feat)
  panels+=f'<section hidden class="mega" id="menu-{k}"><div class="wrap"><div class="mt">{link(k,P[k][0]+" →")}<button aria-label="Close menu" data-close>×</button></div><div class="columns">{group}{pic}</div></div></section>'
  if k=='training':nav+=link('events','Events')+link('news','Health & Beauty','newslink')
 nav+=link('contact','Contact','contactlink')
 return f'''<a href="#main" class="skip">Skip to content</a><aside><div class="wrap">{link(maps,'<svg viewBox="0 0 24 24"><path d="M20 10q0 6-8 13Q4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>126 E City Center St, St. George, UT')}<span>Mon – Fri &nbsp; 10 am – 5 pm</span><div>{link('gift','Gift Cards')}{link('members','Memberships')}{link('account','My Account')}{link(phone,'(435) 218-6340')}</div></div></aside>
<header><div class="wrap bar">{link('home',img('logo',True),'brand')}<nav id="primary">{nav}<div class="mobile">{link('gift','Gift cards')}{link('members','Memberships')}{link('account','My account')}</div></nav><button aria-label="Search the site" id="search"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7.5"/><path d="m16 16 6 6"/></svg></button>{btn('book','Book Now')}<button id="toggle" aria-controls="primary" aria-label="Toggle navigation" aria-expanded="false">☰</button></div>{panels}</header><div id="shade" hidden></div><dialog><button data-close aria-label="Close search">×</button><label for="query">Search Amor</label><input id="query" type="search" placeholder="Try Botox, brows or a provider name"><div id="results"></div></dialog>'''
def cards(keys,title,sub='',cls=''):
 return f'<section class="wrap block {cls}"><div class="heading"><h2>{title}</h2>{sub}</div><div class="grid">'+''.join(link(k,'<figure>'+img(P[k][1],False,'')+'</figure><div>'+P[k][0]+' <span>→</span></div>','card '+('person' if k.startswith('_') or parent[k]=='team' else '')) for k in keys.split())+'</div></section>'
def faq(q,a):return f'<details><summary>{q}</summary><p>{a}</p></details>'
def faqs(k):
 t,i,d,q,a,r=P[k]
 more=faq('Do I need to book a treatment at my first visit?','No. Choose a free consultation to compare options and review cost, timing and recovery before you decide.')+faq('Where is Amor located?',link('contact','126 E City Center St, St. George, Utah 84770. Get directions →')) if k=='home' else ''
 return f'<section class="wrap qa"><h2>Questions &amp; answers</h2><div>{faq(q,a)}{more}</div></section>'
def film():
 return f'''<section class="film"><div class="wrap"><div><small>Inside Amor &nbsp; / &nbsp; 22 seconds</small><h2>See a HydraFacial<br><em>up close.</em></h2><p>Watch our team glide the handpiece over the skin, then see the blue light of the HydraFacial system in our St. George treatment room.</p>{link('hydro','Compare all three facials →','under')}</div><video preload="none" controls muted playsinline aria-label="HydraFacial treatment at Amor, silent visual demonstration" poster="{asset('11')}" ><source src="media/hydrafacial-treatment-amor-st-george.webm" type="video/webm"><source src="https://amormedspa.com/wp-content/uploads/2023/03/91c4cded82f046948a135ef5b289ee4b.mp4" type="video/mp4"></video></div></section>'''
def home():
 slides=[('amor','The Amor','Facial','A double cleanse, a mask chosen for your skin and a slow, relaxing massage for your face, neck and décolleté.','Book a facial'),('hydro','HydraFacial','at Amor','Compare Signature, Deluxe and Platinum. Choose a 30, 45 or 60-minute visit for cleansing, exfoliation and hydration.','Book HydraFacial'),('moxi','MOXI','laser','Talk with our laser team about uneven tone, rough texture and sun exposure here in Southern Utah.','Book a consult'),('botox','Botox','Cosmetic','Meet Iris Wright, RN, to discuss frown lines, forehead movement and the expressions you want to keep.','Meet with Iris'),('lips','Lip','filler','Explore the difference between definition and volume in a one-on-one consultation with our nurse injector.','Book a consult'),('seasonal','Cashmere','Veil Facial','Warm towels, a seasonal mask and our signature massage. A 50-minute December ritual at Amor.','Check dates')]
 out='<section class="hero" aria-label="Featured treatments"><div class="wrap"><h1>Med Spa in St. George, Utah</h1><div aria-live="polite">'
 for n,(k,t,e,d,b) in enumerate(slides):
  out+=f'''<article class="slide s{n}" {'' if not n else 'hidden'}>{img(P[k][1],not n)}<h2>{t} <em>{e}</em></h2><p>{d}</p><div class="actions">{btn(phone if k=='seasonal' else url('book')+'?service='+k,b)}{link(k,'View treatment →','under')}</div></article>'''
 out+='</div><div class="controls"><button aria-label="Previous treatment">←</button><button aria-label="Next treatment">→</button><output>01</output><div class="progress"><div></div></div>06</div></div></section>'
 return out+cards('inj laser facials hair','Explore treatments',link('services','View all services →','under'))+film()+cards('mary iris janessa jamie','Meet your providers',link('team','Meet the team →','under'))+cards('vit toner bright sunscreen','Skin care at home',link('products','Shop skin care →','under'))+cards('seasonal comparison routine','At Amor',link('news','Health & Beauty News →','under'))+faqs('home')
refs={
 'inj filler lips bio':('FDA · Dermal fillers','https://www.fda.gov/consumers/consumer-updates/dermal-filler-dos-and-donts-wrinkles-lips-and-more','Discuss bruising, swelling and rare blood vessel blockage, which can cause tissue damage or blindness.'),
 'botox tox':('FDA · Botox Cosmetic prescribing information','https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/103000s5316s5319s5323s5326s5331lbl.pdf','Discuss eyelid droop and other side effects with your injector. Seek immediate medical attention for trouble breathing, swallowing or speaking after treatment.'),
 'laser bbl moxi comparison':('Sciton · MOXI technology','https://sciton.com/moxi/','Review recent tanning, medications and past pigmentation changes. Ask about redness, burns and changes in skin color.'),
 'hair hairplans':('American Academy of Dermatology · Laser hair removal','https://www.aad.org/public/cosmetic/hair-removal/laser-hair-removal-faqs','Discuss redness, blistering and changes in skin color with your provider before starting a series.'),
 'micro':('FDA · Microneedling devices','https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/microneedling-devices','Ask about the device, sterile cartridge, healing time and potential pigment changes.'),
 'peel':('American Academy of Dermatology · Chemical peels','https://www.aad.org/public/cosmetic/younger-looking/chemical-peels-faqs','Review medications, previous reactions and risks of infection or discoloration before a peel.'),
 'tattoo':('FDA · Tattoo removal','https://www.fda.gov/consumers/consumer-updates/tattoo-removal-options-and-results','Removal can require repeated visits. Discuss risks of burns, scarring and lasting color changes.'),
 'pmu':('FDA · Permanent makeup','https://www.fda.gov/consumers/womens-health-topics/tattoos-and-permanent-make','Cosmetic tattoos can cause infection, reactions and scarring. Discuss pigment choice, hygiene and the difficulty of removal.'),
 'pierce':('Association of Professional Piercers · Choosing a piercer','https://safepiercing.org/picking-your-piercer/','Ask about sterile single-use needles, jewelry materials and written care instructions.')}
options={row[0]:row[1:] for row in lines('options')}
def content(k):
 t,i,d,q,a,r=P[k];chain=crumb(k)
 bc=' / '.join(link(x, 'Home' if x=='home' else P[x][0]) for x in chain[:-1])
 out=f'''<section class="intro"><div class="wrap"><div><div class="bc">{bc}</div><small>St. George, Utah &nbsp; / &nbsp; {'Ink Lovers' if studio(k) else 'Amor Med Spa'}</small><h1>{t}</h1><p>{d}</p><div class="actions">{cta(k)}{link(ink if studio(k) else phone,'435-250-3151' if studio(k) else '435-218-6340','under')}</div></div>{img(i,True)}</div></section>'''
 if k=='book':out+=f'<section class="wrap booking"><h2 id="choice">Amor Med Spa</h2><p id="instructions">Select your service and provider in the calendar to confirm an appointment.</p>{btn(book,"Open appointment calendar")} {link(ink,"Ink Lovers · 435-250-3151","under")}</section>'
 if k=='account':out+='<div class="wrap booking">'+btn(rewards,'Sign in to rewards')+'</div>'
 if k in ['hydro','guide']:out+=film()
 if k=='team':out+='<div class="wrap booking filters">'+''.join(f'<button data-filter="{v}" aria-pressed="{str(v=="all").lower()}">{l}</button>' for v,l in [('all','All providers'),('mary janessa jamie','Laser'),('iris','Injectables'),('mary jamie janessa darcy krystal','Skin care'),('mary','PMU')])+'</div>'
 if k=='contact':out+='<div class="wrap booking">'+link('mailto:office@amormedspa.com','office@amormedspa.com','under')+' &nbsp; '+link('https://www.instagram.com/amormedspa/','Instagram →','under')+'</div>'
 if studio(k):out+='<p class="wrap note">Ink Lovers &nbsp; · &nbsp; Confirm your appointment location and fees with the studio. '+link('mailto:connect@inklovers.com','Email the studio →','under')+'</p>'
 for keys,(label,ref,msg) in refs.items():
  if k in keys.split() or keys in ['pmu','pierce'] and keys in chain:
   out+=f'<div class="wrap note"><strong>Before you book</strong><p>{msg}</p>{link(ref,label+" →","under")}</div>';break
 if k in options:
  heading,*cols=options[k]
  out+='<section class="wrap options"><h2>'+heading+'</h2><div>'+''.join('<section><h3>'+h+'</h3><p>'+txt+'</p></section>' for h,txt in zip(cols[::2],cols[1::2]))+'</div></section>'
 if k in ('team','services','facials','skin','products','programs','pmu','shop','news','pierce','training','inj','laser','about','brows'):return out+cards(r,{'team':'Our providers','products':'On our shelves','news':'Read the guides','services':'Find a treatment'}.get(k,'Explore your options'))+faqs(k)
 return out+faqs(k)+cards(r,'More at Amor' if not studio(k) else 'Related services')
def footer():
 return f'''<footer><div class="wrap"><div>{link('home',img('logo'))}<p>126 E City Center St<br>St. George, UT 84770</p>{link(maps,'Get directions →')}</div><div><small>Visit Amor</small><p>Mon – Fri · 10 am – 5 pm</p>{link(phone,'435-218-6340')}{link('mailto:office@amormedspa.com','office@amormedspa.com')}</div><div><small>Discover</small>{link('team')}{link('news')}{link('events')}{link('jobs')}{link('https://www.google.com/search?q=Amor+Med+Spa+St+George+reviews','Read Google reviews →')}</div><div><small>Plan a visit</small>{link('book')}{link('gift')}{link('members')}{link('app')}{link('https://amormedspa.com/payment-plans/','Payment plans →')}</div></div></footer>'''
foot=footer()
for k,(t,i,d,q,a,r) in P.items():
 head=header().replace('href="#main"',f'href="{url(k)}#main"')
 chain=crumb(k);loc=base+paths[k];title=t+('' if 'St. George' in t or len(t)>34 else ' in St. George, UT')+' | Amor Med Spa'
 typ='ProfilePage' if parent[k]=='team' else 'ContactPage' if k=='contact' else 'AboutPage' if k=='about' else 'CollectionPage' if k in parent.values() else 'WebPage'
 org={'@type':'DaySpa','@id':base+'#amor','name':'Amor Med Spa & Aesthetics','url':base,'image':base+asset('7'),'logo':base+asset('logo'),'telephone':'+14352186340','openingHours':'Mo-Fr 10:00-17:00','address':{'@type':'PostalAddress','streetAddress':'126 E City Center St','addressLocality':'St. George','addressRegion':'UT','postalCode':'84770','addressCountry':'US'}}
 page={'@type':typ,'url':loc,'name':t,'description':d,'image':base+asset(i),'publisher':{'@id':base+'#amor'},'breadcrumb':{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':n+1,'name':P[x][0],'item':base+paths[x]} for n,x in enumerate(chain)]}}
 if typ=='ProfilePage':page['mainEntity']={'@type':'Person','name':t,'description':d,'image':base+asset(i)}
 elif parent[k]=='news':page['mainEntity']={'@type':'Article','headline':t,'image':base+asset(i),'articleBody':d+' '+a}
 elif parent[k]=='products':page['mainEntity']={'@type':'Product','name':t,'description':d,'image':base+asset(i),'brand':'ZO Skin Health'}
 elif 'services' in chain or studio(k) or k in ['seasonal','custom','skinconsult']:page['mainEntity']={'@type':'Service','name':t,'provider':{'@type':'Organization','name':'Ink Lovers'} if studio(k) else {'@id':base+'#amor'},'areaServed':'St. George, UT','description':d}
 schema=json.dumps({'@context':'https://schema.org','@graph':[org,page]},ensure_ascii=False)
 folder=Path(paths[k]);folder.mkdir(exist_ok=True,parents=True)
 desc=html.escape(d if len(d)<162 else d[:155].rsplit(' ',1)[0]+'…')
 (folder/'index.html').write_text(f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><base href="{'../'*paths[k].count('/') or './'}"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>{html.escape(title)}</title><meta name="description" content="{desc}"><link rel="canonical" href="{loc}"><meta property="og:title" content="{html.escape(title)}"><meta property="og:description" content="{desc}"><meta property="og:image" content="{base+asset(i)}"><meta property="og:url" content="{loc}"><link rel="stylesheet" href="style.css?v=3"><script type="application/ld+json">{schema}</script><script defer src="catalog.js"></script><script defer src="app.js?v=3"></script></head><body data-page="{k}">{head}<main id="main">{home() if k=='home' else content(k)}</main>{foot}</body></html>''')
Path('catalog.js').write_text('const catalog='+json.dumps({k:[url(k),p[0],p[2]] for k,p in P.items()},ensure_ascii=False))
