# Create Local Site Review

[Open the review](https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/review.html) · [Photo inventory](https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/photo-list.html) · [Example SEO view](https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/review.html?mode=seo&page=/injectables/neurotoxins/botox/)

Clients open the link in a browser. The review page loads the same site's HTML, scripts and styles in a frame. The visitor-facing site loads no review code. No client account, software installation, repository permissions or API key is required.

## Reviewing a site

1. Pick a page by name or keyword, or choose Browse and use the site's own navigation. Switch between desktop, tablet and phone widths.
2. Click a target in Comment mode, or drag across a group in Circle mode. A saved note includes the page, selection, screen dimensions, design details and a visual capture when available. Choose how broadly the request should apply.
3. Use Start voice review to speak while clicking targets on a page. Each click gets a timestamp in a shared recording. Finish before navigating. Microphone permission is optional, and each recording lasts up to three minutes. No live agent sees the cursor or hears the audio.
4. In Photos, select an existing image or numbered request. Drop up to three approved images and compare options against the original. Leave the description empty if the agency should write it. Use Original to keep options without picking one. Save feedback to keep the selection on this device.
5. Finish review downloads a ZIP with Review.html, Changes.txt, media-manifest.json and any available marked captures, audio and WebP files. Return the ZIP privately to the project contact. Copy changes for ChatGPT produces a text-only summary.

Notes use this browser profile's IndexedDB. An export is the backup. Clearing browser data or closing a private session can erase local work. A copied link never includes local photos or feedback. The browser and review link must use the same client site origin. Keep different clients on separate trusted origins for private work. This public demo is for public marketing content only. Never enter identifying patient details, private photos, credentials or appointment data. Use synthetic form values. No automatic submission, analytics on feedback, Drive synchronization, AI listening or site publishing is enabled.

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

### Optional private delivery later

Keep the website on GitHub Pages. A separate agency-controlled receiver can issue expiring links scoped to one project and placement, validate uploads, save them to a restricted project folder and return a receipt. Use approved images and confirmed alt text for a reviewed preview change. Keep any write credentials off the public website. Use a separate approval step before production.
