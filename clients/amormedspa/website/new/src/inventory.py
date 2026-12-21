"""Rebuild the media register from the actual preview pages and shared navigation.

Run after editing the HTML or app.js. Shared chrome is registered once. Asset
links use the filename, so moving a card within its page keeps the link valid.
"""
import csv
import json
from collections import Counter
from hashlib import sha256
from pathlib import Path
from urllib.parse import urlencode, urlsplit
from bs4 import BeautifulSoup

OUT = Path(__file__).resolve().parent
ROOT = OUT.parent
rows = []
def read(file):
    return (ROOT / file).read_text(encoding='utf-8')

def parse(html):
    return BeautifulSoup(html, 'lxml')

def text(el):
    if el and el.find('sup') and el.name in ('h1','h2','h3','h4','h5','h6','strong'):
        return ' '.join(el.get_text().split())
    return ' '.join(el.get_text(' ',strip=True).split()).replace(' ®','®').replace(' ™','™') if el else ''

def add(el, area, page, section, subject, path='./', *, menu='', brand=''):
    missing = el.has_attr('data-shot')
    kind = 'Video' if el.name=='video' or 'video-gap' in el.get('class',[]) else 'Photo'
    media = el if el.has_attr('src') else el.select_one('source[src]')
    src = (media or {}).get('src','') if not brand else 'media/amor-med-spa-aesthetics-logo.webp'
    alt = el.get('alt') or el.get('aria-label') or subject
    if not missing:
        file = ROOT / urlsplit(src).path
        if not src or not file.is_file() or not file.stat().st_size:
            raise ValueError(f'Missing {kind} at {path} {section}: {src}')
    target = el.get('data-shot') or brand or Path(src).name
    key = '|'.join((area,menu,path,target))
    code = el.get('data-shot') or ('VD-' if kind=='Video' else 'IM-')+sha256(key.encode()).hexdigest()[:8].upper()
    query = {'menu':menu} if menu else {}
    query['media'] = target
    slide = el.find_parent(class_='slide')
    anchor = el.get('id') or (slide or {}).get('id') or 'media-'+code
    href = path + '?' + urlencode(query) + '#' + anchor
    rows.append(dict(id=code, type=kind, status='Needed' if missing else 'Available',
                     area=area, page=page, section=section, subject=subject,
                     src=src, alt=alt, href=href, path=path, poster=el.get('poster','')))

def shared(home):
    add(home.select_one('.brand img'), 'Shared', 'Header', 'Amor Wordmark', 'Header Logo', brand='header-logo')
    for img in home.select('.roster .profile img'):
        add(img,'Shared','Header','Provider Carousel',img['alt'])
    add(home.select_one('.ft-logo'), 'Shared', 'Footer','Amor Wordmark','Footer Logo',brand='footer-logo')
    for img in home.select('footer img'):
        add(img,'Shared','Footer','Site Credits',img.get('alt') or 'Create Local Marketing')
    raw = read('app.js').split(".insertAdjacentHTML('beforeend',",1)[1]
    menu = parse(json.JSONDecoder().raw_decode(raw)[0])
    for group in menu.select('.mega'):
        for el in group.select('img, video, .shot-gap'):
            card = el.find_parent(class_='tile')
            title = text(card.select_one('strong')) if card else ''
            section = text(el.find_parent(class_='group').select_one('h3'))
            add(el,'Menus',group['aria-label'],section,title or text(el) or el.get('alt'),
                menu=group['id'].removeprefix('menu-'))

def page(file, doc):
    route = file.relative_to(ROOT).as_posix().removesuffix('index.html') or './'
    title = 'Homepage' if route=='./' else text(doc.h1)
    for el in doc.select('main img, main video, main .shot-gap'):
        parent = el.find_parent('section')
        article = el.find_parent('article')
        guide = el.find_parent(class_='visit-guide')
        if guide:
            card = el.find_parent('li')
            if card:
                section = text(card.find_previous('h2'))
                article = card
            else:
                section = text(guide.select_one('h2,h3')) or guide.get('aria-label')
        elif not parent:
            section = (text(article.select_one('h2')) if article else '') or 'Page Content'
        elif 'choices' in parent.get('class',[]):
            section = 'Treatment Categories · ' + text(doc.find(id='tab-'+parent['id']))
        elif 'intro' in parent.get('class',[]):
            section = text(parent.select_one('h2')) or 'Introduction'
        elif 'showcase' in parent.get('class',[]):
            section = ('Homepage Banners' if route=='./' else 'Page Banners')+' · '+text(el.find_parent(class_='slide').select_one('h1,h2'))
        elif 'qa' in parent.get('class',[]):
            section = 'FAQs · ' + text(parent.select_one('h2'))
        elif parent.get('id') in ('results-gallery','treatment-guide'):
            section = {'results-gallery':'Results Gallery','treatment-guide':'Treatment & Provider Overview'}[parent['id']]
        else:
            section = text(parent.select_one('h1,h2')) or parent.get('aria-label')
            if not section:
                outer = parent.find_parent('section')
                section = text(outer and outer.select_one('h2')) or text(parent.select_one('h3')) or 'Page Content'
        subject = text(el) if el.has_attr('data-shot') else ''
        if not subject and article:
            subject = text(article.select_one('h1,h2,h3,h4,strong'))
        if not subject and parent and 'paired-cards' in parent.get('class',[]):
            subject = text(el.find_parent('div').select_one('h2,h3'))
        if not subject and parent and 'intro' in parent.get('class',[]):
            subject = title
        if not subject and parent and parent.find_parent(class_='networks'):
            subject = text(parent.select_one('h3'))
        add(el,'Pages', title,section,subject or el.get('alt') or el.get('aria-label') or section,route)

def run():
    home = parse(read('index.html'))
    shared(home)
    page(ROOT/'index.html',home)
    for file in sorted(ROOT.rglob('index.html')):
        if file.parent!=ROOT:
            page(file,parse(file.read_text(encoding='utf-8')))
    for name in ['id','href']:
        duplicates = [k for k,n in Counter(r[name] for r in rows).items() if n>1]
        if duplicates:
            raise ValueError(f'Duplicate {name}: {duplicates}')
    (OUT/'media-index.json').write_text(json.dumps(rows,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
    with (OUT/'media-index.csv').open('w',encoding='utf-8',newline='') as out:
        writer = csv.DictWriter(out,fieldnames=list(rows[0]))
        writer.writeheader()
        for row in rows:
            writer.writerow(dict(row,href='https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/'+row['href'].removeprefix('./')))
    print(len(rows),'placements',Counter((r['area'],r['type'],r['status']) for r in rows))

if __name__=='__main__':
    run()
