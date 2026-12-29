// Enhance the deals hub only. Coupon terms, expiration dates, sources and
// filtering attributes are maintained by the original local offer template.
const scenes = [
  ['ketchikan-harbor-fishing-fleet', 'The Ketchikan fishing fleet in the harbor'],
  ['ketchikan-harbor-floatplane', 'Floatplane passing the waterfront below the Ketchikan hills'],
  ['colorful-creek-street-boardwalk-ketchikan', 'Colorful storefronts on the Creek Street boardwalk'],
  ['downtown-ketchikan-cruise-berths-aerial', 'The port of Ketchikan seen from above'],
  ['ketchikan-cruise-port-shoreline', 'Ketchikan shoreline along the Inside Passage']
];
const icon = path => `<svg width="21" height="21" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
const boat = icon('M3 12l9-3 9 3-3 7H6zM6 11V5h12v6M12 5V2m-9 20h18');
const shop = icon('M3 10l2-7h14l2 7M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 13v8h14v-8m-9 8v-5h4v5');
module.exports = function dealsHome(html, rel) {
  if (rel !== 'deals/index.html' || html.includes('id="dh-charters"')) return html;
  const specials = `<section class="sv-block max" id="charter-offers">
    <span class="kicker">Svenson Sportfishing · Booking preview</span>
    <h2>Private charter specials</h2>
    <p>Choose your group size to compare fares from Clover Pass Marina. Each offer applies once to the whole party on a single fishing day. Your estimate excludes tax and fishing licenses.</p>
    <div id="dh-charters" class="dh-grid"></div>
    <div id="dh-notice" role="status"><p>Checking charter offers…</p></div>
    <noscript><a href="/fishing-charters/">Compare private charters</a> or call <a href="tel:+19076177465">(907) 617-7465</a> for current offers.</noscript>
  </section>`;
  return html
    .replace('Dealiciously Local', 'Ketchikan trip planning')
    .replace(/<a href="#local-offers" class="btn orange">[\s\S]*?<\/a>/,
      `<div class="sv-pair dh-hero"><a class="sv-choice" href="#charter-offers">${boat}Charter specials</a><a class="sv-choice" href="#local-offers">${shop}Local offers</a></div>`)
    .replace(/<section [^>]*id="charter-offers"[^>]*>[\s\S]*?<\/section>/, specials)
    .replace(/<section id="local-offers"[\s\S]*?<\/section>/, section => {
      let i = 0;
      return section.replace('<h2>Local offers</h2>', '<h2>Local offers in Ketchikan</h2>')
        .replace(/<article class="sv-benefit"[^>]*>[\s\S]*?<\/article>/g, card => {
          const [file,alt] = scenes[i++ % scenes.length];
          return card.replace('<div class="sv-stamp">', `<img class="dh-place" src="/assets/field/${file}.webp" alt="${alt}" loading="lazy" decoding="async" width="640" height="360"><div class="sv-stamp">`)
            .replace(/<div>(<a [^>]*>[\s\S]*?<\/a>)(<a [^>]*>[\s\S]*?<\/a>)<\/div>/, (_,source,listing) =>
              `<div class="sv-pair sv-compact">${listing}${source}</div>`.replaceAll('class="text-link"', 'class="sv-choice"').replace(/<svg[\s\S]*?<\/svg>/g,''));
        });
    })
    .replace('</head>', '<link rel="stylesheet" href="/deals-home.css?v=1"><script defer src="/deals-home.js?v=1"></script></head>');
};
