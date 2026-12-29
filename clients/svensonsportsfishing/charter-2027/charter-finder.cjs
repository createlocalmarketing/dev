// Render the trip selector at build time. All four trips and links also work
// before the duration filter is initialized.
const {photos}=require('./shore-guides.json');
const trips = [
  {
    slug:'gilligan-salmon-tour', name:'Gilligan’s Three‑Hour Tour',
    species:'salmon', hours:[3], initial:3, photo:'boat-salmon',
    alt:'A charter boat making a turn along a forested shoreline',
    copy:'Short port call? Use express checkout for a salmon troll from Clover Pass. Allow time for the ride back to your ship.'
  },
  {
    slug:'ketchikan-salmon-fishing', name:'Salmon fishing',
    species:'salmon', hours:[4,6,8,10], initial:4, photo:'guest-catch',
    alt:'An angler holding a salmon on the stern at sunset',
    copy:'Watch the rod tips as you troll past wooded islands. A longer trip gives the captain time to try another stretch of shoreline.'
  },
  {
    slug:'ketchikan-halibut-fishing', name:'Halibut fishing',
    species:'halibut', hours:[4,6,8,10], initial:4, photo:'trip-captain',
    alt:'An angler holding a Pacific halibut beside the boat',
    copy:'Lower a baited hook until you feel the bottom. Keep the line tight and watch for the steady pull of a halibut.'
  },
  {
    slug:'salmon-halibut-combo-charter', name:'Salmon &amp; halibut',
    species:'combo', hours:[6,8,10], initial:8, photo:'trip-gear',
    alt:'A charter group with salmon and halibut at the Clover Pass weigh station',
    copy:'Troll for salmon and drop bait for halibut. Six hours is the minimum. We recommend eight so you have time to change grounds.'
  }
];
const calendar='<svg class="sv-story-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7.5 3v4m9-4v4M3 10h18M8 15l2.5 2.5L16 13"/></svg>';
function renderTrip(t,rel){
  const express=t.initial===3;
  const times=express?'3 hours · $250 per angler':t.hours.slice(0,-1).join(', ')+' or 10 hours';
  const current=rel===t.slug+'/index.html';
  const detail='/'+t.slug+'/'+(current?'#charter-details':'');
  const plan='/book.html?species='+t.species+'&amp;length='+t.initial+(express?'&amp;mode=express':'')+
    (rel==='cruise-ship-fishing/index.html'?'&amp;cruise=1':'');
  const label='Book now';
  return `<article class="sv-fit-card" data-times="${t.hours.join(' ')}">
    <img width="${photos[t.photo].width}" height="${photos[t.photo].height}" loading="lazy" decoding="async" src="/assets/${t.photo}.webp" alt="${t.alt}">
    <div class="sv-fit-copy">
      <span class="kicker">${times}</span>
      <h3>${t.name}</h3>
      <p>${t.copy}</p>
      <div class="sv-pair sv-compact">
        <a href="${detail}" class="sv-choice" aria-label="Trip details · ${t.name}">Trip details</a>
        <a href="${plan}" class="sv-choice" data-fit-book data-default-hours="${t.initial}" aria-label="${label} · ${t.name} · ${t.initial} hours">
          ${calendar}<span class="sv-book-label"><b>${label}</b></span>
        </a>
      </div>
    </div>
  </article>`;
}
module.exports=function charterFinder(html,rel){
  if(!html.includes('id="trip-fit"'))return html;
  const section=/<section class="max section choose-trip" id="trip-fit">[\s\S]*?<\/section>/;
  if(!section.test(html))throw Error('Unknown charter selector on '+rel);
  if(trips.some(t=>rel===t.slug+'/index.html')){
    html=html.replace('<section class="max decision">','<section class="max decision" id="charter-details">');
    if(!html.includes('id="charter-details"'))throw Error('Missing charter summary on '+rel);
  }
  const buttons=[0,3,4,6,8,10].map(h=>`<button type="button" aria-controls="fit-cards" data-duration="${h}" aria-pressed="${!h}">${h?h+' hr':'All trips'}</button>`).join('');
  return html.replace(section,`<section id="trip-fit" class="max section sv-fits" aria-labelledby="fit-title">
    <div class="sv-fit-intro">
      <div><span class="kicker">Which charter fits?</span>
      <h2 id="fit-title">Make the most of your time</h2>
      <p>Choose your time on the water. Allow extra time for travel and boarding.</p></div>
      <div class="hour-tabs" role="group" aria-label="Filter by hours on the water">${buttons}</div>
    </div>
    <div class="sv-fit-grid" id="fit-cards" data-count="4">${trips.map(t=>renderTrip(t,rel)).join('')}</div>
    <span class="sv-fit-status" role="status"></span>
  </section>`);
};
