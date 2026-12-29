'use strict';
const destination='/photos-videos/#fishing-ketchikan';
const movie='/assets/svenson-ketchikan-fishing-charters.mp4';
const poster='/assets/hero-poster.webp';
const glass='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7.5"/><path d="M16 16l5 5"/></svg>';
const watch=`<a href="${destination}" class="sv-film-link" aria-label="Watch Fishing Ketchikan, 1 minute 20 seconds">
  <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="currentColor"/><path fill="#062e3b" d="M9 6.8v10.4l8-5.2z"/></svg>
  <span>Watch video</span><time datetime="PT1M20S">1:20</time></a>`;
const search=`<a href="#booking-easy" class="btn sv-trip-search">${glass}<span>Check Fishing Trips</span></a>`;
module.exports=function featureFilm(html,rel,origin){
  const gallery=rel==='photos-videos/index.html';
  const home=rel==='index.html';
  if(!home&&!gallery&&rel!=='ketchikan-fishing-charters/index.html')return html;
  const frame=gallery?'frame':'picture';
  const match=new RegExp('(<div class="'+frame+'"><img [^>]+>)(</div>)','g');
  html=html.replace(/<section class="(?:hero|band)"[^>]*>[\s\S]*?<\/section>/,banner=>{
    const images=banner.replace(match,(raw,open,end)=>open+watch+end);
    if(gallery)return images;
    return images.replace(/<a href="#(?:trips|options)" class="btn orange">[\s\S]*?<\/a>/,search);
  });
  if(!html.includes('class="sv-film-link"')||(!gallery&&!html.includes('class="btn sv-trip-search"')))throw Error('Missing film or trip search on '+rel);
  html=html.replace('</head>','<link rel="stylesheet" href="/charter-film.css?v=1"></head>');
  if(!gallery)return html;
  const schema={'@context':'https://schema.org','@type':'VideoObject','@id':origin+destination,name:'Fishing Ketchikan',duration:'PT1M20S',uploadDate:'2026-12-29T09:00:00-09:00',description:'A silent short with boat footage and captioned photographs of salmon trolling, halibut fishing and returning to Clover Pass Marina with Svenson Sportfishing.',thumbnailUrl:origin+poster,contentUrl:origin+movie,inLanguage:'en',publisher:{'@type':'Organization',name:'Svenson Sportfishing'}};
  return html.replace('</body>',`
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
  <dialog class="sv-film-dialog" aria-labelledby="sv-film-title" aria-describedby="sv-film-description">
    <div class="sv-film-head"><div><small>Svenson Sportfishing · 1:20</small><h2 id="sv-film-title">Fishing Ketchikan</h2></div>
      <form method="dialog"><button aria-label="Close video" autofocus><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" stroke="currentColor" stroke-width="2"><path d="M5 5l14 14M19 5L5 19"/></svg></button></form>
    </div>
    <video controls muted playsinline preload="none" width="960" height="540" data-src="${movie}" poster="${poster}" aria-label="Fishing Ketchikan with Svenson Sportfishing"></video>
    <div class="sv-film-foot">
      <div><p id="sv-film-description">From Clover Pass to the fishing grounds and back. A silent film with boat footage and photos from Svenson charters.</p>
      <details><summary>Read the video description</summary>
        <p>A boat leaves a white wake between wooded islands. Cruise ships sit along Ketchikan’s waterfront. Four guests gather by their private boat. Each boat takes up to six guests. Seven can split across two boats.</p>
        <p>A rod bends over the rail as a guest trolls for salmon. A young angler and three friends show their catches. Guests can choose a three-hour troll or a longer trip.</p>
        <p>Off the islands, anglers lower bait for halibut. A guest holds up a halibut and groups pose by the fish rack. A combined trip takes at least six hours. The crew recommends eight.</p>
        <p>An angler holds a salmon at sunset. Guests who want more time can choose multiple days. The film closes with a group photo at Clover Pass Marina.</p>
      </details></div>
      <a class="sv-trip-search" href="/#booking-easy">${glass}Check Fishing Trips</a>
    </div>
  </dialog>
  <script defer src="/charter-film.js?v=1"></script></body>`);
};
