# Svenson page review

Private static review of the local preview build, checked 2026-12-29T12:29:35-07:00 in Mountain time.

Reviewed **243 HTML destinations** at https://svenson.createlocalmarketing.com/. These include 238 visitor documents and 5 application shells. Excluded 86 meta-refresh files from 329 HTML files. The CSV contains one row per destination with its own content digest.

The reviewed set has SHA-256 digest a8f8b5b745eb9b454d15d4a29312e4480518acac19de04d184b8a20170aa93b2. It identifies the sorted path and HTML digest pairs. It is separate from a Git commit or deployment identifier.

## Publication decisions

- Keep staging out of search. 243 of 243 files request noindex. Confirm production canonicals, rendering, redirects, HTTP status, crawl controls and sitemap separately. Keep booking and dispatch data outside the search inventory.
- Route 69 pages for subject review. The detector flags payments, eligibility, safety and other sensitive topics. 62 pages expose a credit marker and 0 expose a subject-review date marker. An organization update stamp alone cannot establish who approved a regulated claim.
- Reconcile sample prices, cruise windows, refunds, license handling, private fees and seasonal rules with the operator before selling. Compare /rates/, /faq/, /policies/, /fishing-license/ and /book.html. Historical price conflicts in the November owner audit are a reason to retest, not evidence that a conflict persists.
- Review 70 category or results pages and 55 individual listings. 35 categories show one profile. 14 have the same linked provider set as another category. Check distinct demand and usefulness before indexing each one. Keep alternatives clearly labeled when a requested category has no verified match.
- Confirm primary keyword ownership. 51 URLs carry a term ID from an earlier brief or a proposed exact match. 187 public pages currently have editorial topics without a mapped term ID. Do not infer demand, search visibility or AI citations from an ID or a passage.

## HTML findings

| Evidence | Count | Interpretation |
| --- | ---: | --- |
| Nonempty self-consistent preview canonicals | 238 of 238 | Compared with each file route on the homepage canonical origin |
| Public URLs sharing titles / descriptions / canonical URLs | 0 / 0 / 0 | Case and whitespace normalized |
| Exactly one main H1 | 238 of 238 | Source HTML, excluding application shells |
| Metadata flags | 0 | No flags in the automated checks |
| Heading hierarchy flags | 0 | No flags in the automated checks |
| Pages with unresolved local links or fragments | 0 | Compared 21130 internal link occurrences, including 946 fragment links |
| Other architecture and link flags, including broken links | 3 | /account/, /dashboard/, /dashboard/review/ |
| Public documents with parsed schema | 238 | Field-level evidence recorded in the CSV |
| Schema flags | 20 | /all-day-fishing-charters/, /blog/, /boats-and-gear/, /captains/, /contact/ and 15 more |
| Public pages with an extracted passage | 238 | Lead, supporting text or visible trip facts. Navigation-only pages may have none |
| Pages with no exclusive paragraph outside directory cards | 0 | Shared summaries, card excerpts and hubs need human assessment. This is not a duplicate-page verdict |
| Pages with detected source links | 152 | 84 include a .gov or .us hostname. No outside page was fetched in this run |
| Pages with a static carousel | 2 | 9 slides in markup. Native editor and gesture behavior untested here |
| Public pages with media flags | 218 | 8 without a responsive source on at least one image, 208 without main images, 0 sharing a social image |

## Routes to review together

| Topic | Pages flagged | Example destinations |
| --- | ---: | --- |
| Payments and cancellation terms | 20 | /blog/six-or-eight-hours/, /blog/three-hour-salmon-trip/, /book.html, /deals/ and 16 more |
| Fishing rules and eligibility | 19 | /, /alaska-fishing-guide/, /alaska-fishing-guide/catch-care/, /alaska-fishing-guide/rockfish/ and 15 more |
| Outdoor safety or access | 14 | /hiking-trails/, /hiking-trails/deer-mountain-trail/, /hiking-trails/rainbird-trail/, /hiking-trails/ward-lake/ and 10 more |
| Regulated services | 8 | /directory/business/5th-day-taxidermy/, /directory/game-care/fish-cut-pack-ship/, /directory/game-care/fish-freezing-storage/, /directory/game-care/game-meat-processing/ and 4 more |
| Time-sensitive transfers | 7 | /blog/last-port-fishing/, /blog/three-hour-salmon-trip/, /cruise-ship-fishing/, /news/visitor-notices/ and 3 more |
| Data handling and terms | 6 | /book.html, /dashboard.html, /deals/submit-offer/, /directory/submit-a-business/ and 2 more |
| Medical directory | 3 | /directory/business/peacehealth-medical-center/, /directory/local-services/medical/, /directory/local-services/pharmacy/ |
| Hunting rules | 1 | /alaska-hunting-guide/ |
| Hunting and fishing rules | 1 | /news/fishing-hunting/ |
| Housing and financial decisions | 1 | /real-estate/ |

The same page may need more than one review. These are suggested assignments, not named approvals.

## Search intent conflicts

| Exact supplied query | Routes carrying this term |
| --- | --- |
| No repeated mapped query | Check close variants manually |

## Scope and evidence

- The CSV reports observed titles, snippets, links, headings, HTML digests, JSON-LD fields, source URLs and extracted passages separately from proposed intent, ownership, tasks and prioritization. Empty issue cells mean the implemented checks raised no flag. They provide no approval for release.
- Each link was resolved relative to its document. Inbound counts use distinct source pages. Context links exclude the header, footer, shared breadcrumb, ending panel and HTML site map. The parent follows the visible breadcrumb where present. Manual review must confirm navigation labels and whether the destination solves the visitor’s need.
- JSON-LD checks compare recognized top-level nodes and graph entries with selected page facts. Checks include FAQ pairs, directory list order and destinations, published names, contacts, link references and article metadata when present. External identity, release readiness, schema.org validation and rich-result testing require separate evidence.
- Paragraph counts use distinct static text blocks longer than 22 characters to omit interface fragments. Whitespace is normalized, hidden ancestors and directory result cards are excluded. Exclusive means that paragraph appeared on no other destination under this extraction. Shared components and summaries can still repeat. No word-count target is applied. Passage selection favors a trip fact panel, a useful profile lead or a route-specific answer where available.
- Credits and dates are conservatively matched in visible markup. The review-date field tracks explicit checked or reviewed language. An updated page, general publisher attribution, source link or government domain cannot establish current legal accuracy. The evidence ledger deliberately leaves unresolved approvals open.
- Internal reference materials include section 7 of the Alaska outdoor SEO blueprint, the November 19 CLM visual action audit, QA-GATES.md, seo-standards.md, the earlier Keyword-targets.csv brief and the supplied Keyword-Master.csv when present. Exact master matches are proposals. The earlier brief predates expanded categories and needs reassignment where intent overlaps.
- This static review supports the CLM build checklist. It does not execute private audit definitions, observe live SERPs, confirm question sources, inspect WordPress or Elementor, run accessibility or performance tooling, verify photography permissions, test payment flows, or authorize publication. Retain dated screenshots and the separate environment-specific acceptance ledger for those checks.

Rebuild the evidence with the same local inputs by running python preflight/page-review.py. Save each dated revision separately before rerunning.
