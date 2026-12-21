"""Render the service guide directory, individual guides and related downloads.
The markers belong only to this renderer. It never rewrites surrounding content.
"""
import json,re
from html import escape as e
from pathlib import Path
root=Path(__file__).resolve().parents[1]
guides=json.loads((root/'src/treatment-guides.json').read_text())
start='<!-- Guide start -->'
end='<!-- Guide end -->'
download='<svg aria-hidden="true" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>'
right='<svg aria-hidden="true" viewBox="0 0 24 24" stroke-linejoin="round" stroke-linecap="round"><path d="m9 6 6 6-6 6"/></svg>'
hub='med-spa-services/'
cards=json.loads((root/'src/guide-cards.json').read_text())

def photo(key):
 art=cards['media'][key]
 alt=e(art['alt'])
 if 'request' in art:
  code=art['request']
  media=f'<i aria-label="Photo needed for {alt} · {code}" class="shot-gap photo-gap" data-shot="{code}" id="shot-{code}" role="img">{alt}</i>'
 else:
  media=f'<img alt="{alt}" title="{alt}" src="{art["src"]}" style="object-position:{art["position"]}" loading="lazy" decoding="async"/>'
 return f'<figure class="guide-image">{media}</figure>'

def button(slug,text='Download PDF',style=''):
 name='All Eight Treatment Guides' if slug=='treatment-guides' else guides[slug]['name']
 return f'<button type="button" class="guide-download {style}" data-guide="{e(slug)}" data-label="{e(name)}" aria-label="{e(text)} – {e(name)}" aria-haspopup="dialog">{download}{e(text)}</button>'
def guide(slug,g):
 options=''.join(f'<div><dt>{e(label)}</dt><dd>{e(text)}</dd></div>' for label,text in g['options'])
 steps=''.join(f'<li>{e(i)}</li>' for i in g['steps'])
 items=''.join(f'<li>{e(i)}</li>' for i in g['bring'])
 faq=''.join(f'<details><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q,a in g['faqs'])
 details=cards['guides'][slug]
 compare,bring,steps_title,faq_title=map(e,details['headings'])
 brand='Ink Lovers' if g['ink'] else 'Amor Med Spa'
 return f'''<div class="visit-guide wrap" id="patient-guide" role="region" aria-labelledby="patient-guide-heading">
 <div class="guide-head guide-feature">{photo('full-'+slug)}
 <div class="guide-copy"><small class="guide-subtitle">{e(details['subtitle'])}</small>
 <h2 id="patient-guide-heading">{e(g['name'])}</h2><p>{e(details['introduction'])}</p></div>
 <div class="guide-file">{button(slug,'Download '+details['pdfLabel']+' PDF')}<span>2 pages &nbsp; · &nbsp; {brand} in St. George, UT</span></div></div>
 <div class="guide-columns"><div><h3>{compare}</h3><dl>{options}</dl></div>
 <div class="guide-prepare"><h3>{bring}</h3><ul>{items}</ul><h3>{steps_title}</h3><ol>{steps}</ol></div></div>
 <div class="guide-answers"><div><h3>{faq_title}</h3><div>{faq}</div></div>
 <div class="guide-conversation"><small>{e(details['prompt'])}</small><blockquote>“{e(g['ask'])}”</blockquote><a href="{hub}#treatment-guides">Browse All Treatment Guides {right}</a></div></div></div>'''
def directory():
 entries=[]
 for slug,g in guides.items():
  details=cards['guides'][slug]
  heading=e(g['title'])
  entry=f'''<li id="guide-card-{slug}">{photo('list-'+slug)}
  <div class="guide-copy"><small class="guide-subtitle">{e(details['subtitle'])}</small>
  <h3><a href="{g['path']}#patient-guide" aria-label="Read the {e(g['name'])} online"><span>{heading}</span>{right}</a></h3>
  <p>{e(details['summary'])}</p></div>
  {button(slug,'Download '+details['pdfLabel']+' PDF','guide-inline')}</li>'''
  entries.append(entry)
 return f'''<div class="visit-guide guide-directory wrap" id="treatment-guides" role="region" aria-labelledby="guide-directory-title">
 <div class="guide-head"><div><small>Amor Med Spa · St. George, Utah</small><h2 id="guide-directory-title">Med Spa Treatment Guides</h2><p>Choose a treatment to read the guide online. Each two-page PDF includes a first-visit checklist, questions to ask your provider and space for appointment notes.</p></div>
 <div class="guide-file">{button('treatment-guides','Download All Guides')}<span>One PDF &nbsp; · &nbsp; 8 guides &nbsp; · &nbsp; 16 pages</span></div></div>
 <ul class="guide-list">{''.join(entries[:4])}</ul>
 <div class="aesthetic-intro" id="aesthetic-guides"><small>Amor Med Spa &amp; Ink Lovers · St. George, Utah</small>
 <h2>Aesthetic Treatment Guides</h2>
 <p>Prepare for a skin care or tattoo removal consultation at Amor. For permanent makeup or piercing appointments, use the Ink Lovers guide to plan your studio visit.</p></div>
 <ul class="guide-list">{''.join(entries[4:])}</ul></div>'''
def related(slug,key):
 g=guides[slug]
 related=cards['related'][key]
 assert related['guide']==slug, key
 label=cards['guides'][slug]['pdfLabel']
 return f'''<div class="visit-guide guide-related wrap" id="patient-guide" role="region" aria-label="{e(g['name'])}">
 {photo(key)}
 <div class="guide-copy"><small class="guide-subtitle">{e(related['subject'])}</small><h3><a href="{g['path']}#patient-guide">{e(g['name'])} {right}</a></h3><p>{e(related['summary'])}</p></div>
 {button(slug,'Download '+label+' PDF')}</div>'''
comparisons={'bbl-vs-moxi':'laser-light','hydrafacial-vs-amor-facial':'facials','skin-care-routine-review':'skin-care','winter-facial-gift-guide':'facials'}
count=0
for page in sorted(root.rglob('index.html')):
 route=page.relative_to(root).as_posix().removesuffix('index.html')
 row=next(((k,g) for k,g in guides.items() if route.startswith(g['path'])),None)
 if route==hub:frag=directory()
 elif row and route==row[1]['path']:frag=guide(*row)
 elif route.startswith('health-and-beauty-news/') and page.parent.name in comparisons:frag=related(comparisons[page.parent.name],page.parent.name)
 elif row and not route.startswith(('skin-care/skin-care-products/','skin-care/skin-care-app/')):frag=related(row[0],page.parent.name)
 else:continue
 s=page.read_text()
 if start in s:
  s=s.split(start,1)[0]+start+frag+end+s.split(end,1)[1]
 else:
  pos=s.index('</section>',re.search(r'<section class="intro(?: [^"]*)?"',s).start())+len('</section>')
  s=s[:pos]+start+frag+end+s[pos:]
 if 'data-guide-mode=' not in s:
  s=s.replace('<html lang="en">','<html lang="en" data-guide-mode="preview">',1)
 if 'guides.css?v=' not in s:
  s=s.replace('</head>','<link href="guides.css?v=2076" rel="stylesheet"/><link href="guide-form.css?v=2076" rel="stylesheet"/><script defer src="guides.js?v=2076"></script></head>',1)
 assert 'data-guide-mode=' in s and 'guides.js?' in s,page
 page.write_text(s)
 count+=1
print('Guide pages and related downloads:',count)
