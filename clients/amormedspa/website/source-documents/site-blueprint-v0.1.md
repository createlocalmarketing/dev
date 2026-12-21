> **Superseded:** use [Love Med Spa site blueprint v1.0](sandbox:/workspace/scratch/fecb48d4fc23/love-med-spa-site-blueprint-v1.0.md) as the current sitemap and hierarchy. This earlier draft is retained for version history.

# Love Med Spa website blueprint (working draft)

Date: September 28, 2026. Scope: one brand, one team, one WordPress site at `lovemedspa.com`. Source systems: Amor Med Spa, Ink Lovers, Zenoti, Square, RepeatMD. No production publishing or client-data migration is authorized by this document.

## 1. Editorial contract

| Content | Team edit location | Reuse behavior |
| --- | --- | --- |
| Header, utility bar, primary menu, footer | Elementor Theme Builder | A single edit updates every matching page. |
| A service/category/page-specific hero, offer, introduction, provider selection, testimonials, FAQ selection, and CTA | Edit that page with Elementor; use ordinary Heading, Image, Button, Text, Accordion and Carousel widgets, or fields on that page connected with Elementor dynamic tags | Edits affect only that page. Insert a saved container as an independent copy when creating a page. |
| Shared design of service and product page layouts | Elementor Theme Builder Single templates and Loop Item templates | Layout changes propagate to all pages using the template; data remains specific to each service/product. |
| A single FAQ answer, provider bio, review, offer, product, or service displayed in several places | One structured WordPress record (or WooCommerce product), queried through Elementor Loop widgets and/or dynamic tags | Change the source record once; matching placements update. Use page-specific targeting rules rather than pasting text into every page. |
| A reusable campaign banner | Saved Elementor container as a starting template; independent copies for distinct offers, or one shared offer record when the same offer appears in several places | Teams can clone and change image, title, subtitle, two CTA labels and destinations. Clearly mark whether a placed item is linked/shared or independent. |
| An event, class, appearance or partner collaboration | One `Event` record with date/time zone, location, organizer/partner, category, status, image, registration/booking action and related services | Edit once in wp-admin; Elementor Event Single and Loop templates update its page and all relevant event cards. Event records can be copied as drafts for recurring sessions without reusing the old date or claims. |

The banner slide will use an Elementor container with Image, Heading, Text and two Button widgets inside Elementor's nested Carousel, rather than a raw HTML widget. Existing theme assets can supply fonts and styling, subject to audit. All editable fields should have clear labels in wp-admin. Shared templates should own presentation; unique page content should come from its page or its specific service/product records. Elementor's global widgets update all linked instances; unlink when a page needs an independent variation.

**Mobile is the primary design target:** design and approve the narrow viewport first, then expand to tablet and desktop. Header, utility details and booking CTA must fit without obscuring content; use a compact menu and a persistent booking action only if it does not cover controls or text. Service discovery, phone contact and booking should take few taps. Hero copy and both actions must remain readable without depending on carousel movement; use manual controls and respect reduced-motion settings. Stack card/carousel content so touch targets, text sizes, contrast, image crop and load time work on a phone. Test the complete booking flow, forms and WooCommerce checkout on actual mobile devices as well as responsive previews. Do not load six full-size hero images at once; reserve layout space and optimize/lazy-load noninitial media. Elementor sections and shared templates must have reviewed mobile settings, including any fixed or sticky elements.

## 2. Visible navigation and proposed URL hierarchy

**Visible navigation contract:** one compact desktop menu with Home (logo), Services, Skin Care, Training, Events, Health & Beauty, Contact and a prominent Book button; Shop and About remain visible in the services panel, utility area or a clearly labeled secondary row after mobile layout testing. Services opens one grouped panel for Med Spa, Permanent Makeup and Piercings, with direct links to important treatments and a “View all services” link. Piercings and Training each have a concise set of direct child choices in that panel or their own one-level dropdown, depending on screen width; neither is a dead-end menu label. No nested flyouts or four-level drills, and no city or keyword-variant links in the global navigation. On mobile, use short groups in an accessible accordion with one expandable level, with Book visible outside the menu. Confirm labels after catalog and query review. Navigation depth does not constrain URL paths or the number of useful indexed pages. Breadcrumbs, category cards, search and contextual links lead to detailed pages.

The following URL structure is a **content organization hypothesis**, not the menu. URL nesting can be shortened without losing semantic organization; for example `/med-spa-services/botox/` can still live under a Neurotoxins content category even if the breadcrumb shows a parent hub.

```text
/
/about/                                  mission, history, owners, care standards, location
  /team/                                 all-team index: multi-tagged staff groups
    /med-spa-team-in-st-george-utah/    med spa practitioners; candidate category slug
    /permanent-makeup-artists-in-st-george-utah/  PMU artists; candidate category slug
    /mary-love-master-aesthetician-in-st-george-utah/  one Mary profile; candidate slug
  /jobs/                                 careers, current openings and application
/med-spa-services/
  /neurotoxins/                          Botox, Dysport, Xeomin, Daxxify
    /botox-in-st-george-utah/
    /dysport-in-st-george-utah/
  /dermal-fillers/                       lip, facial balancing, brands when distinct
  /biostimulators/                       Sculptra, Radiesse
  /laser-and-light/                      BBL, Moxi, combination, hair removal
  /skin-treatments/                      optional discovery only; link to canonical skin-care treatment pages
  /tattoo-removal/                       one canonical pico service family
  /wellness/                             only verified active offerings
/permanent-makeup/
  /eyebrows/                             nano, microblading, powder/combo where offered
  /lips/                                 lip blushing
  /eyeliner/
  /paramedical-tattooing/               scar camouflage, areola restoration
/skin-care/                              skin care hub: treatments, programs, app, products
  /skin-care-treatments/                treatments index and decision guide
    /hydrafacial-in-st-george-utah/     local Hydrafacial service intent; final slug pending SERP audit
    /facials-in-st-george-utah/        local facial service family, if distinct demand/content
      /amor-signature-facial/           actual service detail, if current catalog confirmed
      /seasonal-facials/                seasonal ritual family, only if maintained as a service
    /microneedling-in-st-george-utah/  local microneedling service intent
    /chemical-peels-in-st-george-utah/  local peel service intent
    /laser-skin-treatments/            discovery index linking canonical BBL/Moxi pages
  /skin-care-programs/                  programs index and program comparison
    /skin-care-consultation/           office/telehealth options, scope and booking choice
    /custom-skin-care-programs/        program enrollment, phases and verified terms
    /skin-care-packages/               real current packages only; otherwise draft
  /skin-care-app/                       public overview/sign-up; private portal separate
  /skin-care-products/                  product advice and shopping guide by concern/brand/routine
/piercings/                              category hub with direct service choices
  /ear-piercing/                         only if actively offered
  /nose-piercing/                        only if actively offered
  /[other-verified-piercing]/            catalog-driven; no guessed procedures
/training/                               training hub and course catalog
  /microblading-training/                active course only if enrollment verified
  /nano-brow-training/                   active course only if enrollment verified
  /scar-camouflage-training/             active course only if enrollment verified
  /[future-course]/                      informative upcoming status, no enrollment claim
/shop/                                   one WooCommerce shop and category taxonomy
  /skin-care/                            transactional skincare category, if selected permalink structure
/offers/                                 valid, dated offers; expired offers retired/redirected
/memberships/                            approved tiers and current terms
/gift-cards/
/events/                                 upcoming events, trainings and appearances
  /[event-slug]/                         one page per real event/recurring series
/health-and-beauty/                      news, education, and adjacent beauty topics
  /skin-care/                             category only with enough original coverage
  /[article-slug]/                        unique articles, guides, comparisons, recaps
/contact/st-george-ut/                   one primary office: verified details, directions, contact
/book/                                   service finder and unified booking entry
  /botox/                                 direct Botox appointment selection
  /[service-slug]/                        same booking engine, preselected real service
/account/                                private client portal entry when supported
```

This is a navigation and URL hypothesis. Do not create every possible keyword variation as a page. **Skin-care treatments** are the proposed canonical home for facials, Hydrafacial, microneedling and peels. Med Spa Services can feature and link to them. BBL/Moxi laser pages may remain canonical in the laser family and be linked from Skin Care; no second treatment detail copy is published. The Skin Care hub also covers programs, consultations, app and products. Training covers offerings inherited from both teams, not only PMU, and course pages are gated by actual availability. The **Health & Beauty** menu points to a **Health & Beauty News & Guides** hub at `/health-and-beauty/`; its articles cover both teams' services/products and adjacent subjects where the staff can offer credible expertise. The hub can include factual announcements and education without claiming to be a general health newsroom. There is no generic `/blog/` or `/news/` launch label. A brand page, treatment-area page or city page needs a distinct visitor purpose, distinct service details, and an actual offering. Former Amor/Ink Lovers names can appear for continuity during rebrand, but client-facing navigation presents one Love Med Spa.

### Hierarchy, dynamic records and asset naming: About / Team / Jobs / Skin Care / Shop

The proposed paths below are **intent and platform hypotheses**. Decide final slugs only after reviewing real local queries, the search results and URL overlap, the catalog, existing indexed URLs/backlinks, and WooCommerce permalink constraints. The URL path is a useful label, not an independent ranking checklist. Page H1s are concise visible summaries of a page's distinct purpose; H2–H5 group supporting questions and topics logically. A keyword suggestion does not automatically become a page or heading.

| Canonical page proposal | Search/user job and unique content | Shared records and section logic | URL decision gate |
| --- | --- | --- | --- |
| `/` | Love Med Spa homepage for practice discovery in St. George; major services and direct booking | Brand story, location, representative offerings, qualified providers, events, reviews with permission, product cards and current offers | Home is the root URL, not `/med-spa/` solely to insert a keyword. Use an `/med-spa/` page only if it satisfies a genuinely separate intent from home and `/med-spa-services/`. |
| `/about/` | Who the practice is, history of combining Amor and Ink Lovers, owners, mission, care standards, real office | One team preview, author/clinical reviewer links, verified testimonials, location and contact | Avoid repeating complete provider biographies or the entire homepage. |
| `/about/team/` | Find a qualified person by specialty and learn who can provide each service | One `Provider` record/person. A provider can have many role/service tags and appear in Injector, PMU Artist, Laser Specialist and educator views. | Keep the two expressly requested Med Spa and PMU team branches in the URL review queue, with distinct introductions, practitioner qualifications, services and actions. Compare the user-suggested `/about/staff/med-spa-team/` and `/about/staff/cosmetics-pmu-aesthetic-team/` to the coherent `/about/team/.../` candidate routes before final slug selection. Both category pages can show the same Mary record without duplicating her biography page. |
| `/about/team/{person}/` | Verify a person's actual credentials, scope, services, experience, authorship/review role and booking choice | One canonical profile for Mary or another team member; cross-list through queries on service pages and author cards | The proposed Mary profile URL is `/about/team/mary-love-master-aesthetician-in-st-george-utah/`; compare it with `/about/team/mary-love/` before freezing the slug. The same Mary record appears in multiple group cards, always linking to one profile. A WordPress post author is not automatically the medical reviewer. |
| `/about/team/med-spa-team-in-st-george-utah/` | Select med spa practitioners by injector, laser, skin-care and other actual scopes | Qualified provider records filtered by `med_spa` plus verified specialty/service associations; original group introduction, service and booking links | Compare `/about/staff/med-spa-team/` as a URL alternative. Distinct page requires more than a filtered copy of the all-team grid. |
| `/about/team/permanent-makeup-artists-in-st-george-utah/` | Select a PMU artist by verified brows, lips, eyeliner, paramedical work and training scope | Same provider records filtered by approved PMU roles/services; original group introduction, portfolios with consent, training and booking links | Compare `/about/staff/cosmetics-pmu-aesthetic-team/`; avoid vague “cosmetics” if local searchers seek permanent makeup artists. |
| `/about/team/mary-love-master-aesthetician-in-st-george-utah/` | Verify Mary's ownership, actual licenses/credentials, individual services, education and booking/consultation path | One person record can appear on both group pages, laser, PMU and training cards according to verified taxonomy tags | Compare shorter `/about/team/mary-love/` and legacy links; changing duties should not strand the URL. H1 can carry title and location independently of slug. |
| `/about/jobs/` | See verified openings, why work here, actual employee accounts, requirements and how to apply | `Job` records by position/status; cards and application CTA. When no openings, show an honest general-interest form with role selection based on real job types. | Publish individual `/about/jobs/{position}/` only for a real opening with distinct details; close or update expired listings. Do not claim an open role merely because Zenoti had a job label. |
| `/med-spa-services/` | Browse clinical service families, eligibility and next steps | Query confirmed service records and provider associations; booking links preselect the real service | One unique overview; no copy of `/skin-care/` or homepage. |
| `/skin-care/` | Discover skin treatments, programs, consultations, retail and education in one journey | Treatment, program, product, provider, testimonial, article and FAQ loops filtered by skin-care associations | Use one canonical treatment URL per intent. The candidate canonical path is `/skin-care/skin-care-treatments/hydrafacial-in-st-george-utah/`; do not publish a second full Hydrafacial page under Med Spa Services. |
| `/skin-care/skin-care-treatments/` | Compare actual procedures and select consultation or booking | Treatment cards by concern, verified staff, realistic outcomes and safety links | Distinct from the broad hub and individual service details. |
| `/skin-care/skin-care-treatments/hydrafacial-in-st-george-utah/` | Learn about the exact offered Hydrafacial variants and book | Real service variants, staff, prices or ranges, FAQs and related skin-care products | One canonical service detail across all discovery hubs. |
| `/skin-care/skin-care-treatments/facials-in-st-george-utah/` and child service pages | Choose a facial type and understand its differences | Current facial treatments, seasonal series when real, staff and direct booking IDs | Children only where an actual distinct service merits its own detail; avoid repeating the parent. |
| `/skin-care/skin-care-treatments/microneedling-in-st-george-utah/` and `/skin-care/skin-care-treatments/chemical-peels-in-st-george-utah/` | Compare scope, process, preparation and candid limitations | Actual variants/products and qualified providers; clinical review on claims | Brand or add-on pages require separate demand and substantive differentiation. |
| `/skin-care/skin-care-programs/` | Compare ongoing skin care pathways and enrollment | Real program records, eligible consultation, packages and app links | This is the parent of consultations, custom programs and packages. |
| `/skin-care/skin-care-programs/skin-care-consultation/` | Select in-office or actual available virtual consult | Consultation types, provider scope, duration, pricing and booking action | Do not promise telehealth before workflow and availability are confirmed. |
| `/skin-care/skin-care-programs/custom-skin-care-programs/` | Understand phased care, check-ins and enrollment | Approved program terms, provider, progress workflow and related products | Distinct enrollment intent from a one-time consultation. |
| `/skin-care/skin-care-programs/skin-care-packages/` | Compare real purchasable packages | Current package contents, eligibility, terms, prices and booking/payment actions | Hold as draft until package catalog and terms are verified. |
| `/skin-care/skin-care-app/` | Understand app functions and sign-up | Public feature explanation and link to private portal | Private client photos/plan records never become public Elementor/media content by default. |
| `/skin-care/skin-care-products/` | Curated advice | Editorial selections from real WooCommerce product records; links to category and product pages | This editorial hub must add guidance and context beyond the catalog. |
| `/shop/` and `/shop/skin-care/` | Buy and filter available products and see truthful price/stock/terms | One WooCommerce catalog, product categories/tags/brands and one canonical product URL each | Multiple `/skin-care-shop/` and `/pmu-shop/` copies are unnecessary. Shop/category slug choices follow catalog and query evidence. |

**Hierarchy rule for this branch:** parent pages answer the broader selection question and introduce distinct child choices. A child page answers a narrower decision with its own evidence, actual offering and action; it does not inherit the parent's entire copy. Each URL has one proposed H1, keyword-intent cluster, distinct body outline, direct parent/child links, breadcrumbs, and an image/asset map. Further H2–H5 sections come from verified questions and useful subtopics, not from multiplying URL words. The repeated `skin-care-` in these slugs is an explicit candidate based on the desired taxonomy; it is **not established as a local ranking advantage** until the URL/intent and migration review compares shorter alternatives. Public editorial `/skin-care/skin-care-products/` and transactional `/shop/skin-care/` require visibly different purposes. If they cannot be made useful and distinct, consolidate rather than publish both.

#### Explicit team URL and slug decision register

The category pages below remain in the sitemap **even when a practitioner belongs to several categories**. A person's one profile is queried into each applicable group. Team categories need their own useful intent, introduction, scope-specific qualifications and booking links; they cannot be duplicate grids with swapped H1s. The requested `/about/staff/.../` routes are recorded as alternatives, not discarded.

| Page / proposed H1 intent | Full candidate URL | Supplied phrase evidence | Alternatives and decision gate |
| --- | --- | --- | --- |
| About Love Med Spa in St. George | `/about/` | Brand/about intent; no exact local county phrase in current index | Preserve known Amor `/about/` equity and map Ink Lovers history; distinct mission/history/owners/standards/location and previews. |
| Meet the Love Med Spa Team in St. George | `/about/team/` | Exact “med spa team”/“med spa staff” county metric absent | Compare `/about/staff/` and longer title slug; choose one all-team index, with injector/PMU/laser/educator sections. |
| Meet the Med Spa Team in St. George | `/about/team/med-spa-team-in-st-george-utah/` | Exact local phrase absent | Compare user-proposed `/about/staff/med-spa-team/`; original med-spa-specific guidance, credentials and staff/service links required. |
| Meet the Permanent Makeup Artists in St. George | `/about/team/permanent-makeup-artists-in-st-george-utah/` | `permanent makeup artist` 10 county; `pmu artist` 10; `pmu artists` 10, same intent, do not sum | Compare `/about/staff/cosmetics-pmu-aesthetic-team/` and `pmu-artists/`; validate local intent and approved PMU roster. |
| Mary Love — Owner and Master Aesthetician in St. George | `/about/team/mary-love-master-aesthetician-in-st-george-utah/` | Person/title combined local volume not observed | Compare shorter `/about/team/mary-love/`; verified title, actual scope, brand history, experience and legacy links decide slug. One profile, multiple role tags. |
| Med Spa and PMU Careers in St. George | `/about/jobs/` | Jobs phrase research and actual openings need review | One careers index; real position pages only when hiring. |

#### Explicit slug and keyword decision register — Skin Care branch

These are **candidate URL slugs**, not final evidence-backed winners. The workbook's observed Washington County monthly volume is a rough metric for the phrase, not proof that a longer URL ranks better. A zero or blank is not zero demand. The competitor search examples are an initial non-geolocated sample, not a device/location-controlled #1 ranking audit. Before freezing any slug, compare local results, service intent, owner catalog, existing Amor/Ink Lovers URL equity, and whether the parent and child would compete for the same query.

| Page / proposed H1 intent | Proposed full URL | Phrase evidence in master keyword index (county monthly) | Slug decision and unresolved check |
| --- | --- | --- | --- |
| Skin Care in St. George | `/skin-care/` | `skin care` 110; `skincare` 110 | Short main subject, local context in H1/title/body; no second `/skincare/`. |
| Skin Care Treatments in St. George | `/skin-care/skin-care-treatments/` | `skincare treatments` 10; `skin treatments` 10 | Keep requested descriptive branch slug; compare against broad hub and competitor treatment index intent. |
| HydraFacial in St. George | `/skin-care/skin-care-treatments/hydrafacial-in-st-george-utah/` | `hydrafacial` 40; `hydrafacial st george` 20 | Local treatment intent; evaluate `hydrafacial/` and `hydrafacial-st-george-ut/` against existing URLs and exact SERP before finalizing. |
| Facials in St. George | `/skin-care/skin-care-treatments/facials-in-st-george-utah/` | `facials` 90; `facial` 90 | Category for actual facial variants; test singular/plural and local SERP, keep child service slugs unique. |
| Microneedling in St. George | `/skin-care/skin-care-treatments/microneedling-in-st-george-utah/` | `microneedling` 140; `microneedling st george` 40 | One canonical treatment page; check whether SkinPen merits a separate brand page or section. |
| Chemical Peels in St. George | `/skin-care/skin-care-treatments/chemical-peels-in-st-george-utah/` | `chemical peels` 40; `chemical peels st george` phrase present, no county metric | Compare plural vs singular local results and catalog; avoid generic peel claims. |
| Skin Care Programs | `/skin-care/skin-care-programs/` | Exact phrase absent in index | Category named for the offering structure; test `skin care routine/program` intent and actual program terms. |
| Skin Care Consultation | `/skin-care/skin-care-programs/skin-care-consultation/` | `skin care consultation` 0; `consultation online` 0 | Clear action label; local modifier may go in title/H1 rather than slug; verify office and virtual availability. |
| Custom Skin Care Programs | `/skin-care/skin-care-programs/custom-skin-care-programs/` | `custom skin care` 10; exact longer phrase absent | Use precise offering name if approved; compare plural/singular and real program scope. |
| Skin Care Packages | `/skin-care/skin-care-programs/skin-care-packages/` | Exact phrase absent | Reserve as draft until specific packages are confirmed; no indexable empty page. |
| Love Skin Care App | `/skin-care/skin-care-app/` | `skin care app` 10 | Branded public explanation, distinct from private client portal; final name after product branding. |
| Skin Care Products | `/skin-care/skin-care-products/` | `skin care products` 30; `medical grade skincare` 20 | Editorial selection/education; distinct from `/shop/skin-care/` transactional inventory or consolidate. |

For **every** URL in the complete sitemap, maintain the same record: parent ID, primary phrase and variants, observed location/date/volume, SERP intent and leading URLs, proposed H1, page title, candidate slugs, selected canonical slug and reason, legacy redirect, child URLs, unique section outline, Elementor template, linked service/product/provider records, booking action and image asset map. This is the required slug review—not an automatic transformation of each keyword into a URL.

**Content model:** `Provider` has identity, credentials, roles, services performed, author/reviewer permissions, portrait, bio and status; `Service` has family, treatment, confirmed booking ID, providers, FAQs, related articles/products, image references and clinical review; `Job` has role, requirements, status and application routing. Articles, testimonials, FAQs, events and products have their own source records and relation tags. Elementor Pro loop templates display matching records, while page-specific introduction, claims and section order remain editable on the page. Query configuration and taxonomy terms are tested in both the Elementor editor and rendered page. Elementor supports taxonomy queries, loop templates and dynamic tags, subject to the actual installed version and plugin setup.

**Media contract:** every image placement in hero, H2–H5 content, provider card, product card, job card, review, article or FAQ has an asset-map row with page URL, section ID, asset ID, actual source, approved final filename, rights, alt in that context, crop, status and rendered URL. The upload renamer uses the approved filename automatically for new uploads; e.g., a verified real consultation photo for the Botox hero might be `botox-consultation-love-med-spa-st-george.webp`. A single provider portrait reused on several pages retains one truthful source filename; each placement gets appropriate alt and a traceable section association. Do not multiply identical files with keyword-variant names. The asset map must be imported before upload; existing media require a controlled migration. No unapproved filename, patient identity, fictitious outcome, or deceptive local modifier is published.

**Jobs form:** WPForms Elite can be used for an application form with selectable real roles, relevant qualifications, availability, contact information and optional résumé upload. Limit who receives and retains applications; verify notification, file access and retention settings before applicants use it. The jobs page remains useful and truthful when no roles are open.

**Booking route contract:** every bookable service page has its own “Book [service]” CTA. It opens the single on-site booking system with that service already selected, using a clean route such as `/book/botox/` or an equivalent deep link; a general `/book/` service finder remains. Do not create a second calendar per service or use a static form to claim a slot. Consultation-required services may open the correct consultation type rather than a treatment slot. The final route shape must follow the booking system's actual capabilities and protect private booking/account pages from indexing.

**Love Skin Care app contract:** the public `/skin-care/` hub explains programs, product discounts and in-office or telehealth consult choices. Signed-in clients can enroll, see their plan, upload private before/progress photos and track progress; staff manage approvals and product offers. Photo uploads are private by default. A separate explicit, revocable authorization and review workflow is required before a specific photo or testimonial is used publicly. Keep the signed-in portal and uploads out of public search, marketing automation and ordinary Elementor media galleries. The private-data hosting, access rules, vendor agreements and telehealth requirements must be resolved before real clients use the app; build and test with fictional records until then.

### Sequential URL review before page creation

The companion **Love Med Spa sequential URL decision register** is the page-by-page working queue. It currently enumerates 59 explicit URL/route proposals including the homepage and route patterns; the source workbook contains many more unreviewed candidate URLs. **Every proposed published URL is reviewed individually** for exact query/intent cluster, observed Washington County data and provenance, real offering, local SERP and competitor gap, sibling overlap, full candidate slug and alternatives, H1 and nested outline, unique evidence, source/redirect, provider/product/service links, booking action, schema, clinical review and per-section image filenames. A path in the tree is not an approved permalink. Finish a page's record, resolve its gate, then proceed to the next; do not bulk-create the tree from slug strings. The first `/` record is preliminary and the other proposals remain queued. New source candidates must be reconciled into this queue or explicitly excluded with provenance.

## 3. Page family template

1. Accessible top utility bar: verified street address, current hours, phone, contact link. Date/time/weather are optional enhancements, not a required dependency for primary content.
2. One global header and navigable menu with direct links to the main service families.
3. Unique visible H1 and introductory copy before/alongside the six-slide hero. Each slide has a real service or active offer, descriptive image filename and alt text, heading, short supporting copy, informational CTA and booking/offer CTA. Do not put the only H1 inside a changing slide.
4. Unique service/category explanation: who it serves, expected process, candid limitations, price or pricing approach, relevant provider qualifications, and clear next step. Have the clinical reviewer check medical claims.
5. Relevant providers, service/product cards, client stories (with appropriate permission), related education and topic-specific FAQs. Display targeted records, not copies of whole paragraphs on every subpage.
6. Contact, directions, booking CTA and footer. The appointment flow remains on the main site when the booking system is ready.

The homepage and each service/category page may share visual patterns. They should not repeat whole blocks of body copy, identical FAQ sets, or nearly identical location paragraphs. A page-specific summary may link to the canonical detailed service page. Provider bios, products, reviews, offers and events have one source record each. Homepage events show a small, dated preview; the `/events/` archive has filters for hosted events, training, appearances and partnerships. The same Event cards can appear on related service/provider pages through Elementor Loop queries without copying the event description. Display time zone, host, event venue, age/eligibility or booking requirements if applicable, and whether participation requires an external registration link. Past events move to a past-events view or useful recap; expired registration CTAs disappear automatically.

## 4. Geographic plan

Primary location: downtown St. George, Utah, subject to launch-address confirmation. Research target: Washington County, Utah, with natural variants for St. George, Santa Clara, Ivins, Washington, Hurricane, Desert Color, Desert Hills and Stone Cliff. Do not describe neighborhoods as separate staffed clinics. Show truthful driving context or service-area facts when useful. A sentence such as “Convenient for clients from Desert Color; visit us in downtown St. George” belongs on a relevant page if accurate. A separate Desert Color Botox page would require substantially distinct useful content rather than changing only the place name.

**Concierge injectables and home visits are unverified for the unified brand.** Botox parties and other events are in scope for the site; review the existing party information and verify whether each is hosted on site, at a partner venue or in a client's home, along with actual dates, staffing, scheduling, pricing, consent/eligibility and clinical/insurance requirements before publishing its booking claims. Location-specific phrasing must match the actual service.

## 5. Keyword database and page assignment

Suggested normalized tables:

| Table | Key fields |
| --- | --- |
| `seed` | seed phrase, category, service/product IDs, status, research priority |
| `keyword_observation` | exact phrase, normalized phrase, source, platform, result type (suggestions/questions/prepositions/related), country, metrics location, metrics language, volume, trend, bid range, pulled_at, run ID |
| `search_feature_observation` | query, area/device, observed_at, feature (autocomplete, People also ask, related search, AI Overview, video/local/product result), question/phrase, visible source URLs, evidence and retrieval method; treat observations as transient, not promised placements |
| `keyword_to_intent` | keyword ID, search intent, relevance decision, exclusions (for example hair Botox or migraine treatment if not offered), decision note |
| `page` | canonical URL, page family, primary intent, one primary keyword, H1, editor, reviewer, publish status |
| `page_keyword` | page ID, keyword ID, primary/secondary/supporting role; reject competing primary targets for the same intent |
| `legacy_url` | exact old URL, old domain, response/index status, canonical destination, redirect review status |
| `asset` | old URL, rights/consent, subject, new descriptive filename, alt text, owning page and placement |

Deduplicate keywords within source/platform/location/language and retain source provenance; do not add together search volume from different result tabs for a duplicate phrase. Keep county-level and U.S.-level volume in distinct fields. A blank metric means unavailable; zero means the provider actually returned zero. Do not generate page counts or projected conversions from invented CTR assumptions. Query and page rows need separate publication status; a draft proposal must never be labeled “Published.”

**Keyword Tool Pro pilot:** Four Botox result types returned county metadata (`Washington County`) and totals of 708 suggestions, 180 questions, 472 prepositions, and 350 related ideas. Only the first 100 rows per type were fetched; these totals overlap and are not unique keywords or complete exports. In that pilot, `botox` showed 90 average monthly county searches; `masseter botox` showed 40 in the suggestions tab. Relevance review is mandatory: results include hair treatments and migraine queries the business may not provide. Keyword Tool's account showed 50 shared requests per hour/day, 48 remaining before the four pilot calls. This rate limits full refresh of hundreds of seeds to several batches/days.

**Skin Care validation (September 28, 2026):** A separate Keyword Tool Pro county-level Google search-volume check found `skin care` and `skincare` at 110 average monthly searches each, `skin care routine` at 70, and `skin care products` at 30. The first two may be provider-equivalent spellings rather than additive demand. Several long-tail St. George phrases returned *no volume field*, which does not mean no interest. The owner-coded Ink Lovers workbook was chiefly focused on Ink Lovers topics; it has hundreds of relevant piercing phrases and several training phrases, but is not a sufficient skin-care keyword source. Research Skin Care, consultation/program language, brands and product intents separately before assigning its final target phrases and navigation labels.

**Editorial label check (September 28, 2026):** County-level Keyword Tool Pro metrics showed `beauty news`, `health and beauty`, `beauty and wellness`, `aesthetic news`, and `skin care news` at approximately 10 average monthly searches each; `health and beauty news` returned no volume field. Generic `news` had much greater volume but the intent is far broader than this business. These sparse local measurements do not prove that any of these labels will rank. Choose the meaningful user-facing **Health & Beauty** label and **Health & Beauty News & Guides** hub; assign search terms to specific articles and guides rather than pretending the navigation label is the site's primary keyword target. Revisit the exact H1 and title when the full editorial inventory and SERP review are complete.

### Search features and answer research

The supplied September 28 screenshots show four **different** observations for a `skin care` search: autocomplete including “skin care product that treats fine lines,” an AI Overview citing other sites, People also ask questions about basics, product selection and glass skin, and related searches about routines/products and third-party brands. These are useful research leads, not Love Med Spa content or a list of pages to publish. The screenshots do not establish a Washington County-specific SERP, volume, a stable feature, or a right to copy the answers. Store original phrase, observed date, locale/device when known, feature type and screenshot/source, then map each to an existing page intent.

1. Build seed lists from both service catalogs, owner-coded workbooks, actual client questions, Search Console and Keyword Tool Pro's suggestions, questions, prepositions and related terms. Research local modifiers and commercial versus informational intent separately. Use allowed APIs/tools and occasional manual SERP inspection to record changing autocomplete, People also ask, related searches and AI Overview source patterns. Do **not** run an unapproved automated Google search scraping operation: Google states automated querying and results scraping without express permission violates its spam policies and terms. Prefer licensed/search-provider data or permissioned access if systematic SERP collection is needed.
2. Cluster variations by what the visitor needs answered. On the canonical page, write an **original, visible “In brief” answer** for its primary question, followed by the useful explanation, relevant procedure or product choices, cautions, actual practitioner insights and local availability. For `skin care`, this might link to a routine guide, consultation options and real stocked product categories. Use focused questions as section headings or staff-editable FAQs where they actually help; do not create one boilerplate page for each autocomplete/PAA variation or embed copied Google AI Overview text.
3. Distinguish outputs: Love Med Spa controls its on-page summary, question sections and related-topic cards; Google controls the external AI Overview, People also ask and related-search panels. There is no markup or publishing action that guarantees selection in those panels. Use valid structured data for eligible, visible facts, not an invented “AI Overview” schema or an assumption that FAQ markup creates Google FAQ rich results. Have a qualified reviewer approve medical claims and before/after use.
4. Audit each resulting page on mobile for readable answers, relevant internal links, original images/video when useful and a next action. Measure impressions/queries and landing pages in Search Console, then compare manual feature observations over time. Update when care standards, brands, offers or questions change; do not optimize to a one-time screenshot.

## 6. Source audit and migration

- The Zenoti exports include 141 service records, 294 products and 27 active series packages. They do not include complete service pricing, staff qualifications by service, room/device resources, future availability or package contents. The Attendance export is historical, not a live schedule. Confirm zero-duration and blank booking flags before any import.
- The Square links identify nine Ink Lovers service categories. Individual service prices, durations, staff permissions, and deposits still require an export or verified account access.
- The existing `inklovers-seo-master-blueprint.xlsx` has 5,092 populated keyword rows but only 577 distinct proposed URL slugs; its redirect destinations point to `amormedspa.com`, not the destination brand, and the traffic column is labeled U.S. volume. Several rows are marked published without verification. Retain as research, not as a deployable sitemap or redirect table. Audit each real old URL before 301 mapping; merge many legacy URLs into one canonical Love Med Spa page when intent matches.
- The owner-reviewed `Amor_Ink Lovers _ SEO.xlsx` is a separate and more authoritative **relevance decision source**. Its keyword-cell fill encodes the owners' choices: green (`FF6AA84F`) = currently active/eligible; gray (`FF999999`) = permanently out of scope; orange (`FFFF9900`) = planned future offering; yellow (`FFFFFF00`) = comparison/alternative opportunity. Preserve the original workbook and row coordinates when extracting these decisions. The source has a data row in row 1, headers in row 2, and around 5,091 rows below the headers; some keyword cells are white or special-purpose rows and need a decision. Initial scan counted about 3,422 green, 1,587 gray, 15 orange, 62 yellow, and 3 white keyword cells, plus summary/blank-style cells. These are formatting-derived counts, not validated service totals. Some green search phrases concern other places or ambiguous products; apply a second relevance review rather than automatically publishing them. Do not overwrite owner decisions during a Keyword Tool refresh.
- The newly supplied `amormedspa-seo-blueprint(1).xlsx` has three tabs: 27 proposed core/focus pages, 295 Washington County city/neighborhood pages, and 93 proposed guides (excluding summary rows). The city tab appears to multiply roughly 23 service themes by 13 target areas; it should be a **research list, not a launch sitemap**. At least 13 chemical-peel city rows point to Hydrafacial as their parent. Some generated copy makes unverified claims such as board certification or being the preferred provider. The workbook uses fixed 35% core/city and 25% blog CTR assumptions, with projected traffic and conversions; these are scenarios, not observed performance. Its “Published” labels do not establish live status. Review source, location, season and timestamp for each volume before treating it as Washington County demand. Preserve its tab names, exact source rows and the user's selection tags while converting suggestions to reviewed page proposals.
- The additional `0-amormedspa-website-master.xlsx` has **185 core page, 42 blog and 182 city page proposals** excluding each tab's summary row. Its fourth tab, `APIS`, was intentionally excluded from this content audit because it may contain credentials. The core proposals include 155 “Service Spoke” rows, 24 general-information rows, five category hubs and one root hub. Treat these as candidate intentions; the root `/med-spa/` could be a useful hub, while the 155 service spokes require catalog validation and consolidation. The blog tab proposes comparison and FAQ topics that may inform unique articles, but its medical copy needs fact and clinical review. The city tab repeats location/service variants, including nonsensical “Utah, Utah” phrasing and 13 references to CoolSculpting; it is a geographic keyword idea list, not a site-navigation or auto-publish list. Its “Published (Green)” and “Published (Yellow)” labels are planning labels, not verified site status. U.S. volume and “local” volume are separate measures; its fixed CTR and conversion projections are assumptions. Do not transfer asserted badges such as “Medical Director Supervised” or named devices into the live site without verification.
- **Cross-workbook reconciliation:** 26 of the 27 distinct core keyword targets from the earlier Amor workbook reappear in this master, but only two proposed core URLs match exactly. Blog proposals overlap on 15 keywords and four proposed URLs; city proposals overlap on 135 keywords and 12 URLs. These counts compare normalized phrase or exact URL strings, exclude summary cells and are not evidence that a page exists. Match and review by **intent and service reality**, then choose one canonical URL; do not import both competing slug lists. Preserve workbook filename, tab, row number, owner-coded status, candidate URL and decision notes as provenance.
- Orange keywords may have a genuinely useful informational page with an explicit future status, but no live bookable service claim. Yellow keywords may lead to a balanced alternative/comparison page or a section on the real service page. Reserve HTTP 301 redirects for replaced URLs with genuinely matching destination intent; they are not a substitute for a comparison.
- Crawl both live domains for exact URLs, canonicals, media, meta, headings, indexability and backlinks. Extract source content for editorial review and rewrite or consolidate as necessary; do not blindly republish old claims or expired offers. No 301 deployment until destination pages exist and are QA-checked.
- The inherited theme folder `vogify` and its documentation are not present in the current working files. Inspect license, update path, templates, widget areas, CSS/JS, WooCommerce compatibility and child-theme suitability before making a `love-med-spa` theme. Avoid editing the vendor original in place.
- WordPress admin had an expired session during this draft; no live WP page, theme or Elementor template changes have been made.

## 7. Search and quality gates

- For health-related topics, show real provider credentials, clinical review/date, treatment limitations, consent-aware media, accurate pricing and contact/location details. Avoid unsupported guarantees and unverified home-treatment claims.
- Use one primary H1 for each page, logical headings below it, descriptive titles/meta, useful internal links, clean canonicals, a single indexable destination per intent, accessible media and a genuine on-site booking CTA.
- Use schema only for facts visible on the page and types actually applicable (for example LocalBusiness for the physical practice, Product/Offer for eligible retail, BreadcrumbList, Article where appropriate). Avoid duplicate/conflicting JSON-LD from Yoast, WooCommerce, theme and addons. Do not promise FAQ rich results or review stars from self-hosted Google review excerpts.
- Google does not promise placement in AI Overviews through special AI/AEO schema; prioritize original useful text that answers the visitor's question. Track Search Console, Google Business Profile, rankings, conversions and page-level engagement after launch. Ranking #1 cannot be guaranteed.

## 8. Review decisions before implementation

1. Confirm launch address, phone, and whether training, piercings and mobile injectables/concierge are active offerings under Love Med Spa. For Botox parties and other events, confirm format/venue, responsible organizer, provider, registration method and any clinical eligibility/clearance.
2. Supply an archive of `/wp-content/themes/vogify/` and `online-documenation.text`, or a restricted temporary SFTP account through a secure credential flow. Do not paste passwords in chat. Confirm theme license permits a child/derivative and whether its existing demos should be reused.
3. Provide a Square service export, Zenoti service prices/provider assignments, current products intended for public sale, active piercing types and training catalog/course availability, approved gold color/logo, and the clinical approver for medical page copy. Confirm exact Love Skin Care app program rules, product discounts, virtual consultation workflow and who can review private progress photos.
4. Agree the homepage offer rotation and active dates from actual promotions before any example offer is published. The suggested “Botox Lip Filler $50 OFF” is illustrative only, and Botox and lip filler must be described accurately as distinct treatments.

### Reference guidance

- Elementor Theme Builder and global widgets: https://elementor.com/help/the-elementor-theme-builder/ and https://elementor.com/help/global-widget-pro/
- Google doorway and keyword stuffing policy: https://developers.google.com/search/docs/essentials/spam-policies
- Google helpful content and AI features: https://developers.google.com/search/docs/fundamentals/creating-helpful-content and https://developers.google.com/search/docs/appearance/ai-features
- Google generative AI search guidance and automated-query policy: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide and https://developers.google.com/search/docs/essentials/spam-policies
- Google structured data: https://developers.google.com/search/docs/appearance/structured-data/local-business and https://developers.google.com/search/docs/appearance/structured-data/product