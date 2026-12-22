# Create Local Site Review

[Open the review](https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/review.html) · [Photo inventory](https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/photo-list.html) · [Example SEO view](https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/review.html?mode=seo&page=/injectables/neurotoxins/botox/)

Clients open the link in a browser. The review page loads the same site's HTML, scripts and styles in a frame. The visitor-facing site loads no review code. No client account, software installation, repository permissions or API key is required.

## Reviewing a site

1. Pick a page by name or keyword, or choose Browse and use the site's own navigation. Switch between desktop, tablet and phone widths.
2. Click a target in Comment mode, or drag across a group in Circle mode. A saved note includes the page, selection, screen dimensions, design details and a visual capture when available. Choose how broadly the request should apply.
3. Choose Record walkthrough in Chrome and share this tab. Allow the microphone, then hover, scroll, click or circle an area. The recorder saves up to three minutes with a timeline and a representative capture when available. Voice only saves microphone audio with the same navigation cues. Browser permissions are required. No one watches or listens live.
4. In Photos, select an existing image or numbered request. Drop up to three approved images and compare options against the original. Leave the description empty if the agency should write it. Use Original to keep options without picking one. Save feedback to keep the selection on this device.
5. Choose Done and then Yes, send to submit unsent drafts together. No keeps the draft. Edit lets you change it. Wait for the receipt. Sending again after a network interruption resumes the upload. Use Help for an optional local backup.

The same browser profile keeps a local copy of each draft and receipt in IndexedDB. Clearing its data or closing a private window can erase unsent feedback. Earlier voice-only notes retain their original audio. A missing visual cannot be recovered after recording. A shared link opens the preview and carries no review data. Never include identifying patient details, private photos, credentials or appointment data. Use synthetic form values.

## Search review

SEO labels actual H1 through H6 headings in document order. Click a row to reveal a section, including a hidden slide. The keyword plan is sourced from src/page-intent.csv. Phrase checks use normalized literal matches. They can miss equally clear wording. The section checks look for structural signals such as media, supporting text, actions and FAQ elements. Review quality, expertise, accuracy, search intent, permissions, local ranking and final approval separately. Keep the public development preview excluded from indexing.

## Agency setup

Place review.html and the review directory beside the site's index.html. The client configuration is in review/project.js, the photo register in src/media-index.json and the comparison signatures in review/fingerprints.js. The integration expects a trusted same-origin preview and the current template conventions for slide, panel and media targeting. Adapt those selectors and the asset paths for other templates. Use the client's own routes, service terms, brand and location. Never put private data or credentials in the files.

For this site run the regular page audit and inventory first. Then run `python3 src/prepare-review.py SITE_REVISION` from the preview directory, substituting the reviewed content revision. This checks routes and placement IDs, indexes the images and refreshes review asset versions. It uses the existing site build dependencies, NumPy and Pillow.

### Giving someone three suggestions

Use Review Photo in photo-list.html to get a link for a placement. The link opens the correct page and uses the existing media navigation to reveal the image. An example is `review.html?mode=photo&spot=AM-014`.

For optional preloaded choices, add up to three approved, publicly distributable assets to review/choices/ and map their basenames and accurate descriptions in review/choices.js. An example configuration follows.

```js
window.ReviewChoices = {
  'AM-014': [
    {file:'example-a.webp', alt:'Replace with an accurate description of the first photo'},
    {file:'example-b.webp', alt:'Replace with an accurate description of the second photo'},
    {file:'example-c.webp', alt:'Replace with an accurate description of the third photo'}
  ]
};
```

This example is unconfigured. Do not commit unlicensed stock, raw uploads, pending approvals or clinical images. Run the preparation command again before deployment. A reviewer can also add local options directly. Files are processed locally into WebP on supported browsers, with a descriptive filename and an image identifier. The checker compares source file hashes, color and edge signatures including horizontal reflections. Inspect crops, rotations, similar frames, resolution and reuse manually. The review tool never replaces an original on the server.

### Delivery and access

The public page sends approved notes and attachments to the dedicated Amor receiver over HTTPS. Only that service issues receipts. It checks attachment sizes and hashes before completing a review. The receiver keeps note metadata in the project database and files in private object storage. The project owner can review submissions in the private inbox. The owner’s ChatGPT connection can retrieve submitted feedback and media on request. New feedback does not start a chat or publish a site change. Google Drive is not the storage provider for this build.

Keep credentials and originals off GitHub. Use separate trusted origins, storage and authorized users for different clients. Do not point another project at the Amor receiver. Keep public page and production changes separate from this review tool.

### Owner approval and status

Open the private [review inbox](https://create-local-review-studio.amor-7467.chatgpt.site/inbox) using the owner account. Listen to the whole recording and check all notes on a receipt before approving the batch. The selected element can be just one stop in a larger walkthrough. A new edit to a previously sent note is a separate request. Approval applies to that receipt in this development preview only.

Reviewers can return to Sent or use their private tracking link. The link carries a random receipt key in its fragment. It shows a brief progress summary, expected timing if available and a verified preview link. Keep keys, recordings, personal data and raw reviewer instructions out of the repository. The owner can put work on hold. An interrupted run needs review before it can be queued again. Confirm the current approval and check for partial changes before retrying. The preview being ready is separate from production publication.
