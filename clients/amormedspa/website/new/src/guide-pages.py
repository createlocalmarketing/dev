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
def button(slug,text='Download PDF',style=''):
 name='All Eight Treatment Guides' if slug=='treatment-guides' else guides[slug]['name']
 return f'<button type="button" class="guide-download {style}" data-guide="{e(slug)}" data-label="{e(name)}" aria-label="{text} – {e(name)}" aria-haspopup="dialog">{download}{text}</button>'
def guide(slug,g):
 options=''.join(f'<div><dt>{e(label)}</dt><dd>{e(text)}</dd></div>' for label,text in g['options'])
 steps=''.join(f'<li>{e(i)}</li>' for i in g['steps'])
 items=''.join(f'<li>{e(i)}</li>' for i in g['bring'])
 faq=''.join(f'<details><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q,a in g['faqs'])
 title='Your First Studio Visit' if g['ink'] else 'New Patient Steps'
 brand='Ink Lovers' if g['ink'] else 'Amor Med Spa'
 return f'''<div class="visit-guide wrap" id="patient-guide" role="region" aria-labelledby="patient-guide-heading">
 <div class="guide-head"><div><small>{brand} &nbsp; / &nbsp; Before Your Visit</small>
 <h2 id="patient-guide-heading">{e(g['name'])}</h2><p>{e(g['intro'])}</p></div>
 <div class="guide-file">{button(slug,'Download Guide PDF')}<span>2 pages &nbsp; · &nbsp; Includes a visit notes page</span></div></div>
 <div class="guide-columns"><div><h3>Compare Your Options</h3><dl>{options}</dl></div>
 <div class="guide-prepare"><h3>What to Bring</h3><ul>{items}</ul><h3>{title}</h3><ol>{steps}</ol></div></div>
 <div class="guide-answers"><div><h3>Frequently Asked Questions</h3><div>{faq}</div></div>
 <div class="guide-conversation"><small>A Question to Ask</small><blockquote>“{e(g['ask'])}”</blockquote><a href="{hub}#treatment-guides">Browse All Treatment Guides {right}</a></div></div></div>'''
def directory():
 entries=[]
 for slug,g in guides.items():
  heading=e(g['title'])
  entry=f'''<li><a href="{g['path']}#patient-guide"><span>{heading}</span>{right}</a><p>{e(g['intro'])}</p>{button(slug,'Download PDF','guide-inline')}</li>'''
  entries.append(entry)
 return f'''<div class="visit-guide guide-directory wrap" id="treatment-guides" role="region" aria-labelledby="guide-directory-title">
 <div class="guide-head"><div><small>Planning Your Visit</small><h2 id="guide-directory-title">Med Spa Treatment Guides</h2><p>Choose a guide to read online or download a two-page PDF. Each includes appointment options, what to bring, first-visit steps, answers to common questions and space for notes.</p></div>
 <div class="guide-file">{button('treatment-guides','Download All Guides')}<span>One PDF &nbsp; · &nbsp; 8 guides &nbsp; · &nbsp; 16 pages</span></div></div>
 <ul class="guide-list">{''.join(entries[:4])}</ul>
 <h2 id="aesthetic-guides">Aesthetic Treatment Guides</h2>
 <p>Plan your skin care routine or tattoo removal visit at Amor. For permanent makeup and piercings, book directly with Ink Lovers.</p>
 <ul class="guide-list">{''.join(entries[4:])}</ul></div>'''
def related(slug):
 g=guides[slug]
 return f'''<div class="visit-guide guide-related wrap" id="patient-guide" role="region" aria-label="{e(g['name'])}">
 <div><small>Before Your Visit</small><a href="{g['path']}#patient-guide">{e(g['name'])} {right}</a><p>Read what to bring, how to plan your first visit and which questions to ask.</p></div>
 {button(slug,'Download Guide PDF')}</div>'''
comparisons={'bbl-vs-moxi':'laser-light','hydrafacial-vs-amor-facial':'facials','skin-care-routine-review':'skin-care','winter-facial-gift-guide':'facials'}
count=0
for page in sorted(root.rglob('index.html')):
 route=page.relative_to(root).as_posix().removesuffix('index.html')
 row=next(((k,g) for k,g in guides.items() if route.startswith(g['path'])),None)
 if route==hub:frag=directory()
 elif row and route==row[1]['path']:frag=guide(*row)
 elif route.startswith('health-and-beauty-news/') and page.parent.name in comparisons:frag=related(comparisons[page.parent.name])
 elif row and not route.startswith(('skin-care/skin-care-products/','skin-care/skin-care-app/')):frag=related(row[0])
 else:continue
 s=page.read_text()
 if start in s:s=s.split(start,1)[0]+s.split(end,1)[1]
 pos=s.index('</section>',re.search(r'<section class="intro(?: [^"]*)?"',s).start())+len('</section>')
 s=s[:pos]+start+frag+end+s[pos:]
 if 'data-guide-mode=' not in s:
  s=s.replace('<html lang="en">','<html lang="en" data-guide-mode="preview">',1)
  s=s.replace('</head>','<link href="guides.css?v=2076" rel="stylesheet"/><link href="guide-form.css?v=2076" rel="stylesheet"/><script defer src="guides.js?v=2076"></script></head>',1)
 assert 'data-guide-mode=' in s and 'guides.js?' in s,page
 page.write_text(s)
 count+=1
print('Guide pages and related downloads:',count)
