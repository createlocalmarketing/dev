"""Print the eight branded patient handouts from the same data as the online guides.

Requires Playwright, Chromium, PyMuPDF and the OFL fonts DM Sans and Lora.
Set GUIDE_FONTS to a directory with the TTFs if not installed on this machine.
"""
import os,json,html,fitz,tempfile,base64
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
demo=os.getenv('GUIDE_DEMO')=='1'
out=Path(os.getenv('GUIDE_OUTPUT',root.parent/('sample-guides' if demo else 'private-guides'))).resolve()
if out==root or root in out.parents:raise ValueError('Choose a PDF directory outside the preview site.')
out.mkdir(exist_ok=True)
fonts=Path(os.getenv('GUIDE_FONTS','/usr/share/fonts/truetype/artifacts'))
guides=json.loads((root/'src/treatment-guides.json').read_text())
def font(name):return next(fonts.rglob(name+'.ttf')).as_uri()
esc=html.escape
css="""
@page {size:letter;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html{font-family:Body,Arial,sans-serif;font-size:11.3pt;line-height:1.42;color:#171717;-webkit-print-color-adjust:exact}
.page{width:612pt;height:792pt;position:relative;display:flex;flex-direction:column;break-after:page}
.page:last-child{break-after:auto}
header,footer{display:flex;align-items:center;justify-content:space-between}
header{background:#121212;color:white;padding:0 40pt;height:76pt;flex:none}
.logo{width:114pt;height:46pt;object-fit:contain;filter:url(#blush)}
.headname{font:22pt Title;color:#f2ceca}
header div:last-child{text-align:right}
header .place{color:#f2ceca;font-size:8.8pt;font-weight:700;letter-spacing:1.5pt;text-transform:uppercase}
header .city{font-size:10pt;margin-top:2pt}
main{margin:26pt 40pt 0}
h1,h2{font-family:Title,Georgia,serif;font-weight:400;line-height:1.16}
h1{font-size:29pt;letter-spacing:-.8pt;margin-bottom:8pt}
h2{font-size:18.5pt;letter-spacing:-.4pt}
.lead{font-size:12pt;line-height:1.36;max-width:510pt}
.group{margin-top:26pt}
.label{font-size:9pt;text-transform:uppercase;letter-spacing:1.5pt;font-weight:700;margin-bottom:6pt}
.facts{margin-top:8pt}
.fact{display:grid;grid-template-columns:150pt 1fr;gap:10pt;border-top:1px solid #d8d3d1;padding:10pt 0}
.fact:last-child{padding-bottom:0}
ul,ol{list-style:none;margin-top:11pt;display:grid;gap:9pt}
li{display:grid;grid-template-columns:19pt 1fr;gap:6pt}
.index{background:#f2ceca;display:flex;align-items:center;justify-content:center;font-weight:700;height:17pt;width:17pt;border-radius:50%;font-size:10pt}
.check{border:1px solid #5d5654;height:11pt;width:11pt;margin-top:2.5pt;margin-left:2pt;border-radius:2pt}
footer{margin:auto 40pt 0;min-height:60pt;border-top:1px solid #282221;font-size:9pt}
footer b,footer a{display:block;font-weight:700;color:#151515;text-decoration:none;font-size:10.5pt}
footer .num{font-size:9pt;letter-spacing:.6pt;text-align:right}
.faq{margin-top:13pt;padding-top:11pt;border-top:1px solid #dad4d2}
.faq b{display:block;font-size:12.4pt;margin-bottom:3pt}
.callout{background:#fcf0ee;margin-top:17pt;padding:13pt 16pt;border-left:3pt solid #efbeba}
.quote{font:14pt/1.32 Title}
.notes{margin-top:18pt}
.notes p{border-bottom:1px solid #c8c4c3;padding:9pt 0 5pt;font-size:10pt;color:#454040}
.compact main{margin-top:19pt}
.compact .group,.compact .notes,.compact .callout{margin-top:13pt}
.compact .faq{margin-top:9pt;padding-top:9pt}
.compact .fact{padding:6pt 0}
.compact ul,.compact ol{margin-top:8pt;gap:5pt}
.compact li,.compact .fact,.compact .faq p{font-size:10.8pt}
"""
for family,fn,weight in [('Body','DMSans_400Regular',400),('Body','DMSans_700Bold',700),('Title','Lora_400Regular',400)]:
 css+=f'@font-face{{font-family:{family};font-weight:{weight};src:url("{font(fn)}")}}'
def render(d):
 ink=d['ink']
 brand='<div class="headname">Ink Lovers</div>' if ink else f'<img class="logo" src="{(root/"media/amor-med-spa-aesthetics-logo.webp").as_uri()}" alt="Amor Med Spa &amp; Aesthetics"/>'
 phone,office,location=('435-250-3151','Ink Lovers','Confirm your studio address with your artist.') if ink else ('435-218-6340','Amor Med Spa & Aesthetics','126 E City Center St, St. George, UT 84770')
 heading='Studio Visit Guide' if ink else 'Patient Guide'
 if demo: heading='Preview · '+heading
 def page(n,body):
  return f'''<article class="page"><header>{brand}<div><div class="place">{heading}</div><div class="city">St. George, Utah</div></div></header>
  <main>{body}</main><footer><div><b>{esc(office)}</b>{location}</div><a href="tel:+1{phone.replace('-','')}">{phone}</a><div class="num">{n} / 2</div></footer></article>'''
 opts=''.join(f'<div class="fact"><b>{esc(k)}</b><span>{esc(v)}</span></div>' for k,v in d['options'])
 steps=''.join(f'<li><span class="index">{i}</span><span>{esc(s)}</span></li>' for i,s in enumerate(d['steps'],1))
 bring=''.join(f'<li><span class="check"></span><span>{esc(s)}</span></li>' for s in d['bring'])
 faqs=''.join(f'<div class="faq"><b>{esc(q)}</b><p>{esc(a)}</p></div>' for q,a in d['faqs'])
 label='Your First Studio Visit' if ink else 'New Patient Steps'
 person='artist' if ink and d['title']!='Piercings' else 'piercer' if ink else 'provider'
 return f'''<!doctype html><html lang="en"><meta charset="utf-8"><title>{esc(d['name'])} | {esc(office)}</title><style>{css}</style><body><svg width="0" height="0" style="position:absolute"><defs><filter id="blush" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .949 0 0 0 0 .808 0 0 0 0 .792 0 0 0 1 0"/></filter></defs></svg>''' + page(1,f'''
 <div class="label">Before Your Visit</div><h1>{esc(d['title'])}</h1><p class="lead">{esc(d['intro'])}</p>
 <div class="group"><h2>Compare Your Options</h2><div class="facts">{opts}</div></div>
 <div class="group"><h2>What to Bring</h2><ul>{bring}</ul></div>
 <div class="group"><h2>{label}</h2><ol>{steps}</ol></div>''')+page(2,f'''
 <div class="label">{esc(d['title'])}</div><h1>Frequently Asked Questions</h1>{faqs}
 <div class="callout"><div class="label">Ask Your {person.title()}</div><p class="quote">“{esc(d['ask'])}”</p></div>
 <div class="notes"><h2>My Visit Notes</h2><p>Appointment and {person}</p><p>Options and estimated cost</p><p>Next step and follow-up</p></div>''')+'</body></html>'
with sync_playwright() as w,tempfile.TemporaryDirectory() as tmp:
 browser=w.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 page=browser.new_page()
 page.emulate_media(media="print")
 full=fitz.open()
 toc=[]
 for slug,d in guides.items():
  htmlpath=Path(tmp)/'guide.html'
  htmlpath.write_text(render(d))
  page.goto(htmlpath.as_uri())
  page.evaluate('()=>document.fonts.ready')
  gaps=page.evaluate("""()=>Array.from(document.querySelectorAll('.page'),p=>{
    const gap=()=>p.clientHeight-p.querySelector('main').offsetHeight-p.querySelector('header').offsetHeight-p.querySelector('footer').offsetHeight-parseFloat(getComputedStyle(p.querySelector('main')).marginTop)
    if(gap()<18)p.classList.add('compact')
    return gap()
  })""")
  assert min(gaps)>10,(d['title'],gaps)
  pdf=out/Path(d['pdf']).name
  page.pdf(path=pdf,prefer_css_page_size=True,print_background=True,tagged=True,outline=True)
  doc=fitz.open(pdf)
  assert len(doc)==2 and all(len(p.get_text())>350 for p in doc),slug
  toc.append([1,d['title'],len(full)+1])
  full.insert_pdf(doc)
  print(slug,pdf.stat().st_size,gaps)
 full.set_toc(toc)
 full.set_metadata({'title':'Med Spa & Aesthetic Treatment Guides','author':'Amor Med Spa & Aesthetics'})
 full.save(out/'treatment-guides.pdf',garbage=4,deflate=True)
 browser.close()

# Static demonstration only. The server build must omit the test bundle.
if demo:
 files={k:out/Path(d['pdf']).name for k,d in guides.items()}
 files['treatment-guides']=out/'treatment-guides.pdf'
 payload={slug:base64.b64encode(path.read_bytes()).decode('ascii') for slug,path in files.items()}
 (root/'guide-preview.js').write_text('// Development preview only. Omit from server releases.\nwindow.amorPreviewPDFs='+json.dumps(payload,separators=(',',':'))+';\n')
