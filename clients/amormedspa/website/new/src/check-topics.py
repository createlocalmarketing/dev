"""Refresh the preview map from the rendered HTML and the page-intent register."""
import csv, json
from collections import Counter
from pathlib import Path
from bs4 import BeautifulSoup
from urllib.parse import urlsplit

src=Path(__file__).resolve().parent
site=src.parent
base='https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/'
with (src/'page-intent.csv').open() as file:
    _,*records=csv.reader(file)
terms={p[1:]:q for p,*q in records}
assert len(terms)==len(records)==len(set(q[0].casefold() for q in terms.values()))
assert all(len(set(q))==5 and all(q) for q in terms.values())
family={**json.loads((src/'injectables.json').read_text()),**json.loads((src/'collections.json').read_text())}
treatment_order=['care-options','common-questions','member-pricing','visit-tips','results-reviews','this-month']
pages=list(csv.DictReader((src/'pages.csv').open()))
assert {p['page'].removesuffix('index.html') for p in pages}==set(terms)
banners=[]
audit=[]
review=[]
def text(el): return ' '.join(el.stripped_strings).replace(' ®','®').replace(' ™','™')
for row in pages:
    path=row['page'].removesuffix('index.html')
    doc=BeautifulSoup((site/row['page']).read_text(),'lxml')
    url=base+path
    assert row['canonical']==url,(path,row['canonical'])
    assert len(doc.select('h1'))==1 and doc.select_one('.showcase h1') is None
    route=path.rstrip('/')
    service=route in family
    slides=doc.select('.inside-banners .slide')
    slideinfo=[]
    ids=[]
    for idx,slide in enumerate(slides,1):
        title=text(slide.h2)
        dest=slide.select_one('a.outline')['href']
        section=urlsplit(dest).fragment
        target=doc.find(id=section)
        assert dest==path+'#'+section and target and target.find_parent('main') and target.h2,(path,dest)
        assert text(target.h2)==title,(path,text(target.h2),title)
        assert slide['id']=='banner-'+section
        ids.append(section)
        link=path+'#'+slide['id']
        banners.append([path,idx,title,base+link,base+dest])
        media=slide.select_one('img,video,.shot-gap')
        slideinfo.append([title,link,dest,media.get('data-shot',''),slide.get('data-feature-month','')])
    if route not in ('','privacy-policy','terms-of-service'):
        assert len(set(ids))==len(ids)==6,path
        assert [el['id']for el in doc.main.select('[id]') if el['id'] in ids]==ids,path
        if service:
            assert ids==treatment_order,path
            assert int(row['FAQs'])>=5,path
        review.append(dict(path=path,title=row['H1'],terms=terms[path],slides=slideinfo))
    if path.startswith('injectables/'):
        assert 'med-spa-services/injectables-fillers' not in str(doc)
        obj=json.loads(doc.select_one('script[type="application/ld+json"]').string)['@graph'][1]
        assert obj['url']==url
        crumbs=obj['breadcrumb']['itemListElement']
        assert crumbs[-1]['item']==url and crumbs[1]['item']==base+'injectables/'
        assert len(doc.select('.topic-clinic'))==1
    missing=Counter('Video' if 'video-gap' in x['class'] else 'Photo' for x in doc.select('main .shot-gap'))
    audit.append([url,row['H1'],*terms[path],len(doc.select('main .slide')),len(ids),row['FAQs'],
                  row['images'],missing['Photo'],missing['Video'],doc.select_one('meta[name=robots]')['content'],
                  family.get(route,{}).get('source',''),'Unverified','Pending'])
for name,header,data in [('banner-map',['Page','Banner','Heading','Banner URL','Section URL'],banners),
        ('preview-audit',['Canonical preview','Page heading','Primary phrase','Related query 1','Related query 2',
        'Related query 3','Related query 4','Slides','Interior section links','FAQ count','Photos in main',
        'Open photo slots','Open video slots','Robots','Injector reference','Current local SERP positions','Release review'],audit)]:
    with (src/(name+'.csv')).open('w',newline='') as f:
        writer=csv.writer(f)
        writer.writerow(header)
        writer.writerows(data)
(src/'banner-review.json').write_text(json.dumps(review,ensure_ascii=False,separators=(',',':'))+'\n')
print(len(audit),'page intents,',len(review),'interior pages,',len(family),'treatment and collection pages,',len(banners),'matching sections')
