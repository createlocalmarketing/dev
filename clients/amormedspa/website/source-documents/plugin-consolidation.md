# Love Med Spa plugin consolidation and build tracker

## Intended steady-state plugin set

| Group | Plugins | Count |
|---|---|---:|
| Core | Elementor; Elementor Pro; WooCommerce; Advanced Custom Fields Pro; Yoast SEO; WPForms Elite | 6 |
| First-party | Quality MCP/SFTP; Quality Elementor Addons; Quality SEO Images; Quality Med Spa Plugins | 4 |
| **Target total** |  | **10** |

Recreate the Zenoti, Square, and RepeatMD features Amor/Love Med Spa actually uses inside Quality Med Spa Plugins; they are not separate target plugins. Preserve their current services until feature parity, data handling, booking/payment flows, and migration are tested.

## Current WordPress plugin inventory observed

24 active plugins were visible in the supplied wp-admin inventory. The six core plugins appear present in the active list, but WPForms displays only as “WPForms”; its Elite license tier still needs verification. The 18 additional plugins are:

- Contact Form 7
- DesignThemes Store Locator
- ElementsKit Lite and ElementsKit Pro
- Enable Abilities for MCP
- FOX Currency Switcher Professional for WooCommerce
- GTranslate
- MCP Adapter
- One Click Demo Import
- Premium Addons for Elementor and Premium Addons PRO
- TI WooCommerce Wishlist
- Vogify Plus, Vogify Pro, and Vogify Shop
- WeDesignTech Elementor Addon
- YITH WooCommerce Gift Cards
- YITH WooCommerce Quick View

Zenoti, Square, and RepeatMD were not in that 24-plugin active list. Their used features are a separate Quality Med Spa Plugins workstream.

## Owner-approved consolidation map

This scope was already decided by Mary. It is not an open architecture question. Recreate the used functionality with first-party code and original branding; keep the current plugins active until the relevant staging parity gates pass.

| Current plugin / system | Destination |
|---|---|
| Contact Form 7 | Replace with WPForms Elite (core). Verify the active WPForms license tier and migrate/test forms before deactivation. |
| MCP Adapter | Quality MCP/SFTP |
| Enable Abilities for MCP; DesignThemes Store Locator | Quality Elementor Addons |
| ElementsKit Lite; ElementsKit Pro | Quality Elementor Addons |
| FOX Currency Switcher Professional for WooCommerce | Quality Elementor Addons |
| GTranslate | Quality Elementor Addons |
| One Click Demo Import | Quality Elementor Addons scope per owner's consolidation direction; preserve a safe staging/demo import path and test before removing the current plugin. |
| Premium Addons for Elementor; Premium Addons PRO | Quality Elementor Addons |
| TI WooCommerce Wishlist | Quality Elementor Addons |
| Vogify Plus; Vogify Pro; Vogify Shop | Quality Elementor Addons |
| WeDesignTech Elementor Addon | Quality Elementor Addons |
| YITH WooCommerce Gift Cards; YITH WooCommerce Quick View | Quality Elementor Addons |
| Used Zenoti, Square, and RepeatMD features | Quality Med Spa Plugins |

Quality Elementor Addons therefore covers the requested Elementor widgets plus the listed supporting site, store, localization, and demo-import features. Keep its feature inventory separated by capability area so the build does not omit functions just because they are not Elementor widgets.

## Retirement gates

Do not deactivate a plugin solely because a replacement ZIP exists. First check every live/staging page, Elementor template, WooCommerce flow, form, and integration for its widgets, shortcodes, hooks, and stored settings. Move forms from Contact Form 7 to WPForms Elite and test notifications/submissions. Retire MCP Adapter only after the Quality MCP/SFTP integration passes OAuth discovery and authenticated staging tests. Retire each of the other 16 listed add-ons only after its used behaviors are implemented in Quality Elementor Addons and tested on staging. Retire Zenoti/Square/RepeatMD integrations only after their used features are recreated in Quality Med Spa Plugins and the booking, payment, account, and data flows pass migration testing.

## Elementor replacement scope (owner's actual requirement)

Quality Elementor Addons is intended to replace the **used functionality** across ElementsKit Lite, ElementsKit Pro, Premium Addons for Elementor, Premium Addons Pro, Vogify Plus/Pro/Shop, and WeDesignTech Elementor Addon. The intended result is one first-party, performance-focused widget/add-on plugin with original implementation and a complete audited capability inventory. Four widgets are not this scope.

The 0.1.0 archive is a four-widget technical starter only (Hero Carousel, Content Carousel, FAQ Accordion, Testimonials). It is **not** the requested combined library, not a parity release, and not grounds to deactivate any existing plugin. The earlier description overstated what had been built.

Brand requirement: the shipped Quality plugin's UI, widget/category names, slugs, namespaces, text domain, CSS/JS identifiers, frontend output, assets, and documentation must contain no ElementsKit, Premium Addons, Vogify, or WeDesignTech branding or vendor-specific widget identifiers. Implement equivalent needed behavior with original code; do not repackage vendor source, assets, or demo code. Preserve notices or license terms where required for any third-party material actually retained. Target is zero vendor-brand traces in our authored/shipped product surface, with a scan gate before each package.

Coverage gate before parity claims or plugin retirement:

1. Inventory every widget, feature, and dependency actually used in installed plugins and saved Elementor content.
2. Map each used capability to a Quality implementation, an Elementor Pro core widget, an intentionally retired unused feature, or a documented blocker.
3. Rebuild, migrate, and visually/functionally test all affected pages, templates, WooCommerce flows, and forms on staging.
4. Check conditional asset loading, JS/CSS payload, responsive behavior, accessibility, and no-vendor trace scans.
5. Only then call the replacement complete and retire an existing add-on.

The current workspace contains the Vogify package and Vogify plugin bundle, but no ElementsKit or Premium Addons plugin archives. Their complete implementation-level inventory and parity mapping are therefore outstanding; no total widget count is claimed yet. The 24-plugin inventory also includes non-widget features; inventory each feature actually used and implement it in the already-approved destination above.

### Verified widget-source count from supplied Vogify bundle (September 29, 2026)

Static inspection found **61 registered Elementor widget implementations** in the supplied bundle files: 4 in Vogify Plus, 34 in Vogify Pro, and 23 in WeDesignTech Elementor Addon. This is only the verified count in those supplied components; it excludes shared Elementor Pro widgets, non-widget features, and all ElementsKit/Premium Addons widgets. Vogify Shop supplies supporting functionality/dependencies; its supplied ZIP had no separate Elementor widget registrations in the static scan. DesignThemes Store Locator has directory/map components; its used behavior belongs in the approved Quality Elementor Addons scope and needs feature inventory.

The verified Vogify/WeDesignTech widgets span blog/post metadata and navigation, lightbox, side navigation, WooCommerce product listing/search/category/cart, single-product image/gallery/tabs/summary/related/upsell/360-viewer, menu/logo/header, accordion/toggle, carousels, gallery/video, animation, buttons, charts/countdown/events, banners, maps, heading, hotspot, interactive showcase/slider, Mailchimp, popup, progress, specifications, tabs, and testimonial. This category summary is an initial scope map, not a page-by-page parity signoff.

### Public catalog cross-check (not a version-pinned source audit)

- The ElementsKit official widget index currently advertises 117 widgets, while the same page contains older FAQ copy stating 114. Use the supplied installed plugin ZIP/version to settle the exact build-specific inventory.
- Premium Addons' current product page advertises 100+ widgets; an older vendor help page says 90+. Its full version-specific package and exact feature settings are not present locally.
- These vendor totals overlap internally and with Elementor Pro; do not add the advertised numbers to claim a unique build count. The target remains the full requested feature inventory, with original Quality implementation, not a 4-widget starter.

Public catalog references: https://wpmet.com/plugin/elementskit/elements/ ; https://premiumaddons.com/pro/ ; https://premiumaddons.com/docs/premium-addons-and-premium-addons-pro-comparison/

## First-party builds in this review slice

| Plugin | Version | Current contents | Validation status |
|---|---:|---|---|
| Quality Elementor Addons | **0.5.0 package rebuilt and saved October 2** | Thirty-two original editable widgets. Adds Dynamic Title, Featured Image, Author Box, Post Navigation, Social Links, and Site/Post/Product Search Form to the prior 26. The version-pinned audit still records 121 supplied implementation classes; six exact capability candidates raise the static overlap count from 18 to 24. | JavaScript syntax, 32 unique registration/file/class/slug records, delimiter/CSS structure, archive integrity, version consistency, and vendor/LoveSTG trace isolation pass; rebuilt package SHA-256 `54af6e325081e427cd41504de807339468a60d18ef9401ba55fbe8111e0b26e6`. Candidate overlaps are not replacement parity: PHP lint, installed-version packages, saved-page usage scan, control/output/data/style/accessibility mapping, and Elementor staging tests remain outstanding. |
| Quality SEO Images | **0.5.0 package built and saved October 2** | Retains upload/URL/base64 import, descriptive filenames, WebP attempt, metadata, resize limits, exact-file duplicate blocking, decorative/alt handling, dry-run audit, and CSV plan. Adds capability-protected `GET /audit` and `GET /metadata-plan` REST routes so the first-party MCP bridge can retrieve bounded issue summaries (1–100) and structured metadata/review rows (1–500) without changing attachments or files; `/import` remains the only REST write route. | Extracted-package tests passed version, three-route capability enforcement, limit, response-flag, mutation-primitive, delimiter, ZIP-integrity, and isolation contracts; SHA-256 `e64fae42029937828fcf50239be8fe57d4c88bf3c0b6efe4779c0796f9adfd8f`. PHP lint and WordPress authentication/result-parity/runtime tests remain outstanding. No perceptual matching, automatic repair, per-placement Elementor alt override, or destructive existing-file processing. |
| Quality MCP/SFTP | **0.1.6 package built and saved October 3.** Retains exact staging-host binding, separate disabled WordPress/SFTP write switches, scoped OAuth, bounded state, rate limits, Elementor proxy, restricted SFTP, and the Quality SEO Images tools. Adds `qms_service_snapshot` and `qms_product_snapshot` as `wordpress:read`-only tools for Quality Med Spa Plugins 0.6.0, with page 1–5,000 and per-page 1–500 clamps, exact same-origin REST construction, Application Password forwarding, and a 2 MB response ceiling. | `npm run check`, all 4 isolated HTTPS tests, extracted-archive retest, version consistency, ZIP integrity, and isolation pass. Tests prove QMS service/product path/auth/pagination routing, draft/source fixture data, disabled booking/commerce flags, retained QSI behavior, OAuth/PKCE, read-only visibility, bearer enforcement, and WordPress/SFTP write denial. SHA-256 `631f310683908882caf623be563929052ecc843edd661707b1fd2b83c1161f79`. | Not deployed or tested against real WordPress/QMS/QSI/Elementor/Kinsta. Staging REST authentication and result parity, TLS/proxy behavior, capabilities, exact SFTP paths/credentials, and controlled writes remain outstanding. Keep writes off. |
| Quality Med Spa Plugins | **0.6.0 package built and saved October 2** | Retains bounded draft imports, catalog records, public published catalogs, disabled connectors, readiness audit, external HTTPS handoff, and the same-user SHA-bound one-time import gate. Adds administrator-only, read-only service/product catalog snapshots with draft/published status, source IDs, categories, edit links, and all structured fields; responses paginate 1–500 rows, cap at 5,000 records, report totals/truncation, and keep native booking/commerce false. | Extracted-package tests pass version, capability, pagination/record ceilings, no-mutation handler, disabled-runtime, prior import-gate, delimiter, ZIP-integrity, and isolation contracts. SHA-256 `9f4b567f816c75a8241e05805116fb14eef35b2d7e8201eae752182a8f61a509`. PHP/WordPress snapshot authentication, field/totals/audit parity, cache/transient, concurrency, import, and handoff tests remain outstanding. No vendor connection or parity. |
| WPForms Elite provider voice profile | **Versioned bundle 1.0.0 built and saved October 2** | One archive now contains the WPForms import, complete 18-field profile map, staging instructions, SHA-256 manifest, transfer checksums, and runnable validator. Fresh-directory archive validation confirms one form, 27 configured records, 18 mapped required questions, four user-facing steps, two required original-writing samples, disabled notifications, checksum integrity, and foreign staging-trace isolation. ZIP SHA-256 `d1d89c2d139d51cb6c07aa0a688c78c21a2bf88c797df7b98834051aca87b404`. | Static/package evidence only. Confirm the active WPForms tier/add-ons; import and test on staging; verify all mapped entries, privacy/retention, access controls, mobile behavior, and intended notification state; record the new form ID; keep the existing long form until acceptance passes. |

The add-on and image packages are starter builds, not permission to retire the existing plugin set. An original Love Med Spa theme foundation (0.1.0) has now been built and packaged locally; it has not been installed. The previously reachable wp-admin session was labeled Live, which conflicts with the project note that the demo is on staging; no plugin changes were made in that Live session.