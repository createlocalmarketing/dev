# Quality Elementor Addons — supplied source inventory

**Inventory date:** October 2, 2026

This is a static, version-pinned inventory of the plugin packages supplied with the Vogify theme bundle. It is evidence for replacement planning, not evidence that every widget is active, used on a saved page, or reproduced by Quality Elementor Addons.

## Package scan

| Supplied package | Header version | Widget implementation classes | PHP files scanned* |
|---|---:|---:|---:|
| DesignThemes Store Locator | 1.0 | 61 | 347 |
| Vogify Plus | 1.0.0 | 4 | 137 |
| Vogify Pro | 1.0.0 | 33 | 302 |
| Vogify Shop | 1.0.0 | 0 | 33 |
| WeDesignTech Elementor Addon | 1.0.0 | 23 | 85 |

**Total implementation classes recorded:** 121

* Bundled third-party vendor directories are excluded from the PHP file count. Class detection includes direct Elementor `Widget_Base` subclasses and the two supplied plugin-specific Elementor base classes; abstract base classes are excluded.

## Current Quality coverage boundary

- Quality Elementor Addons 0.5.0 contains thirty-two original widgets. Six new dynamic/template widgets map to six additional supplied-source candidates, increasing the static candidate-overlap count from 18 to 24. The mappings are leads for detailed comparison, not parity claims.
- Candidate overlaps in the CSV are search leads only. They do not establish control, output, data, style, accessibility, or saved-content parity.
- No exact ElementsKit Lite/Pro or Premium Addons/Pro packages were supplied, so they are not version-pinned in this inventory.
- Saved Elementor documents have not been scanned, so this inventory cannot identify which source widgets are actually used.
- Store Locator account, listing, search, map, submission, and social-login behavior is application functionality, not a simple widget-count target.
- Vogify Shop supplies WooCommerce support behavior but no Elementor widget class in its own package; related WooCommerce widget implementations are in Vogify Pro.

## Next verification sequence

1. Collect the exact installed ElementsKit and Premium Addons packages/versions.
2. Export or scan saved Elementor page/template JSON for actual widget identifiers.
3. Map each used identifier to an original Quality widget, Elementor/Elementor Pro core, intentionally retired unused behavior, or a documented blocker.
4. Compare controls, frontend markup, responsive behavior, accessibility, data dependencies, and migrations on staging.
5. Keep every current add-on active until its used features pass the staging matrix.