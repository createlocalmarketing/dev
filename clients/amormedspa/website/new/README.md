# Amor Med Spa development preview

The HTML files in this directory are the source for the 100 preview routes. Use directory URLs. The shared menu is defined once in app.js, the page index in catalog.js and the styles in style.css. The original PSV files and prior route research remain historical inputs. Running the old generator would remove later work. Its source remains in Git history.

## Check changes

Use Python 3.11 or later with beautifulsoup4, lxml, numpy, scipy, Pillow and Playwright. Install Chromium for Playwright or set CHROMIUM to the executable.

1. Run `python3 src/build.py` to validate page and card structure, the footer, listing, external link attributes, titles, descriptions, media, JSON-LD and internal paths. Successful checks refresh src/pages.csv, src/placements.csv and src/shot-list.csv.
2. Run `python3 src/check-browser.py` to exercise the moving logo, menus, search and account dialogs, rollover colors, responsive widths and image decoding in Chromium.
3. Run `python3 src/check-menus.py` to test desktop hover, click, keys, touch, panel scroll and link activation. Review visual similarities, focal points, relevance, mobile crops and guest consent before release. The raster checker compares decoded pixels and perceptual signatures for common crops and reflections. Automated matches cannot establish that every possible pair is unrelated.
4. Serve this folder over HTTP to review. Update related files together and bump the asset query version when changing scripts, styles or art. Compare the published preview to the reviewed files after deployment.

## Review scope

This is a static, noindex preview. Search, comparisons, directions, phone calls and outbound links work without a sign-in. The five authentication options are UI previews. Booking and rewards use the existing external portals. No new social login, clinical intake, payment processing or appointment backend is attached. Website privacy and terms are preview drafts.

The image register counts the navigation and carousel once as shared components. All editorial uses, including hidden slides, are individual placements. The shared logo moves between header positions. Credits are in media-credits.txt. Content includes numbered photo and video requests, published gallery examples, brand product imagery, public partner assets and city and aerial photography. Confirm publication rights before a production launch. Review expiry of offers, staffing, patient releases and external calendars.

The 1,927-path planning inventory, original research samples, prior quality gates and approval records retain their existing scope. This change does not mark pending clinical, SEO, legal, licensing, rights, production, or WordPress tasks as completed. Confirm final canonical URLs and indexing policy for the approved production environment.

The public preview contains sourced photos and clearly labeled openings. Each entry in src/shot-list.csv has a direct preview URL. Confirm permission before production use of any brand, venue, or patient photo. A public source alone does not establish a license.

Use photo-list.html on the preview server to filter, print or download the current photo and video requests. Click any entry to see its placement. The footer uses the St. George time zone, including holiday reception closures for December 2026 and January 1, 2027. Verify and update future exceptions in app.js when the office confirms them.
