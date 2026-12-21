# Amor AI provider voice profile — WPForms import

## Deliverables

- `amor-ai-voice-profile-short-wpforms.json` — import this file in WordPress.
- `amor-ai-voice-profile-short-field-map.json` — field-to-profile mapping for later entry processing.

## Verified structure

- 18 required questions across four short steps.
- Two free-response writing samples capture natural voice rather than relying only on multiple choice.
- Start, divider, and end page-break records are present; the user-facing flow contains four steps.
- Form title, description, AJAX submit copy, antispam setting, and a completion message are included.
- Email notifications are disabled. Submissions remain WPForms entries unless a later, separately approved integration is configured.
- Both JSON files parse successfully. The import file contains one form and 27 configured records: 18 questions, four HTML instruction blocks, and five page-break records.

## Import

1. In WordPress admin, confirm the active WPForms license/add-ons support the form's fields.
2. Go to **WPForms > Tools > Import**.
3. Select `amor-ai-voice-profile-short-wpforms.json` and import it.
4. Open the newly created form in the builder. Do not overwrite or delete the existing long version during this test.

## Required post-import checks

1. Confirm the form reports 18 questions and four user-facing steps.
2. Preview desktop and mobile; verify page navigation, progress indicator, checkbox limits, required fields, and the completion message.
3. Submit a test entry and confirm every answer is stored under the field IDs listed in the field map.
4. Keep notifications disabled until recipient, privacy, and retention decisions are approved.
5. Confirm who may view/export entries; responses can include credentials, services, preferences, and original writing samples.
6. Record the imported WordPress form ID in the project tracker after the test passes.

## Validation boundary

This package has passed JSON/schema-shape checks only. It has not been imported into the Love Med Spa WordPress installation and does not prove license/add-on availability, runtime compatibility, entry delivery, mobile behavior, or production readiness.