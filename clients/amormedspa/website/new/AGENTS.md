# Amor Med Spa development preview

These rules accumulate. A new request changes only the items it addresses. Preserve the full set of existing sections, working links and interactions.

## Images and page content

- Give every editorial heading, hero, slide, card, provider, local listing, guide and review a matching visual, subtitle, useful description and topic-specific action. Use accurate alt text. Include useful FAQs and keep the image relevant to the specific service, place, product or person.
- Each content image has **one placement across the entire preview**. Include closed panels, carousel slides, video posters and the shared menu in that check. Compare visual content. Renaming, cropping, re-encoding, recoloring, mirroring, taking another frame of the same shot or embedding a previous photo inside a collage cannot make it new. Do not substitute a generic interior, staff photo or headline panel to fill an empty slot.
- Count the masthead, menu, provider carousel and agency credit as shared interface components. The single header logo moves into the sticky bar on scroll. Never duplicate the provider carousel portraits inside page content. Use the same thin gray arched frame for all six portraits and individually adjust the crop so face scale, headroom and eye level match.
- Use the real phone screens for the Amor app, distinct photos for the city guides and business-specific images for all listings. Keep Ink Lovers work in the correct portfolio category. Confirm image rights and releases. No invented testimonials, medical results or fabricated patient portraits.
- Retain both community events in St. George and separate Amor events. Keep verified dates, the five most recent editorial features, service tags, complete story and review links and video placements. Use real footage only when available and approved.
- Treat the homepage as the layout guide for every inside page. Adapt the detail, comparisons, answers, prices, next steps and links to the page's precise intent. Verify business, clinical and pricing facts against their sources. Avoid duplicated copy and generic link labels. Use accurate page-specific metadata and structured data.

- Apply the same card requirements to every guide list item, standalone guide and related download. Maintain src/guide-cards.json as the source for each visual, subtitle, description and topic-specific PDF label. Keep separate photographs for directory cards and online guides. Use a numbered shot request wherever a unique relevant photo is still unavailable. Never infer coverage from another image in the same section.

## Interaction and style

- Maintain one static header template in src/header.html for all pages. Change it once, then use python3 src/header.py --write to refresh every route and the asset versions. Preserve the clickable labels and small circled chevrons. Use the black Amor wordmark over a pink, button-shaped “Med Spa & Aesthetics Studio” label with “in St. George, UT” centered below. Set the label and location as the homepage H1. Each interior page keeps its own H1. Move the original wordmark into the dark sticky bar in pink on scroll.
- Keep hours, address, weather and St. George time in that order. Use “Free Treatment Consultations” above the booking button. Keep the ID-card “DOPL #” lookup in src/footer.html. Use the lock and “Sign In” for visitors, then the user icon and “My Account” only when the site reports an active session. Keep desktop, mobile and footer controls in sync.
- Use the Mary Love page as the banner style reference across the homepage and inside pages. Use one set of fonts, italic subtitles, image dimensions, spacing, button treatments, and shortcut styles. Keep the homepage free of a repeated title above the carousel. Place each menu group action under its cards, right aligned, with the same rollover as other section actions.

- Card actions use pink #F2CECA with dark text, a right outline chevron, and an ink hover with readable white text. Use that same pink for card subtitles and icons on dark backgrounds. Use that exact pink for filled booking actions in both header states and inside pages. Preserve outline secondary actions in button pairs. No brown fills, yellow buttons, thin arrows or gold hover stripes.
- Keep a category icon on every nav item and a down chevron on dropdowns. Use a black sticky bar with light labels, pink icons, one logo, telephone and booking. Keep each main category label and icon as a direct link to the page. Use a separate dropdown button with a thin 1px circle around the chevron. Keep the circle 9–10.5px across on desktop and 12px on mobile, with the full button area available for clicks and taps. Preserve desktop hover previews and let a chevron click keep the preview open. Start each panel at the first group, without a repeated title, X row or hover tooltips. Keep a return to the main menu in the bottom controls on mobile. Verify each of the ten menus at the top, when sticky, by keyboard and on touchscreens, including following links and returning to the parent menu.
- Maintain all ten mega menus in src/menus.html. Reserve consistent columns even on a partial row. Use a uniform photo frame, vertically centered and left-aligned badge, heading and description, and a distinct card action for each destination. Keep the Services tick extending through its ring. Use manufacturer-confirmed ® or ™ for branded products.
- Carry all navigation destinations into the footer. Include contact details, terms, privacy and individually linked Website design, SEO, AEO, local marketing and Create Local Marketing attribution with its icon. Link all cities, neighborhoods and regions directly, plus the pricing, credit and financing guide.
- Run the checks in README.md before pushing. Review unexpected matches and failures at the source. Never publish to production or alter the live WordPress site as a side effect of this preview.

## Photography, links and review
- Use verified, distinct photographs of the actual subject. When a matching photo is missing, use an explicit, numbered PHOTO NEEDED slot with its subject. Mark video gaps as VIDEO NEEDED. No clipart, generic graphics, substitute portraits, unrelated interiors or reusing the same image. Reserve line icons for interface controls. Keep the shot list current.
- All external web links, including the agency credits, open in a new tab with nofollow, noopener and noreferrer. Retain internal page navigation, local anchors, telephone and email actions.
- Address links must use Amor’s verified Google Maps business listing. Keep route origins for travel guides. Preserve the weather icon when updating the live temperature, with Google AI Mode search for CURRENT WEATHER IN ST GEORGE UTAH in a separate tab.
- Use one pink (#F2CECA) for the studio label, the sticky and footer wordmarks, solid booking and card backgrounds, and the icons on dark bars. Use the same arch across the carousel, with each photo positioned separately. No tan or gold button replacements.

- Show the pink Amor wordmark in the footer as well as the single moving header brand. Use pink outline icons for contact and navigation, all seven St. George weekdays, weekends, dated closures, and open or next-opening status in America/Denver.
- Inspect the rendered scale and sharpness on wide and narrow screens. Never enlarge small sources into wide feature photos. Keep faces and treatment details in the frame. Use an explicit shot request when no sharp matching image exists.

- Use black section actions below collections with white labels and a pink chevron. On hover and keyboard focus the full surface turns pink with dark text. Align one section action right and center two together. Retain pink actions inside cards, distinct hero actions and the pink booking treatment.
- No rollover underline on any title, provider name or menu category. Keep keyboard focus visible. Use the same custom microneedle machine and hoop with rounded guitar pick in the navigation and footer. Use actual outline icons on review and story labels.
- Keep related card surfaces white, with a soft thin border, equal corner radii, flush images, matching spacing, aligned buttons and questions below. Frame before and after photos to preserve both views without side gutters.
- Separate consecutive homepage sections with a continuous rule aligned with their content, with balanced spacing on both sides. Both paired guides use the same outer border, rounded corners and full-height image treatment. Keep four distinct procedure photos in the primary treatment menu, in matching frames with no padding, placeholders, or hover tooltips.
- Each banner has a centered pair of equal buttons. The first uses a black outline and turns pink. The second starts pink and turns black. Keep the icon close to its centered label. Keep header booking actions and individual card actions pink. Keep each FAQ and chevron inset to the same edges as the text block in its card on all routes.


## Banners, guides and media review

- Keep one measured grid for all active banners on desktop and mobile. The St. George calendar month selects the first slide, held for 10 seconds. Advance every 6 seconds afterward. Exclude out-of-season specials from the normal rotation. Preserve manual controls, reduced motion and individual slide links.
- Use title case for page, card, menu and section titles, preserving treatment brand spelling. Use sentence case for body copy, reviews and FAQ questions.
- Keep the Med Spa Treatment Guides and Aesthetic Treatment Guides directory, page anchors, prepared handouts and searchable guides in sync. A PDF request requires one Name field, Phone, Email and ZIP Code. Never collect real contact data in this public preview. Serve private originals only through a validated server request after saving the submission.
- Keep photo-list.html current. Show the available photos and videos as well as open requests by shared area, menu, page and section. Preserve exact targets in tabs, closed menus and carousels.

## Interior pages and search intent

- Work from the Create Local Marketing brain, Quality SERP process, Marketing Audit, med spa industry template, site blueprint and current query evidence. Review intent and siblings before choosing a page. Treat candidate paths as research. Preserve one destination per distinct intent and document the redirect whenever one moves.
- The top-level Injectables hub owns Neurotoxins, Dermal Fillers and Biostimulators. Give each brand and treatment area a separate destination under the appropriate family. Cross-link related brands, indications and alternatives without suggesting that every combination is offered. Keep brand names, clinical limitations and labels accurate. Never promote an unconfirmed procedure.
- All interior marketing pages have a stable H1 and five page-specific banners plus a sixth timely feature. Include a direct link to each matching section and an appropriate booking or contact action. For treatments, arrange options, FAQs, pricing and membership terms, tips and relevant reading, reviews and results, and the seasonal feature in that order. Preserve specialized page content and diagrams of the hierarchy in breadcrumbs and structured data. Keep non-treatment sections relevant to the actual visitor task.
- Use only confirmed offers with dates and terms. Keep a relevant consultation, availability or current-offer check in the absence of a specific promotion. Never invent a discount. The home and interior pages share the same controls, timing, button roles, chevrons and motion preferences.
- Treat the query list as research priorities. Live local ranks, approval of medical copy, business terms, releases and production checks need independent evidence. Keep client source documents, raw research, personal information and review-only originals private.
- Update the page intent register, banner map, media inventory and audit on each change. Run the full interior, menu, redirect, guide and responsive browser tests before deployment.

## Section copy and search integrity

- Apply the page’s search intent to every H1 through H6, subtitle, summary, service tag, FAQ, card, link and button. Lead with the patient’s question and answer it with an identifiable service, product, provider or decision. Write the label for the actual destination. Avoid repeating the H1 as the first banner, generic headings and keyword lists.
- Describe the real St. George appointment location, practitioner role, eligibility, cost basis and alternatives where relevant. For nearby cities, identify where the visitor is coming from and where care takes place. Never imply an additional office. Preserve the separate Ink Lovers contact details. Preserve the meaning of review excerpts. Name a reviewer, credential, branded treatment, rating or result only with supporting evidence.
- Keep page titles, descriptions, sharing metadata, the internal search catalog and JSON-LD synchronized. Use only visible, attributable content for sections, questions, people and services. A question about an unconfirmed treatment does not establish availability. Keep preview indexing disabled and require separate evidence for rankings and medical approval.
- After page edits run `python3 src/content.py --write`, then `python3 src/header.py --write`, followed by `python3 src/content.py` and the page, media, topic, scope and browser checks. Check the provider section and brand marks at narrow widths.

## Steps, questions and calls to action

- Give a real sequence a visual, numbered path with named stages, icons, direct step links and a way to read all steps. Keep alternatives in a comparison. Show the full comparison first when the choice depends on seeing the differences.
- Use a relevant studio photo or a numbered request for the specific missing shot. Never pass off product packaging as a procedure or a patient result. Keep appointment questions specific to the stage and the service.
- Give standalone calls to action button surfaces, descriptive labels, outline chevrons and visible keyboard focus. Never leave a comparison action as an underlined text link. Avoid using the site navigation element to arrange action pairs. Check both actions at phone widths and protect the existing banner and card treatments.
- Keep all instructions and links in the underlying HTML. Preserve clinical cautions when filtering options. Keep checklist and FAQ controls local to the current page. Check keyboard, touch, direct links, print and the no-script fallback.

## Menus, section shortcuts and studio routing

- Evaluate parent labels and their order using the archived Washington County reports, verified offerings, user goals and booking intent. Keep St. George query wording separate from city-only metrics. Never add overlapping keyword estimates. Give each menu section a meaningful outline icon, useful title, explanatory subtitle, full cards and a right-aligned section action. Preserve direct parent links, keyboard controls and mobile access.
- Use Contact Us in the utility bar with a speech bubble, independent toggle and a crawlable contact page. Keep direct telephone access in the sticky header. Show a storefront for open status and a clock for local time. Do not repeat the open status inside the contact panel. Do not repeat the utility number in a second visible row. Keep Ink Lovers Studio and Amor destinations, profiles, organization IDs, calls, bookings and map listings distinct until a change is confirmed.
- Use the same outlined, labeled shortcuts with topic-specific icons below every banner. Match in-page pricing links above the banner. Keep the whole outline visible at rest, use pink on hover, and retain keyboard focus. Pagination uses a dot or short active dash on a transparent target. Never paint an oval, halo or pill around that target. Maintain the separate focus indicator for keyboard users.

## Before and after photos, reviews and guides

- Maintain the standalone Reviews & Results menu. Keep the two studios identifiable. Group News & Events together. Route guides through their treatment or product topic.
- Give every category, subcategory and service a dedicated comparison section and a matching shortcut. Record it in src/comparisons.json. Group only relevant cases on parent pages. Never transfer a device, technique, product or treatment label to a case without a source. Identify portfolio views, demonstrations and practice examples separately from documented changes. Use plain buyer language for the action. Record timing, healing stage and number of sessions only when verified.
- Keep a single placement of each original photograph. Link to the source asset in the shared, user-operated viewer. Keep complete views uncropped and retain the source. Supply two specific numbered requests for any missing pair. Never use a generated example or another treatment to fill a gap. Require documented permission before introducing a new patient image.
- Link feedback only to the topics mentioned in that review or story. Run src/check-comparisons.py, review comparison-review.html and check the full inventory after an edit.

## Consultation requests

- Keep in-page “Call About” treatment actions as two-line “Free Treatment Consultations” and “Book Now” controls. Preserve direct phone numbers, quote calls, careers contacts, and links to appointment calendars. Keep training inquiries labeled as training.
- Map each action to the exact topic and studio in src/consultations.json. Use St. George time, remove past dates and times, honor published closures, and show requested dates as preferences until the studio confirms. Never present opening hours as live appointment availability.
- Require separate first and last names, phone, email and ZIP code. Keep the editable callback preference limited to this request. The public preview is a simulation. Never collect, transmit, persist or include personal details in a URL. Keep the sample notice visible in both the dialog and the confirmation.
- Each topic has its own noindex confirmation URL with its preparation steps, studio address, correct FAQ anchor, current offers with applicable terms, and a separate local partner section. Mark partner recommendations separately from promised discounts. Run src/check-consultations.py before publishing.
