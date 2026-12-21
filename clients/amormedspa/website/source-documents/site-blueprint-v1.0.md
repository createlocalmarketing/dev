# Love Med Spa — complete sitemap and page architecture blueprint

**Working version 1.3 · September 28, 2026**  
**Site:** `lovemedspa.com` · one Love Med Spa brand combining Amor Med Spa and Ink Lovers.  
**Purpose:** a complete, reviewable sitemap proposal that retains the owner’s requested branches and source-workbook candidates. A URL shown here is a candidate until its individual keyword/intent, local SERP, catalog status, slug options, legacy URL and content gap are reviewed. No page has been published from this blueprint.

## Decisions held constant from the owner’s instructions

- Merge Amor and Ink Lovers services, practitioners, training and products under one Love Med Spa brand and one team. Do not split staff experiences or services by former brand.
- Keep the visible navigation compact, shallow and designed for mobile. A deep content URL hierarchy can still exist; it does not mean adding every child page to the main menu.
- Preserve About, one all-team index, distinct Med Spa Team and PMU/Aesthetics Team category pages, and Jobs. “Team” and “staff” are synonyms, so there is no separate `/about/staff/` silo. Each real person has one canonical profile and can appear in both category lists when their verified roles fit.
- Keep `/skin-care/` as its own major hub and retain the nested treatment, program, consultation, custom program, package, app and products branches shown below.
- Include drop-down destinations for Piercings and Training, using actual service/course records. Their detailed menu items are not limited to the homepage’s visible link count.
- Include Events, Health & Beauty news/education, local areas and service-specific booking routes in the site architecture.
- Every content URL receives an individual keyword-to-page map, SERP/competitor gap review, H1–H5 outline, unique image plan with approved filenames, schema/clinical review and conversion check before page construction. Keyword phrases are assigned to pages or useful sections; they do not automatically become standalone URLs.
- Elementor Pro owns editable layouts and sections. Shared people, services, products, FAQs, events and offers are structured records shown with dynamic widgets/loops. The owner can edit a page’s unique content directly and shared records once in wp-admin. Do not paste duplicate paragraphs across pages.

## Navigation and URL hierarchy are different

**Primary mobile-first navigation proposal:** Services, Skin Care, PMU, Piercings, Training, Events, Health & Beauty, Shop, About, Contact, and a persistent Book action. Use one concise submenu level. Piercings and Training have drop-downs for approved service/course choices. The About panel links to the team and careers. City and keyword-variant pages stay out of the global menu and are reached through relevant cards, breadcrumbs, location sections and contextual links.

The URL tree below holds the full content system. Candidate slugs are not final SEO decisions. The root homepage is `/`. The owner also specified `/med-spa/` as a homepage slug candidate. Keep that candidate in the decision record and compare it against `/` before freezing the canonical home URL; never publish duplicate homepage content.

## Proposed canonical URL tree

The hierarchy below lists 1,926 distinct, concrete route paths, including the source-derived service, product, article, person and local-intent candidates and their parent paths. Candidate status is recorded in the source registers. Every route is written out individually; this is the URL inventory to review, not a claim that every slug or title has already been approved. Events and open positions without real records have only their archive/application pages; no invented detail-page URL is inserted.

```text
/ [Love Med Spa home; `/med-spa/` remains an alternate home-URL decision, not a second home page]
/about/
  /about/jobs/
  /about/team/
    /about/team/addison-robinson/ [one canonical profile candidate]
    /about/team/amber-foster/ [one canonical profile candidate]
    /about/team/ashley-curran/ [one canonical profile candidate]
    /about/team/brooklyn-callahan/ [one canonical profile candidate]
    /about/team/carolyn-hanson/ [one canonical profile candidate]
    /about/team/darcy-nappi/ [one canonical profile candidate]
    /about/team/emma-mortensen/ [one canonical profile candidate]
    /about/team/iris-wright/ [one canonical profile candidate]
    /about/team/jamie-taylor/ [one canonical profile candidate]
    /about/team/janessa-charne-johnson/ [one canonical profile candidate]
    /about/team/jerry-love/ [one canonical profile candidate]
    /about/team/krystal-barton/ [one canonical profile candidate]
    /about/team/maggie-plumb/ [one canonical profile candidate]
    /about/team/mary-love/ [one canonical profile candidate]
    /about/team/med-spa-team/ [one canonical profile candidate]
    /about/team/monica-kirby/ [one canonical profile candidate]
    /about/team/pmu-aesthetics-team/ [one canonical profile candidate]
    /about/team/sara-foote/ [one canonical profile candidate]
    /about/team/taylor-fawcett/ [one canonical profile candidate]
/account/
  /account/skin-care/
/areas-we-serve/
  /areas-we-serve/coral-canyon-washington-utah/
    /areas-we-serve/coral-canyon-washington-utah/botox/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/cartilage-lobe/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/cheek-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/chemical-peels/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/chin-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/coolsculpting/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/dermaplaning/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/ear-and-body-piercings/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/hormone-replacement-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/hydrafacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/ipl-photofacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/iv-hydration-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/jawline-contouring/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/juvederm/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/laser-hair-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/laser-skin-resurfacing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/laser-tattoo-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/laser-vein-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/lash-extensions/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/lip-blushing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/medical-grade-skincare/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/medical-weight-loss/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/microblading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/microneedling/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/non-surgical-rhinoplasty/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/permanent-eyeliner/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/pico-laser-fading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/pink-lip-tattoo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/pink-lip-tattooing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/prp-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/restylane/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/scar-camouflage/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/sculptra-butt-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/sculptra/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/skin-concealment/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/thread-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/under-eye-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/coral-canyon-washington-utah/volume-classic-lifts/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
  /areas-we-serve/desert-color-st-george-utah/
    /areas-we-serve/desert-color-st-george-utah/botox/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/cartilage-lobe/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/cheek-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/chemical-peels/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/chin-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/coolsculpting/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/dermaplaning/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/ear-and-body-piercings/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/hormone-replacement-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/hydrafacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/ipl-photofacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/iv-hydration-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/jawline-contouring/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/juvederm/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/laser-hair-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/laser-skin-resurfacing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/laser-tattoo-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/laser-vein-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/lash-extensions/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/lip-blushing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/medical-grade-skincare/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/medical-weight-loss/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/microblading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/microneedling/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/non-surgical-rhinoplasty/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/permanent-eyeliner/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/pico-laser-fading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/pink-lip-tattoo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/pink-lip-tattooing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/prp-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/restylane/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/scar-camouflage/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/sculptra-butt-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/sculptra/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/skin-concealment/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/thread-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/under-eye-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/desert-color-st-george-utah/volume-classic-lifts/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
  /areas-we-serve/desert-hills-st-george-utah/
  /areas-we-serve/downtown-st-george-utah/
    /areas-we-serve/downtown-st-george-utah/botox-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/cheek-filler-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/chemical-peels-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/chin-filler-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/coolsculpting-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/dermaplaning-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/hormone-replacement-therapy-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/hydrafacial-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/ipl-photofacial-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/iv-hydration-therapy-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/jawline-contouring-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/juvederm-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/laser-hair-removal-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/laser-skin-resurfacing-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/laser-vein-removal-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/medical-grade-skincare-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/medical-weight-loss-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/microneedling-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/non-surgical-rhinoplasty-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/prp-therapy-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/restylane-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/sculptra-butt-lift-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/sculptra-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/thread-lift-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/downtown-st-george-utah/under-eye-filler-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
  /areas-we-serve/green-springs-washington-utah/
    /areas-we-serve/green-springs-washington-utah/botox/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/cartilage-lobe/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/cheek-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/chemical-peels/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/chin-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/coolsculpting/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/dermaplaning/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/ear-and-body-piercings/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/hormone-replacement-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/hydrafacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/ipl-photofacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/iv-hydration-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/jawline-contouring/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/juvederm/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/laser-hair-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/laser-skin-resurfacing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/laser-tattoo-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/laser-vein-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/lash-extensions/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/lip-blushing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/medical-grade-skincare/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/medical-weight-loss/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/microblading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/microneedling/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/non-surgical-rhinoplasty/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/permanent-eyeliner/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/pico-laser-fading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/pink-lip-tattoo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/pink-lip-tattooing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/prp-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/restylane/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/scar-camouflage/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/sculptra-butt-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/sculptra/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/skin-concealment/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/thread-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/under-eye-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/green-springs-washington-utah/volume-classic-lifts/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
  /areas-we-serve/hurricane-utah/
    /areas-we-serve/hurricane-utah/botox/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/cartilage-lobe/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/cheek-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/chemical-peels/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/chin-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/coolsculpting/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/dermaplaning/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/ear-and-body-piercings/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/emsculpt-neo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/hormone-replacement-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/hydrafacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/ipl-photofacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/iv-hydration-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/jawline-contouring/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/juvederm/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/kybella/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/laser-hair-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/laser-skin-resurfacing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/laser-tattoo-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/laser-vein-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/lash-extensions/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/lip-blushing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/medical-grade-skincare/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/medical-weight-loss/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/microblading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/microneedling/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/morpheus8-body/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/non-surgical-rhinoplasty/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/permanent-eyeliner/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/pico-laser-fading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/pink-lip-tattoo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/pink-lip-tattooing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/prp-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/restylane/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/scar-camouflage/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/sculptra/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/skin-concealment/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/thread-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/under-eye-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/hurricane-utah/volume-classic-lifts/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
  /areas-we-serve/ivins-utah/
    /areas-we-serve/ivins-utah/botox/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/cartilage-lobe/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/cheek-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/chemical-peels/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/chin-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/coolsculpting/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/dermaplaning/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/ear-and-body-piercings/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/emsculpt-neo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/hormone-replacement-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/hydrafacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/ipl-photofacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/iv-hydration-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/jawline-contouring/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/juvederm/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/kybella/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/laser-hair-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/laser-skin-resurfacing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/laser-tattoo-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/laser-vein-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/lash-extensions/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/lip-blushing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/medical-grade-skincare/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/medical-weight-loss/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/microblading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/microneedling/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/morpheus8-body/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/non-surgical-rhinoplasty/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/permanent-eyeliner/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/pico-laser-fading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/pink-lip-tattoo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/pink-lip-tattooing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/prp-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/restylane/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/scar-camouflage/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/sculptra/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/skin-concealment/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/thread-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/under-eye-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/ivins-utah/volume-classic-lifts/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
  /areas-we-serve/kayenta-ivins-utah/
    /areas-we-serve/kayenta-ivins-utah/botox/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/cartilage-lobe/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/cheek-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/chemical-peels/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/chin-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/coolsculpting/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/dermaplaning/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/ear-and-body-piercings/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/hormone-replacement-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/hydrafacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/ipl-photofacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/iv-hydration-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/jawline-contouring/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/juvederm/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/laser-hair-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/laser-skin-resurfacing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/laser-tattoo-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/laser-vein-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/lash-extensions/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/lip-blushing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/medical-grade-skincare/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/medical-weight-loss/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/microblading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/microneedling/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/non-surgical-rhinoplasty/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/permanent-eyeliner/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/pico-laser-fading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/pink-lip-tattoo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/pink-lip-tattooing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/prp-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/restylane/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/scar-camouflage/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/sculptra/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/skin-concealment/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/thread-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/under-eye-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/kayenta-ivins-utah/volume-classic-lifts/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
  /areas-we-serve/little-valley-st-george-utah/
    /areas-we-serve/little-valley-st-george-utah/botox/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/cartilage-lobe/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/cheek-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/chemical-peels/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/chin-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/coolsculpting/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/dermaplaning/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/ear-and-body-piercings/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/hormone-replacement-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/hydrafacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/ipl-photofacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/iv-hydration-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/jawline-contouring/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/juvederm/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/laser-hair-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/laser-skin-resurfacing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/laser-tattoo-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/laser-vein-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/lash-extensions/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/lip-blushing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/medical-grade-skincare/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/medical-weight-loss/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/microblading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/microneedling/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/non-surgical-rhinoplasty/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/permanent-eyeliner/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/pico-laser-fading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/pink-lip-tattoo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/pink-lip-tattooing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/prp-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/restylane/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/scar-camouflage/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/sculptra-butt-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/sculptra/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/skin-concealment/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/thread-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/under-eye-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/little-valley-st-george-utah/volume-classic-lifts/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
  /areas-we-serve/painted-desert-st-george-utah/
  /areas-we-serve/santa-clara-utah/
    /areas-we-serve/santa-clara-utah/botox/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/cartilage-lobe/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/cheek-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/chemical-peels/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/chin-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/coolsculpting/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/dermaplaning/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/ear-and-body-piercings/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/emsculpt-neo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/hormone-replacement-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/hydrafacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/ipl-photofacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/iv-hydration-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/jawline-contouring/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/juvederm/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/kybella/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/laser-hair-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/laser-skin-resurfacing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/laser-tattoo-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/laser-vein-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/lash-extensions/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/lip-blushing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/medical-grade-skincare/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/medical-weight-loss/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/microblading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/microneedling/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/morpheus8-body/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/non-surgical-rhinoplasty/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/permanent-eyeliner/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/pico-laser-fading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/pink-lip-tattoo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/pink-lip-tattooing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/prp-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/restylane/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/scar-camouflage/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/sculptra/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/skin-concealment/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/thread-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/under-eye-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/santa-clara-utah/volume-classic-lifts/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
  /areas-we-serve/st-george-utah/
    /areas-we-serve/st-george-utah/botox-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/cartilage-lobe/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/cheek-filler-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/chemical-peels-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/chin-filler-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/coolsculpting-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/dermaplaning-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/ear-and-body-piercings-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/emsculpt-neo-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/hormone-replacement-therapy-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/hydrafacial-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/ipl-photofacial-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/iv-hydration-therapy-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/jawline-contouring-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/juvederm-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/kybella-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/laser-hair-removal-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/laser-skin-resurfacing-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/laser-tattoo-removal-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/laser-vein-removal-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/lash-extensions-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/lip-blushing-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/lip-blushing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/med-spa/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/medical-grade-skincare-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/medical-weight-loss-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/microblading-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/microblading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/microneedling-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/morpheus8-body-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/non-surgical-rhinoplasty-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/permanent-eyeliner-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/permanent-eyeliner/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/permanent-makeup/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/pico-laser-fading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/pink-lip-tattoo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/pink-lip-tattooing-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/prp-therapy-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/q-switched-laser-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/remove-permanent-makeup-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/restylane-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/scar-camouflage-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/sculptra-butt-lift-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/sculptra-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/skin-concealment/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/tattoo-fading-cover-up-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/tattoo-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/thread-lift-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/under-eye-filler-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/st-george-utah/volume-classic-lifts/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
  /areas-we-serve/stone-cliff-st-george-utah/
  /areas-we-serve/utah/
    /areas-we-serve/utah/botox/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/cheek-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/chemical-peels/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/chin-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/coolsculpting/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/dermaplaning/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/esthetician-license-requirements/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/esthetician-license/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/esthetician/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/hormone-replacement-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/hydrafacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/ipl-photofacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/iv-hydration-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/jawline-contouring/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/juvederm/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/laser-hair-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/laser-skin-resurfacing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/laser-vein-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/medical-grade-skincare/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/medical-weight-loss/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/microblading-logan/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/microblading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/microneedling/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/non-surgical-rhinoplasty/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/paramedical-tattoo-training/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/permanent-makeup/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/piercings-logan/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/piercings/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/prp-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/restylane/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/safe-tattoo-removal-southern/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/sculptra-butt-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/sculptra/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/tattoo-removal-county/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/tattoo-removal-logan/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/tattoo-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/thread-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/tiny-tattoos/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/utah/under-eye-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
  /areas-we-serve/washington-city-utah/
    /areas-we-serve/washington-city-utah/botox/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/cartilage-lobe/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/cheek-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/chemical-peels/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/chin-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/coolsculpting/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/dermaplaning/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/ear-and-body-piercings/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/emsculpt-neo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/hormone-replacement-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/hydrafacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/ipl-photofacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/iv-hydration-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/jawline-contouring/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/juvederm/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/kybella/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/laser-hair-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/laser-skin-resurfacing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/laser-tattoo-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/laser-vein-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/lash-extensions/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/lip-blushing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/medical-grade-skincare/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/medical-weight-loss/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/microblading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/microneedling/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/morpheus8-body/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/non-surgical-rhinoplasty/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/permanent-eyeliner/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/pico-laser-fading/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/pink-lip-tattoo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/pink-lip-tattooing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/prp-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/restylane/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/scar-camouflage/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/sculptra-butt-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/sculptra/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/skin-concealment/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/thread-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/under-eye-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-city-utah/volume-classic-lifts/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
  /areas-we-serve/washington-county-utah/
    /areas-we-serve/washington-county-utah/botox-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/botox-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/botox/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/cheek-filler-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/cheek-filler-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/cheek-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/chemical-peels-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/chemical-peels-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/chemical-peels/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/chin-filler-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/chin-filler-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/chin-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/coolsculpting-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/coolsculpting-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/coolsculpting/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/dermaplaning-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/dermaplaning-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/dermaplaning/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/emsculpt-neo-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/emsculpt-neo/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/hormone-replacement-therapy-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/hormone-replacement-therapy-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/hormone-replacement-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/hydrafacial-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/hydrafacial-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/hydrafacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/ipl-photofacial-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/ipl-photofacial-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/ipl-photofacial/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/iv-hydration-therapy-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/iv-hydration-therapy-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/iv-hydration-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/jawline-contouring-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/jawline-contouring-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/jawline-contouring/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/juvederm-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/juvederm-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/juvederm/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/kybella-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/kybella/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/laser-hair-removal-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/laser-hair-removal-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/laser-hair-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/laser-skin-resurfacing-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/laser-skin-resurfacing-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/laser-skin-resurfacing/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/laser-tattoo-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/laser-vein-removal-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/laser-vein-removal-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/laser-vein-removal/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/medical-grade-skincare-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/medical-grade-skincare-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/medical-grade-skincare/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/medical-weight-loss-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/medical-weight-loss-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/medical-weight-loss/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/microneedling-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/microneedling-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/microneedling/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/morpheus8-body-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/morpheus8-body/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/non-surgical-rhinoplasty-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/non-surgical-rhinoplasty-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/non-surgical-rhinoplasty/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/prp-therapy-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/prp-therapy-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/prp-therapy/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/restylane-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/restylane-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/restylane/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/sculptra-butt-lift-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/sculptra-butt-lift-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/sculptra-butt-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/sculptra-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/sculptra-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/sculptra/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/tattoo-regret/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/thread-lift-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/thread-lift-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/thread-lift/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/under-eye-filler-downtown-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/under-eye-filler-st-george/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
    /areas-we-serve/washington-county-utah/under-eye-filler/ [service + locality candidate; map and keyword provenance in city/CPD matrix]
  /areas-we-serve/washington-utah/
/book/
/contact/
  /contact/st-george-ut/
/education-training/
  /education-training/aesthetic-providers/
  /education-training/aesthetic-training/
  /education-training/expert-injectors/
  /education-training/injectable-training/
  /education-training/training/
/events/
  /events/botox-parties/
  /events/community-and-partner-events/
  /events/trainings/
/gift-cards/
/health-and-beauty-news/ [source topic candidate; merge variants by unique intent and owner status]
  /health-and-beauty-news/comparisons/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/bioidentical-vs-synthetic-hormones/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/chemical-peel-peeling-process/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/chemical-peels-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/chemical-peels-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/coolsculpting-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/coolsculpting-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/coolsculpting/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/dermaplaning-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/dermaplaning-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/does-coolsculpting-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/does-dermaplaning-make-hair-grow-back-thicker/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/hormone-replacement-therapy-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-fast-will-i-lose-weight-on-semaglutide/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-long-does-a-hydrafacial-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-long-does-a-thread-lift-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-long-does-an-ipl-photofacial-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-long-does-coolsculpting-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-long-does-it-take-for-hormone-pellets-to-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-long-does-laser-skin-resurfacing-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-long-does-microneedling-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-long-does-prp-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-much-does-a-chemical-peel-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-much-does-a-hydrafacial-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-much-does-a-thread-lift-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-much-does-an-ipl-photofacial-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-much-does-coolsculpting-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-much-does-dermaplaning-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-much-does-hormone-replacement-therapy-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-much-does-laser-skin-resurfacing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-much-does-microneedling-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-much-does-prp-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/how-much-does-semaglutide-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/hydrafacial-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/hydrafacial-vs-microdermabrasion/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/ipl-photofacial-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/ipl-photofacial-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/is-non-surgical-rhinoplasty-safe/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/laser-liposuction/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/laser-skin-resurfacing-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/laser-skin-resurfacing-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/laser-skin-resurfacing-recovery-time/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/medical-grade-skincare-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/medical-grade-skincare-vs-over-the-counter/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/medical-grade-skincare/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/medical-weight-loss-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/microneedling-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/microneedling-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/non-surgical-blepharoplasty/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/non-surgical-butt-lift/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/non-surgical-facelift/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/non-surgical-fat-reduction/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/non-surgical-liposuction/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/non-surgical-rhinoplasty-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/non-surgical-rhinoplasty/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/non-surgical-treatments/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/non-surgical-vaginal-tightening/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/prp-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/prp-therapy-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/semaglutide-vs-tirzepatide/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/thread-lift-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/thread-lift-recovery-time/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/comparisons/tumescent-liposuction/ [source topic candidate; merge variants by unique intent and owner status]
  /health-and-beauty-news/events/ [source topic candidate; merge variants by unique intent and owner status]
  /health-and-beauty-news/faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/aesthetic-services-and-skin-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/botox-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/botox-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/cheek-filler-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/cheek-filler-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/chin-filler-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/chin-filler-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/does-botox-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/does-juvederm-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/does-laser-hair-removal-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/does-laser-vein-removal-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/does-restylane-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-long-does-an-iv-drip-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-long-does-botox-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-long-does-cheek-filler-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-long-does-chin-filler-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-long-does-jawline-filler-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-long-does-juvederm-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-long-does-laser-hair-removal-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-long-does-laser-vein-removal-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-long-does-restylane-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-long-does-sculptra-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-long-does-under-eye-filler-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-much-does-botox-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-much-does-cheek-filler-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-much-does-chin-filler-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-much-does-iv-hydration-therapy-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-much-does-jawline-filler-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-much-does-juvederm-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-much-does-laser-hair-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-much-does-laser-vein-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-much-does-restylane-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-much-does-sculptra-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/how-much-does-under-eye-filler-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/iv-hydration-therapy-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/jawline-contouring-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/jawline-filler-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/juvederm-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/juvederm-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/laser-hair-removal-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/laser-hair-removal-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/laser-vein-removal-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/restylane-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/restylane-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/sculptra-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/sculptra-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/under-eye-filler-before-and-after-care/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/under-eye-filler-faqs/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/faqs/what-is-a-myers-cocktail/ [source topic candidate; merge variants by unique intent and owner status]
  /health-and-beauty-news/guides/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/1-inch-tattoo-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/3d-microblading-eyebrows-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/3d-nipple-tattoo-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/aesthetician-vs-esthetician/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-brown-tattoos-a-thing/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-estheticians-covered-by-health-insurance/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-estheticians-covered-by-insurance/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-estheticians-in-demand/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-lip-flips-permanent/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-lip-injections-permanent/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-lip-tattoos-permanent/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-nano-brows-permanent/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-nano-brows-worth-it/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-piercings-a-sin/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-piercings-allowed-in-the-military/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-piercings-and-tattoos-a-sin/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-piercings-haram/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-piercings-magnetic/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/are-piercings-permanent/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/average-cost-for-microblading-eyebrows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/average-cost-for-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/average-cost-of-a-small-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/average-cost-of-eyebrow-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/average-cost-of-lip-blushing/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/average-cost-of-microblading-eyebrows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/average-cost-of-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/average-cost-of-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/belly-button-piercing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/brow-lamination-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/brow-microblading-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/brow-tattoo-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/brow-tattoo-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/brow-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-a-cosmetologist-be-an-esthetician/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-an-esthetician-do-microneedling/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-anyone-do-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-doctors-have-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-estheticians-do-botox/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-estheticians-do-head-spa-treatments/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-estheticians-do-laser-hair-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-estheticians-do-permanent-makeup/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-estheticians-work-in-a-dermatologist-office/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-firefighters-have-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-lawyers-have-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-lip-filler-be-permanent/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-models-have-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-piercings-close/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-piercings-reject-after-healing/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-tattoo-removal-cause-cancer/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-tattoo-removal-cause-skin-cancer/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-tattoo-removal-make-you-sick/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-you-become-an-esthetician-online/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/can-you-get-a-permanent-lip-flip/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/claire-s-piercing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/claires-ear-piercing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/combo-brows-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cosmetology-vs-esthetician/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-for-microblading-eyebrows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-for-tattoo-eyebrows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-3d-nipple-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-a-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-brow-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-brow-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-laser-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-lip-blushing/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-microblading-brows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-microblading-eyebrows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-micropigmentation/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-nano-brows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-permanent-eyeliner/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-pico-laser-treatment/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-scalp-micro-pigmentation/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-scalp-micropigmentation/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-small-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-tattoo-removal-near-me/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-of-tattooed-eyebrows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-scalp-micropigmentation/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-to-get-eyebrows-microbladed/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/cost-to-tattoo-eyeliner/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/costco-babe-lash/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/daith-piercing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/dermatologist-vs-esthetician/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/did-jesus-have-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/did-vikings-have-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-brow-serums-really-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-estheticians-do-botox/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-estheticians-do-laser-hair-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-estheticians-make-good-money/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-microblading-eyebrows-fade/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-microblading-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-nano-brows-fade/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-nano-brows-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-nano-brows-last-longer-than-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-nano-brows-look-natural/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-piercings-hurt-more-than-tattoos/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-piercings-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-piercings-or-tattoos-hurt-more/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-tattoo-removal-creams-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-tattoo-removal-pens-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-tattoo-removal-scars-go-away/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/do-tattoo-removals-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-brow-serum-really-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-claire-s-do-nose-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-esthetician-license-transfer-state-state/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-insurance-cover-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-laser-tattoo-removal-cause-cancer/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-laser-tattoo-removal-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-laser-tattoo-removal-leave-scars/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-laser-tattoo-removal-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-lash-cluster-remover-work-on-extensions/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-lash-lift-and-tint-ruin-your-lashes/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-lash-lift-damage-your-lashes/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-lash-serum-actually-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-lash-serum-work-on-eyebrows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-lash-therapy-australia-have-prostaglandins/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-lasher-die-in-mayfair-witches/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-lip-plumper-have-permanent-effects/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-microblading-fade/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-microblading-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-microblading-last-forever/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-microneedling-help-with-pigmentation/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-nano-brows-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-nipple-tattoo-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-permanent-eyeliner-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-permanent-makeup-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-piercings-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-tattoo-removal-cause-cancer/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-tattoo-removal-completely-remove-the-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-tattoo-removal-cream-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-tattoo-removal-feel-like-laser-hair-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-tattoo-removal-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-tattoo-removal-leave-scars/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-tattoo-removal-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/does-the-ordinary-lash-serum-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/ear-piercing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/esthetician-does-what/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/esthetician-how-much-do-they-make/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/esthetician-how-to-pronounce/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/esthetician-license-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/esthetician-trade-shows-2026/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/esthetician-vs-aesthetician-salary/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/esthetician-vs-aesthetician/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/esthetician-vs-cosmetologist/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/esthetician-vs-dermatologist/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/esthetician-vs-master-esthetician/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/esthetician-vs-medical-esthetician/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/esthetician/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/eye-brow-transplant-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/eyebrow-hair-transplant-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/eyebrow-lamination-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/eyebrow-microblading-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/eyebrow-micropigmentation-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/eyebrow-piercing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/eyebrow-tattoo-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/eyebrow-tattoo-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/eyebrow-tattooing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/eyebrow-tinting-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/eyebrows-tattoo-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/eyeliner-tattoo-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/eyeliner-tattoo-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/good-vs-bad-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/hand-tattoo-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/helix-piercing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-do-you-spell-esthetician/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-does-laser-tattoo-removal-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-does-tattoo-removal-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-is-permanent-eyeliner-applied/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-lash-extensions-are-done/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-do-nano-brows-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-do-nano-brows-take-to-heal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-a-lash-lift-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-a-tiny-tattoo-take-to-heal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-eyebrow-tattoo-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-it-take-for-permanent-eyeliner-to-heal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-it-take-to-become-an-esthetician/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-it-take-to-do-permanent-eyeliner/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-microblading-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-microblading-take-to-heal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-microblading-take/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-nano-brow-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-permanent-eyeliner-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-permanent-eyeliner-take-to-heal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-permanent-lip-tint-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-permanent-makeup-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-does-tattoo-removal-take/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-long-has-tattoo-removal-been-around/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-microblading-is-done/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-are-belly-button-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-are-dermal-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-are-ear-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-are-eyebrow-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-are-lash-extensions-near-me/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-are-lash-extensions/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-are-nano-brows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-are-nipple-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-are-nose-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-are-septum-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-are-tattoo-removal-sessions/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-are-tattoo-removals/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-are-tiny-tattoos/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-are-tongue-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-do-estheticians-make-a-year/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-do-estheticians-make/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-do-nipple-tattoos-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-a-facial-esthetician-make/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-a-tiny-tattoo-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-an-esthetician-make/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-it-cost-for-eyebrow-tattooing/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-it-cost-for-permanent-eyeliner/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-it-cost-to-get-permanent-eyeliner/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-laser-tattoo-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-microblading-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-micropigmentation-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-nano-brow-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-permanent-eyeliner-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-permanent-makeup-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-piercings-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-tattoo-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-tattoo-removal-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-does-tiny-tattoo-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-a-korean-lash-lift/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-a-lash-lift-and-tint/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-a-lash-lift/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-a-tattoo-removal-machine/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-a-tiny-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-brow-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-laser-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-micro-scalp-pigmentation/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-microblading-eyebrows-near-me/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-microblading-eyebrows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-microblading-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-permanent-lip-filler/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-permanent-makeup/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-scalp-micropigmentation/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-is-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-would-a-tiny-heart-tattoo-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-much-would-a-tiny-tattoo-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-painful-is-permanent-eyeliner/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-painful-is-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-permanent-makeup-is-done/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-piercings-heal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-small-can-a-tattoo-be/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-tattoo-removal-laser-works/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-tattoo-removal-works/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-to-become-a-medical-esthetician/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-to-become-a-permanent-makeup-artist/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-to-become-a-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-to-become-an-esthetician/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-to-erase-eyebrow-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-to-get-rid-of-keloids-from-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-to-remove-a-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-to-remove-brow-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-to-remove-permanent-lipstick/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/how-to-remove-tattoos/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-esthetician-a-trade/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-microblading-a-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-microblading-painful/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-microblading-permanent/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-microblading-safe/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-microblading-the-same-as-tattooing/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-microblading-worth-it/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-permanent-eyeliner-worth-it/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-permanent-makeup-a-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-permanent-makeup-painful/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-permanent-makeup-safe/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-powder-brow-a-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-tattoo-removal-bad-for-you/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-tattoo-removal-effective/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-tattoo-removal-expensive/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-tattoo-removal-painful/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-tattoo-removal-safe/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/is-tattoo-removal-worth-it/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/laser-hair-removal-per-session-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/laser-hair-removal-vs-electrolysis/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/laser-tattoo-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/laser-tattoo-removal-near-me-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/laser-treatment-for-tattoo-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/lash-lift-and-tint-how-long-does-it-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/lip-blush-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/lip-blush-tattoo-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/lip-blushing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/lip-blushing-near-me-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/lip-tattoo-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/lip-tattooing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/micro-pigmentation-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/micro-pigmentation/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/micro-scalp-pigmentation-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-brows-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-cost-eyebrows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-eyebrows-average-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-eyebrows-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-eyebrows-how-long-does-it-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-how-long-does-it-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-how-long-does-it-take/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-touch-up-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-vs-lamination/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-vs-microneedling/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-vs-microshading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-vs-nano-brows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-vs-nanoblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-vs-powder-brows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-vs-tattoo-eyebrows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading-vs-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microneedling-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/micropigmentation-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/micropigmentation-eyebrows-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/micropigmentation-scalp-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/micropigmentation-vs-hair-transplant/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/micropigmentation-vs-microblading-eyebrows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/micropigmentation/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/microshading-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nano-blading-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nano-brow-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nano-brow-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nano-brow/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nano-brows-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nano-brows-vs-microblading-price/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nano-brows-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nano-brows-vs-powder-brows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nano-eyebrows-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nano-strokes-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nano-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nanoblading-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/neck-tattoo-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nipple-heart-tattoo-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nipple-piercing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/nose-piercing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/ombre-brows-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/ombre-powder-brows-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/paramedical-tattoo-training-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-brows-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-eyebrows-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-eyebrows-near-me-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-eyebrows-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-eyeliner-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-eyeliner-does-it-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-eyeliner-how-long-does-it-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-eyeliner-tattoo-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-eyeliner-vs-lash-enhancement/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-eyeliner/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-lip-augmentation-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-lip-filler-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-lip-injections-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-lip/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-makeup-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-makeup/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/permanent-tattoo-eyebrows-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/pete-davidson-tattoo-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/pico-laser-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/picosure-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/picosure-laser-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/picoway-laser-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/piercing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/piercing-vs-tattoo-pain/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/piercings-at-claire-s-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/piercings-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/pmu/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/powder-brows-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/powder-brows-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/powdered-brows-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/prince-albert-piercing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/saline-tattoo-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/scalp-micro-pigmentation-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/scalp-micropigmentation-cost-near-me/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/scalp-micropigmentation-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/scar-camouflage-tattoo-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/septum-piercing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/small-tattoo-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/small-tattoo-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-brows-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-cost-small/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-excision-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-eyebrows-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-eyebrows-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-average-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-by-laser-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-cost-for-small-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-cost-near-me/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-cost-per-session/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-does-it-hurt/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-does-it-leave-scars/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-does-it-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-equipment-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-how-does-it-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-how-long-between-sessions/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-how-long-does-it-take/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-how-much-does-it-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-laser-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-machine-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal-near-me-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tattoo-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tiny-tattoo-removal-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tiny-tattoo/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/tongue-piercing-cost/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-are-combo-brows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-are-microblading-brows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-are-nano-brows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-can-i-do-as-an-esthetician/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-color-combo-makes-brown/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-does-a-nipple-tattoo-look-like/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-does-an-esthetician-do-during-a-facial/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-does-an-esthetician-do/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-does-an-esthetician-make/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-does-pmu-mean-in-text/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-does-pmu-stand-for/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-does-pmu/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-esthetician-can-do/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-esthetician-do/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-a-medical-esthetician/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-a-pmu-machine/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-an-esthetician-salary/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-eyebrow-tattooing-called/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-microblading-and-how-long-does-it-last/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-micropigmentation/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-nano-brow-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-nano-brows-vs-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-nano-combo-brows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-permanent-lipstick/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-permanent-makeup-eyebrows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-permanent-makeup/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-saline-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-scalp-micro-pigmentation/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-scalp-micropigmentation/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-scar-camouflage/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-semi-permanent-makeup/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-the-average-cost-of-eyebrow-tattooing/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-the-best-laser-for-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-the-best-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-the-cost-of-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-is-the-difference-between-nano-brows-and-microblading/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-lash-serum-does-kim-kardashian-use/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-microblading-eyebrows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-piercings-can-you-get-at-14-with-parental-consent/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-piercings-can-you-get-at-16-without-parental-consent/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-piercings-would-look-good-on-me/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/what-pmu-mean/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/when-can-i-shower-after-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/when-can-i-wear-mascara-after-permanent-eyeliner/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/when-is-national-esthetician-day/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/when-were-piercings-invented/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/where-can-i-get-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/where-did-piercings-originate/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/where-do-estheticians-work/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/where-to-get-nano-brows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/where-to-get-piercings-near-me/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/where-to-get-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/where-to-get-tattoo-removed/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/which-piercings-help-with-headaches/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/which-piercings-hurt-the-least/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/which-piercings-hurt-the-most/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/who-does-nano-brows-near-me/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/who-does-nano-brows/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/who-does-permanent-makeup/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/who-does-piercings-near-me/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/who-does-tattoo-removal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/who-invented-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/why-brow-lamination/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/why-is-laser-tattoo-removal-so-expensive/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/why-nipple-piercings/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/why-were-tattoos-illegal/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/will-eyebrow-tattoo-fade/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/will-microblading-fade-completely/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/will-microblading-fade/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/will-piercings-go-off-in-a-metal-detector/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/will-piercings-set-off-metal-detectors/ [source topic candidate; merge variants by unique intent and owner status]
    /health-and-beauty-news/guides/will-tattoo-removal-leave-a-scar/ [source topic candidate; merge variants by unique intent and owner status]
  /health-and-beauty-news/injectables/ [source topic candidate; merge variants by unique intent and owner status]
  /health-and-beauty-news/laser-and-light/ [source topic candidate; merge variants by unique intent and owner status]
  /health-and-beauty-news/permanent-makeup/ [source topic candidate; merge variants by unique intent and owner status]
  /health-and-beauty-news/products/ [source topic candidate; merge variants by unique intent and owner status]
  /health-and-beauty-news/skin-care/ [source topic candidate; merge variants by unique intent and owner status]
/med-spa-services/
  /med-spa-services/advanced-specialized/
    /med-spa-services/advanced-specialized/ez-gel/
    /med-spa-services/advanced-specialized/feminine-wellness/
    /med-spa-services/advanced-specialized/fibroblast-pen/
  /med-spa-services/bank-credits/
    /med-spa-services/bank-credits/consultation/
    /med-spa-services/bank-credits/filler-credit/
    /med-spa-services/bank-credits/tox-credit/
  /med-spa-services/bbl-moxi/
    /med-spa-services/bbl-moxi/bbl-body/
    /med-spa-services/bbl-moxi/bbl-face-and-neck/
    /med-spa-services/bbl-moxi/bbl-face-neck-chest-hands/
    /med-spa-services/bbl-moxi/bbl-face-neck-decolletage/
    /med-spa-services/bbl-moxi/bbl-face/
    /med-spa-services/bbl-moxi/bbl-large/
    /med-spa-services/bbl-moxi/bbl-medium/
    /med-spa-services/bbl-moxi/bbl-small/
    /med-spa-services/bbl-moxi/bbl-spot-treat/
    /med-spa-services/bbl-moxi/decollatage/
    /med-spa-services/bbl-moxi/follow-up-post-laser-6-weeks/
    /med-spa-services/bbl-moxi/moxi-add-on/
    /med-spa-services/bbl-moxi/moxi-face-and-neck/
    /med-spa-services/bbl-moxi/moxi-face-neck-decolletage/
    /med-spa-services/bbl-moxi/moxi-face/
    /med-spa-services/bbl-moxi/moxi-large/
    /med-spa-services/bbl-moxi/moxi-medium/
    /med-spa-services/bbl-moxi/moxi-small/
    /med-spa-services/bbl-moxi/new-bbl-moxi-client-consult-30-min/
  /med-spa-services/biostimulators/
    /med-spa-services/biostimulators/ez-gel-prf-in-st-george-utah/
    /med-spa-services/biostimulators/radiesse-in-st-george-utah/
    /med-spa-services/biostimulators/sculptra-in-st-george-utah/
  /med-spa-services/body-contouring/
    /med-spa-services/body-contouring/body-contour/
    /med-spa-services/body-contouring/body-contouring/
    /med-spa-services/body-contouring/body-sculpting/
    /med-spa-services/body-contouring/emsculpt-neo/
    /med-spa-services/body-contouring/fat-dissolving-treatments/
    /med-spa-services/body-contouring/laser-lipo/
    /med-spa-services/body-contouring/morpheus8-body/
    /med-spa-services/body-contouring/muscle-toning/
    /med-spa-services/body-contouring/sculptra-butt-lift/
  /med-spa-services/dermal-fillers/
    /med-spa-services/dermal-fillers/cheek-filler-in-st-george-utah/
    /med-spa-services/dermal-fillers/chin-filler-in-st-george-utah/
    /med-spa-services/dermal-fillers/facial-balancing-in-st-george-utah/
    /med-spa-services/dermal-fillers/filler-dissolving-in-st-george-utah/
    /med-spa-services/dermal-fillers/jawline-filler-in-st-george-utah/
    /med-spa-services/dermal-fillers/juvederm-in-st-george-utah/
    /med-spa-services/dermal-fillers/lip-filler-in-st-george-utah/
    /med-spa-services/dermal-fillers/restylane-in-st-george-utah/
    /med-spa-services/dermal-fillers/rha-fillers-in-st-george-utah/
    /med-spa-services/dermal-fillers/under-eye-filler-in-st-george-utah/
  /med-spa-services/general-information/
    /med-spa-services/general-information/aesthetic-clinic/
    /med-spa-services/general-information/aesthetic-services-skin-care/
    /med-spa-services/general-information/aesthetic-treatments/
    /med-spa-services/general-information/aesthetics/
    /med-spa-services/general-information/beauty-advice/
    /med-spa-services/general-information/beauty-clinic/
    /med-spa-services/general-information/beauty-membership/
    /med-spa-services/general-information/book-appointment/
    /med-spa-services/general-information/book-now/
    /med-spa-services/general-information/clinic/
    /med-spa-services/general-information/collagen-induction-therapy/
    /med-spa-services/general-information/collagen-stimulation/
    /med-spa-services/general-information/collagen-stimulator/
    /med-spa-services/general-information/dermapeel-faq/
    /med-spa-services/general-information/emsculpt-before-and-after-care/
    /med-spa-services/general-information/evolve-by-inmode/
    /med-spa-services/general-information/evolve/
    /med-spa-services/general-information/hair-restoration/
    /med-spa-services/general-information/hair-treatments/
    /med-spa-services/general-information/how-long-does-a-liquid-nose-job-last/
    /med-spa-services/general-information/how-long-does-an-iv-drip-last/
    /med-spa-services/general-information/how-long-does-it-take-for-hormone-pellets-to-work/
    /med-spa-services/general-information/how-long-does-jawline-filler-last/
    /med-spa-services/general-information/how-long-does-prp-last/
    /med-spa-services/general-information/how-much-does-a-liquid-nose-job-cost/
    /med-spa-services/general-information/how-much-does-jawline-filler-cost/
    /med-spa-services/general-information/how-much-does-prp-cost/
    /med-spa-services/general-information/injectable-discounts/
    /med-spa-services/general-information/jawline-filler-before-and-after-care/
    /med-spa-services/general-information/laser-ink-removal-near-me/
    /med-spa-services/general-information/laser-light-treatments/
    /med-spa-services/general-information/locations/
    /med-spa-services/general-information/medical-aesthetics/
    /med-spa-services/general-information/meet-the-providers/
    /med-spa-services/general-information/memberships/
    /med-spa-services/general-information/non-invasive/
    /med-spa-services/general-information/physician-supervised/
    /med-spa-services/general-information/platelet-rich-plasma/
    /med-spa-services/general-information/prp-before-and-after-care/
    /med-spa-services/general-information/prp-injections/
    /med-spa-services/general-information/q-switched-laser-st-george-ut/
      /med-spa-services/general-information/q-switched-laser-st-george-ut/st-george/
    /med-spa-services/general-information/schedule-treatment/
    /med-spa-services/general-information/spa-services/
    /med-spa-services/general-information/suite-rental-for-beauty-professionals/
    /med-spa-services/general-information/suite-rental/
    /med-spa-services/general-information/tattoo-fading-for-cover-up-st-george/
      /med-spa-services/general-information/tattoo-fading-for-cover-up-st-george/st-george/
    /med-spa-services/general-information/treatments/
    /med-spa-services/general-information/weight-management/
    /med-spa-services/general-information/wellness-center/
    /med-spa-services/general-information/wellness/
    /med-spa-services/general-information/what-is-a-myers-cocktail/
  /med-spa-services/hair-restoration/
  /med-spa-services/hormone-replacement-therapy/
    /med-spa-services/hormone-replacement-therapy/consultations/
  /med-spa-services/injectables-fillers/
    /med-spa-services/injectables-fillers/advanced-injectables/
      /med-spa-services/injectables-fillers/advanced-injectables/prp-therapy/
      /med-spa-services/injectables-fillers/advanced-injectables/thread-lift/
    /med-spa-services/injectables-fillers/anti-wrinkle-injections/
    /med-spa-services/injectables-fillers/botox/
    /med-spa-services/injectables-fillers/cheek-filler/
    /med-spa-services/injectables-fillers/chin-filler/
    /med-spa-services/injectables-fillers/crows-feet-treatment/
    /med-spa-services/injectables-fillers/daxxify/
    /med-spa-services/injectables-fillers/dermal-fillers/
      /med-spa-services/injectables-fillers/dermal-fillers/cheek-filler/
      /med-spa-services/injectables-fillers/dermal-fillers/chin-filler/
      /med-spa-services/injectables-fillers/dermal-fillers/injectables-and-fillers/
      /med-spa-services/injectables-fillers/dermal-fillers/jawline-contouring/
      /med-spa-services/injectables-fillers/dermal-fillers/juvederm/
      /med-spa-services/injectables-fillers/dermal-fillers/restylane/
      /med-spa-services/injectables-fillers/dermal-fillers/sculptra-butt-lift/
      /med-spa-services/injectables-fillers/dermal-fillers/sculptra/
      /med-spa-services/injectables-fillers/dermal-fillers/under-eye-filler/
    /med-spa-services/injectables-fillers/dysport/
    /med-spa-services/injectables-fillers/fillers/
    /med-spa-services/injectables-fillers/injectables-fillers/
    /med-spa-services/injectables-fillers/injectables/
    /med-spa-services/injectables-fillers/jawline-contouring/
    /med-spa-services/injectables-fillers/jeuveau/
    /med-spa-services/injectables-fillers/juvederm/
    /med-spa-services/injectables-fillers/kybella/
    /med-spa-services/injectables-fillers/lip-fillers/
    /med-spa-services/injectables-fillers/natural-filler/
    /med-spa-services/injectables-fillers/neurotoxin-injections/
    /med-spa-services/injectables-fillers/neurotoxin/
    /med-spa-services/injectables-fillers/preventing-wrinkles/
    /med-spa-services/injectables-fillers/prp-therapy/
    /med-spa-services/injectables-fillers/restylane/
    /med-spa-services/injectables-fillers/sculptra/
    /med-spa-services/injectables-fillers/thread-lift/
    /med-spa-services/injectables-fillers/under-eye-filler/
    /med-spa-services/injectables-fillers/wrinkle-reduction/
    /med-spa-services/injectables-fillers/wrinkle-relaxers/
      /med-spa-services/injectables-fillers/wrinkle-relaxers/botox/
    /med-spa-services/injectables-fillers/wrinkle-treatment/
    /med-spa-services/injectables-fillers/xeomin/
  /med-spa-services/injectables/
  /med-spa-services/laser-and-light-treatments/
  /med-spa-services/laser-and-light/
    /med-spa-services/laser-and-light/bbl-in-st-george-utah/
    /med-spa-services/laser-and-light/bbl-moxi-in-st-george-utah/
    /med-spa-services/laser-and-light/moxi-in-st-george-utah/
  /med-spa-services/laser-hair-removal/
    /med-spa-services/laser-hair-removal/laser-hair-removal-abdomen/
    /med-spa-services/laser-hair-removal/laser-hair-removal-arms/
    /med-spa-services/laser-hair-removal/laser-hair-removal-back/
    /med-spa-services/laser-hair-removal/laser-hair-removal-bikini-line/
    /med-spa-services/laser-hair-removal/laser-hair-removal-brazilian/
    /med-spa-services/laser-hair-removal/laser-hair-removal-buttocks/
    /med-spa-services/laser-hair-removal/laser-hair-removal-chest/
    /med-spa-services/laser-hair-removal/laser-hair-removal-chin/
    /med-spa-services/laser-hair-removal/laser-hair-removal-face/
    /med-spa-services/laser-hair-removal/laser-hair-removal-full-legs/
    /med-spa-services/laser-hair-removal/laser-hair-removal-half-legs/
    /med-spa-services/laser-hair-removal/laser-hair-removal-lip-and-chin/
    /med-spa-services/laser-hair-removal/laser-hair-removal-neck/
    /med-spa-services/laser-hair-removal/laser-hair-removal-sideburns/
    /med-spa-services/laser-hair-removal/laser-hair-removal-under-arms/
    /med-spa-services/laser-hair-removal/laser-hair-removal-upper-lip/
  /med-spa-services/laser-light-treatments/
    /med-spa-services/laser-light-treatments/agnes-precision-rf/
    /med-spa-services/laser-light-treatments/bbl/
    /med-spa-services/laser-light-treatments/co2-laser-resurfacing/
    /med-spa-services/laser-light-treatments/coolpeel/
    /med-spa-services/laser-light-treatments/diolaze/
    /med-spa-services/laser-light-treatments/hair-removal/
    /med-spa-services/laser-light-treatments/laser-hair-removal/
    /med-spa-services/laser-light-treatments/laser-tattoo-removal/
      /med-spa-services/laser-light-treatments/laser-tattoo-removal/st-george/
    /med-spa-services/laser-light-treatments/laser-treatments/
    /med-spa-services/laser-light-treatments/laser-vein-removal/
    /med-spa-services/laser-light-treatments/microneedling/
    /med-spa-services/laser-light-treatments/permanent-hair-reduction/
    /med-spa-services/laser-light-treatments/skinpen/
  /med-spa-services/lashes/
    /med-spa-services/lashes/lash-extensions/
      /med-spa-services/lashes/lash-extensions/volume-classic-lifts/
    /med-spa-services/lashes/medical-grade-facials/
      /med-spa-services/lashes/medical-grade-facials/skin-treatments/
  /med-spa-services/med-spa-services/
  /med-spa-services/med-spa/
  /med-spa-services/medical-injections/
    /med-spa-services/medical-injections/b12-shot/
    /med-spa-services/medical-injections/botox-injections/
    /med-spa-services/medical-injections/botox-touch-up/
    /med-spa-services/medical-injections/cheek-filler/
    /med-spa-services/medical-injections/chin-filler/
    /med-spa-services/medical-injections/daxxify-injections/
    /med-spa-services/medical-injections/daxxify-touch-up/
    /med-spa-services/medical-injections/dysport-injections/
    /med-spa-services/medical-injections/dysport-touch-up/
    /med-spa-services/medical-injections/ez-gel-injections/
    /med-spa-services/medical-injections/ez-gel-under-eyes/
    /med-spa-services/medical-injections/filler-dissolve/
    /med-spa-services/medical-injections/filler-touch-up/
    /med-spa-services/medical-injections/hair-restoration-injections/
    /med-spa-services/medical-injections/hylenex/
    /med-spa-services/medical-injections/hyperdilute-radiesse/
    /med-spa-services/medical-injections/injection-fee/
    /med-spa-services/medical-injections/injections-botox-dysport-xeomin/
    /med-spa-services/medical-injections/jawline-filler/
    /med-spa-services/medical-injections/jeuveau-injections/
    /med-spa-services/medical-injections/jeuveau-touch-up/
    /med-spa-services/medical-injections/juvederm-ultra-xc-half-syringe/
    /med-spa-services/medical-injections/juvederm-volbella-full-syringe/
    /med-spa-services/medical-injections/juvederm-volbella-half-syringe/
    /med-spa-services/medical-injections/juvederm-voluma-xc/
    /med-spa-services/medical-injections/juverderm-ultra-plus-xc-full-syringe/
    /med-spa-services/medical-injections/juverderm-ultra-plus-xc-half-syringe/
    /med-spa-services/medical-injections/juverderm-vollure-xc-full-syringe/
    /med-spa-services/medical-injections/lip-filler-half-syringe/
    /med-spa-services/medical-injections/lip-filler/
    /med-spa-services/medical-injections/lip-flip/
    /med-spa-services/medical-injections/nasolabial-fold-filler/
    /med-spa-services/medical-injections/new-client-consult-30-min/
    /med-spa-services/medical-injections/new-client-consult-and-treatment-60-min/
    /med-spa-services/medical-injections/new-patient-spa-kinect-call/
    /med-spa-services/medical-injections/o-shot/
    /med-spa-services/medical-injections/p-shot/
    /med-spa-services/medical-injections/prp-undereye-add-0n/
    /med-spa-services/medical-injections/prp-undereye/
    /med-spa-services/medical-injections/pure-pdgf-injections/
    /med-spa-services/medical-injections/radiesse-classic/
    /med-spa-services/medical-injections/radiesse-hyper-dilute/
    /med-spa-services/medical-injections/ravenesse-lips-and/
    /med-spa-services/medical-injections/ravenesse-versa/
    /med-spa-services/medical-injections/restylane-kysse/
    /med-spa-services/medical-injections/restylane-l/
    /med-spa-services/medical-injections/restylane-lyft/
    /med-spa-services/medical-injections/sculptra/
    /med-spa-services/medical-injections/skinvive/
    /med-spa-services/medical-injections/slim-shot/
    /med-spa-services/medical-injections/temple-filler/
    /med-spa-services/medical-injections/touch-up-botox-dysport-xeomin/
    /med-spa-services/medical-injections/under-eye-filler/
    /med-spa-services/medical-injections/xeomin-injections/
    /med-spa-services/medical-injections/xeomin-touch-up/
  /med-spa-services/medical-weight-loss/
    /med-spa-services/medical-weight-loss/glp-1-follow-up/
    /med-spa-services/medical-weight-loss/glp-1-home-kinect/
  /med-spa-services/neurotoxins/
    /med-spa-services/neurotoxins/botox-in-st-george-utah/
    /med-spa-services/neurotoxins/daxxify-in-st-george-utah/
    /med-spa-services/neurotoxins/dysport-in-st-george-utah/
    /med-spa-services/neurotoxins/jeuveau-in-st-george-utah/
    /med-spa-services/neurotoxins/xeomin-in-st-george-utah/
  /med-spa-services/picolaser-tattoo-removal/
    /med-spa-services/picolaser-tattoo-removal/brow-removal/
    /med-spa-services/picolaser-tattoo-removal/laser-tattoo-removal-brows/
    /med-spa-services/picolaser-tattoo-removal/laser-tattoo-removal-large-4-x4/
    /med-spa-services/picolaser-tattoo-removal/laser-tattoo-removal-medium-3-x3/
    /med-spa-services/picolaser-tattoo-removal/laser-tattoo-removal-small-2-x2/
    /med-spa-services/picolaser-tattoo-removal/laser-tattoo-removal-x-large-5-x5/
    /med-spa-services/picolaser-tattoo-removal/laser-tattoo-removal-x-small-1-x1/
    /med-spa-services/picolaser-tattoo-removal/pico-spot-treatment/
  /med-spa-services/skin-health/
    /med-spa-services/skin-health/amor-facial/
    /med-spa-services/skin-health/biorepeel-add-on/
    /med-spa-services/skin-health/biorepeel/
    /med-spa-services/skin-health/chemical-peel-add-on/
    /med-spa-services/skin-health/chemical-peel/
    /med-spa-services/skin-health/consultation-skin-health/
    /med-spa-services/skin-health/dermaplane-add-on/
    /med-spa-services/skin-health/dermaplane-facial/
    /med-spa-services/skin-health/exosome-add-on/
    /med-spa-services/skin-health/follow-up-intimate-skin-lightening/
    /med-spa-services/skin-health/follow-up-skin-health-2-week/
    /med-spa-services/skin-health/follow-up-skin-health-4-week/
    /med-spa-services/skin-health/follow-up/
    /med-spa-services/skin-health/hair-restoration-microneedling/
    /med-spa-services/skin-health/hydrafacial-booster/
    /med-spa-services/skin-health/hydrafacial-deluxe/
    /med-spa-services/skin-health/hydrafacial-platinum/
    /med-spa-services/skin-health/hydrafacial-prep/
    /med-spa-services/skin-health/hydrafacial-signature/
    /med-spa-services/skin-health/hydro-jelly-mask-add-on/
    /med-spa-services/skin-health/intimate-skin-lightening/
    /med-spa-services/skin-health/led-light-therapy-add-on/
    /med-spa-services/skin-health/microneedling/
    /med-spa-services/skin-health/model-fee/
    /med-spa-services/skin-health/new-skin-client-consult-30-min/
    /med-spa-services/skin-health/pdgf-add-on/
    /med-spa-services/skin-health/pdrn-add-on/
    /med-spa-services/skin-health/pictures-before-after/
    /med-spa-services/skin-health/pictures/
    /med-spa-services/skin-health/prf/
    /med-spa-services/skin-health/prp-add-on/
    /med-spa-services/skin-health/skin-consultation/
    /med-spa-services/skin-health/skin-health-revival-program/
    /med-spa-services/skin-health/the-perfect-derma-peel-add-on/
    /med-spa-services/skin-health/the-perfect-derma-peel-booster/
    /med-spa-services/skin-health/the-perfect-derma-peel/
    /med-spa-services/skin-health/virtual-consultation/
  /med-spa-services/skincare-aesthetic-treatments/
    /med-spa-services/skincare-aesthetic-treatments/acne-facials/
    /med-spa-services/skincare-aesthetic-treatments/acne-scars/
    /med-spa-services/skincare-aesthetic-treatments/acne-treatment/
    /med-spa-services/skincare-aesthetic-treatments/alastin/
    /med-spa-services/skincare-aesthetic-treatments/anti-aging-facials/
    /med-spa-services/skincare-aesthetic-treatments/anti-aging-treatment/
    /med-spa-services/skincare-aesthetic-treatments/anti-aging/
    /med-spa-services/skincare-aesthetic-treatments/aquagold/
    /med-spa-services/skincare-aesthetic-treatments/beauty-products/
    /med-spa-services/skincare-aesthetic-treatments/chemical-peels/
    /med-spa-services/skincare-aesthetic-treatments/clinical-facials/
      /med-spa-services/skincare-aesthetic-treatments/clinical-facials/chemical-peels/
      /med-spa-services/skincare-aesthetic-treatments/clinical-facials/dermaplaning/
      /med-spa-services/skincare-aesthetic-treatments/clinical-facials/hydrafacial/
    /med-spa-services/skincare-aesthetic-treatments/custom-facials/
    /med-spa-services/skincare-aesthetic-treatments/deep-cleansing-facial/
    /med-spa-services/skincare-aesthetic-treatments/dermapen/
    /med-spa-services/skincare-aesthetic-treatments/dermaplaning/
    /med-spa-services/skincare-aesthetic-treatments/exfoliation/
    /med-spa-services/skincare-aesthetic-treatments/facial-services/
    /med-spa-services/skincare-aesthetic-treatments/facial-treatments/
    /med-spa-services/skincare-aesthetic-treatments/facial-volumizing/
    /med-spa-services/skincare-aesthetic-treatments/facial/
    /med-spa-services/skincare-aesthetic-treatments/facials/
    /med-spa-services/skincare-aesthetic-treatments/hyaluronic-acid/
    /med-spa-services/skincare-aesthetic-treatments/hydradermabrasion/
    /med-spa-services/skincare-aesthetic-treatments/hydrafacial/
    /med-spa-services/skincare-aesthetic-treatments/hyperpigmentation-treatment/
    /med-spa-services/skincare-aesthetic-treatments/ipl-photofacial/
    /med-spa-services/skincare-aesthetic-treatments/laser-skin-resurfacing/
    /med-spa-services/skincare-aesthetic-treatments/medical-grade-skincare/
    /med-spa-services/skincare-aesthetic-treatments/microchanneling/
    /med-spa-services/skincare-aesthetic-treatments/microinfusion/
    /med-spa-services/skincare-aesthetic-treatments/morpheus8/
    /med-spa-services/skincare-aesthetic-treatments/shop-skincare/
    /med-spa-services/skincare-aesthetic-treatments/skin-hydration/
    /med-spa-services/skincare-aesthetic-treatments/skin-rejuvenation/
    /med-spa-services/skincare-aesthetic-treatments/skin-rejuvination/
    /med-spa-services/skincare-aesthetic-treatments/skin-resurfacing/
      /med-spa-services/skincare-aesthetic-treatments/skin-resurfacing/ipl-photofacial/
      /med-spa-services/skincare-aesthetic-treatments/skin-resurfacing/laser-skin-resurfacing/
      /med-spa-services/skincare-aesthetic-treatments/skin-resurfacing/microneedling/
    /med-spa-services/skincare-aesthetic-treatments/skin-tightening/
    /med-spa-services/skincare-aesthetic-treatments/skin-treatments/
    /med-spa-services/skincare-aesthetic-treatments/skincare-faq/
    /med-spa-services/skincare-aesthetic-treatments/skincare-membership/
    /med-spa-services/skincare-aesthetic-treatments/skincare-specialists/
    /med-spa-services/skincare-aesthetic-treatments/skincare-tips/
    /med-spa-services/skincare-aesthetic-treatments/skincare-treatments/
    /med-spa-services/skincare-aesthetic-treatments/skincare/
    /med-spa-services/skincare-aesthetic-treatments/smooth-skin/
    /med-spa-services/skincare-aesthetic-treatments/sun-damage-treatment/
    /med-spa-services/skincare-aesthetic-treatments/vampire-facial/
    /med-spa-services/skincare-aesthetic-treatments/vitamin-c-serum/
    /med-spa-services/skincare-aesthetic-treatments/vivier/
  /med-spa-services/tattoo-removal/
    /med-spa-services/tattoo-removal/laser-tattoo-removal/
      /med-spa-services/tattoo-removal/laser-tattoo-removal/pico-laser-fading/
    /med-spa-services/tattoo-removal/tiny-tattoos/
      /med-spa-services/tattoo-removal/tiny-tattoos/fine-line-art/
  /med-spa-services/weight-loss-wellness/
    /med-spa-services/weight-loss-wellness/b12-injections/
    /med-spa-services/weight-loss-wellness/b12-shots-for-weight-loss/
    /med-spa-services/weight-loss-wellness/diet-plan/
    /med-spa-services/weight-loss-wellness/energy-boost/
    /med-spa-services/weight-loss-wellness/fat-burning-shots/
    /med-spa-services/weight-loss-wellness/glp-1-agonists/
    /med-spa-services/weight-loss-wellness/glp-1/
    /med-spa-services/weight-loss-wellness/healthy-weight-loss/
    /med-spa-services/weight-loss-wellness/hormone-replacement-therapy/
    /med-spa-services/weight-loss-wellness/hormone-therapy/
      /med-spa-services/weight-loss-wellness/hormone-therapy/hormone-replacement-therapy/
    /med-spa-services/weight-loss-wellness/how-fast-will-i-lose-weight-on-semaglutide/
    /med-spa-services/weight-loss-wellness/how-much-does-semaglutide-cost/
    /med-spa-services/weight-loss-wellness/how-to-lose-weight/
    /med-spa-services/weight-loss-wellness/iv-hydration-therapy/
    /med-spa-services/weight-loss-wellness/iv-hydration/
      /med-spa-services/weight-loss-wellness/iv-hydration/iv-hydration-therapy/
    /med-spa-services/weight-loss-wellness/iv-therapy/
    /med-spa-services/weight-loss-wellness/lipotropic-injections/
    /med-spa-services/weight-loss-wellness/lose-weight-fast/
    /med-spa-services/weight-loss-wellness/lose-weight/
    /med-spa-services/weight-loss-wellness/medical-weight-loss/
      /med-spa-services/weight-loss-wellness/medical-weight-loss/medical-weight-loss/
      /med-spa-services/weight-loss-wellness/medical-weight-loss/wellness-and-weight-loss/
    /med-spa-services/weight-loss-wellness/medical-weight-management/
    /med-spa-services/weight-loss-wellness/mesotherapy/
    /med-spa-services/weight-loss-wellness/metabolic-boost/
    /med-spa-services/weight-loss-wellness/mounjaro-for-weight-loss/
    /med-spa-services/weight-loss-wellness/ozempic-for-weight-loss/
    /med-spa-services/weight-loss-wellness/peptides/
    /med-spa-services/weight-loss-wellness/semaglutide-injections/
    /med-spa-services/weight-loss-wellness/semaglutide/
    /med-spa-services/weight-loss-wellness/tirzepatide-injections/
    /med-spa-services/weight-loss-wellness/tirzepatide/
    /med-spa-services/weight-loss-wellness/vitamin-b12-shots/
    /med-spa-services/weight-loss-wellness/wegovy-for-weight-loss/
    /med-spa-services/weight-loss-wellness/weight-loss-injections/
    /med-spa-services/weight-loss-wellness/weight-loss-program/
    /med-spa-services/weight-loss-wellness/weight-loss/
    /med-spa-services/weight-loss-wellness/wellness-shots/
    /med-spa-services/weight-loss-wellness/wellness-weight-loss/
    /med-spa-services/weight-loss-wellness/zepbound/
  /med-spa-services/wellness/
    /med-spa-services/wellness/hormone-therapy/
    /med-spa-services/wellness/iv-therapy/
    /med-spa-services/wellness/medical-weight-loss/
/med-spa/
/memberships/
/offers/
/permanent-makeup/
  /permanent-makeup/cosmetic-tattoo/
  /permanent-makeup/cosmetic-tattooing/
  /permanent-makeup/eyebrows/
    /permanent-makeup/eyebrows/brow-restoration/
    /permanent-makeup/eyebrows/combo-brows/
    /permanent-makeup/eyebrows/eyebrow-tattoos/
    /permanent-makeup/eyebrows/microblading/
    /permanent-makeup/eyebrows/nano-brows/
    /permanent-makeup/eyebrows/powder-brows/
  /permanent-makeup/eyeliner/
    /permanent-makeup/eyeliner/permanent-eyeliner/
  /permanent-makeup/general-cosmetics/
  /permanent-makeup/general-pmu/
  /permanent-makeup/lip-blushing/
  /permanent-makeup/lip-tattoo/
  /permanent-makeup/lips/
    /permanent-makeup/lips/lip-blushing/
      /permanent-makeup/lips/lip-blushing/pink-lip-tattoo/
    /permanent-makeup/lips/lip-tattoo/
  /permanent-makeup/microblading/
  /permanent-makeup/multi-service-packages/
  /permanent-makeup/paramedical-tattooing/
    /permanent-makeup/paramedical-tattooing/3d-areola-restoration/
    /permanent-makeup/paramedical-tattooing/areola-reconstruction/
      /permanent-makeup/paramedical-tattooing/areola-reconstruction/mastectomy-tattooing/
    /permanent-makeup/paramedical-tattooing/general-paramedical/
    /permanent-makeup/paramedical-tattooing/scar-camouflage/
      /permanent-makeup/paramedical-tattooing/scar-camouflage/skin-concealment/
  /permanent-makeup/permanent-eyebrows/
  /permanent-makeup/permanent-eyeliner/
  /permanent-makeup/permanent-makeup/
  /permanent-makeup/powder-brows/
  /permanent-makeup/remove-permanent-makeup-st-george/
  /permanent-makeup/semi-permanent-makeup/
/piercings/
  /piercings/body-piercing/
  /piercings/body-piercings/
    /piercings/body-piercings/navel-dermal/
  /piercings/ear-piercing/
  /piercings/ear-piercings/
    /piercings/ear-piercings/cartilage-lobe/
  /piercings/facial-piercing/
  /piercings/facial-piercings/
    /piercings/facial-piercings/nose-septum-lip/
/rewards/
/shop/
  /shop/aftercare/
  /shop/alastin/
    /shop/alastin/a-luminate-brightening-serum/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/alastin-hydratint/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/alastin-post-procedure/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/broad-spectrum-spf-30-and/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/c-radical-defense-antioxidant-serum/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/groupie-love/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/ha-immerse-serum-back-bar/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/ha-immerse-serum/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/hydratint-pro-mineral-broad-spectrum-sunscreen-spf-36-3-2-oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/hydratint-spf-36-0-4oz-travel/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/inhance-post-injection-serum-0-33oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/neck-complex/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/radiance-reset-kit/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/reform-and-repair-complex/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/regenerating-skin-nectar/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/renewal-retinol-25/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/renewal-retinol-5/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/restorative-eye-treatment/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/restorative-neck-complex/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/restorative-skin-complex/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/resurface-skin-polish/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/shipping-fee/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/silk-shield-all-mineral-spf30-1-9-oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/transform-body-treatment/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/ultra-calm-cleansing-cream-5oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/ultra-light-moisturizer-w-trihex-technology-2-0oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/alastin/ultra-nourishing-moisturizer-w-trihex-technology-2-0oz/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/allergan/
    /shop/allergan/botox/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/allergan/latisse/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/arnica-post-care/
    /shop/arnica-post-care/arnica-post-care-kit/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/derma-peel/
    /shop/derma-peel/the-perfect-body-lotion/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/galderma/
    /shop/galderma/dysport/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/galderma/restylane-contour/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/glymed/
    /shop/glymed/astringent-no-2-travel-1-0oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/astringent-no-2/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/astringent-no-5/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/blemish-control-no-5-travel-1-0oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/blemish-control-no-5/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/chocolate-masque-2-0oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/clear-exfoliant-cleanser-benzoyl-peroxide/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/clear-skin-cleanser-benzoyl-peroxide/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/clear-skin-cleanser-travel-1-0oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/exfoliating-cleanser-salicylic-acid/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/exfoliating-cleanser-travel-1-0oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/hydrating-masque-with-enzymes/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/idyllic-cleanser-w-3-mandelic-acid/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/purifying-cleanser-salicylic-acid/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/skin-recovery-mist-8-0oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/ultra-hydro-gel-1-69oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/glymed/ultra-hydro-gel-8-0/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/hydrinity/
    /shop/hydrinity/age-renewal-kit/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/hydrinity/encore-body-hydrator-7oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/hydrinity/eye-renew-complex/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/hydrinity/hyacyn-active-purifying-mist-90ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/hydrinity/hydri-c-daily-vitamin-c-moisturizer/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/hydrinity/prelude-facial-treatment-cleanser/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/hydrinity/renewing-ha-serum/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/hydrinity/restorative-ha-and-masque/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/hydrinity/restorative-ha-serum/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/hydrinity/restorative-post-procedure-kit/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/hydrinity/retaxome-daily-retinal-hydrator/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/hydrinity/vivid-brightening-serum/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/miel/
    /shop/miel/miel-healing-balm-2-0oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/miel/miel-healing-balm-5ml/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/revance/
    /shop/revance/daxxify/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/revision/
    /shop/revision/cmt-post-procedure-cream-0-5oz-retail/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/revision/nectifirm-advanced-1-7oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/revision/youthful-lip-replenisher/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/skin-care/
    /shop/skin-care/arctigenin-brightening-treatment/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/arnica-montana/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/arnica-recovery-gel/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/bruise-cream/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/ce-ferulic/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/cleansing-essential-sets/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/epicutis-post-procedure-set/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/hoo-haa-cleanser/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/hoo-haa-lotion/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/hydrobiome-mist/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/hyvia-creme/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/lha-cleanser/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/lha-toner/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/lip-candy-healing-gloss-cherry-almond/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/lip-candy-healing-gloss-vanilla-mint/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/lip-candy-healing-gloss-whipped-sugar/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/lipid-body-treatment-travel/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/lipid-body-treatment/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/lipid-recovery-mask-eye/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/lipid-recovery-mask-face/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/lipid-recovery-mask-neck/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/lipid-serum/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/lipid-shield-spf-30/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/luxury-skincare-sets/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/oil-cleanser/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/phloretin-cf/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/phyto-corrective-essence-mist/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/phyto-corrective-gel/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/retinol-0-5/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/retinol-1-0/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/triple-lipid-restore/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skin-care/vr-intimate-hydrating-spray/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/skinbetter-science/
    /shop/skinbetter-science/a-team-duo-advanced-kit/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/alpharet-body-cream-150ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/alpharet-clearing-serum-30ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/alpharet-clearing-serum-50-ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/alpharet-exfoliating-peel-pads-30-ct/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/alpharet-overnight-cream-30-ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/alpharet-overnight-cream-50ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/alto-advanced-defense-and-repair-serum-30ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/alto-advanced-defense-and-repair-serum-50ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/alto-defense-serum-30ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/alto-defense-serum-50ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/ampra-volumizing-serum-30ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/cleansing-gel-8oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/detoxifying-scrub-mask/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/even-intensive-skin-tone-correcting-serum-50ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/even-tone-correcting-serum/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/eyemax-alpharet-overnight-cream/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/hydration-boosting-cream/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/instant-effect-gel-eye/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/intensive-alpharet-overnight-cream-30ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/intensive-alpharet-overnight-cream-50ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/interfuse-intensive-treatment-lines-15ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/interfuse-intensive-treatment-lines-30ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/interfuse-treatment-cream-eye/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/interfuse-treatment-cream-face-and-neck-30ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/interfuse-treatment-cream-face-and-neck-50ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/mystro/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/oxygen-infusion-wash/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/refining-foam-cleanser-148ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/solo-hydrating-defense-men/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/sunbetter-sheer-spf-56-sunscreen-stick-0-70oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/sunbetter-tone-smart-spf-68-sunscreen-compact/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/sunbetter-tone-smart-spf-75-sunscreen-lotion/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/techno-neck-perfecting-cream/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinbetter-science/trio-rebalancing-moisture-treatment/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/skinceuticals/
    /shop/skinceuticals/a-g-e-interrupter-ultra-serum/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinceuticals/ce-ferulic-1oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinceuticals/lha-cleanser-gel-8oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinceuticals/lha-toner-6-8oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinceuticals/p-tiox-1oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinceuticals/phloretin-cf-1oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinceuticals/phyto-corrective-essence-mist-1-7oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinceuticals/phyto-corrective-gel-1oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinceuticals/retinol-1-o-1oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinceuticals/triple-lipid-restore-1-6oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/skinceuticals/triple-lipid-restore-back-bar-4oz/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/weight-loss/
    /shop/weight-loss/glp-1-semaglutide/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/weight-loss/glp-1-tirzepatide/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/xeomin/
    /shop/xeomin/xeomin/ [Zenoti product candidate; sale eligibility must be confirmed]
  /shop/zo/
    /shop/zo/10-vitamin-c-self-activating/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/acne-control-10-benzoyl-peroxide/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/aggressive-anti-aging-program/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/anti-aging-program/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/balancing-cleansing-emulsion/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/body-emulsion/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/body-smoothing-creme/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/brightalive-skin-brightener/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/broad-spectrum-sunscreen-spf-50/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/calming-toner-ph-balancer/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/clear-renewal/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/complex-a-and/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/complexion-clearing-masque-3oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/complexion-clearing-program/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/complexion-renewal-pads-60-count/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/complexion-renewal-pads-zo-travel-30ct/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/daily-power-defense-50ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/daily-power-defense-zo-travel-0-5-oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/daily-sheer-broad-spectrum-spf-50/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/daily-skincare-program/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/dual-action-scrub/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/enzymatic-peel-50ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/exfoliating-cleanser-normal-to-oily-skin-6-7oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/exfoliating-cleanser-zo-travel-2oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/exfoliating-polish-2-3oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/exfoliating-polish-6-5-oz-back-bar/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/exfoliating-polish-zo-travel-0-57oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/exfoliation-accelerator/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/eye-brightening-creme/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/firming-serum-1-6oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/firming-serum-travel-size-28ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/gel-sunscreen-broad-spectrum-spf-50/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/gentle-cleanser-all-skin-types-32-oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/gentle-cleanser-all-skin-types-6-7oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/growth-factor-eye-serum/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/growth-factor-serum-30ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/hydrating-cleanser-normal-to-dry-skin-32oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/hydrating-cleanser-normal-to-dry-skin-6-7oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/hydrating-cleanser-zo-travel-2oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/hydrating-creme/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/illuminating-aox-serum/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/instant-pore-refiner/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/intense-eye-creme-0-5oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/oil-control-pads-60-pads/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/peptide-facial-refining-concentrate/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/pigment-control-and-blending-creme-4-hq-1oz-travel/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/pigment-control-and-blending-creme-4-hq-2-7oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/pigment-control-creme-4-hq-1oz-travel/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/pigment-control-creme-4-hq-2-7oz-retail/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/radical-night-repair/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/recovery-creme/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/renewal-creme-50-ml/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/retinol-skin-brightener-0-25/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/retinol-skin-brightener-0-5/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/retinol-skin-brightener-1-1oz-travel/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/retinol-skin-brightener-1/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/rozatrol/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/sheer-fluid-broad-spectrum-spf-50/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/skin-brightening-program-and-texture-repair/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/skin-brightening-program/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/skin-normalizing-system/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/smart-tone-broad-spectrum-spf-50/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/soothing-hydro-mist/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/sunscreen-and-powder-broad-spectrum-spf-45-medium/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/sunscreen-and-primer-broad-spectrum-spf-30/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/tretinoin-0-1/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/tretinoin-05/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/wrinkle-and-texture-repair-1-7oz/ [Zenoti product candidate; sale eligibility must be confirmed]
    /shop/zo/wrinkle-and-texture-repair-1oz-travel/ [Zenoti product candidate; sale eligibility must be confirmed]
/skin-care/
  /skin-care/skin-care-app/
  /skin-care/skin-care-products/
  /skin-care/skin-care-programs/
    /skin-care/skin-care-programs/custom-skin-care-programs/
    /skin-care/skin-care-programs/skin-care-consultation/
    /skin-care/skin-care-programs/skin-care-packages/
  /skin-care/skin-care-treatments/
    /skin-care/skin-care-treatments/chemical-peels-in-st-george-utah/
    /skin-care/skin-care-treatments/dermaplaning-in-st-george-utah/
    /skin-care/skin-care-treatments/facials-in-st-george-utah/
      /skin-care/skin-care-treatments/facials-in-st-george-utah/amor-signature-facial/
      /skin-care/skin-care-treatments/facials-in-st-george-utah/seasonal-facials/
    /skin-care/skin-care-treatments/hydrafacial-in-st-george-utah/
    /skin-care/skin-care-treatments/microneedling-in-st-george-utah/
/training/
  /training/laser-and-skin-training/
  /training/permanent-makeup-training/
    /training/permanent-makeup-training/eyeliner-training/
    /training/permanent-makeup-training/lip-blushing-training/
    /training/permanent-makeup-training/microblading-training/
    /training/permanent-makeup-training/nano-brow-training/
    /training/permanent-makeup-training/scar-camouflage-training/
```

### Unified Team hierarchy and every profile link

`/about/team/` is the single team parent. “Team” and “staff” are the same concept, so there is no `/about/staff/` parent. The sitemap above now names every profile URL individually instead of leaving a generic person token. These are **planned Love Med Spa profile links**, not pages already published on `lovemedspa.com`.

| Person and profile link | Found in source | Profile handling |
| --- | --- | --- |
| [Jerry Love — `/about/team/jerry-love/`](https://www.lovemedspa.com/about/team/jerry-love/) | Amor About | Co-owner. Confirm whether to publish a standalone profile and obtain approved bio details. |
| [Taylor Fawcett — `/about/team/taylor-fawcett/`](https://www.lovemedspa.com/about/team/taylor-fawcett/) | Amor About | Existing site lists NP, Medical Director & Injector. Confirm current status/role before publication. |
| [Iris Wright — `/about/team/iris-wright/`](https://www.lovemedspa.com/about/team/iris-wright/) | Amor About; Zenoti Attendance | One profile for verified credentials and specialties. |
| [Mary Love — `/about/team/mary-love/`](https://www.lovemedspa.com/about/team/mary-love/) | Amor About; Ink Lovers Team; Zenoti Attendance | One profile; owner, Master Aesthetician, PMU artist/educator and laser experience are tagged only where verified. |
| [Janessa Charne Johnson — `/about/team/janessa-charne-johnson/`](https://www.lovemedspa.com/about/team/janessa-charne-johnson/) | Amor About; Zenoti Attendance lists Janessa Johnson | One canonical profile for the full/short-name variants. |
| [Maggie Plumb — `/about/team/maggie-plumb/`](https://www.lovemedspa.com/about/team/maggie-plumb/) | Amor About; Zenoti Attendance | Verify current title and service tags. |
| [Darcy Nappi — `/about/team/darcy-nappi/`](https://www.lovemedspa.com/about/team/darcy-nappi/) | Amor About; Zenoti Attendance | Verify current title and service tags. |
| [Emma Mortensen — `/about/team/emma-mortensen/`](https://www.lovemedspa.com/about/team/emma-mortensen/) | Amor About; Zenoti Attendance | Administrative Assistant/front desk, not a treatment provider. Include if all-team scope includes non-provider employees. |
| [Krystal Barton — `/about/team/krystal-barton/`](https://www.lovemedspa.com/about/team/krystal-barton/) | Amor About; Zenoti Attendance | Verify current title, credentials and approved service tags. |
| [Jamie Taylor — `/about/team/jamie-taylor/`](https://www.lovemedspa.com/about/team/jamie-taylor/) | Owner-provided context says Taylor; Amor About and Zenoti Attendance say Tyler | Use owner-corrected name Taylor as the candidate; reconcile public display name and existing URLs before locking the slug. |
| [Carolyn Hanson — `/about/team/carolyn-hanson/`](https://www.lovemedspa.com/about/team/carolyn-hanson/) | Owner-provided correction/Zenoti context says Hanson; Ink Lovers Team says Hansen; Zenoti Attendance has both Carolyn Hansen and Carolyn H | One profile only. Resolve spelling and exact credential before publishing; do not create a second profile for “Carolyn H.” |
| [Sara Foote — `/about/team/sara-foote/`](https://www.lovemedspa.com/about/team/sara-foote/) | Zenoti Attendance | Attendance export only; confirm current employment, title, services and profile permission. |
| [Brooklyn Callahan — `/about/team/brooklyn-callahan/`](https://www.lovemedspa.com/about/team/brooklyn-callahan/) | Ink Lovers Team | Existing page identifies owner/artist and academy work; confirm current combined-brand roles. |
| [Monica Kirby — `/about/team/monica-kirby/`](https://www.lovemedspa.com/about/team/monica-kirby/) | Ink Lovers Team; Zenoti Attendance | Existing PMU eyeliner artist bio; verify current role/scope. |
| [Amber Foster — `/about/team/amber-foster/`](https://www.lovemedspa.com/about/team/amber-foster/) | Ink Lovers Team; Zenoti Attendance | One profile record. Source roles differ (artist/manager); confirm current roles and tag accordingly. |
| [Addison Robinson — `/about/team/addison-robinson/`](https://www.lovemedspa.com/about/team/addison-robinson/) | Ink Lovers Team | Existing page identifies PMU/cosmetic tattoo artist; confirm current status and profile permission. |
| [Ashley Curran — `/about/team/ashley-curran/`](https://www.lovemedspa.com/about/team/ashley-curran/) | Ink Lovers Team | Existing page identifies licensed PMU artist; confirm current status and profile permission. |

The Amor scrape lists Taylor Fawcett, Iris Wright, Mary Love, Janessa Charne Johnson, Maggie Plumb, Darcy Nappi, Emma Mortensen, Krystal Barton and Jamie Tyler; Amor About also names co-owner Jerry Love. The Ink Lovers team scrape lists Carolyn Hansen, Mary Love, Brooklyn Callahan, Monica Kirby, Addison Robinson, Amber Foster and Ashley Curran. The Zenoti `Attendance.csv` contains 14 distinct name strings: Amber Foster, Carolyn H, Carolyn Hansen, Darcy Nappi, Emma Mortensen, Iris Wright, Jamie Tyler, Janessa Johnson, Krystal Barton, Maggie Plumb, Mary Love, Monica Kirby, Sara Foote and Spa Kinect. `Spa Kinect` is a vendor/provider label, not a human profile. The duplicate Carolyn variants map to one candidate person pending your corrected display name. These sources and exact route links are all represented above; no employee name has been left behind a generic URL placeholder.

### Skin Care path decision

The full branch above deliberately preserves the requested nesting: `skin-care-treatments`, `skin-care-programs` with consultation/custom program/packages below it, `skin-care-app`, and `skin-care-products`. Candidate local service slugs include `hydrafacial-in-st-george-utah`, `facials-in-st-george-utah`, `microneedling-in-st-george-utah`, and `chemical-peels-in-st-george-utah`. These reflect phrases in the supplied keyword index; exact local SERP and existing URL comparison are still required before finalizing. The editorial guide `/skin-care/skin-care-products/` and transactional WooCommerce category `/shop/skin-care/` only remain separate if each has a genuinely different purpose and original content. WooCommerce has one catalog and one canonical URL for each product.

BBL/Moxi and other laser pages live under the chosen Med Spa laser service family and are linked from Skin Care; do not create another full duplicate treatment page in both branches. A Skin Care index can still feature them as related services. This preserves navigation and discovery without duplicating the service explanation.

## Complete city, neighborhood and community keyword-to-URL map

The former outline named a few cities and neighborhoods but did not map their service terms. The attached route matrix fixes that omission: it contains **every row** from both supplied Washington County city-planning tabs and every location-modified phrase in the normalized Keyword Tool index, plus the explicitly named Desert Hills, Stone Cliff and Painted Desert hubs. Each keyword row has its source workbook/tab/row, source-reported volumes, locality, original proposed URL and a consistent new URL candidate. Identical keyword rows from different sources are retained so their provenance is not lost.

**Local service-area paths** are listed individually in the hierarchy. Examples: `/areas-we-serve/santa-clara-utah/botox/`, `/areas-we-serve/desert-color-st-george-utah/botox/`, `/areas-we-serve/stone-cliff-st-george-utah/botox/`. The complete expanded URL list is in the hierarchy above. A service/locality phrase that exists in the provided data always gets a route mapping. Volume is recorded exactly as supplied and separated into Keyword Tool Washington County volume versus unverified planning-workbook volume. Do not turn a blank metric into zero or a positive workbook number into verified local demand.

The route matrix contains every supplied location-modified keyword row, not just the initial examples. Near-identical phrases with the same service and locality intent map to one canonical candidate URL and all remain visible as mapped keyword rows. Distinct services remain separate. A keyword with a recorded search volume is included in the map. Mapping does not depend on whether the service is booked through Square. Current offer status is recorded separately and controls factual copy and booking actions, not whether the supplied keyword is preserved. Do not invent a local office, staff, reviews, service availability, concierge delivery, or proximity claim.

**Locality parents explicitly represented:** St. George; Washington County; Washington City; Santa Clara; Ivins; Hurricane; Desert Color; Desert Hills; Stone Cliff; Painted Desert; Coral Canyon; Kayenta; Little Valley; Green Springs; Downtown St. George; and Utah-wide terms where the workbook supplied them. Kayenta and each neighborhood should use the correct municipality in content (not assume that the neighborhood itself is a city). The route matrix is the controlling list for supplied terms and source volumes.

[Download the complete city/CPD service URL matrix](sandbox:/workspace/scratch/fecb48d4fc23/love-med-spa-city-cpd-service-url-matrix-2026-09-28.csv)

## Source inventory reconciliation

| Input source | What it contributes | How it is treated in this blueprint |
| --- | --- | --- |
| Owner’s latest directions in this conversation | Full About, Team, Med Spa Team, PMU/Aesthetics Team, Jobs, Skin Care, events, locality, dynamic Elementor, mobile, image/SEO requirements | Binding requirements; preserved above. |
| `Pasted text(1).txt` single-page/keyword SEO framework | Page intent mapping, SERP research, original answers, E-E-A-T/YMYL review, source citation, technical on-page and schema review, AI visibility considerations | Reflected in the per-page review below. Its numeric Google quality score bands, fixed AIO/GEO uplift percentages, exact answer-word quotas and keyword frequency suggestions are not treated as Google ranking rules or guaranteed outcomes. Verify claims against current primary Google guidance. |
| Owner-coded `Amor_Ink Lovers _ SEO.xlsx` | 5,093 phrase rows categorized by service/topic; green means current owner relevance, gray means not offering, orange planned, yellow comparative diversion/opportunity | Preserve each source row and fill color as provenance. The sheet has many general shopping/product/how-to phrases; a green phrase alone does not establish a bookable procedure. The service catalog and owner decision are both checked. |
| `inklovers-seo-master-blueprint.xlsx` | More than five thousand keyword rows, proposed pages and 301 destinations pointing to the former Amor site | Research/legacy map only. It is not an approved sitemap or redirect specification; validate old URL, intent and new destination individually. |
| `amormedspa-seo-blueprint(1).xlsx` | 27 core/focus rows, 295 city/neighborhood spokes, 93 blog/comparison rows (excluding summary rows) | Retain relevant candidates. Reject assumptions such as “preferred provider,” mismatched parents (e.g. chemical peels routed to Hydrafacial), impossible geography and fixed traffic/CTR/conversion forecasts. Do not lose candidates; record disposition. |
| `0-amormedspa-website-master.xlsx` | 185 core page proposals, 43 blog/category proposals and 183 city-page proposals (excluding summary rows); `APIS` tab not reviewed because it may contain credentials | Candidate list only. `APIS` excluded from content review because it may contain credentials. Retain `/med-spa/` as the owner-proposed home URL to compare with root, and do not auto-publish its 13-city × service page generator. |
| Zenoti `Services(1).csv` | 141 Amor service entries across Medical Injections, Skin Health, BBL/MOXI, Laser Hair Removal, PicoLaser Tattoo Removal, Bank Credits, Medical Weight Loss and HRT | Candidate service taxonomy, not proof every item remains active. The export has 79 online-bookable rows, 44 non-bookable, and 18 blank; confirm booking IDs, permissions, actual offer and names before page or CTA approval. |
| Zenoti `Products(1).csv` | 294 items including 192 active/in-use retail type records plus consumables, brands and inactive/in-use variations | WooCommerce candidate catalog. Confirm sellable inventory, exact name, price, availability, fulfillment, claims, image and brand/vendor permission. Do not import clinic consumables as retail. |
| Ink Lovers Square categories supplied by the owner | Nano Brows/Microblading/Eyebrow Tattoos; Lip Blushing/Lip Tattoos; Eyeliner Tattoos; Multi-Service Packages; Pico Laser Tattoo Removal; Scar Camouflage; PMU Training Academy; Piercings; Areola 3D Restoration | These nine service families anchor the initial PMU and training branches. Individual service lists, durations, providers and prices need account/export confirmation. |
| Supplied local Keyword Tool refresh | County-local phrase evidence and suggestions/questions/prepositions/related keywords, including geo-modified terms | Use county figures only with source, location and date. The route matrix carries every location-modified phrase in the normalized index; source values stay labeled by provenance and are not summed across variants. Missing metrics remain missing, not zero. |
| Current per-page checklist and image-namer prototype | 84 release gates; keyword-to-section map; image fields; automatic upload renaming prototype | Keep as companion implementation controls. Plugin is uninstalled and untested; importing the section asset map is required before mapped uploads. |
| Complete city/CPD keyword route matrix | Every phrase from both Amor city tabs and every location-modified phrase in the Keyword Tool master, with source row, volume fields and unified URL candidate | Controlling geographic keyword-to-URL mapping; owner-named Desert Hills, Stone Cliff and Painted Desert are listed even where no supplied metric was found. |

The candidate routes are **not** one page per keyword phrase: variants with the same service/location intent map to one canonical local URL, and every source phrase remains in the matrix. The original planning sheets contain overlapping route proposals and topics whose offering status still needs owner review. Orange future topics remain visible as future placeholders only when they have useful, honest information. Yellow phrases may become an accurate comparison section or article. Gray phrases stay out of scope. Any remaining ambiguous green or high-volume item stays in an owner decision queue, with its source row, rather than being silently published or dropped.

## Page-by-page URL approval process

Complete each URL in numbered order in the companion sequential URL register. For every page, the brief must record:

1. **Offer and intent:** exact service/product/job/event status, owner color/source row, primary user need, primary phrase and close variants, and what must remain a section rather than a new URL.
2. **Local keyword evidence:** Keyword Tool category, Washington County location identifier, metric country/date, exact phrase volume, source sheet/row and query type (suggestion, question, preposition, related). Do not treat national US volume as county volume.
3. **Local SERP/gap:** fresh device/location-qualified organic results with date; record organic results separately from ads, local map pack, PAA and AI Overview. Compare the best matching local pages' content, provider credentials, booking, actual photos, FAQs, schema and internal links. SERP order is a snapshot, not proof of a stable #1.
4. **Slug alternatives:** full hierarchy-aware candidate URLs, exact phrase fit, clarity, length, legacy URL/backlinks and sibling intent overlap. Compare each option and state a reason for selected/held slug. Preserve explicit owner URL candidates until that analysis is complete.
5. **Complete page outline:** one H1 and logical H2–H5 topics, mapped keywords/questions and visible supporting subtitles where useful. Do not force every level or keyword into headings. There is one page title and one meta description per URL; each H2 does not receive its own meta description.
6. **Original page content and evidence:** gap analysis; answer/summary; original service detail; realistic expectations/risks; local access; qualified provider/author/reviewer, source citations and freshness date. Medical claims require qualified review. No fictional data, invented credentials, copied testimonials or unsupported guarantees.
7. **Sections and assets:** every section, banner, card, product, FAQ group and article section gets an asset-map row (approved image/diagram/reused source/no image). New filenames are auto-applied from the approved map, e.g. actual content plus a relevant page/local modifier; alt describes the actual instance. Rights, patient consent, clinical review, mobile crop, EXIF/privacy and rendered `src/srcset` are checked.
8. **Implementation:** Elementor widget/template and dynamic records, owner edit path, internal links/breadcrumbs/canonical, single applicable schema output, booking/service selection, forms and private data boundaries.
9. **Release test:** factual/YMYL approval, no duplicate purpose/body blocks, mobile viewport/keyboard/touch target, accessibility, indexability/robots/canonical, valid structured data, image/OG output, Core Web Vitals, broken links, redirects and live booking flow.

**Keyword grouping for headings:** map primary and secondary phrases to the page outline first. An H1 is the main topic of that URL. Relevant questions and variants can be section headings, FAQ questions or body copy on the same page. H3–H5 are nested subordinate topics, not a keyword ladder. Only distinct query intent, offering and content justify a separate child URL.

## Shared Elementor and content model

| Content record | Important fields/taxonomies | Dynamic use |
| --- | --- | --- |
| Provider/person | canonical profile, real credentials/title, owners/roles, service tags, verified scope, author/reviewer permission, portrait, availability/status | All-team index, Med Spa Team index, PMU/Aesthetics Team index, service/provider cards, course pages and articles. One bio record links everywhere. |
| Service | canonical URL, keyword cluster, parent family, actual bookable name/ID, variants, area/brand/device, providers, prices/terms, FAQs, sources, clinical reviewer, images, status | Service overview, detail page, booking CTA, search cards and related programs. |
| Product | WooCommerce SKU, brand/category, actual status/price/stock, fulfillment, claim sources, image/rights, related services/concerns | Shop, skin-care editorial hub, product card and detail. One product URL and inventory record. |
| FAQ | exact visitor question, approved answer, subject tags, evidence/clinical reviewer/date, page associations, display status | Curated by service/category; no answer copied across every page unless common fact is truly identical. |
| Review/testimonial | review source, name/display permission, exact quote, date, topic/service, consent, link/source | Topic-specific carousel; do not fabricate, materially alter, or imply self-hosted reviews guarantee Google stars. |
| Article/news guide | unique slug, intent, human author, clinical reviewer as needed, citations, update date, category, related records, featured image | Health & Beauty News hub and targeted related-post cards. |
| Event | event type, date/time/zone, organizer/partner, venue, service/course relation, offer terms, registration, status, photo/consent | Events archive, event detail, homepage/event cards. Past events do not appear as upcoming. |
| Job | position, work type, status, real requirements, application fields and data handling | Careers listing and job-specific card/form. General application remains available when no role is open. |
| Asset | asset ID, original/approved file, source/rights/consent, page and section IDs, alt per placement, WP fields, mobile/desktop crops, clinical approval, rendition URL | Upload naming map and all Elementor placements. One file can be reused without cloning or falsifying its filename. |

**Elementor team workflow:** edit a page’s custom sections on that page; edit provider/service/product/FAQ/event source records once to update their matching dynamic placements; edit an Elementor Theme Builder/Loop Item template to adjust common layout. Banners use real image, title, subtitle, CTA label and destination fields/widgets; staff can duplicate an Elementor template and edit the copy where an independent campaign is intended. Clearly label linked source records versus independent clones. No content may require editing an HTML blob.

## Main page section patterns

- **Homepage:** utility strip with verified address/hours/contact (date/time/weather only if it helps customers); mobile navigation; six-slide service/current-offer carousel editable through Elementor; each slide has an accurately named image, title, subtitle, info and action buttons; services and skin-care pathways; providers; consented reviews; real retail products; current service cards; latest Health & Beauty News; FAQs; upcoming events; location and booking. The main H1 does not rotate away with slides. No unconfirmed offer copied from an example.
- **About:** mission, brand/ownership history combining Amor + Ink Lovers, one office, team previews from Med Spa and PMU records, owners, verified standards, provider/authorship/reviewer profiles, consented testimonials and editorial author cards. Avoid duplicate bios and copied homepage body copy.
- **All-team and team-category pages:** mobile-friendly groups and filters with specialties, verified role and credentials; PMU and Med Spa category pages each get original group introduction and matching profiles. A single person may appear in multiple lists through taxonomy. No role or credential is inferred from a tag alone.
- **Service/category/detail pages:** unique intro, actual variants, who may be a candidate, candid limitations/risks, treatment process, recovery, provider qualifications, pricing approach/current price, locally relevant directions/concierge terms if approved, related pages/FAQs, image assets and specific on-site booking CTA.
- **Skin Care:** separate procedure treatment index and distinct program/app/product journeys. Show real `skin-care` offerings and current stocked products. In-office/telehealth, progress photos and client discounts require the actual workflow and private data controls before launch.
- **Shop/product:** one store; show current price, availability, product details, shipping/returns, manufacturer-safe claims, relevant use guidance reviewed by qualified staff. Product structured data must reflect the visible page and actual offer.
- **Health & Beauty News:** unique education, real announcements, comparisons and events coverage across both former businesses’ service/product areas and adjacent beauty topics where the named author has relevant experience. Not a generic content dump or empty category archive.
- **Events:** upcoming classes, Botox parties, hosted/attended/partner events with actual dates and actions; closed events moved to past coverage without stale booking CTAs.
- **Local pages:** accurate office distance/directions and real local relevance for St. George, Santa Clara, Ivins, Washington City, Hurricane, and researched neighborhoods including Desert Color, Desert Hills, Stone Cliff, Downtown St. George, Little Valley, Green Springs, Coral Canyon and Kayenta. Service/area wording such as “Botox near Desert Color” is evaluated in the page research. Concierge or at-home treatment appears only for verified provider scope, availability and policies. Every service-location phrase and reported volume found in the supplied city tabs and keyword index is retained in the companion route matrix. Similar variants sharing one search intent map to one canonical service-location URL and are all listed against it. Location/service content must still be original and factually local; source-volume presence is not silently converted into a claim that the service is offered.
- **Forms and accounts:** contact, consultation request, applications, gift/membership/customer accounts and skin-care-app workflow use appropriate WPForms/WooCommerce/custom records. A request form is not represented as a confirmed, live-availability booking. Applicant/client data gets limited access and retention. Client progress images and PHI are not public Media Library/Elementor content by default.

## Technical and search-quality controls

- Use clear lowercase, hyphen-separated final slugs; one canonical URL, one page title and meta description per indexable page; redirect genuine old URLs only to a destination matching their intent. Do not guarantee rankings or “100% accuracy.”
- Check valid visible-content schema appropriate to each page (Organization/LocalBusiness for verified practice facts; Person/ProfilePage where applicable; Product/Offer; Article; Event; BreadcrumbList). Test combined plugin output and avoid duplicate/conflicting schema. Schema eligibility does not guarantee a rich result.
- Honor health/YMYL review, actual credentials and consented experience evidence. Google’s people-first, image and structured-data policies guide quality; there is no special AI Overview schema or guaranteed citation trick. Avoid copied AI Overview/PAA answers, keyword stuffing and auto-generated city doorway pages.
- Accessibility and phone UX: semantic headings, touch/keyboard-operable menus/carousels/filters, contrast, focus states, text alternatives, reduced motion, readable prices and forms, no overlays that obstruct the booking action. Design mobile first and test real booking/checkout flows.
- Apply the companion **84-gate per-page checklist** and signoff workbook at creation and publication. The source audit there marks unsupported claims in the supplied SEO text separately from valid, testable quality controls.

## Implementation sequence

1. Reconcile owner-color-coded phrases, actual Zenoti/Square service records and the Amor proposal tabs (27 core, 295 city, 93 blog/comparison rows in one workbook; 185 core, 43 blog and 183 city rows in the other). Resolve conflicting service claims in the offering decision queue. Preserve the 5,093-row Ink Lovers keyword dataset and all owner colors/provenance.
2. Review the route tree one URL at a time in parent-to-child order. For each URL, approve the exact slug, intended page, primary/secondary keyword groups, page H1, SEO title, meta description, canonical, source rows, local SERP gap and status. Group same-intent keyword variants under that URL; retain each source row and its disposition. Do not build until the URL and page brief are approved.
3. **Build the Love Med Spa theme foundation before creating WordPress page shells or Elementor templates.** Obtain and inspect the actual Vogify source, its license and bundled components; make a separately named Love Med Spa derivative; replace Vogify branding in the theme name, folder, text domain, admin-facing labels, theme assets, readme and visible front-end output; implement the black-and-white system with the approved Amor gold CTA color; and finish the responsive global header, footer, typography, colors, spacing, buttons, forms and mobile behavior. Preserve required upstream copyright, license and no-warranty notices in source files. Run a clean install, update, PHP/WP compatibility, accessibility and responsive smoke test on staging. Do not begin Elementor shells until this foundation passes review.
4. Use this proposed WordPress theme metadata (the description remains subject to substantiation of marketing claims):

   ```css
   /*
   Theme Name:   Love Med Spa in St George Utah
   Theme URI:    https://www.lovemedspa.com
   Author:       Love Med Spa
   Author URI:   https://www.lovestg.com/marketing/website-design/
   Description:  Love Med Spa in St George Utah offers premier anti-aging treatments, Botox, dermal fillers, and advanced skincare. Book your top-rated St. George medical spa consultation today.
   Version:      1.0.0
   License:      GNU General Public License v2 or later
   License URI:  https://www.gnu.org/licenses/gpl-2.0.html
   Text Domain:  love-med-spa-st-george
   Tags:         medical-spa-st-george, botox-st-george-utah, lip-fillers-st-george, skin-clinic-st-george, st-george-medspa
   */
   ```

   “No Vogify name” applies to Love Med Spa branding, WordPress theme listings, visible UI, assets and documentation. A GPL-derived theme cannot have required upstream legal notices stripped; retain them in source/license materials while removing Vogify from the customer-facing product and operating identity.
5. After the theme foundation passes, create the approved page as an unpublished Elementor draft on staging. Build shared widget-based Elementor section patterns and dynamic records, then complete one representative pilot page per page type. Test Elementor template/section JSON imports on the pilot before using them for the remaining drafts. Do not publish blank shells.
6. Populate each approved draft in hierarchy order with original, reviewed copy and individually mapped images/filenames; use Elementor widgets and dynamic fields, never HTML widget blocks. Complete the page-specific SERP, SEO, E-E-A-T/YMYL, AEO/AIO, schema, accessibility, mobile and booking gates before moving to the next page. Use fictional client data until compliant hosting and vendors are resolved.
7. Run site-wide mobile, booking, form, product, accessibility, clinical, privacy, schema, image, link and migration checks after page-level approvals. Publish only complete pages after offer/owner approval and private-data architecture are resolved.

**Theme source dependency:** the Vogify theme archive/files are not present in the current shared workspace. The clone and build cannot be performed until the theme files are supplied here or the SFTP details and target path are provided.

## Source and current reference files

- [Per-page SEO, keyword, image, and release-gate checklist](sandbox:/workspace/scratch/fecb48d4fc23/love-med-spa-per-page-seo-quality-gates.xlsx)
- [Owner phrase decision queue](sandbox:/workspace/scratch/fecb48d4fc23/love-med-spa-offering-decision-queue-2026-09-28.xlsx)
- [Keyword research master](sandbox:/workspace/scratch/fecb48d4fc23/love-med-spa-keyword-research-master-2026-09-28.xlsx)
- [Automatic upload filename tool prototype](sandbox:/workspace/scratch/fecb48d4fc23/love-med-spa-media-namer.zip)

### Research notes and source pages inspected for this draft

Initial St. George results and the existing Amor home page were used as gap research, not as a verified local rank order. Amor currently describes its St. George location and lists broad services; local competitor pages also emphasize team credentials, service family discovery, reviews and booking. A controlled, page-specific SERP capture is still required for each slug decision. Google’s current documentation recommends descriptive URLs, useful people-first content, relevant image text, and structured data that matches visible facts; it does not promise #1 rankings or AI Overview citations. WooCommerce supports configurable shop/category paths. Exact final slugs must be checked against the existing URL inventory before redirects.


Relevant primary guidance to check during each page audit:

- Google descriptive URL structure: https://developers.google.com/search/docs/crawling-indexing/url-structure
- Google helpful, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google image SEO: https://developers.google.com/search/docs/appearance/google-images
- Google AI features guidance: https://developers.google.com/search/docs/appearance/ai-features
- Google structured-data policies: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- WooCommerce permalink options: https://woocommerce.com/document/permalinks/

Private skin-care photos, appointment histories, health/intake answers and other client records must remain private and out of public Media Library/Elementor media use. Before accepting actual PHI or telehealth records, confirm the selected host, plugins and vendors can meet the required legal/security terms (including BAAs where required); build with fictional records until approved. Transactional appointments and rewards/repeat-purchase messaging require explicit operational rules, opt-in/opt-out records and secure account access.