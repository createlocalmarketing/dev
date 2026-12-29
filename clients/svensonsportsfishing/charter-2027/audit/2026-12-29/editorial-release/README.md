# Svenson Sportfishing preview review · December 29, 2026

The visitor site has 238 content pages. Five account, booking and staff screens and 86 redirects are tracked separately. The preview still excludes indexing. These checks do not predict search rankings or authorize a production release.

## Release comparison

The baseline for this comparison is the compiled preview at c826c752. Rebuilding that version yielded 181 flags on the visitor pages. The earlier saved review counted 182. The page register uses the rebuilt baseline consistently. The source for this release is 0ffedc25.

| Check | Baseline | Release |
| --- | ---: | ---: |
| Flags on the 38-check review of 238 pages | 181 | 8 |
| Pages below the applicable content threshold | 81 | 0 |
| Pages missing a question or visible FAQ signal | 71 | 0 |
| Pages with fewer than three referring pages | 17 | 0 |
| Additional occurrences of repeated text blocks | 1,421 | 0 |
| Main photo placements / distinct file hashes | 1,107 / 42 | 43 / 43 |
| Industry review flags | 60 | 77 |

The eight remaining items are seven blog posts credited to the organization and one missing captain credential number. Confirm individual authorship and the credential with the operator. A human name or number requires evidence.

The industry review now flags 55 profiles for a missing provider photograph. Earlier checks counted generic area pictures toward this requirement. A provider-specific photo with permission is preferable. Thirty pages have main photography and 208 use text, links or other features. Each route has unique typographic sharing art. Seven shop or restaurant listings still need authoritative opening hours. A phone or order window is labeled separately. The remaining 15 industry flags concern offers, the festival schedule, shipping estimates, sizing charts, related directory links and alternate-trip links. Review the actual terms and destinations before closing them. An offer may have no stated end date. Do not invent one.

## How to read the evidence

- [Page register](page-register.csv) compares the two builds by route. [Media register](media-register.csv) records photos and social images with SHA-256 hashes. The builder stops on identical source images, repeated social art or repeated substantial editorial blocks.
- The static text scan compared 2,613 main paragraphs, list items and quotations containing at least six words after whitespace and case normalization. It measures exact copies. Shared site navigation, company marks, control labels, addresses, necessary repeated facts and video footage are separate from this measure. Responsive derivatives and dialog enlargements represent the same photo placement.
- [Browser checks](browser-summary.json) cover 390 and 1,440 pixel layouts. Final results include a second visit to the seven pages changed after the full sweep. Every row was matched to its compiled HTML hash. Automated checks found no viewport overflow, script errors, broken images, missing alt attributes, repeated visible editorial images, measured labels under 12px or link targets under 24px on the tested views. Hidden states, user-specific data and all possible device settings are outside that scan.
- The local interaction checks included merchandise changes, calendar links, gallery controls, saving an itinerary and playback of the two new silent videos. The booking tests covered express, guided and embedded entry. A 17-year-old purchaser was blocked, an 18-year-old accepted, and the under-16 flow remained limited to additional guests. All data were simulated.
- [Search sample](market-coverage.csv) and [observations](market-evidence.csv) relate 2,364 previously collected results to the pages. The sample includes direct or contextual evidence for 233 queries. Five rely on neighboring topics. Of 51 historical mappings, 39 have conflicting measurements. See [method](market-method.json) before using the figures. The Quality SERP run checks rules offline. It supplies no live visibility measurements.
- [Page review](page-review-summary.md) includes 20 purpose checks for supporting FAQs on pages with another primary purpose. All 58 marked answers occur in the page copy. FAQ eligibility needs separate review. The two collection pages flagged for article schema are indexes. Review the page type before making any markup change.
- [Marketing ledger](marketing-summary.md) tracks a much broader set of 3,346 criteria. Of these, 69 have recorded completion evidence, 1,884 are unmeasured, 1,312 need access, 77 are excluded and four are marked missing. Criteria include business operations and channels beyond the website. The counts from different audits overlap and should not be summed.

The gzip files retain the detailed page, industry, search-feature and marketing checks. These records stay in the project repository outside the published site.
