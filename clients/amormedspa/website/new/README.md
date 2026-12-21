# Amor Med Spa development preview

The HTML files in this directory are the source for the 99 preview routes. Use directory URLs. The shared menu is defined once in app.js, the page index in catalog.js and the styles in style.css. The original PSV files and prior route research remain historical inputs. Running the old generator would remove later work. Its source remains in Git history.

## Check changes

Use Python 3.11 or later with beautifulsoup4, lxml, numpy, scipy, Pillow and Playwright. Install Chromium for Playwright or set CHROMIUM to the executable.

1. Run `python3 src/build.py` to validate page and card structure, the footer, titles, descriptions, media, JSON-LD and internal paths. Successful checks refresh src/pages.csv and src/placements.csv.
2. Run `python3 src/check-browser.py` to exercise the moving logo, menus, search and account dialogs, rollover colors, responsive widths and image decoding in Chromium.
3. Run `python3 src/check-art.py` to compare the rendered SVG illustrations. Review visual similarities, focal points, relevance, mobile crops and guest consent before release. The raster checker compares decoded pixels and perceptual signatures for common crops and reflections. Automated matches cannot establish that every possible pair is unrelated.
4. Serve this folder over HTTP to review. Update related files together and bump the asset query version when changing scripts, styles or art. Compare the published preview to the reviewed files after deployment.

## Review scope

This is a static, noindex preview. Search, comparisons, directions, phone calls and outbound links work without a sign-in. The five authentication options are UI previews. Booking and rewards use the existing external portals. No new social login, clinical intake, payment processing or appointment backend is attached. Website privacy and terms are preview drafts.

The image register counts the navigation and carousel once as shared components. All editorial uses, including hidden slides, are individual placements. The shared logo moves between header positions. Credits are in media-credits.txt. Content includes original topic illustrations, published gallery examples, public partner assets and city and aerial photography. Confirm publication rights before a production launch. Review expiry of offers, staffing, patient releases and external calendars.

The 1,927-path planning inventory, original research samples, prior quality gates and approval records retain their existing scope. This change does not mark pending clinical, SEO, legal, licensing, rights, production, or WordPress tasks as completed. Confirm final canonical URLs and indexing policy for the approved production environment.
