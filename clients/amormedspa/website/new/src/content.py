"""Synchronize search, share cards and JSON-LD with the checked-in pages.

Use --write to apply changes, then run header.py --write. With no flags,
verify the published sources. Existing clinical sources, citations and
location information are kept in the page itself.
"""
import argparse
import csv
import html
import json
from pathlib import Path
import re
from urllib.parse import urljoin, urlsplit

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/'
AMOR = BASE + '#amor'
INFO_ONLY = {'masseter-botox', 'neck-bands', 'under-eye-filler', 'body-piercings'}
NO_LABEL = re.compile(r'(?:read|view|learn|see) more|more|view details|click here|meet your providers|before your visit|your options at amor', re.I)
SCRIPT = re.compile(r'(<script type="application/ld\+json">).*?(</script>)', re.S)


def text(el):
    if el and el.find('sup') and el.name in ('h1','h2','h3','h4','h5','h6','strong'):
        return ' '.join(el.get_text().split())
    return ' '.join(el.get_text(' ', strip=True).split()).replace(' ®','®').replace(' ™','™') if el else ''


def req(condition, *message):
    if not condition:
        raise ValueError(' '.join(map(str, message)))


def section_parts(main, url):
    """List actual headings once. Rotating copies point to the same sections."""
    parts = []
    reserved = set()
    for heading in main.select('h2'):
        if heading.find_parent(class_='slide'):
            continue
        container = heading.find_parent('section')
        anchor = (container or {}).get('id') or heading.get('id')
        if not anchor or anchor in reserved:
            if not heading.get('id'):
                stem = 'section-' + re.sub('[^a-z0-9]+', '-', text(heading).lower()).strip('-')[:64]
                anchor, suffix = stem, 1
                while main.find(id=anchor):
                    suffix += 1
                    anchor = f'{stem}-{suffix}'
                heading['id'] = anchor
            anchor = heading['id']
        reserved.add(anchor)
        part = {'@type': 'WebPageElement', '@id': url+'#'+anchor,
                'url': url+'#'+anchor, 'name': text(heading)}
        if container and 'qa' in container.get('class', []):
            answers = []
            for item in container.select('details'):
                question = text(item.summary)
                answer = ' '.join(text(p) for p in item.select('p') if text(p))
                if question and answer:
                    answers.append({'@type': 'Question', 'name': question,
                                    'acceptedAnswer': {'@type': 'Answer', 'text': answer}})
            if answers:
                part['mainEntity'] = answers
        if anchor == 'provider-cards':
            links = container.select('a.person[href]')
            part['mainEntity'] = {'@type':'ItemList', 'name':text(heading),
                'itemListElement':[{'@type':'ListItem', 'position':i, 'name':text(a.strong),
                                    'url':urljoin(BASE, a['href'])} for i,a in enumerate(links,1)]}
        parts.append(part)
    return parts


def update_list(entity, main, label):
    """Match collection names to visible cards. Keep only linked targets."""
    targets = {}
    for link in main.select('a[href]'):
        url = urljoin(BASE, link['href'])
        heading = link.select_one('strong,h3')
        if not heading and link.parent.name in ('div','article','section'):
            heading = link.parent.find(['h2', 'h3'], recursive=False)
        if heading:
            targets[url] = text(heading)
        elif url not in targets and text(link):
            targets[url] = text(link)
    rows = []
    for item in entity['itemListElement']:
        url = item.get('url') or item.get('item',{}).get('url')
        if url not in targets:
            continue
        rows.append({'@type':'ListItem','position':len(rows)+1,
                     'url':url, 'name':targets[url]})
    entity.update(name=label, itemListElement=rows, numberOfItems=len(rows))
    return bool(rows)


def sync_page(path, raw, catalog, profiles):
    doc = BeautifulSoup(raw, 'lxml')
    url = doc.select_one('link[rel=canonical]')['href']
    title = text(doc.title)
    heading = text(doc.h1)
    desc = doc.select_one('meta[name=description]')['content']
    main = doc.main
    # Keep registered and unregistered marks in the selectable heading text.
    for node in main.find_all(string=re.compile('[®™]')):
        if node.parent.name == 'sup' or not node.find_parent(['h1','h2','h3','h4','h5','h6','strong']):
            continue
        for piece in re.split('([®™])', str(node)):
            if piece in ('®','™'):
                mark = doc.new_tag('sup')
                mark.string = piece
                node.insert_before(mark)
            elif piece:
                node.insert_before(piece)
        node.extract()
    req(len(doc.select('h1')) == 1 and heading and url == BASE+path.removesuffix('index.html'), path, 'title or canonical')
    req('St. George' in desc and 95 <= len(desc) <= 175, path, 'missing local summary', desc)
    req(doc.select_one('meta[name=robots]')['content']=='noindex,follow', path, 'preview indexing')
    for el in main.select('h1,h2,h3,h4,h5,h6,.btn,.outline,.card-action,small,.subtitle'):
        req(not NO_LABEL.fullmatch(text(el)), path, 'generic label', text(el))
    for slide in main.select('.slide'):
        label = text(slide.select_one('h2,h3'))
        req(label and slide.get('aria-label')==label, path, 'carousel name', label)
    data = json.loads(doc.select_one('script[type="application/ld+json"]').string)
    graph = data['@graph']
    page = next(node for node in graph if node['@type'].endswith('Page'))
    key = Path(path).parent.name
    if len(graph) > 1 and graph[0].get('@type') == 'DaySpa':
        graph[0]['areaServed'] = {'@type':'City','name':'St. George, Utah'}
    page.update({'@id':url+'#webpage', 'url':url, 'name':title, 'headline':heading,
                 'description':desc, 'inLanguage':'en-US',
                 'isPartOf':{'@type':'WebSite','@id':BASE+'#website','url':BASE,
                             'name':'Amor Med Spa & Aesthetics','publisher':{'@id':AMOR}}})
    if 'breadcrumb' in page:
        trail = page['breadcrumb']['itemListElement']
        trail[-1].update(name=heading, item=url)
    page.pop('hasPart',None)
    parts = section_parts(main, url)
    if parts:
        page['hasPart'] = parts
    page.pop('mentions',None)
    visible = ' '.join(text(e) for e in main.select('h2,h3,p,a,strong') if not e.find_parent('blockquote'))
    people = [{'@type':'Person','@id':link+'#person','name':name,'url':link}
              for name,link in profiles.items() if link != url and name.split(',')[0] in visible]
    if people:
        page['mentions'] = people
    entity = page.get('mainEntity',{})
    kind = entity.get('@type')
    if key in INFO_ONLY:
        page['@type']='WebPage'
        page.pop('mainEntity',None)
        page['about']={'@type':'Thing','name':heading.split(' in St.')[0]}
    elif key == 'pmu-aesthetics-team':
        page['@type']='CollectionPage'
        page.pop('mainEntity',None)
        page['about']={'@type':'Organization','@id':'https://www.inklovers.com/#ink-lovers','name':'Ink Lovers'}
    elif kind in ('Person','Service','Product','Article'):
        entity.update({'@id':url+'#'+kind.lower(), 'url':url, 'description':desc})
        if kind == 'Person':
            entity.setdefault('worksFor',{'@id':AMOR})
        elif kind == 'Article':
            entity['headline']=heading
            entity.pop('articleBody',None)
            entity['mainEntityOfPage']={'@id':page['@id']}
        else:
            entity['name']=heading.split(' in St. George')[0]
            if kind == 'Service':
                entity['serviceType']=entity['name']
    elif kind=='ItemList' and not update_list(entity,main,heading):
        page.pop('mainEntity',None)
    # Preserve markup outside the page body and metadata, including shared chrome.
    for prop, value in [('title',title),('description',desc),('url',url)]:
        raw,count = re.subn(r'<meta [^>]*property="og:'+prop+r'"[^>]*>',
            lambda m:'<meta content="'+html.escape(value)+'" property="og:'+prop+'"/>', raw)
        req(count == 1, path, 'OG', prop)
    encoded = json.dumps(data, ensure_ascii=False, separators=(',',':')).replace('<',r'\u003c')
    raw,count = SCRIPT.subn(lambda m:m[1]+encoded+m[2],raw)
    req(count==1,path,'one graph required')
    raw = raw[:raw.index('<main')] + str(main) + raw[raw.index('</main>')+7:]
    route = path.removesuffix('index.html') or './'
    entry = catalog[route]
    entry[1] = heading.removesuffix(' in St. George, UT') if route!='./' and not route.startswith('areas-we-serve/') else heading
    entry[2] = desc
    return raw, (heading,title,desc,len(parts),sum(len(p['mainEntity']) for p in parts
                                            if isinstance(p.get('mainEntity'),list)))


def run(write):
    source = ROOT/'catalog.js'
    catalog = json.loads(source.read_text().split('=',1)[1].rstrip(';\n'))
    for slug in ['terms-of-service','privacy-policy']:
        catalog.setdefault(slug, [slug+'/', '', ''])
    for provider in sorted(ROOT.glob('about/team/*/index.html')):
        route = str(provider.parent.relative_to(ROOT))+'/'
        if not any(entry[0] == route for entry in catalog.values()):
            catalog[provider.parent.name] = [route, '', '']
    entries = {v[0]:v for v in catalog.values()}
    paths = [row['page'] for row in csv.DictReader((ROOT/'src/pages.csv').open())]
    profiles = {}
    for path in sorted(ROOT.glob('about/team/*/index.html')):
        data = json.loads(SCRIPT.search(path.read_text())[0].split('>',1)[1].split('</script>')[0])
        for node in data['@graph']:
            if node['@type']=='ProfilePage':
                profiles[node['mainEntity']['name']] = node['url']
    changes = {}
    rows = []
    for path in paths:
        f = ROOT/path
        before = f.read_text()
        after,row = sync_page(path,before,entries,profiles)
        rows.append(row)
        if before != after:
            changes[f] = after
    for i,key in enumerate(['H1','title','description']):
        req(len(set(r[i] for r in rows))==len(rows), 'Duplicate',key)
    script = 'const catalog='+json.dumps(catalog,ensure_ascii=False)+';'
    if script != source.read_text():
        changes[source]=script
    if write:
        for path, data in changes.items():
            path.write_text(data)
    else:
        req(not changes, 'Run python3 src/content.py --write for', list(changes)[:3])
    print(len(paths), 'unique H1s, titles and descriptions,',sum(r[3] for r in rows),
          'linked sections,',sum(r[4] for r in rows),'visible FAQ answers,', len(changes), 'changed files')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    run(parser.parse_args().write)
