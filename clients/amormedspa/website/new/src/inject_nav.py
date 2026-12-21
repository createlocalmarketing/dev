"""Render one shallow Injectables menu, plus the same paths in the static footer.

Pass paths relative to the site base with the new injection hierarchy already
applied. Keep each photo and outstanding request in exactly one shared tile.
"""
from copy import deepcopy
from html import escape
import json
from bs4 import BeautifulSoup

ICON = '''<svg aria-hidden="true" class="lineicon" stroke-linecap="round"
 stroke-linejoin="round" viewBox="0 0 24 24">
 <path d="M4 20l-2 2m3-7 9-9 4 4-9 9H5v-4zm7-11 8 8m-4-6 3-3m-1-1 4 4m-2-1-3 3M9 11l2 2m1-5 2 2"/>
</svg>'''

FAMILIES = [
    ('injectables/neurotoxins', 'Neurotoxins'),
    ('injectables/dermal-fillers', 'Dermal Fillers'),
    ('injectables/biostimulators', 'Biostimulators'),
]
BRANDS = ('botox','dysport','daxxify','xeomin','juvederm','restylane',
          'rha','revanesse','sculptra','radiesse')


def element(html):
    return BeautifulSoup(html, 'html.parser').find()


def children(routes, path):
    return sorted((key for key in routes if key.startswith(path + '/')),
                  key=lambda k: (k.split('/')[-1] not in BRANDS, routes[k]))


def links(routes, paths):
    return ''.join(f'<a href="{escape(p)}/">{escape(routes[p])}</a>' for p in paths)


def update(doc, routes):
    """Update the static primary navigation and the contact-area links."""
    if doc.select_one('nav [data-panel="injectables"]'):
        return
    pair = doc.select_one('nav [data-panel="services"]').parent
    trigger = deepcopy(pair)
    trigger.a.clear()
    trigger.a['href'] = 'injectables/'
    trigger.a.append(element(ICON))
    trigger.a.append('Injectables')
    trigger.button.attrs.update({'aria-controls': 'menu-injectables',
                                 'aria-label': 'Open Injectables menu',
                                 'data-panel': 'injectables'})
    pair.insert_after(trigger)

    cols = doc.select('footer .link-columns:not(.fo-local) > div')
    for old in doc.select('footer .link-columns a[href^="injectables/"]'):
        if old['href'].rstrip('/') in routes:
            old.decompose()
    # Keep the main site links together and the local / financing row intact.
    row = cols[0].parent
    band = element('<div class="link-columns inj-footer"></div>')
    row.insert_after(band)
    for path, title in FAMILIES:
        paths = [path] + children(routes, path)
        if path.endswith('biostimulators'):
            title = 'Injectables & Biostimulators'
            paths.insert(0,'injectables')
        band.append(element(f'<div><div><strong>{ICON}{escape(title)}</strong>'
                            f'{links(routes, paths)}</div></div>'))


def place_group_actions(nav):
    """Keep each menu action after its cards in both display and tab order."""
    for group in nav.select('.mega .group'):
        action = group.select_one(':scope > .row > a[href]')
        if action is None:
            continue
        action['class'] = ['btn']
        action.string = action.get_text(strip=True)
        row = element('<div class="section-actions"></div>')
        row.append(action.extract())
        group.append(row)


def update_app(raw, routes):
    """Preserve the existing app's hover, touch, keyboard and deep-link logic."""
    if 'id=\\"menu-injectables\\"' in raw:
        return raw
    token = ".insertAdjacentHTML('beforeend',"
    prefix, rest = raw.split(token, 1)
    markup, index = json.JSONDecoder().raw_decode(rest)
    nav = BeautifulSoup(markup,'html.parser')
    services = nav.find(id='menu-services')
    shots = {a['href'].rstrip('/'):a.figure.extract() for a in services.select('a.tile[href^="injectables/"]')}
    services.select_one('a.tile[href="injectables/neurotoxins/"]').decompose()
    services.select_one('.group').decompose()
    services.select_one('.rail span').string = f"{len(services.select('a.tile'))} resources"

    neuro, filler, bio = [p for p,_ in FAMILIES]
    menu = deepcopy(services)
    menu['id'] = 'menu-injectables'
    menu['aria-label'] = 'Injectables'
    menu.select_one('.mt a')['href'] = 'injectables/'
    menu.select_one('.mt a').string = 'Cosmetic Injectables'
    body = menu.select_one('.menu-scroll .wrap')
    body.clear()

    def tile(key, image, badge, title, desc, action):
        return (f'<a class="tile" href="{key}/">{shots.pop(image)}'
                f'<section><small>{escape(badge)}</small><strong>{escape(title)}</strong>'
                f'<p>{escape(desc)}</p></section><span class="card-action">{escape(action)}</span></a>')

    tiles = [
        tile(neuro,neuro+'/botox','Expression Lines','Neurotoxins',
             'Compare four wrinkle relaxers by treatment area and cost per visit.','Compare Neurotoxins'),
        tile(filler,filler+'/lip-filler','Shape & Volume','Dermal Fillers',
             'Start with the feature you want to define, from lips to the jawline.','Compare Dermal Fillers'),
        tile(bio,neuro,'Collagen Support','Biostimulators',
             'Ask how Sculptra and Radiesse differ in timing and visit plans.','Compare Biostimulators')
    ]
    group = element('<section class="group inj-families"><div class="row"><h3>Choose an Injectable</h3>'
                    '<a href="injectables/">Explore All Injectables</a></div><div class="inj-grid"></div></section>')
    for (path, title), card in zip(FAMILIES, tiles):
        paths = children(routes, path)
        brands = [p for p in paths if p.split('/')[-1] in BRANDS]
        goals = [p for p in paths if p not in brands]
        def listing(label, items):
            if not items:
                return ''
            return (f'<div class="inj-links" role="group" aria-label="{title} {label}">'
                    f'<b>{label}</b>{links(routes,items)}</div>')
        visit = ''
        if path == bio:
            visit = ('<div class="inj-links" role="group" aria-label="Plan an injectable visit">'
                     '<b>Before Your Visit</b><a href="about/team/iris-wright/">Your Injector</a>'
                     '<a href="payment-plans/#treatment-costs">Treatment Costs</a>'
                     '<a href="payment-plans/">Payment Plans</a><a href="about/reviews/">Patient Reviews</a>'
                     '<a href="contact/">Hours &amp; Directions</a><a href="book/">Book a Consult</a></div>')
        group.select_one('.inj-grid').append(element(
            f'<div>{card}{listing("Brands", brands)}{listing("Treatment Areas", goals)}{visit}</div>'))
    body.append(group)
    body.append(element('<section class="group inj-planning"><div class="row">'
                        '<h3>Plan Your Consultation</h3><a href="about/team/iris-wright/">Meet Iris Wright, RN</a>'
                        '</div><div class="tiles">'
                        +tile(filler+'/lip-filler',filler,'Lip Shape','Lip Filler',
                              'Talk through the difference between lip definition and added fullness.','Explore Lip Filler')
                        +tile(bio+'/sculptra',bio,'Treatment Planning','Sculptra',
                              'Discuss the number of visits, timing and total cost of a Sculptra plan.','Explore Sculptra')
                        +'</div></section>'))
    for slot, subject in zip(body.select('.inj-planning [data-shot]'),
                             ['Dermal fillers • lip shape consultation', 'Sculptra consultation with Iris']):
        slot.string = subject
        slot['aria-label'] = f"Photo needed for {subject} · {slot['data-shot']}"
    if shots:
        raise ValueError('Unassigned menu imagery: '+repr(shots.keys()))
    menu.select_one('.rail span').string = f'{len(routes)} resources'
    services.insert_after(menu)
    place_group_actions(nav)
    return prefix + token + json.dumps(str(nav), ensure_ascii=False) + rest[index:]
