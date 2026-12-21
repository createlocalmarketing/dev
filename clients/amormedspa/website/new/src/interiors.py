"""One-time static preview migration. Read the unmodified 0a8dab2b site from a separate directory.
Usage: python src/interiors.py /path/to/baseline/new. Never use on the live site.
"""
from pathlib import Path
from html import escape as e
from urllib.parse import urlsplit
from bs4 import BeautifulSoup as BS, Comment
import csv, sys, json, re, copy
from collections import Counter
from inject_nav import update, update_app, BRANDS

D=Path(__file__).resolve().parents[1]
BASE=Path(sys.argv[1]).resolve()
if BASE==D or 'inside-banners' in (BASE/'skin-care/index.html').read_text(): raise ValueError('Supply an unmodified baseline in a different folder.')
ORIGIN='https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/'
PH='tel:+14352186340'
INK='tel:+14352503151'
NEU='injectables/neurotoxins'
DERM='injectables/dermal-fillers'
BIO='injectables/biostimulators'
OLD='med-spa-services/injectables-fillers'
def remap(txt):
    return txt.replace(OLD+'/wrinkle-relaxers',NEU).replace(OLD,'injectables')
def read(f):return remap((BASE/f).read_text()).replace('?v=2076','?v=2101')
def put(f,text):
    (D/f).parent.mkdir(parents=True,exist_ok=True)
    (D/f).write_text(text)
def data(f):return json.loads((D/'src'/f).read_text())
def parse(s):return BS(s,'lxml')
def node(s):return BS(s,'html.parser').find()
def txt(n):return ' '.join(n.get_text(' ',strip=True).split()) if n else ''
def anchor(href,label,cls=''):
    ext=' target="_blank" rel="nofollow noopener noreferrer"' if 'https://' in href else ''
    return f'<a class="{cls}" href="{e(href)}"{ext}>{e(label)}</a>'
def phrase(s,limit=139):
    s=' '.join(s.split())
    sentences=re.split(r'(?<=[.?!]) (?=[A-Z])',s.replace('St. George','St.·George'))
    short=sentences[0].replace('St.·','St. ')
    if len(s)<=limit:return s
    return short if len(short)>26 else s
def label(s):
    s=s.replace(' in St. George','').replace('The Amor Facial','Amor Facial')
    return s
def slot(subject,kind='photo'):
    global serial
    serial+=1
    code=f'AM-{serial:04d}'
    return f'<i class="shot-gap {kind}-gap" data-shot="{code}" id="shot-{code}" role="img" aria-label="{kind.capitalize()} needed · {e(subject)} · {code}">{e(subject)}</i>'
def qa(pair):
    return f'<details><summary>{e(pair[0])}</summary><p>{e(pair[1])}</p></details>'
def add_after(parent,html):
    parent.insert_after(node(html))
def booklink(page,key):
    if page.startswith(('permanent-makeup','piercings','training/permanent')):return (INK,'Call Ink Lovers')
    if page.startswith('training'):return (PH,'Ask About Training')
    if page=='about/jobs':return (PH,'Ask About Careers')
    if page.startswith('injectables'):return ('book/?service='+key,'Book a Free Consult')
    if page.startswith('about/team/') and key not in ('medteam','pmuteam'):return ('book/?service='+key,'Request a Visit')
    if key=='book':return ('https://booking.amormedspa.com/webstoreNew/services/f49b5cc9-8aae-4e15-9c49-5460bb87e616','Open Booking Calendar')
    if key=='contact':return (PH,'Call Amor')
    return ('book/?service='+key if page.startswith(('med-spa-services','skin-care')) else 'book/','Book a Free Consult')
def route_name(path):
    if path in inj:return inj[path]['name']
    return next((n[1] for n in catalog.values() if n[0]==path+'/'),path)
def extra_links(links):
    return '<div class="topic-links">'+''.join(anchor(l,t) for l,t in links)+'</div>'
def update_meta(s,page,name,desc,title):
    canonical=ORIGIN+page+'/'
    s.title.string=title
    for k,v in [('title',title),('description',desc),('url',canonical)]:
        for m in s.select(f'meta[property="og:{k}"],meta[name="{k}"],meta[name="twitter:{k}"]'):m['content']=v
    s.select_one('link[rel="canonical"]')['href']=canonical
    s.find('base')['href']='../'*(page.count('/')+1)
    ld=s.select_one('script[type="application/ld+json"]')
    graph=json.loads(ld.string)
    obj=graph['@graph'][1]
    trail=[('Home','')]+[(route_name(p),p+'/') for p in parents(page)+[page]]
    obj.update(url=canonical,name=name,description=desc,breadcrumb={'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','name':n,'position':i+1,'item':ORIGIN+p}for i,(n,p)in enumerate(trail)]})
    if page in inj:
        obj['@type']='CollectionPage' if len(page.split('/'))<3 else 'WebPage'
        if page.endswith('masseter-botox'):
            obj.pop('mainEntity',None)
        else:
            obj['mainEntity']={'@type':'Service','name':name,'provider':{'@id':ORIGIN+'#amor'},'areaServed':'St. George, UT','description':desc}
        obj['citation']=inj[page]['source']
    ld.string=json.dumps(graph,ensure_ascii=False,separators=(',',':'))
def parents(path):
    parts=path.split('/')
    return ['/'.join(parts[:i]) for i in range(1,len(parts))]
def crumbs(path):
    return '<div class="bc">'+ ' / '.join([anchor('./','Home')]+[anchor(p+'/',route_name(p)) for p in parents(path)])+'</div>'
def address(p):return p+'/'
def faq_section(qs,name,book):
    return node(f'''<section class="wrap qa"><div class="qa-context">{slot(name+' consultation with Iris Wright, RN')}<small>Questions for Your Injector</small><h2>{e(name)} FAQs</h2><p>Bring your treatment dates, the product names and any concerns about your previous experience.</p>{anchor(*book,'btn')}</div><div>{''.join(qa(q)for q in qs)}</div></section>''')
def tile(p,section):
    item=inj[p]; n=item['name']
    return f'''<article class="boxed"><a class="card" href="{p}/"><figure>{slot(n+' · '+section+' at Amor')}</figure><section><small>{section}</small><strong>{e(n)}</strong><p>{e(item['intro'])}</p></section><span class="card-action">Explore {e(n)}</span></a><div class="boxqa">{qa(item['faq'][0])}</div></article>'''
def family(s,p):
    if p not in ('injectables',NEU,DERM,BIO):return
    children=[x for x in inj if x.startswith(p+'/') and x.count('/')==p.count('/')+1]
    items=[('Treatment Families','Compare Injectable Options',children)] if p=='injectables' else [
        ('Products','Compare '+{'neurotoxins':'Neurotoxin Brands','dermal-fillers':'Filler Families','biostimulators':'Sculptra & Radiesse'}[p.split('/')[-1]],[x for x in children if x.split('/')[-1] in BRANDS]),
        ('Treatment Goals','Explore by Treatment Area',[x for x in children if x.split('/')[-1] not in BRANDS])]
    insert=s.main.select_one('.intro')
    for kind,title,paths in items:
        if not paths:continue
        group=node(f'<section class="wrap block inj-choices"><div class="heading"><div><small>{kind}</small><h2>{e(title)}</h2></div></div><div class="grid">{"".join(tile(x,kind) for x in paths)}</div></section>')
        insert.insert_after(group);insert=group
def action_label(n):
    return 'Compare '+n if len(n)<25 else 'Plan Your Visit'
def newpage(page,item):
    s=parse(read(OLD+'/wrinkle-relaxers/botox/index.html'))
    name=item['name'];key='inj-'+page.split('/')[-1]
    s.body['data-page']=key
    catalog[key]=[page+'/',name,item['intro']]
    guide=copy.deepcopy(s.select_one('.visit-guide'))
    s.main.clear()
    book=booklink(page,key)
    s.main.append(node(f'''<section class="intro"><div class="wrap"><div>{crumbs(page)}<small>St. George, Utah   /   Amor Med Spa</small><h1>{e(name)}</h1><p>{e(item['intro'])}</p><div class="actions">{anchor(*book,'btn')}{anchor(PH,'435-218-6340','under')}</div></div>{slot(name+' · consultation at Amor in St. George')}</div></section>'''))
    s.main.append(Comment(' Guide start '))
    s.main.append(guide)
    s.main.append(Comment(' Guide end '))
    s.main.append(faq_section(item['faq'],name,book))
    return s
def redirect(src,dest):
    href='../'*(src.count('/')+1)+dest+'/'
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{e(route_name(dest))} | Amor Med Spa</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="{ORIGIN}{dest}/"><script>location.replace({json.dumps(href)}+location.search+location.hash)</script><meta http-equiv="refresh" content="0; url={href}"></head><body><a href="{href}">Go to {e(route_name(dest))}</a></body></html>'''
def clinical(s,p,d,book):
    name=d['name']; tox=p.startswith(NEU)
    mix=p=='injectables'
    fda='https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers'
    labelurl='https://www.rxabbvie.com/pdf/botox-cosmetic_pi.pdf'
    med='Certain medicines and conditions that affect your muscles or nerves can change your risk. Tell your clinician about trouble swallowing or breathing, previous reactions to a toxin, and any infection where treatment is planned.' if tox else 'Tell the clinician about allergies, previous injections or implants and any past reactions. Ask whether the specific product is appropriate for the area you want to treat and how the team would handle a complication.'
    warning=''
    if tox or mix:
        warning+='<p><strong>Boxed warning for botulinum toxins.</strong> Effects may spread beyond the treated muscles hours to weeks after injection. Trouble speaking, swallowing or breathing can be life-threatening. Seek emergency medical help immediately if any of these symptoms develop.</p>'
    if not tox:
        warning+='<p><strong>Urgent signs after filler.</strong> In rare cases, filler can block a blood vessel. Seek emergency care immediately for unusual pain, changes in vision, white, gray or blue skin near the injection, or stroke symptoms such as sudden facial weakness or difficulty speaking.</p>'
    links=[(d['source'],'Review the '+name+' Source')]
    if not tox and d['source']!=fda:links.append((fda,'FDA Filler Safety'))
    if mix:links.append((labelurl,'Botox Cosmetic Label'))
    if p.count('/')>1:
        parent=p.rsplit('/',1)[0]
        links.append((parent+'/', 'Compare '+route_name(parent)))
    else:links.append(('injectables/#patient-guide','Read the Injectables Guide'))
    if p.endswith('/botox'):
        links.extend([(NEU+'/'+u+'/',t) for u,t in [('forehead-lines','Forehead Lines'),('frown-lines','Frown Lines'),('crows-feet','Crow’s Feet'),('neck-bands','Neck Bands'),('lip-flip','Lip Flip · Off-Label')]])
    if p.endswith('/dysport') or p.endswith('/xeomin') or p.endswith('/daxxify'):links.append((NEU+'/botox/','Compare with Botox'))
    if p.endswith('/lip-flip'):links.append((DERM+'/lip-filler/','Lip Flip vs. Filler'))
    if p.endswith('/lip-filler'):links.append((NEU+'/lip-flip/','Compare with a Lip Flip'))
    patch=node(f'''<section class="wrap topic-clinic"><figure>{slot('Iris discussing '+name+' options, risks and follow-up at Amor','video')}</figure><div><small>Amor Med Spa · St. George, UT</small><h2>Your {e(name)} Consultation</h2>
    <p>At a 30-minute tox and filler consultation, show <a href="about/team/iris-wright/">Iris Wright, RN</a>, the feature you want to discuss. Talk through alternatives, including waiting. Medical director Carolyn Hansen, NP, oversees clinical care at Amor.</p>
    <ol><li><strong>Review your history.</strong> {e(med)}</li><li><strong>Compare the plan.</strong> Ask which product and area the clinician recommends, whether the use is FDA-approved or off-label, and what would make it better to postpone.</li><li><strong>Plan your follow-up.</strong> Before you leave, get written aftercare instructions, a contact for questions and a date to assess the result. Ask about bruising, swelling and restrictions that could affect your plans.</li></ol>
    <div class="safety-copy">{warning}</div>{extra_links(links)}</div></section>''')
    for el in s.main.select('main > .note,main > .provider-byline'):
        if el.select_one('img,.shot-gap') is None:el.decompose()
    q=s.main.select_one('.qa')
    q.insert_before(patch)
    supplied=[
       ('What do I need for my '+name+' estimate?',d['cost']+' Bring the date of any earlier treatment, the exact product if you know it, and the areas you want to compare. Ask for the visit total in writing, including the cost of follow-up.'),
       ('Can I have a consultation without treatment?', 'Yes. You can use your appointment to discuss '+name+' without deciding that day. Share your goals, timing and budget, ask what would rule out treatment, and take the written plan home. A consultation does not reserve a procedure or guarantee eligibility.')]
    existing={txt(x) for x in q.select('summary')}
    for pair in d['faq']+supplied:
        if pair[0] not in existing:q.select_one('details').parent.append(node(qa(pair)))
def segment(tag,heading,paragraphs,action,shot,ident,links=None):
    body=''.join(f'<p>{e(x)}</p>' for x in paragraphs if x)
    return node(f'''<section class="wrap topic-row" id="{ident}"><figure>{slot(shot)}</figure><div><small>{e(tag)}</small><h2>{e(heading)}</h2>{body}{extra_links(links) if links else ''}<div class="actions">{anchor(*action,'btn')}</div></div></section>''')

def offer(page,key,name):
    if page.startswith(('piercings','permanent-makeup','training')):
        return ('Upcoming '+('Classes' if page.startswith('training') else 'Studio Appointments'),'Availability This Month',
            f'Ask about openings for {name}, the booking fee and what the quoted price includes before you choose a date.',
            'Amor retail promotions and treatment memberships have separate terms. Confirm your appointment directly with the studio and ask how to change dates if needed.',INK if page.startswith(('piercings','permanent-makeup','training/permanent')) else PH,'Check Availability',False)
    if page.startswith('skin-care') or key in ['shop','routine','offers']:
        return ('20% Off Skin Care','December 5–31, 2026',
            'Save on eligible skin care at Amor in St. George. Call with the brand, product and size so we can check the shelf before you come in.',
            'A qualifying $75 product costs $60 before tax. Ask about ZO Skin Health, Skinbetter Science and SkinCeuticals. Compare the sale price with your membership price. The discounts do not stack.', 'skin-care/skin-care-products/' if key!='products' else PH,'Shop Skin Care' if key!='products' else 'Check Product Stock',True)
    if key in ['facials','amor','guide','winter','seasonal','services','events']:
        return ('Cashmere Veil Facial','December 2026 · Seasonal Facial','Set aside 50 minutes for Amor’s December facial. Ask the front desk which openings fit your plans in St. George.','Confirm the seasonal menu and price when you book. Mention any recent treatments before deciding whether to schedule a facial this month.', 'events/cashmere-veil-facial/' if key!='seasonal' else PH,'See the Seasonal Facial' if key!='seasonal' else 'Call for Facial Times',True)
    if page.startswith('injectables'):
        return (name+' Offers','This Month at Amor','Request a current quote for '+name+'. Compare the visit price with eligible member benefits before committing to a treatment.','Amor’s current offers page lists promotions and their end dates. A gift card bonus or a retail sale does not change your injectable price. Confirm the exact product, any minimum purchase and follow-up costs first.','special-offers/','Check Current Offers',False)
    if key in ['gift','members','app','payments','about','contact','book'] or page.startswith('areas-we-serve'):
        return ('20% Gift Card Bonus','December 5–31, 2026','A qualifying $100 Amor gift card earns a separate $20 bonus card. Contact the spa after purchase to claim the bonus.','Check redemption terms and eligible services with reception. Gift card bonuses and other promotional discounts cannot be combined.', 'gift-cards/' if key!='gift' else 'special-offers/','See Gift Card Terms',True)
    if page=='about/jobs':
        return ('Introduce Yourself to Amor','Opportunities This Month','Call reception to ask about current openings and where to send a résumé.','Tell us your specialty, the license you hold and the days you’re available in St. George. Keep patient details out of any work samples.',PH,'Call About Careers',False)
    if page in visitors:
        return ('This Month at Amor','St. George Specials','Check the current offers before planning a visit to our downtown St. George studio.','Look for start and end dates, eligible services and any booking conditions. Call reception if you plan to use an existing membership or credit.','special-offers/','Explore Current Offers',False)
    return (name+' Offers','This Month at Amor','Check the current specials and ask reception whether your appointment qualifies for a member rate or a seasonal offer.','Compare the total for your planned visits, including anything priced separately. Confirm dates before paying. A featured treatment or a product sale may have different terms.','special-offers/','See Current Specials',False)

def review_destination(page):
    if page.startswith(('permanent-makeup','piercings')):return ('about/featured-customers/','Read Studio Stories')
    if page.startswith('training'):return ('about/team/mary-love/','Meet Your Educator')
    return ('about/reviews/','View All Reviews')

def read_destination(page,key):
    if page.startswith(('skin-care','shop')) and key!='app':return ('health-and-beauty-news/skin-care-routine-review/','Read the Routine Guide')
    if key in ('bbl','moxi','laser'):return ('health-and-beauty-news/bbl-vs-moxi/','Compare BBL & MOXI')
    if key in ('facials','amor','hydro','derm','peel'):return ('health-and-beauty-news/hydrafacial-vs-amor-facial/','Compare Facial Appointments')
    if page.startswith('injectables'):return ('injectables/#patient-guide','Read the Injectables Guide')
    if page.startswith('permanent-makeup'):return ('permanent-makeup/#patient-guide','Read the Permanent Makeup Guide')
    if page.startswith('piercings'):return ('piercings/#patient-guide','Read the Piercing Guide')
    if key in ('hair','tattoo'):return (page+'/#patient-guide','Read the Treatment Guide')
    if page.startswith('training'):return ('about/team/mary-love/','Meet Mary Love')
    return ('health-and-beauty-news/','Explore Health & Beauty News')

def headlines(page,key,n,d):
    return titles_by_route[page]

def service_content(s,page,key,name,d,book):
    tox=page.startswith(NEU); cosmetic=page in inj
    studio=page.startswith(('permanent-makeup','piercings'))
    course=page.startswith('training')
    n=name.replace('Botox Cosmetic','Botox')
    intro=s.select_one('main > .intro')
    intro['id']='care-options'
    existing=txt(intro.select_one('p'))
    if cosmetic:clinical(s,page,d,book)
    faq=s.select_one('main > .qa')
    if not faq:
        faq=faq_section([],n,book);s.main.append(faq)
    faq['id']='common-questions'
    if not cosmetic:
        for pair in d['faq']:
            faq.select_one('details').parent.append(node(qa(pair)))
    titles=headlines(page,key,name,d)
    n0,tq,tc,tt,tr=titles
    detail=d['detail']
    if not intro.select_one('.topic-detail'):
        intro.select_one('.actions').insert_before(node(f'<p class="topic-detail">{e(detail)}</p>'))
    option_lead=phrase(existing)
    focus=d['faq'][int(page.split('/')[-1] in {'frown-lines','rha','revanesse','chin-filler','sculptra','skin-care-consultation','dermaplaning','tattoo-removal'})]
    faq_lead=focus[0]+' '+phrase(focus[1],95)
    if len(faq_lead)>177:faq_lead=d['faq'][0][0]+' '+d['faq'][1][0]
    cost_lead=phrase(d['cost']);tips_lead=d['tips'][0];results_lead=phrase(d['results'])
    tipstext=list(d['tips']);resultstext=[d['results']]
    costtext=[d['cost']]
    costaction=('memberships/','Compare Memberships')
    costextra=[('payment-plans/','Treatment Costs & Financing')]
    if course or studio:
        costaction=book;costextra=[]
        costtext.append('Confirm the booking fee, balance due and rescheduling terms with the studio. Ask which supplies are included before you reserve a place.' if course else 'Ask the studio for the full price before reserving a time. Confirm what you would pay for a follow-up visit and whether a booking fee counts toward your balance.')
    else:
        costtext.append('On eligible purchases, Essentials offers 10% off, Glow 15% and VIP 20%. Compare your actual spending with the monthly fee. Event pricing cannot be combined with a member discount.')
    if key=='skin':
        option_lead='Shop ZO Skin Health by what you need next, from a calming toner to a sunscreen you’ll wear every day.'
        faq_lead='Do you need a facial, a product review or a longer plan? Find out what to bring and when a consultation makes sense.'
        cost_lead='Compare Essentials, Glow and VIP against what you actually spend on products and visits each month.'
        tips_lead='Lay your bottles out in the order you use them. Look for two products doing the same job before adding a third.'
        results_lead='Read Taylor’s experience with HydraFacial and ZO Skin Health, then see how to compare progress photos.'
        intro.select_one('.actions').insert(0,node(anchor('skin-care/skin-care-products/','Shop Skin Care Products','btn')))
        costtext.append('Essentials is $49 a month, Glow is $99 and VIP is $149. On a $100 eligible retail purchase the savings are $10, $15 or $20 before tax, separate from the monthly fee. Ask how credits can be used before choosing a tier.')
    if key=='botox':
        option_lead='Compare forehead lines, the “11s” between your brows, crow’s feet and vertical neck bands with a nurse injector.'
        faq_lead='Ask Iris what the injections can feel like, what you might notice afterward and how to plan your schedule.'
        cost_lead='A unit price tells only part of the story. Compare the number of areas, total units and what a follow-up would cost.'
        tips_lead='Bring the names of your daily products and any upcoming facial or laser dates so you can ask about timing before you leave.'
        tipstext.append('Ask for written instructions for washing your face, applying makeup and resuming your usual skin care. Ask whom to contact if you notice new heaviness, asymmetry or a change that concerns you.')
        results_lead='For frown lines between the brows, the product label describes about three to four months of effect. Your experience may differ.'
        resultstext.insert(0,'Botox Cosmetic’s prescribing information describes an effect lasting about three to four months for glabellar lines. That estimate applies to the area between the brows. Ask when to review movement in each area you treated.')
        for pair in [('Does Botox hurt, and should I plan for downtime?', 'The injections can feel like brief pinpricks. Tenderness, bruising or swelling can happen, and experiences vary. If you have a photo session or a public event coming up, share that date before booking. Ask Iris to explain comfort options and activity restrictions.'),('How many Botox units will I need?', 'That depends on which areas are involved and what the clinician sees when you raise your eyebrows, smile and frown. Ask for an estimate that separates the areas and shows the total units, the current unit price and any follow-up fees.'),('When should I ask about a touch-up?', 'Agree on a check-in date with your clinician before leaving. Effects develop over time. An early difference between sides is a reason to contact the team for advice, rather than a reason to book extra units yourself. Discuss the timing and risks of further treatment.')]:
            if pair[0] not in [txt(k) for k in faq.select('summary')]:faq.select_one('details').parent.append(node(qa(pair)))
    if page.split('/')[-1] in ['dysport','xeomin','daxxify']:
        tips_lead='Units are specific to each product. Compare the area, timing and cost of the entire visit with a Botox plan.'
        tipstext.insert(0,'Ask which uses are on the label for '+name+' and which are on the label for Botox Cosmetic. A switch calls for a new clinical assessment. The units of one product cannot be converted directly to the other.')
    if key=='inj':
        tips_lead='A line that appears with a frown and a change in contour at rest call for different questions. Start with the feature you notice.'
        tipstext.insert(0,'Neurotoxins reduce activity in selected muscles. Fillers can change volume and contour. If both are under discussion, ask which concern each product addresses and whether it makes sense to start with only one.')
    if key=='botox':
        tipstext[:2]=['Which products do you use at night? Make a short list of your cleanser, serums, exfoliants and moisturizer. Ask Iris to mark when each one can go back into your routine after your injections.', 'If you also have a facial, peel or laser visit booked, give both providers the appointment dates. Find out whether the order or spacing needs to change.']
        costtext.insert(1,'For a written quote, multiply the quoted price per unit by the number of Botox units in your plan. Then add any separately priced services. If you are comparing two estimates, check that both cover the same areas and follow-up.')
    if key=='skin':
        tipstext.insert(0,'Start with a week of ordinary mornings. Write down which steps you skip, what pills under makeup and when your skin starts feeling tight. Use those notes to pick the first change to discuss at your routine review.')
    if key=='hair':tipstext.append('Ask for instructions specific to your skin and the treated area before returning to outdoor sports, swimming or your normal exfoliation routine. Check what to do if you notice a reaction.')
    if key in ('moxi','peel'):tipstext.append('Share your dates for work, travel and time outdoors. Ask when redness, flaking or changes in texture might be noticeable and when to resume your regular products.')
    if key=='tox':costextra.append((NEU+'/botox/','Botox Consultation'))
    if tox and key not in ('tox','botox'):costextra.append((NEU+'/','Compare Neurotoxins'))
    if key=='hair':costaction=('memberships/laser-hair-removal/','See Laser Memberships')
    if key=='services':costextra.append(('injectables/','Explore Injectables'))
    if key=='skin':costextra.append(('skin-care/skin-care-programs/skin-care-packages/','Compare Skin Care Packages'))
    if cosmetic:
        if page.count('/')==2:
            family_links=[(q+'/',inj[q]['name']) for q in inj if q!=page and q.rsplit('/',1)[0]==page.rsplit('/',1)[0] and (q.split('/')[-1] in BRANDS)!=(page.split('/')[-1] in BRANDS)]
            if family_links:
                intro.select_one('.actions').insert_before(node('<div class="related-paths"><strong>Explore Related Consultations</strong>'+extra_links(family_links)+'</div>'))
        family(s,page)
    if key=='skin':
        intro.select_one('.actions').insert_before(node(extra_links([('skin-care/skin-care-products/zo-calming-toner/','ZO Calming Toner'),('skin-care/skin-care-products/zo-vitamin-c/','Vitamin C'),('skin-care/skin-care-products/zo-brightalive/','Brightalive'),('skin-care/skin-care-products/zo-broad-spectrum-spf-50/','SPF 50')])))
    prooflinks=[('about/featured-customers/','View All Stories'),('https://amormedspa.com/gallery/','Before & After Gallery')] if not (course or studio) else [('about/team/pmu-aesthetics-team/','Meet the Studio Team')]
    if cosmetic:
        prooflinks.insert(0,('about/featured-customers/#new-to-st-george','Choosing Iris as an Injector'))
        if key in ('botox','inj','filler','lips','tox'):
            prooflinks.insert(0,('about/reviews/#injectables','Karamie’s Botox & Filler Visit'))
    elif key in ('skin','hydro','programs','products','skinconsult','custom','facials'):
        prooflinks.insert(0,('about/featured-customers/#home-routine','Taylor’s HydraFacial & ZO Routine'))
    elif key in ('laser','moxi','bbl'):
        prooflinks.insert(0,('about/featured-customers/#laser-visit','Michelle’s BBL & MOXI Visit'))
    elif key in ('brows','pmu','tattoo'):
        prooflinks.insert(0,('about/featured-customers/#brow-restoration','A Fresh Start for Tattooed Brows'))
    elif key=='plips' or page.endswith('lip-blushing'):
        prooflinks.insert(0,('about/featured-customers/#lip-color','A Lip Blush Story'))
    if not (course or studio):resultstext.append('Patient reviews describe personal experiences. A photo alone cannot predict what you’ll see. Ask when each photo was taken and whether the person had other treatments between visits.')
    issues=segment('Planning Your Budget',tc,costtext,costaction, n+' · estimate review without patient information','member-pricing',costextra)
    tips=segment('From the Studio',tt,tipstext,read_destination(page,key),n+' · '+tt+' with a provider','visit-tips')
    results=segment('What to Compare',tr,resultstext,review_destination(page),n+' · authorized comparison with matching angles','results-reviews',prooflinks)
    marker=s.select_one('main > .topic-clinic') or faq
    marker.insert_before(issues)
    marker.insert_before(tips)
    old=s.select_one('main > .voice-focus')
    faq.insert_before(results)
    if old:results.insert_after(old.extract())
    if page.endswith('botox') and key=='botox':
        first=next(q for q in faq.select('summary') if txt(q).startswith('Does Botox hurt'))
        parent=first.parent.parent
        parent.insert(0,first.parent.extract())
    elif key!='skin':
        first=next((q for q in faq.select('summary') if txt(q)==focus[0]),None)
        if first:
            parent=first.parent.parent
            parent.insert(0,first.parent.extract())
    if faq.h2 and tq!=txt(faq.h2):
        faq.h2.string=tq
        if faq.select_one('.qa-context small'):faq.select_one('.qa-context small').string=n+' FAQs'
    issues.insert_before(faq.extract())
    return [
        ('care-options',n0,'Products & Programs' if key=='skin' else 'Explore Your Options',option_lead, 'Shop Skin Care' if key=='skin' else 'Compare Options'),
        ('common-questions',tq,'Questions Before Your Visit',faq_lead,'Read '+(n+' FAQs' if len(n)<16 else 'the FAQs')),
        ('member-pricing',tc,'Your Estimate',cost_lead,'Compare Costs'),
        ('visit-tips',tt,'A Local Guide',tips_lead,'Read the Tips'),
        ('results-reviews',tr,'Results & Experiences' if not course else 'Student Portfolio',results_lead,'See What to Compare')]

def visitor_content(s,page,key,n,rows,book):
    output=[]
    parent=s.select_one('main > .intro')
    group=node('<div class="wrap topic-index"></div>')
    s.main.append(group)
    for i,(title,body,to) in enumerate(rows):
        ident='explore-'+str(i+1)
        linktitle=route_name(to.split('#')[0].split('?')[0].strip('/'))
        if to.startswith(('tel:','mailto:','https://')):linktitle='Contact the Studio'
        elif to.startswith('book/'):linktitle='Book an Appointment'
        elif to.startswith(page+'/#'):linktitle='See '+title
        elif linktitle=='':linktitle='Amor Med Spa'
        if i==0:parent['id']=ident
        item=node(f'<article id="{ident if i else "visit-details"}"><figure>{slot(n+" · "+title)}</figure><div><small>{e(n)}</small><h2>{e(title)}</h2><p>{e(body)}</p>{anchor(to,linktitle,"btn")}</div></article>')
        if i==0:parent.select_one('.actions').insert_before(node(f'<p class="topic-detail">{e(body)}</p>'))
        else:group.append(item)
        lead=phrase(body,110)
        cta=title if len(title)<29 else linktitle
        if len(cta)>38 or cta.startswith('http'):cta='Visit Details'
        output.append((ident,title,n,lead,cta))
    return output

def render(s,page):
    key=s.body['data-page']
    book=booklink(page,key)
    if page in inj:
        i=inj[page]; name=i['name']
        if page.endswith(('masseter-botox','neck-bands')):
            book=(PH,'Ask About Availability')
            s.select_one('.intro .actions .under').decompose()
            s.select_one('.intro .actions a').replace_with(node(anchor(*book,'btn')))
            s.select_one('.qa-context .btn').replace_with(node(anchor(*book,'btn')))
        catalog[key]=[page+'/',name,i['intro']]
        s.select_one('main .bc').replace_with(node(crumbs(page)))
        title=name+' in St. George, UT | Amor Med Spa'
        if page.endswith('masseter-botox'):title='Masseter Botox Questions & Risks | Amor Med Spa'
        update_meta(s,page,name,i['intro'],title)
        s.h1.string=title.split(' |')[0]
    else:
        name=label(txt(s.h1)).removesuffix(", UT")
        if page in coll and 'St. George' not in txt(s.h1):
            if key not in ('app','shop','products','toner','bright','sunscreen','vit','body'):s.h1.string=txt(s.h1)+' in St. George, UT'
    intro=s.select_one('main > .intro')
    bc=intro.select_one('.bc')
    heading=s.h1.extract()
    picture=intro.select_one('.wrap').find_all(recursive=False)[-1].extract()
    intro['class'].append('inside-intro')
    is_treatment=page in inj or page in coll
    if is_treatment:
        series=service_content(s,page,key,name,inj.get(page) or coll.get(page),book)
        short={'services':'Med Spa','skin':'Skin Care','inj':'Injectables','tox':'Neurotoxin','botox':'Botox','bio':'Biostimulator','filler':'Filler','treatments':'Treatment','shop':'Amor','training':'Training','app':'Rewards','laser':'Laser','hair':'Hair Removal','lips':'Lip Filler','tattoo':'Tattoo Removal','plips':'Lip Color','custom':'Custom Care','products':'Skin Care','medteam':'Team','peel':'Peel','moxi':'MOXI','bbl':'BBL','facials':'Facial','micro':'SkinPen','brows':'Brow','packages':'Package','derm':'Dermaplaning','ear':'Ear Piercing','nose':'Piercing','pmu':'PMU','lasered':'Laser Training','pmued':'PMU Training','body':'Piercing','skinconsult':'Consultation','programs':'Program','scar':'Camouflage','areola':'Restoration','para':'Tattooing'}.get(key,name)
        labels=['Shop Skin Care' if key=='skin' else 'Explore '+short,short+' FAQs','Compare Plans' if key=='skin' else short+' Pricing',short+' Tips',short+' Reviews' if key=='skin' else short+' Results']
        if key=='botox':labels=['Explore Botox Areas','Botox FAQs','Botox Pricing','Botox Aftercare','Botox Results']
        if key=='skin':labels[2]='Skin Care Plans'
        if key in ['training','lasered','pmued']:labels[4]='Student Portfolio'
        if page.endswith('masseter-botox'):labels[2]='Assessment Costs'
        series=[(*t[:4],l)for t,l in zip(series,labels)]
    else:series=visitor_content(s,page,key,name,visitors[page],book)
    h,sub,p,detail,href,link,dated=offer(page,key,name)
    if page.endswith('masseter-botox'):
        h,sub,p,detail,href,link,dated=('Jaw Concerns','Questions for a Clinician','Grinding and jaw pain deserve an assessment. Start with your dentist or medical clinician.','Ask about the cause of your symptoms and the options available before considering a cosmetic procedure.','contact/','Contact Amor',False)
    series.append(('this-month',h,sub,p,link))
    offerrow=segment(sub,h,[p,detail],(href,link),name+' · '+h+' at the studio','this-month')
    if dated:offerrow['data-season']='2026-12'
    s.main.append(offerrow)
    titlebar=node('<div class="wrap topic-title"><div></div><div class="topic-quick"></div></div>')
    if bc:titlebar.div.append(bc.extract())
    titlebar.div.append(heading)
    qbar=titlebar.select_one('.topic-quick')
    if is_treatment:qbar.append(node(anchor(page+'/#member-pricing','Pricing & Plans')))
    qbar.append(node(anchor(*book,'btn')))
    intro.insert_before(titlebar)
    region=copy.deepcopy(home_hero)
    region['class'].append('inside-banners')
    region['aria-label']=name+' Highlights'
    stage=region.select_one('.banner-stage');stage.clear()
    region.script.string=region.script.string.replace("first.querySelector('img').loading='eager'","const visual=first.querySelector('img');if(visual)visual.loading='eager'")
    destinations=[]
    opening=5 if dated and (key in ('skin','products','shop','offers','gift','seasonal','services','facials','amor','events') or page.startswith('skin-care/skin-care-products/')) else 0
    for idx,((target,title,subtitle,lead,cta),dot) in enumerate(zip(series,region.select('[data-dot]'))):
        ident='banner-'+target
        dest=page+'/#'+target
        dot['aria-controls']=ident;dot['aria-label']='Show '+title;dot['aria-current']=str(idx==opening).lower()
        # Original page image belongs to its treatment or product, never a different promotion.
        pic=picture if idx==0 else node(slot(name+' · '+title+' · wide banner'))
        if key=='skin' and idx==5:pic=picture
        if key=='skin' and idx==0:pic=node(slot('Skin care products · full ZO shelf at Amor'))
        if idx==opening and pic.name=='img':pic['loading']='eager'
        one=node(f'<article aria-label="{e(title)}" aria-roledescription="slide" class="slide" id="{ident}"><div><small>{e(subtitle)}</small><h2>{e(title)}</h2><p class="subtitle">{e(name if subtitle!=name else "St. George, Utah")}</p><p>{e(lead)}</p><div class="actions">{anchor(dest,cta,"outline")}{anchor(*book,"btn")}</div></div></article>')
        one.insert(0,pic)
        if idx!=opening:one['hidden']=''
        if idx==5 and dated:one['data-feature-month']='2026-12'
        stage.append(one)
        destinations.append((title,dest))
    intro.insert_before(region)
    trail=extra_links([(page+'/#'+t[0],t[4])for t in series[:5]])
    region.insert_after(node('<div class="wrap topic-shortcuts">'+trail+'</div>'))
    sec=intro.select_one('.wrap > div')
    sec.small.insert_after(node(f'<h2>{e(series[0][1])}</h2>'))
    # Preserve comparison tables and first-visit instructions under the lead.
    if page in inj:
        tools=[(NEU+'/','Neurotoxins'),(DERM+'/','Dermal Fillers'),(BIO+'/','Biostimulators'),('about/team/iris-wright/','Iris Wright, RN')]
    elif page.startswith(('permanent-makeup','piercings')):
        tools=[('about/team/pmu-aesthetics-team/','Ink Lovers Team'),('permanent-makeup/','Permanent Makeup'),('piercings/','Piercings'),('contact/','Contact the Studio')]
    else:tools=[('about/team/','Meet the Team'),('payment-plans/','Payment Options'),('about/reviews/','Read Reviews'),('contact/','Hours & Directions')]
    if page in visitors:
        tools=[(visitors[page][0][2],series[0][1])]+tools[1:]
    side=''.join(anchor(x,y) for x,y in tools if x!=page+'/')
    intro.select_one('.wrap').append(node(f'<div class="topic-directory"><figure>{slot(name+" · "+series[0][1]+" · section photo")}</figure><small>Plan Your Visit</small>{side}</div>'))
    if page=='injectables/neurotoxins/botox':
        intro.select_one('.actions').insert_before(node('<p class="topic-detail">The U.S. label also covers moderate to severe vertical neck bands in adults. Ask about availability. A lip flip and masseter treatment are off-label uses in the United States.</p>'))
    closing=node(f'<div class="wrap topic-closing"><div><small>Downtown St. George</small><p>126 E City Center St · St. George, UT 84770</p>{anchor("areas-we-serve/","Directions & Service Areas")}</div><div class="actions">{anchor(*book,"btn")}{anchor("contact/","Contact the Studio","btn")}</div></div>')
    if page=='contact' or book[0]==PH:
        closing.select_one('.btn:last-child').replace_with(node(anchor('areas-we-serve/','Directions to Amor','btn')))
    s.main.append(closing)
    plans[page]=destinations
    return s

def run():
    redirects=[]
    for page in sorted(set(p.parent.relative_to(BASE).as_posix()for p in BASE.rglob('index.html'))|set(inj)):
        path=remap(page)
        if page in inj and page in existing:continue
        if page!=path:
            redirects.append((page+'/',path+'/'))
            put(page+'/index.html',redirect(page,path))
        s=newpage(path,inj[path]) if page in inj else parse(read(Path(page)/'index.html'))
        update(s,routes)
        for style in ('inject-nav.css','inside.css'):
            s.head.append(node(f'<link href="{style}?v=2101" rel="stylesheet"/>'))
        if path in inj or path in coll or path in visitors:s=render(s,path)
        elif path not in ('.','terms-of-service','privacy-policy'): print('Skipped',path)
        if page=='.':
            slide=s.select_one('article.slide h1')
            if slide:
                main=slide.extract()
                s.select_one('.showcase').insert_before(node(f'<div class="wrap home-page-title"><h1>{e(txt(main))}</h1></div>'))
                s.select_one('#banner-amor small').insert_after(node('<h2>Facials, Lasers & Injectables</h2>'))
                s.select_one('#banner-amor .subtitle').string='Personalized Care in St. George'
        put(Path(path)/'index.html',str(s))
    put('catalog.js','const catalog='+json.dumps(catalog,ensure_ascii=False)+';')
    put('app.js',update_app(read('app.js'),routes).replace("if(location.hash.startsWith('#shot-AM-'))","if(location.hash.startsWith('#shot-'))")+'''
// Offer descriptions stay accessible for review while expired offers leave rotation.
document.querySelectorAll('[data-season]').forEach(row=>{
 const current=document.querySelector('.showcase')?.dataset.month
 if(current && current!==row.dataset.season && !new URLSearchParams(location.search).has('media')){
   row.querySelector('h2').textContent='Current Offers at Amor'
   row.querySelector('small').textContent='Specials & Memberships'
   row.querySelector('p').textContent='Check dates and terms with our St. George team before making a purchase.'
   row.querySelectorAll('p')[1].hidden=true
   const a=row.querySelector('.actions a')
   a.textContent='Check Current Specials';a.setAttribute('href','special-offers/')
 }
})
''')
    put('src/treatment-guides.json',read('src/treatment-guides.json'))
    put('src/redirects.csv','Old preview route,New route\n'+''.join(f'{a},{b}\n'for a,b in redirects))
    with (D/'src'/'banner-map.csv').open('w',newline='')as f:
        w=csv.writer(f);w.writerow(['Page','Banner','Heading','Banner URL','Section URL'])
        for page,values in plans.items():
            for i,(title,url)in enumerate(values):w.writerow([page+'/',i+1,title,ORIGIN+url.replace('#','#banner-'),ORIGIN+url])
    print('Inside carousels',len(plans),'legacy redirects',len(redirects))
serial=1100
plans={}
titles_by_route=data('headlines.json')
inj=data('injectables.json')
routes={p:i['name'] for p,i in inj.items()}
visitors=data('visitor.json')
if (D/'src/cities.json').exists(): visitors.update(data('cities.json'))
coll=data('collections.json')
existing={remap(str(p.parent.relative_to(BASE))) for p in BASE.rglob('index.html')}
home_hero=parse(read('index.html')).select_one('.showcase')
catalog=json.loads(read('catalog.js').split('=',1)[1].rstrip(';\n'))
if __name__=='__main__':run()
