"""Render the five static links under each banner. Run from the website root.

    python3 src/shortcuts.py --write
    python3 src/shortcuts.py           # check existing pages

The shared header builder can call with_shortcuts(raw) on each HTML file.
Only the icon at the start of each banner shortcut is managed here.
"""
import argparse
import re
from html import unescape
from pathlib import Path

# Original 24-unit line icons. The surrounding link text supplies the accessible name.
PATHS = {
    'tag': 'M3 3h9l10 10-9 9L3 12Z M8 6.5a1.5 1.5 0 1 0 .01 0Z',
    'book': 'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15M5 8l4 1m6 0 4-1',
    'team': 'M9 4a4 4 0 1 0 .01 0ZM2 21v-2c0-6.5 14-6.5 14 0v2M16 4a4 4 0 0 1 0 8m2 3q4 1 4 6',
    'profile': 'M12 3a4.5 4.5 0 1 0 .01 0ZM4 21c0-9 16-9 16 0',
    'photo': 'M3 4h18v16H3ZM3 16l5-5 4 4 3-3 6 6M15 7a1.5 1.5 0 1 0 .01 0Z',
    'card': 'M5 5h14q3 0 3 3v8q0 3-3 3H5q-3 0-3-3V8q0-3 3-3ZM2 10h20M6 15h4',
    'cost': 'M12 2a10 10 0 1 0 .01 0ZM15 8c-1-2-6-2-6 1 0 3.5 6 2.5 6 6 0 3-5 3-6 1M12 5v2m0 10v2',
    'faq': 'M12 2a10 10 0 1 0 .01 0ZM9 9a3 3 0 1 1 4.5 2.6Q12 12.4 12 14m0 3v.2',
    'tips': 'M9 16c0-2.4-4-3.6-4-7a7 7 0 0 1 14 0c0 3.4-4 4.6-4 7ZM9 19h6m-5 3h4M12 16v-5l-2-2m2 2 2-2',
    'reviews': 'M12 2l3.1 6.4 7 .9-5 5 1.2 7L12 18l-6.3 3.3 1.2-7-5-5 7-.9Z',
    'chat': 'M5 4h14q3 0 3 3v8q0 3-3 3h-6l-6 4v-4H5q-3 0-3-3V7q0-3 3-3ZM7 9h10M7 13h6',
    'calendar': 'M3 5h18v16H3ZM7 2v6M17 2v6M3 10h18M9 15l2 2 4-4',
    'clock': 'M12 2a10 10 0 1 0 .01 0ZM12 6v6l4 2',
    'checklist': 'M3 6l1.8 1.8L8 4m3 2h10M3 12l1.8 1.8L8 10m3 2h10M3 18l1.8 1.8L8 16m3 2h10',
    'notes': 'M5 2h10l4 4v16H5ZM14 2v6h5M8 12h8m-8 4h6',
    'compare': 'M4 5h5v14H4Zm11 0h5v14h-5ZM12 2v20',
    'injection': 'M4 20l-2 2m3-7 9-9 4 4-9 9H5v-4zm7-11 8 8m-4-6 3-3m-1-1 4 4m-2-1-3 3M9 11l2 2m1-5 2 2',
    'laser': 'M3 5l3-3 8 8-3 3ZM12 12l5 5M17 9v3m5 0-2 2m-8 3H9m13 0h-2m-3 3v2m-5 0 2-2m8 2-2-2',
    'skin': 'M12 2c-1 3-8 10-8 13a8 8 0 0 0 16 0c0-3-7-10-8-13ZM8 15q0 3 3 4',
    'spa': 'M12 21C6 21 2 17 2 10q8 1 10 11Zm0 0q2-10 10-11 0 11-10 11ZM7 11q1-5 5-9 4 4 5 9',
    'sparkle': 'M10 3Q9 12 2 13q7 1 8 9 1-8 8-9-7-1-8-10ZM19 2v6m-3-3h6m-3 12v4m-2-2h4',
    'brow': 'M2 10q6-10 19-3l1 4C12 8 7 7 2 10ZM4 14q7 7 15 0m-12 2-2 2m6 0v2m5-4 2 2',
    'eye': 'M2 12c5-9 15-9 20 0-5 9-15 9-20 0ZM12 9a3 3 0 1 0 .01 0Z',
    'lips': 'M2 12c6-3 6-7 10-4 4-3 4 1 10 4-5 9-15 9-20 0ZM2 12q10 3 20 0',
    'palette': 'M12 2a10 10 0 1 0 0 20c3 0 3-2 2-4s0-4 3-4c8 0 5-12-5-12ZM7 14h.5m.5-5h.5m4-2h.5m3.5 2h.5',
    'jewel': 'M6 4h12l4 6-10 11L2 10ZM2 10h20M9 4l-2 6 5 11 5-11-2-6',
    'piercing': 'M9 12a6 6 0 1 1 6 0M12 10c-8 0-5 7 0 12 5-5 8-12 0-12Z',
    'studio': 'M3 10v11h18V10M2 10l2-7h16l2 7a3.33 3.33 0 0 1-6.67 0 3.33 3.33 0 0 1-6.66 0A3.33 3.33 0 0 1 2 10ZM9 21v-6h6v6',
    'home': 'M2 11l10-9 10 9m-17-2v12h14V9M10 21v-7h4v7',
    'pin': 'M20 10q0 6-8 12Q4 16 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 .01 0Z',
    'map': 'M2 5l6-3 8 3 6-3v17l-6 3-8-3-6 3ZM8 2v17m8-14v17',
    'route': 'M12 2l10 10-10 10L2 12ZM9 15v-4h7m-3-3 3 3-3 3',
    'sun': 'M12 7a5 5 0 1 0 .01 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19',
    'moon': 'M20 16A9 9 0 0 1 8 4a9.5 9.5 0 1 0 12 12ZM17 3v6m-3-3h6',
    'bag': 'M4 8h16l2 14H2ZM8 9V6a4 4 0 0 1 8 0v3',
    'bottle': 'M9 3h6v4H9ZM7 11q0-4 5-4t5 4v10H7Zm0 2h10m-10 5h10',
    'app': 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM10 5h4m-3 14h2',
    'phone': 'M3 3h5l2 5-3 3q2 4 6 6l3-3 5 2v5C11 23 1 13 3 3Z',
    'lock': 'M4 10h16v11H4ZM7 10V7a5 5 0 0 1 10 0v3m-5 4v3',
    'gift': 'M2 8h20v4H2ZM4 12v9h16v-9M12 8v13m0-13C3 8 4 1 8 3q2 0 4 5c9 0 8-7 4-5q-2 0-4 5Z',
    'academy': 'M1 9l11-6 11 6-11 6ZM5 12v5q7 6 14 0v-5M22 10v8',
    'search': 'M10 3a7 7 0 1 0 .01 0ZM15.5 15.5 22 22',
    'work': 'M3 7h18v14H3ZM8 7V3h8v4M3 12q9 4 18 0m-9 1v3',
    'mail': 'M2 5h20v14H2Zm0 0 10 8L22 5',
    'health': 'M12 2a10 10 0 1 0 .01 0ZM12 7v10m-5-5h10',
    'target': 'M12 4a8 8 0 1 0 .01 0ZM12 2v5m0 10v5M2 12h5m10 0h5M12 11a1 1 0 1 0 .01 0Z',
    'plans': 'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
}

# Non-treatment pages use numbered destinations (#explore-1 etc.), so map
# those five topics per page instead of assigning a generic icon per position.
TOPICS = {
    '': 'tag book team photo card',
    'about': 'team studio profile palette book',
    'featured-customers': 'book profile brow home reviews',
    'gallery': 'photo studio sun lips brow',
    'jobs': 'notes health book team work',
    'reviews': 'chat reviews profile spa team',
    'team': 'plans injection laser palette reviews',
    'addison-robinson': 'profile target calendar checklist faq',
    'amber-foster': 'profile palette photo phone faq',
    'ashley-curran': 'profile photo map calendar faq',
    'brooklyn-callahan': 'profile brow book palette faq',
    'carolyn-hansen': 'profile lock team phone faq',
    'monica-kirby': 'profile eye search calendar faq',
    'darcy-nappi': 'lock faq tag bottle calendar',
    'iris-wright': 'injection lips photo profile book',
    'jamie-tyler': 'spa target palette calendar checklist',
    'janessa-charne-johnson': 'laser sparkle plans home compare',
    'krystal-barton': 'jewel clock calendar moon spa',
    'mary-love': 'book laser brow academy profile',
    'med-spa-team': 'team injection laser profile bottle',
    'pmu-aesthetics-team': 'team brow eye academy studio',
    'account': 'calendar gift plans card faq',
    'areas-we-serve': 'pin route map target calendar',
    'coral-canyon-washington-utah': 'chat compare profile laser cost',
    'desert-color-st-george-utah': 'profile injection clock lips route',
    'desert-hills-st-george-utah': 'compare clock spa skin bag',
    'downtown-st-george-utah': 'bag spa chat gift calendar',
    'green-springs-washington-utah': 'target calendar profile compare cost',
    'hurricane-utah': 'chat clock laser profile route',
    'ivins-utah': 'checklist bottle spa cost map',
    'kayenta-ivins-utah': 'calendar brow laser profile route',
    'little-valley-st-george-utah': 'laser profile card calendar route',
    'painted-desert-st-george-utah': 'chat skin bottle checklist route',
    'santa-clara-utah': 'compare sun laser profile cost',
    'st-george-utah': 'skin injection laser team route',
    'stone-cliff-st-george-utah': 'target injection plans lips profile',
    'utah': 'skin calendar laser sun route',
    'washington-city-utah': 'laser card profile cost route',
    'washington-county-utah': 'spa injection calendar book map',
    'book': 'compare chat profile phone calendar',
    'contact': 'chat route clock studio phone',
    'cashmere-veil-facial': 'checklist compare calendar gift notes',
    'events': 'map team pin calendar clock',
    'gift-cards': 'cost mail spa skin gift',
    'bbl-vs-moxi': 'chat laser calendar cost health',
    'hydrafacial-vs-amor-facial': 'spa plans cost chat gift',
    'health-and-beauty-news': 'spa laser bottle gift reviews',
    'skin-care-routine-review': 'bottle sun moon calendar checklist',
    'social': 'app palette calendar profile tag',
    'winter-facial-gift-guide': 'moon clock bottle mail gift',
    'memberships': 'plans cost jewel laser tag',
    'laser-hair-removal': 'laser cost calendar notes clock',
    'our-friends': 'gift palette studio map pin',
    'payment-plans': 'cost faq card plans gift',
    'special-offers': 'tag calendar notes app cost',
}

# Treatment family links have stable destinations. Some labels describe
# a more specific task, such as booster options instead of a general FAQ.
DEFAULTS = {'care-options':'compare', 'common-questions':'faq', 'member-pricing':'cost',
            'visit-tips':'tips', 'results-reviews':'photo'}
LABELS = {
    'calendar': r'first visit|visits$|appointment|schedule|check-ins?|plan (?:your|a) (?:facial|visit|hydrafacial)|model days',
    'book': r'stories|evaluate a course',
    'target': r'choose an area|see bbl|check your placement',
    'laser': r'^explore moxi|ink fading',
    'profile': r'provider|your artist',
    'brow': r'brow (styles|strokes|shading)|nano brows',
    'eye': r'liner styles|check the finish',
    'lips': r'lip (?:options|blush)',
    'palette': r'pmu services|scar color|3d design|tattoo options|tint options|lip shade|cover-up',
    'piercing': r'ear placements|nose jewelry|compare piercings',
    'jewel': r'choose your jewelry',
    'app': r'app features',
    'studio': r'pick.?up',
    'bag': r'skin care & gifts|find a purchase',
    'bottle': r'explore (?:brightalive|calming toner|vitamin c)|browse skin care',
    'skin': r'booster options|explore skin care|compare sunscreens|cleansing steps',
    'checklist': r'facial steps|review your routine|prepare|product details|ingredients',
    'sun': r'mineral spf|morning steps',
    'academy': r'courses|training',
    'spa': r'find your facial|explore treatments',
    'plans': r'programs?|compare packages|compare facial levels|compare peel types|bottle sizes',
    'search': r'find a treatment|scar review|skin review',
    'health': r'aftercare|recovery|downtime',
    'map': r'travel',
    'injection': r'^explore ',
}


def topic_icon(section, label):
    if section == 'member-pricing':
        return 'plans' if label == 'Compare Laser Plans' else 'cost'
    if section == 'results-reviews':
        if re.search('reviews|rewards', label, re.I):
            return 'reviews'
        return 'book' if 'Stories' in label else 'photo'
    if 'FAQs' in label:
        return 'faq'
    if label == 'Explore SkinPen®':
        return 'target'
    return next((k for k, pattern in LABELS.items() if re.search(pattern, label, re.I)), DEFAULTS[section])


STRIP = re.compile(r'<div class="wrap topic-shortcuts">\s*<div class="topic-links">.*?</div>', re.S)
LINK = re.compile(r'(<a\b[^>]*?href="([^"]+)#([^"]+)"[^>]*>)(.*?)(</a>)', re.S)
ICON = re.compile(r'^<svg\b[^>]*class="shortcut-icon"[^>]*>.*?</svg>', re.S)


def with_shortcuts(raw):
    """Return HTML with one decorative SVG per shortcut and unchanged labels and URLs."""
    def render(strip):
        def replace(match):
            opening, route, section, content, closing = match.groups()
            original = ICON.sub('', content)
            if '<svg' in original:
                raise ValueError(f'Unexpected existing SVG in {route}#{section}')
            if 'care-options' in match_index:
                icon = topic_icon(section, unescape(original))
            else:
                key = route.strip('./').rsplit('/', 1)[-1]
                icon = TOPICS[key].split()[match_index[section]]
            svg = (f'<svg aria-hidden="true" class="shortcut-icon" data-topic="{icon}" focusable="false" '
                   f'height="22" viewbox="0 0 24 24" width="22"><path d="{PATHS[icon]}"></path></svg>')
            return opening + svg + original + closing
        match_index = {m[3]:i for i,m in enumerate(LINK.finditer(strip[0]))}
        if len(match_index) != 5:
            raise ValueError(f'Expected five distinct banner links in {strip[0][:125]}')
        return LINK.sub(replace, strip[0])
    def add_cost_icon(match):
        # Treatment pages also have an in-page price link beside the H1.
        anchor=match[1]
        text=ICON.sub('',match[2])
        return (anchor+'<svg aria-hidden="true" class="shortcut-icon" data-topic="cost" focusable="false" '
                'height="22" viewbox="0 0 24 24" width="22"><path d="'+PATHS['cost']+'"></path></svg>'+text+'</a>')
    raw=re.sub(r'(<div class="topic-quick">\s*<a [^>]*href="[^"]+#member-pricing"[^>]*>)(.*?)</a>',add_cost_icon,raw,flags=re.S)
    return STRIP.sub(render, raw)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    changed = []
    total = 0
    for page in sorted(Path.cwd().rglob('index.html')):
        raw = page.read_bytes().decode()
        if 'topic-shortcuts' not in raw:
            continue
        result = with_shortcuts(raw)
        if len(set(re.findall(r'data-topic="([^"]+)"', STRIP.search(result)[0]))) != 5 or with_shortcuts(result) != result:
            raise ValueError(f'Invalid shortcut icons on {page}')
        total += 1
        if result != raw:
            changed.append(page)
            if args.write:
                page.write_bytes(result.encode())
    if not total:
        raise SystemExit('Run from the site root containing the banner pages.')
    if changed and not args.write:
        raise SystemExit(f'Run with --write to update {len(changed)} pages.')
    print(f'Checked {total} banners with {5*total} links. Updated {len(changed)} pages.')
