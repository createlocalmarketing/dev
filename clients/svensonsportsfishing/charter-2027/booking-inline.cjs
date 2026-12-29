'use strict';

// Reuse the site's planner and inventory. The seven charter pages differ only in the
// trip they start with. Guests can still edit their selection during the trip step.
const presets = {
  'ketchikan-fishing-charters': ['privacy=private', 'Private charters from Clover Pass', 'Start with your group size. Compare salmon, halibut and combination trips before you choose a departure.'],
  'ketchikan-salmon-fishing': ['species=salmon', 'Salmon trolling', 'Start with a four-hour salmon trip. Choose a shorter troll or a longer day when you pick your trip.'],
  'ketchikan-halibut-fishing': ['species=halibut', 'Halibut fishing', 'See how much a private halibut trip costs for your group, then choose your day and departure.'],
  'salmon-halibut-combo-charter': ['species=combo&length=8', 'Salmon and halibut', 'Allow at least six hours to fish both ways. We suggest eight so you have time to change grounds.'],
  'all-day-fishing-charters': ['length=8', 'Full-day charters', 'Compare eight and ten hours on the water. Both are single-day outings that leave from Clover Pass.'],
  'cruise-ship-fishing': ['cruise=1', 'Cruise pickup', 'Choose your Ketchikan date and ship to see which departures from Clover Pass Marina fit your time ashore.'],
  'gilligan-salmon-tour': ['species=salmon&length=3', 'Gilligan’s Three-Hour Tour', 'The three-hour salmon trip starts at $250 per angler before tax. Count everyone coming aboard.']
};

function shortTourLinks() {
  const rows = [
    ['/ketchikan-fishing-charters/', 'Compare charters', 'M4 5h2m4 0h10M4 12h2m4 0h10M4 19h2m4 0h10'],
    ['/rates/', 'Private boat rates', 'M2 12 12 2h9v9L11 21ZM16 7h.5'],
    ['/cruise-ship-fishing/', 'Cruise pickup', 'M5 17l-3-6 10-3 10 3-3 6M6 9V5h12v4M12 5V2m0 6v7M2 20q2-3 5 0 2 2 5-1 3 3 5 1 3-3 5 0'],
    ['/fishing-license/', 'Licenses &amp; stamps', 'M6 5H3v16h18V5h-3M8 3h8v4H8zM7 12h10M7 16h7']
  ];
  const icon=(d,cls='')=>'<svg viewBox="0 0 24 24" class="ic '+cls+'" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
  return '<div class="max quicklinks">'+rows.map(([url,label,d])=>'<a href="'+url+'">'+icon(d)+label+icon('m9 5 7 7-7 7','right')+'</a>').join('')+'</div>';
}

module.exports = function inlineBooking(html, rel) {
  const key=rel.replace(/\/index\.html$/,'');
  if(!Object.hasOwn(presets,key)) return html;
  const [query,label,description]=presets[key];
  const params=query.replaceAll('&','&amp;');
  const block=/<section class="max decision"(?: id="charter-details")?>[\s\S]*?<\/section>/;
  if(!block.test(html)) throw Error('Expected a charter decision section on '+rel);
  const shortcuts=html.match(/<div class="max quicklinks">[\s\S]*?<\/div>/)?.[0];
  const jump=html.match(/<div class="wf-jump max">[\s\S]*?<\/div>/)?.[0]||'';
  const planner=`<section class="max sv-book" id="booking-easy" aria-labelledby="sv-book-heading">
    <div class="sv-book-intro" id="charter-details">
      <div><span class="kicker">${label}</span><h2 id="sv-book-heading">Booking Is Easy</h2><p>${description}</p></div>
      <a class="sv-book-open" href="/book.html?${params}">Open full planner</a>
    </div>
    <div data-inline-planner="${params}">
      <div class="sv-book-app" hidden>
        <div class="topline"><span class="preview">Booking preview</span><span>Use fictional guest details. No live bookings or payments.</span><a id="switch" href="/book.html?${params}&amp;mode=express">Express checkout</a></div>
        <nav id="progress" aria-label="Booking steps"></nav>
        <div class="layout">
          <div id="planner" tabindex="-1" aria-label="Charter choices"></div>
          <aside id="summary" aria-label="Your charter estimate"></aside>
        </div>
        <div role="status" class="sr" id="announce"></div>
      </div>
      <p class="sv-book-alt">Choose your group, date, trip and time to preview checkout. <a href="/book.html?${params}">Open the charter planner</a></p>
    </div>
  </section>`;
  if(shortcuts)html=html.replace(shortcuts,'');
  if(jump)html=html.replace(jump,'');
  html=html.replace(block,()=> (shortcuts||shortTourLinks())+planner+jump);
  // The first slide and the shortcut row lead directly to this trip. Keep
  // explicit express links and links to different trips on their original paths.
  html=html.replace(/<section class="(?:band|hero)">[\s\S]*?<\/section>/,banner=>
    banner.replace('href="../book.html?'+query+'"','href="#booking-easy"'));
  // angler.js must see #planner first so signed-in previews use the guest service.
  return html.replace('</head>',
    '<link rel="preload" href="/book.css?v=8" as="style"><link rel="stylesheet" href="/booking-inline.css?v=1">'+
    '<script defer src="/booking-inline.js?v=2"></script><script defer src="/book.js?v=14"></script></head>');
};
