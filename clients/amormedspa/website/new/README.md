# Amor Med Spa development preview

The HTML files in this directory are the source for the 126 preview pages and six legacy redirects. Use directory URLs. The static header lives in src/header.html, the mega menus in src/menus.html (bundled into app.js), the page index in catalog.js and the banner styles in style.css and inside.css. The original PSV files and prior route research remain historical inputs. Running the old generator would remove later work. Its source remains in Git history.

## Shared header and footer

Edit src/header.html once for the utility bar, provider carousel, branding, navigation or dialogs. Edit src/footer.html for the shared footer, including the DOPL lookup. Edit src/menus.html for the shared mega-menu cards. Run `python3 src/header.py --write` after editing the template, shared scripts or styles, or regenerating guides. The command applies the header and footer to the static pages, preserves skip targets and route-specific base URLs, and refreshes asset versions from their contents. Run `python3 src/header.py` to check for differences. The build also runs this check. The template uses an H1 for the studio name and location on the homepage and a div on other pages.

Reception hours and the live time use America/Denver. Run `python3 src/check-studio.py` for responsive, holiday and daylight-saving coverage. The static preview opens the sign-in dialog by default. On a host with authentication, render `body.logged-in` or set `data-account-status="signed-in"` on the root HTML element only for a confirmed session. Clear the signal on sign-out. Opening an external portal does not establish a session here. This display signal is never proof of authentication for private content.

## Search and section content

Edit the visible HTML, head title and meta description together. Run `python3 src/content.py --write` before `python3 src/header.py --write`. Then run `python3 src/content.py` to check the result. This keeps the search catalog, share titles, section anchors, provider references, visible questions and answers, and breadcrumbs in sync. Treatment eligibility, provider credits, dates, location details and release decisions require editorial review. Keep the preview set to noindex.

## Check changes

Use Python 3.11 or later with beautifulsoup4, lxml, numpy, scipy, Pillow and Playwright. Install Chromium for Playwright or set CHROMIUM to the executable.

1. Run `python3 src/build.py` to validate page and card structure, the footer, listing, external link attributes, titles, descriptions, media, JSON-LD and internal paths. Successful checks refresh src/pages.csv, src/placements.csv and src/shot-list.csv.
2. Run `python3 src/check-browser.py` to exercise the moving logo, menus, search and account dialogs, rollover colors, responsive widths and image decoding in Chromium.
3. Run `python3 src/check-menus.py` to test desktop hover, click, keys, touch, panel scroll and link activation. Review visual similarities, focal points, relevance, mobile crops and guest consent before release. The raster checker compares decoded pixels and perceptual signatures for common crops and reflections. Automated matches cannot establish that every possible pair is unrelated.
4. Serve this folder over HTTP to review. Run the shared header command to update CSS and JS versions. Version art when changing it. Compare the published preview to the reviewed files after deployment.

## Review scope

This is a static, noindex preview. Search, comparisons, directions, phone calls and outbound links work without a sign-in. The five authentication options are UI previews. Booking and rewards use the existing external portals. No new social login, clinical intake, payment processing or appointment backend is attached. Website privacy and terms are preview drafts.

The image register counts the navigation and carousel once as shared components. All editorial uses, including hidden slides, are individual placements. The shared logo moves between header positions. Credits are in media-credits.txt. Content includes numbered photo and video requests, published gallery examples, brand product imagery, public partner assets and city and aerial photography. Confirm publication rights before a production launch. Review expiry of offers, staffing, patient releases and external calendars.

The 1,927-path planning inventory, original research samples, prior quality gates and approval records retain their existing scope. This change does not mark pending clinical, SEO, legal, licensing, rights, production, or WordPress tasks as completed. Confirm final canonical URLs and indexing policy for the approved production environment.

The public preview contains sourced photos and clearly labeled openings. Each entry in src/shot-list.csv has a direct preview URL. Confirm permission before production use of any brand, venue, or patient photo. A public source alone does not establish a license.

Use photo-list.html on the preview server to filter, print or download the current photo and video requests. Click any entry to see its placement. The footer uses the St. George time zone, including holiday reception closures for December 2026 and January 1, 2027. Verify and update future exceptions in app.js when the office confirms them.

## Treatment guides and banners

The public development site is a form demonstration. Use sample data. The preview requires Name, Phone, Email and ZIP Code. Its browser checks each field, then loads the marked review copies. It sends no entries anywhere. Anyone with access to a public static site can inspect its files. Keep guide originals, submission records and server credentials off GitHub Pages. Do not carry guide-preview.js into a production build.

The source for the eight guides is src/treatment-guides.json. Use src/guide-cards.json for guide artwork, subtitles, summaries, related-page copy and button labels. Rebuild their HTML with `python3 src/guide-pages.py`, then run `python3 src/content.py --write` and `python3 src/header.py --write`. Regenerate the page audit and media register with `python3 src/build.py` and `python3 src/inventory.py`. Check the corresponding titles, home cards and search entries in catalog.js. Run `GUIDE_DEMO=1 python3 src/guide-pdfs.py` to create the preview copy. Set CHROMIUM and GUIDE_FONTS to the Chromium executable and the directory containing DMSans_400Regular.ttf, DMSans_700Bold.ttf and Lora_400Regular.ttf. PyMuPDF and Playwright are required. Omitting GUIDE_DEMO creates private PDFs in a sibling directory outside the preview. Set GUIDE_OUTPUT to change that destination.

Run `python3 src/check-guides.py` to verify the form, expected files and missing field checks without submitting any real data. Test the server separately on an approved private staging site. A server error must block the download.

Assign a featured slide using data-feature-month in YYYY-MM format. The America/Denver calendar determines the first slide before paint. A direct slide link overrides that default. Use at most one active offer per month. If no offer is scheduled, the studio introduction leads.

## Visual inventory

After either menu or page changes, run `python3 src/build.py` and `python3 src/inventory.py`. The second script generates src/media-index.json and src/media-index.csv from published page and menu markup. Review photo-list.html over HTTP. Use the filters, links, thumbnails, video player or CSV export. Shared UI assets count once per placement in the register. Per-page decorative repeats of that UI are excluded.

## Interior pages and evidence

The top-level Injectables menu includes a hub, three treatment families, ten brand pages and twelve treatment areas. Six former paths retain their queries and fragments through a client-side redirect. For the production migration, use server redirects from src/redirects.csv. Use the approved production domain for canonicals and metadata.

Review all 123 interior carousels at banner-review.html. The homepage shares that carousel layout, with its own offers and shortcuts. The two legal documents stay free of promotions. The order in the review is editorial. Scheduled offers move to the front in their campaign month. When a dated offer ends it leaves normal rotation. Page dates follow America/Denver.

The checked-in HTML is authoritative. The one-time src/interiors.py migration used a separate snapshot of 0a8dab2b. Never run it over newer content. The JSON files record inputs to that migration. Use src/page-intent.csv for the unique primary phrases and supporting searches. The five phrases describe the page as a whole. The banners answer visitor questions, so their order can differ from the query list. The product collection owns the shopping intent linked from Skin Care.

The September 28 Washington County export and skin care pilot informed editorial selections. Search volume and rank are separate measurements. No device-specific St. George rank or current top-five order has been established. The older gates.csv, search.json and PSV files are historical records. Current page-level observations are in src/preview-audit.csv. Clinical approval, current prices and inventory, rights, live result captures and launch checks remain open.

After editing, use the original checks above plus these steps.

1. Run `python3 src/inventory.py` and `python3 src/check-topics.py` after a successful build. The latter checks query ownership, linked sections, canonical routes and page structure, then updates the review and audit files.
2. Run `python3 src/check-inside.py` across six widths and `python3 src/check-redirects.py` to verify query and fragment handling over HTTP. Test forms with synthetic data only.
3. Review banner-review.html, photo-list.html and representative pages on both screen sizes. Verify the deployed static files against the tested revision.

## Navigation and sitemap review

Keep each category icon and name inside its page anchor. The adjacent chevron has a thin, 1px circle and a separate button. Desktop hover previews the panel. Clicking the chevron keeps the panel open, and another click closes it. Arrow Down focuses the first link and Escape restores focus. The lower Menu button returns to the parent list on touchscreens. The dropdown starts with its first group.

After the page audit, run `python3 src/check-scope.py` to regenerate src/sitemap-coverage.csv and `python3 src/check-scope.py --check` to check for drift. The development-only sitemap-review.html compares the checked-in blueprint with the preview, marks exact paths and redirects and suggests potential overlap for review. Each location query maps to a candidate path already in the blueprint. Keep draft aliases, unsupported service proposals and superseded patterns separate from confirmed destinations.

## Guided visits and comparisons

The page HTML holds the actual instructions, visit questions and links. Use data-visit="steps" for a sequence and data-visit="compare" for independent options. Each stage needs a short data-label, a matching data-icon and a stable id. Keep comparison actions inside .compare-actions and use .compare-link for each destination. State a source and any limitations with recovery ranges.

The shared interactions.js and interactions.css enhance visit sections, comparison tables, ordered checklists, FAQ groups and city treatment tabs. No checklist state or FAQ text is saved or submitted. Keep original details elements and table headings intact. Run `python3 src/check-interactions.py` after refreshing asset versions and the media register. Open the Chemical Peels section, its second step and its recovery comparison by their direct links to confirm the sticky header leaves room.

## Local navigation and studio profiles

The ten panels in src/menus.html contain 35 groups and 121 cards. The menu label opens its page. Each disclosure opens a separate panel. To review an individual group use a one-based link such as `?menu=services&group=2`. The preview has separate call and map destinations for Ink Lovers Studio and Amor Med Spa. A profile with an explicit employer keeps that relationship when the content catalog is refreshed.

Run `python3 src/shortcuts.py` to check the static in-page links. The shared header build applies src/shortcuts.py automatically. Keep the five topic choices per banner and the separate cost link for treatment pages. Run `python3 src/check-navigation.py` to test the controls after changing any shared asset.

## Before & after review

Open comparison-review.html for the current register of categories, subcategories and service pages. It reads src/comparisons.json and links to each comparison section and its two briefs. The treatment, portfolio and practice distinctions are deliberate. Each case has one named source and one existing image location. Page actions open the full-size file, with direct file links for visitors using the site without JavaScript.

Keep src/comparisons.json and the associated static HTML in sync. Add each new service to the register, its own result section, the matching parent page and the usual media audit. Verify eligibility, evidence of treatment identity and publication rights before changing any photo assignments. Run `python3 src/check-comparisons.py` after the usual build and inventory checks. No patient submissions, identifiable medical files or appointment data belong in the public preview.

## Free consultation preview

The 86 request confirmations are separate from the public-facing page count. The consultation dialog shows a 90-day window of preferred half-hour times in America/Denver based on the published weekly hours in `src/consultations.json`. Studio windows are indexed from Sunday and expressed in minutes after midnight. A topic can further restrict hours with `week`, `minutes`, and `closed`. The preview includes the announced Amor holiday closures. Ink Lovers uses its regular published hours pending exceptions. Staff shifts, appointment capacity and service-specific exceptions still need to come from the booking systems.

Run `python3 src/consultations.py` after editing the consultation configuration or adding actions, followed by `python3 src/content.py --write`, `python3 src/header.py --write` and the normal site checks. Run `python3 src/check-consultations.py` to verify the topic, form, schedule, FAQ and confirmation links. For a direct test, open `permanent-makeup/?consult=permanent-makeup` and select **Use Sample Details**. The preferred date and time are shown through a URL fragment. No contact details are sent or saved.

This is a development demonstration only. Before accepting real requests, connect verified appointment availability and a private intake service, review contact permission wording and defaults, and display success only after the correct studio acknowledges receipt. Do not use the sample screen as a booking record.
