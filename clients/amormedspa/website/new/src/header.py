"""Render and verify the shared static site header and content-versioned assets."""
import argparse
from shortcuts import with_shortcuts
import json
from hashlib import sha256
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
TEMPLATE = (ROOT / 'src/header.html').read_text()
FOOTER = re.compile(r'<footer\b.*?</footer>', re.S)
BOTTOM = (ROOT / 'src/footer.html').read_text().strip()
HEADER = re.compile(r'<aside>.*?(?=<main\b)', re.S)
ASSET = re.compile(r'(?P<file>[\w.-]+\.(?:css|js))\?v=[\w.-]+')
SCRIPTS = ['app.js', 'guides.js']


def with_menus(raw):
    """Bundle the single menu template with the app to avoid another request."""
    token = ".insertAdjacentHTML('beforeend',"
    prefix, rest = raw.split(token, 1)
    _, end = json.JSONDecoder().raw_decode(rest)
    markup = (ROOT / 'src/menus.html').read_text().strip()
    return prefix + token + json.dumps(markup, ensure_ascii=False) + rest[end:]


def versioned(text, versions):
    def replace(match):
        name = match['file']
        if name not in versions:
            versions[name] = sha256((ROOT / name).read_bytes()).hexdigest()[:12]
        return name + '?v=' + versions[name]
    return ASSET.sub(replace, text)


def shared_page(page, raw, versions):
    """Keep the route-specific skip link and base URL outside the common block."""
    block = TEMPLATE.replace('{{tag}}', 'h1' if page == ROOT / 'index.html' else 'div')
    result, count = HEADER.subn(lambda _: block, raw)
    if count != 1:
        raise ValueError(f'Expected one header preceding main in {page}')
    result, count = FOOTER.subn(lambda _: BOTTOM, result)
    if count != 1:
        raise ValueError(f'Expected one shared footer in {page}')
    for name in ('style.css', 'inject-nav.css', 'inside.css', 'app.js', 'catalog.js'):
        if result.count('"' + name + '?v=') != 1:
            raise ValueError(f'Expected one reference to {name} in {page}')
    assets = ('<link href="interactions.css?v=auto" rel="stylesheet"/>'
              '<script defer="" src="interactions.js?v=auto"></script>')
    if 'src="interactions.js?' not in result:
        result = result.replace('</head>', assets + '</head>')
    for name in ('interactions.css', 'interactions.js'):
        if result.count('"' + name + '?v=') != 1:
            raise ValueError(f'Expected one reference to {name} in {page}')
    return with_shortcuts(versioned(result, versions))


def sync(write=False):
    versions = {}
    changed = []
    pages = 0
    # Update dependencies before calculating their parents' asset versions.
    for path in [ROOT / file for file in SCRIPTS] + sorted(ROOT.rglob('index.html')) + sorted(ROOT.rglob('consultation-confirmation.html')):
        raw = path.read_text()
        if path.suffix == '.js':
            result = versioned(with_menus(raw) if path.name == "app.js" else raw, versions)
        elif 'http-equiv="refresh"' in raw:
            continue
        else:
            pages += 1
            result = shared_page(path, raw, versions)
        if raw != result:
            changed.append(str(path.relative_to(ROOT)))
            if write:
                path.write_text(result)
    if changed and not write:
        raise SystemExit('Outdated header or assets. Run python3 src/header.py --write\n' + '\n'.join(changed))
    print(f'Shared header and footer checked on {pages} pages. Updated {len(changed)} files.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='Update the static HTML and asset references')
    sync(parser.parse_args().write)
