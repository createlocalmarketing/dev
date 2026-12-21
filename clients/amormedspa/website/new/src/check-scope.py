"""Reconcile the public planning snapshot with the actual static preview.

Run after build.py and check-topics.py. Default writes sitemap-coverage.csv.
--check reports stale output without changing it. No network or private inputs.

Count only 'Blueprint' when reporting the proposed tree. Some older slug
proposals overlap newer content, and some products may never be sold here.
One string is not necessarily one distinct intent. A possible overlap confers
no approval, redirect, rank, publication status or evidence of a service.
The partial, superseded queue is retained as history, including its patterns.
See ../source-documents/master-work-tracker.md for context on the separate
planning spreadsheet. No live Sheet, WordPress or SERP data is read here.
"""
import argparse
import csv
import io
import json
import re
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urljoin

from bs4 import BeautifulSoup

SRC = Path(__file__).resolve().parent
SITE = SRC.parent
DOCS = SITE.parent / "source-documents"
DATA = SITE.parent / "source-data"
BASE = "https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/"
OUTPUT = SRC / "sitemap-coverage.csv"


def require(condition, reason):
    if not condition:
        raise ValueError(reason)


def rows(path, skip=0):
    with path.open(encoding="utf-8-sig", newline="") as f:
        for _ in range(skip):
            next(f)
        yield from csv.DictReader(f)


def unique(pairs, source):
    result = {}
    for path, value in pairs:
        require(path not in result, f"Duplicate route in {source}: {path}")
        result[path] = value
    return result


def planning():
    lines = (DOCS / "site-blueprint-v1.0.md").read_text(encoding="utf-8").splitlines()
    start = lines.index("```text", lines.index("## Proposed canonical URL tree")) + 1
    stop = lines.index("```", start)
    plan = unique(((lines[i].split()[0], i + 1) for i in range(start, stop)
                   if lines[i].strip()), "blueprint")
    require("/" in plan and all(re.fullmatch(r"/(?:[a-z0-9-]+/)*", p) for p in plan),
            "Review the blueprint paths and home entry")
    js = (SITE / "routes.js").read_text(encoding="utf-8")
    registry = json.loads(js.split("window.ROUTES=", 1)[1].strip().removesuffix(";"))
    require(len(set(registry)) == len(registry) and set(plan) == set(registry),
            f"Blueprint and routes.js differ or contain duplicates: {set(plan)^set(registry)}")

    queue = (DOCS / "sequential-url-decision-register.md").read_text(encoding="utf-8")
    older = re.findall(r"^\| (\d+) \| `([^`]+)`", queue, re.M)
    require([int(i) for i, _ in older] == list(range(1, len(older) + 1)) and older,
            "Superseded register row numbers must be contiguous")
    history = unique(((url, num) for num, url in older), "superseded register")

    geography = defaultdict(list)
    for i, row in enumerate(rows(DATA / "city-cpd-service-url-matrix-extracted.txt", skip=2)):
        url = row["Unified URL candidate"]
        require(int(row["index"]) == i and url in plan, f"Unmapped location record {i}: {url}")
        geography[url].append(str(i))
    require(geography, "Empty location matrix")
    return plan, history, geography


def preview():
    pages = unique((("/" + r["page"].removesuffix("index.html"), r)
                    for r in rows(SRC / "pages.csv")), "pages.csv")
    intents = unique(((r["Route"], r["Primary search phrase"])
                      for r in rows(SRC / "page-intent.csv")), "page-intent.csv")
    audits = unique((("/" + r["Canonical preview"].removeprefix(BASE), r)
                     for r in rows(SRC / "preview-audit.csv")), "preview-audit.csv")
    redirects = unique((("/" + r["Old preview route"], "/" + r["New route"])
                        for r in rows(SRC / "redirects.csv")), "redirects.csv")
    require(pages.keys() == intents.keys() == audits.keys(), "Rebuild page inventories first")
    require(not pages.keys() & redirects.keys() and set(redirects.values()) <= pages.keys(),
            "A redirect cannot be a page or point at another redirect")
    files = {"/" + p.relative_to(SITE).as_posix().removesuffix("index.html"): p
             for p in SITE.rglob("index.html")}
    require(files.keys() == pages.keys() | redirects.keys(),
            f"Index files differ from registers: {files.keys() ^ (pages.keys() | redirects.keys())}")
    for path, file in files.items():
        doc = BeautifulSoup(file.read_bytes(), "lxml", from_encoding="utf-8")
        target = redirects.get(path, path)
        url = BASE + target[1:]
        actual = doc.select('link[rel="canonical"]')
        require(len(actual) == 1 and actual[0]["href"] == url, f"Wrong canonical on {path}")
        require("noindex" in doc.select_one('meta[name="robots"]')["content"].split(","),
                f"Unexpected preview indexing on {path}")
        if path in redirects:
            ref = doc.select_one('meta[http-equiv="refresh"]')["content"].split("=", 1)[1]
            require(urljoin(BASE + path[1:], ref) == url, f"Wrong redirect for {path}")
            continue
        audit = audits[path]
        title = " ".join(doc.h1.get_text().split()) if doc.h1.sup else doc.h1.get_text(" ", strip=True)
        require(title == pages[path]["H1"] == audit["Page heading"] and
                url == pages[path]["canonical"] == audit["Canonical preview"] and
                intents[path] == audit["Primary phrase"] and
                len(doc.select("main .slide")) == int(audit["Slides"]),
                f"Stale audit for {path}. Run build.py and check-topics.py")
    return audits, redirects


# Suggestions for human review only. Do not resolve sales, articles, locality
# variants or clinical add-ons to a generic service solely by slug similarity.
HINTS = {
    "/med-spa/": "/",
    "/offers/": "/special-offers/",
    "/rewards/": "/skin-care/skin-care-app/",
    "/contact/st-george-ut/": "/contact/",
    "/areas-we-serve/washington-utah/": "/areas-we-serve/washington-city-utah/",
    "/permanent-makeup/microblading/": "/permanent-makeup/eyebrows/microblading/",
    "/permanent-makeup/lip-blushing/": "/permanent-makeup/lips/lip-blushing/",
    "/permanent-makeup/powder-brows/": "/permanent-makeup/eyebrows/powder-brows/",
    "/permanent-makeup/permanent-eyeliner/": "/permanent-makeup/eyeliner/",
    "/permanent-makeup/eyeliner/permanent-eyeliner/": "/permanent-makeup/eyeliner/",
    "/health-and-beauty/": "/health-and-beauty-news/",
    "/med-spa-services/laser-and-light/": "/med-spa-services/laser-light-treatments/",
    "/med-spa-services/laser-and-light-treatments/": "/med-spa-services/laser-light-treatments/",
    "/med-spa-services/picolaser-tattoo-removal/": "/med-spa-services/tattoo-removal/",
}


def overlap(path, pages):
    if path in HINTS:
        return HINTS[path] if HINTS[path] in pages else ""
    last = path.rstrip("/").split("/")[-1]
    if path.startswith("/piercings/") and last.endswith("-piercing"):
        return path[:-1] + "s/" if path[:-1] + "s/" in pages else ""
    if not path.startswith(("/med-spa-services/", "/skin-care/skin-care-treatments/")):
        return ""
    slug = last.removesuffix("-in-st-george-utah")
    if slug in {"botox-injections", "xeomin-injections", "dysport-injections", "daxxify-injections"}:
        slug = slug.removesuffix("-injections")
    slug = {"lip-fillers": "lip-filler", "rha-fillers": "rha", "neurotoxin": "neurotoxins",
            "neurotoxin-injections": "neurotoxins", "wrinkle-relaxers": "neurotoxins",
            "amor-signature-facial": "amor-facial", "injectables-fillers": "injectables",
            "jawline-contouring": "jawline-filler"}.get(slug, slug)
    options = [p for p in pages if p.startswith(("/injectables/", "/med-spa-services/"))
               and p.rstrip("/").split("/")[-1] == slug]
    return options[0] if len(options) == 1 else ""


def review(path, hint, mapped):
    if "[" in path:
        return "Pattern only. Require a real record to consider a URL."
    if hint:
        return "Compare intent at the suggested path before adding a page or redirect."
    if path.startswith("/areas-we-serve/") and path.count("/") == 4:
        if not mapped:
            return "No direct matrix row. Verify the local query, actual service and unique local need."
        return "Compare the area guide and treatment page. Verify a distinct local need."
    if path.startswith("/health-and-beauty-news/"):
        return "Group equivalent questions. Check evidence and editorial ownership."
    if path.startswith("/shop/"):
        return "Verify retail eligibility and catalog status. Separate shopping from treatment intent."
    if path.startswith("/about/team/"):
        return "Verify current roster, identity, consent and credentials."
    if path.startswith(("/events/", "/training/", "/education-training/")):
        return "Check for an active event or course and a valid registration route."
    return "Check offering, intent, existing coverage and evidence before a URL decision."


def generate():
    plan, history, geo = planning()
    pages, redirects = preview()
    out = io.StringIO(newline="")
    writer = csv.writer(out, lineterminator="\n")
    writer.writerow(["Source group", "Path or pattern", "Family", "Blueprint line",
                     "Superseded queue ID", "Location matrix rows", "Location matrix indexes",
                     "Preview path status", "Preview destination checked in local HTML", "Primary phrase",
                     "Slides", "Potential overlap for review only", "Next check", "Release review"])
    counts = Counter()
    paths = list(plan) + sorted((pages.keys() | redirects.keys()) - plan.keys())
    paths += sorted(history.keys() - set(paths))
    for path in paths:
        group = "Blueprint" if path in plan else "Preview only" if path in pages or path in redirects else "Superseded only"
        status = "Page" if path in pages else "Redirect" if path in redirects else "Pattern" if "[" in path else "No exact path"
        counts[group, status] += 1
        page = pages.get(path)
        dest = pages.get(redirects.get(path, path), {})
        hint = overlap(path, pages) if not dest else ""
        task = ("Review content and release evidence." if page else
                "Check production migration separately." if dest else
                review(path, hint, path in geo))
        writer.writerow([group, path, path.split("/")[1] or "Home", plan.get(path, ""),
                         history.get(path, ""), len(geo.get(path, [])), " ".join(geo.get(path, [])),
                         status, dest.get("Canonical preview", ""), (page or {}).get("Primary phrase", ""),
                         (page or {}).get("Slides", ""), hint, task,
                         page["Release review"] if page else "No separate preview page"])
    print(f"{len(plan)} blueprint paths including home. {len(pages)} preview pages and {len(redirects)} redirects.")
    print(f"{sum(map(len, geo.values()))} location rows map to {len(geo)} paths already counted in the blueprint.")
    for (group, status), n in sorted(counts.items()):
        print(f"{group} / {status}: {n}")
    return out.getvalue().encode("utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="fail on a stale file without writing")
    args = parser.parse_args()
    data = generate()
    if args.check:
        require(OUTPUT.is_file() and OUTPUT.read_bytes() == data, "Regenerate sitemap-coverage.csv")
    else:
        OUTPUT.write_bytes(data)
