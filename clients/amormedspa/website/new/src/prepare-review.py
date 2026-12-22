"""Read-only image analysis for ReviewPhotos. No editing or saving image files.

Run python3 src/prepare-review.py after regenerating the preview audit.
Output review/fingerprints.js exposes window.photoSignatures, keyed by the
relative site URL. Values are [visualSignature, originalFileSHA256]. The
signature models browser canvas averaging, so compare via ReviewPhotos.similar.
"""
from __future__ import annotations

import hashlib
import json
from pathlib import Path

import numpy as np
from PIL import Image

import csv, re, sys

ROOT = SITE = Path(__file__).resolve().parents[1]
OUT = ROOT / "review" / "fingerprints.js"


def visual_signature(cells: np.ndarray) -> str:
    """Encode a 9-by-9-by-3 grid of mean sRGB intensities."""
    code = "".join(f"{int(c + .5):02x}" for c in cells.mean(axis=(0, 1)))
    values = cells @ np.array((.299, .587, .114))
    threshold = max(2.0, float(np.ptp(values)) * .019)

    def direction(difference: float) -> int:
        return 1 if difference > threshold else 2 if difference < -threshold else 0

    for row in range(9):
        for col in range(9):
            v = values[row, col]
            dx = direction(values[row, col + 1] - v) if col < 8 else 0
            dy = direction(values[row + 1, col] - v) if row < 8 else 0
            code += f"{dx | (dy << 2):x}"
    assert len(code) == 87
    return code


def axis_coverage(n: int):
    """Fractional coverage of each original pixel for nine equal strips."""
    coords = np.arange(n)
    for i in range(9):
        a, b = n*i/9, n*(i+1)/9
        weights = np.maximum(0, np.minimum(coords+1, b) - np.maximum(coords, a)) / (b-a)
        indices = np.flatnonzero(weights)
        sl = slice(indices[0], indices[-1]+1)
        yield sl, weights[sl]


def inspect(image: Image.Image) -> str:
    if image.getexif().get(274, 1) != 1:
        raise ValueError(f"Orientation needs review for {image.filename}")
    if image.mode not in ("RGB", "RGBA"):
        raise ValueError(f"Color representation needs review for {image.filename}")
    pixels = np.asarray(image)
    cells = np.zeros((9, 9, 3))
    columns = list(axis_coverage(image.width))
    for row, (yp, yw) in enumerate(axis_coverage(image.height)):
        for col, (xp, xw) in enumerate(columns):
            block = pixels[yp, xp]
            weights = yw[:, None] * xw
            # Canvas measures transparent pixels over white. Accumulate only
            # the channel statistics, without constructing a composite image.
            if image.mode == "RGBA":
                weights *= block[:, :, 3] / 255.
                cells[row, col] += (1 - weights.sum()) * 255.
            cells[row, col] += np.einsum("ij,ijk->k", weights, block[:, :, :3])
    return visual_signature(cells)


def main():
    inventory = {}
    for path in sorted((SITE / "media").rglob("*")):
        if path.is_file() and path.suffix.lower() in {".jpg", ".jpeg", ".webp", ".png"}:
            with Image.open(path) as image:
                signature = inspect(image)
            inventory[path.relative_to(SITE).as_posix()] = [
                signature, hashlib.sha256(path.read_bytes()).hexdigest()
            ]
    assert inventory
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(
        "/* window.photoSignatures maps site-relative paths to [visual signature, original SHA-256]. */\n"
        "window.photoSignatures=" + json.dumps(inventory, separators=(",", ":")) + ";\n"
    )
    print("Analyzed", len(inventory), "raster images.", len(set(v[1] for v in inventory.values())), "unique source hashes.")



def prepare_project(revision):
    source = SITE/'src'
    with (source/'pages.csv').open(encoding='utf8') as file:
        pages = list(csv.DictReader(file))
    with (source/'page-intent.csv').open(encoding='utf8') as file:
        terms = {row[0]:row[1:] for row in list(csv.reader(file))[1:]}
    routes = {}
    for page in pages:
        route = '/' + page['page'].removesuffix('index.html')
        target, *related = terms[route]
        assert (SITE/page['page']).is_file() and target.strip()
        routes[route] = dict(route=route, name=page['H1'] if route!='/' else 'Homepage',
                             primary=target, related=related)
    assert routes.keys()==terms.keys()
    items=json.loads((source/'media-index.json').read_text())
    assert len({x['id'] for x in items})==len(items)
    for item in items:
        assert '/' + item['path'].removeprefix('./') in routes, item['path']
    data=dict(name='Amor Med Spa',photoLocation='st-george-ut',revision=revision,routes=dict(sorted(routes.items())))
    (SITE/'review/project.js').write_text('window.ReviewProject='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
    print(len(routes),'page targets and',len(items),'media targets checked.')


def refresh_assets():
    entry=SITE/'review.html'
    def version(m):
        digest=hashlib.sha256((SITE / m.group(1)).read_bytes()).hexdigest()
        return m.group(1)+'?v='+digest[:12]
    html, count=re.subn(r'(review/[a-z-]+\.(?:js|css))(?:\?v=\w+)?',version,entry.read_text())
    assert count>=10
    entry.write_text(html)


if __name__ == "__main__":
    if len(sys.argv)!=2:
        raise SystemExit("Pass a public site source revision, for example python3 src/prepare-review.py 74640b1")
    main()
    prepare_project(sys.argv[1])
    refresh_assets()
