'use strict'

// Apply to each HTML route before publishing the static site. A direct visit
// to a receipt is preparation information, never evidence of a submission.
module.exports = function transformFlows(html) {
  html = html.replace(/data-guide-mode=["']preview["']/gi, 'data-guide-mode="server"')
  if (!/id=["']consult-receipt["']/.test(html)) return html
  return html
    .replace(/<div class="cr-notice">[\s\S]*?<\/div>/,
      '<div class="cr-notice">Please wait for the studio to confirm your appointment before you visit.</div>')
    .replace(/<h1>Success! Thank You for Your ([^<]+)<\/h1>\s*<p>[^<]*<\/p>/,
      '<h1>$1</h1><p>The studio reviews your preferred time and contacts you to discuss availability.</p>')
    .replace('Preferred time pending confirmation', 'St. George, UT · Mountain Time')
}
