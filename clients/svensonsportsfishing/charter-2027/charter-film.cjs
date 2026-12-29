'use strict';
const destination='/photos-videos/#fishing-ketchikan';
const movie='/assets/fishing-ketchikan-svenson-1080p.mp4';
const poster='/assets/fishing-ketchikan-poster.webp';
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
  html=html.replace('</head>','<link rel="stylesheet" href="/charter-film.css?v=2"></head>');
  if(!gallery)return html;
  const schema={'@context':'https://schema.org','@type':'VideoObject','@id':origin+destination,name:'Fishing Ketchikan',duration:'PT1M20S',uploadDate:'2026-12-29T09:00:00-09:00',description:'See the Ketchikan waterfront from above, travel through Clover Passage, and meet Svenson guests on private salmon and halibut fishing trips.',thumbnailUrl:origin+poster,contentUrl:origin+movie,inLanguage:'en',publisher:{'@type':'Organization',name:'Svenson Sportfishing'}};
  return html.replace('</body>',`
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
  <dialog class="sv-film-dialog" aria-labelledby="sv-film-title" aria-describedby="sv-film-description">
    <div class="sv-film-head"><div><small>Svenson Sportfishing · 1:20</small><h2 id="sv-film-title">Fishing Ketchikan</h2></div>
      <form method="dialog"><button aria-label="Close video" autofocus><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" stroke="currentColor" stroke-width="2"><path d="M5 5l14 14M19 5L5 19"/></svg></button></form>
    </div>
    <div class="sv-film-screen"><video controls playsinline preload="none" width="1920" height="1080" data-src="${movie}" poster="${poster}" aria-label="Fishing Ketchikan with Svenson Sportfishing">
      <track kind="captions" srclang="en" label="English" src="/assets/fishing-ketchikan-en.vtt">
    </video><button type="button" class="sv-sound" hidden>Play with sound</button></div>
    <div class="sv-film-foot">
      <div><p id="sv-film-description">Join the crew on a private salmon and halibut fishing trip out of Clover Pass Marina.</p>
      <details><summary>Read the video transcript</summary>
        <p>Funny thing about fishing in Ketchikan. You come all this way for a view like that.</p>
        <p>You and your crew step aboard your own boat at Clover Pass Marina, and the whole way out, you're trying to take it all in. Then the tip of that rod dips, and the view can wait.</p>
        <p>Somebody's about to bring in their very first salmon. And everybody on board's got a little advice.</p>
        <p>Now, for halibut, we slow down and send that bait to the bottom. Feel that little tap? Go ahead. Reel in a little. There’s the weight.</p>
        <p>Want to fish for both? Give us at least six hours. We like eight. Or give yourself another morning out here, just to take it all in.</p>
        <p>Tap Check Fishing Trips, pick your dates, and bring your crew. We'll see you at Svenson Sportfishing.</p>
      </details></div>
      <a class="sv-trip-search" href="/#booking-easy">${glass}Check Fishing Trips</a>
    </div>
  </dialog>
  <script defer src="/charter-film.js?v=2"></script></body>`);
};
