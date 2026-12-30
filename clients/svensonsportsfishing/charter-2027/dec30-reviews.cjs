'use strict';
// Visitor-facing summaries. Never issue Review or AggregateRating structured data.
const snapshot=require('./google-stories.json');
const rows=snapshot.reviews;
const pages={
  '':7,'all-day-fishing-charters':0,blog:21,'boats-and-gear':3,captains:26,contact:4,
  'cruise-ship-fishing':8,deals:15,directory:9,events:5,'fishing-reports':24,
  'gilligan-salmon-tour':10,'inside-ketchikan':30,ketchikan:1,'ketchikan-fishing-charters':13,
  'ketchikan-halibut-fishing':22,'ketchikan-salmon-fishing':28,news:18,'photos-videos':31,
  plan:17,'salmon-halibut-combo-charter':2,'things-to-do':27,'travel-guides':20,'trip-planning':16
};
const home=[19,25,14,12,29,23,6,11,32];
const route=new Map([...Object.entries(pages).map(([k,i])=>[i,k]),...home.map(i=>[i,'reviews'])]);
if(snapshot.date!=='2026-12-30'||snapshot.placeId!=='ChIJ1cV8H-mdDlQRzg3_oCpPTJg'||rows.length!==33||route.size!==33||
   rows[pages['photos-videos']].name!=='Lost Headphones'||new Set(rows.map(v=>v.summary)).size!==33||
   new Set(rows.map(v=>v.link)).size!==33||
   !rows.every((r,i)=>route.has(i)&&r.name&&r.stars===5&&r.age&&r.title&&r.summary&&/^https:\/\/maps\.app\.goo\.gl\/[a-zA-Z0-9]+$/.test(r.link))){
  throw Error('Check Google review assignments, source and date before publishing.');
}
function esc(str){return String(str).replace(/[&"<>]/g,c=>({'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'}[c]))}
const time='<time datetime="2026-12-30">Dec 30, 2026</time>';
const star='<svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.7 15.2 8l7 1-5.1 5 .98 7L12 17.7 5.9 21l1-7-5-5 7-1z"/></svg>';
const arrow='<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
function review(i,pos=0) {
  const r=rows[i];
  const jump=pos?'<a class="sg-more" href="#guest-index">All 33 reviews '+arrow+'</a>':'<a class="sg-more" href="/reviews/#guest-index">All 33 reviews '+arrow+'</a>';
  return '<article class="sg-account" id="guest-story-'+(i+1)+'" aria-labelledby="sg-title-'+i+'"'+(pos>1?' hidden':'')+'>'+
    '<figure><div data-review-visual="'+i+'"></div><figcaption>Illustrative photo</figcaption></figure>'+
    '<div class="sg-copy"><div class="sg-score"><span role="img" aria-label="5 out of 5 stars">'+star.repeat(5)+'</span><span>Google review · Svenson Sportfishing</span></div>'+
    '<h3 id="sg-title-'+i+'">'+esc(r.title)+'</h3><p>'+esc(r.summary)+'</p>'+
    '<div class="sg-by"><strong>'+esc(r.name)+'</strong><span>Review summary · Checked '+time+' · Listed as “'+esc(r.age)+'”</span></div>'+
    '<div class="sg-actions"><a class="sg-source" target="_blank" rel="noopener noreferrer" href="'+esc(r.link)+'">Read on Google'+arrow+'</a>'+jump+'</div></div></article>';
}
function index() {
  return '<section class="sg-index max" id="guest-index" aria-labelledby="guest-list-title"><h2 id="guest-list-title">Find a guest review</h2>'+
    '<p>These 33 summaries cover Svenson fishing trips. Each link opens the guest’s story on the page that features it. Google showed a 5.0 average on '+time+'.</p>'+
    '<nav aria-label="All 33 guest reviews">'+rows.map((r,i)=>{
      const key=route.get(i);
      return '<a href="/'+(key?key+'/':'')+'#wf-reviews"'+(key==='reviews'?' data-sg-show="'+(i+1)+'" aria-controls="guest-story-'+(i+1)+'"':'')+'><span>'+esc(r.name)+'</span>'+arrow+'</a>';
    }).join('')+'</nav></section>';
}
function pager(){
  return '<div class="sg-pager" role="group" aria-label="Browse the nine guest reviews on this page">'+
    '<button type="button" aria-label="Previous guest review" data-sg-step="-1">'+arrow+'</button><span aria-live="polite" aria-atomic="true">1 of 9</span>'+
    '<button type="button" aria-label="Next guest review" data-sg-step="1">'+arrow+'</button></div>';
}
function browse(){
  const panel=document.getElementById('wf-reviews'),items=[...panel.querySelectorAll('.sg-account')];
  const status=panel.querySelector('.sg-pager span');
  let at=0;
  function select(n){
    at=(n+items.length)%items.length;
    items.forEach((el,j)=>{el.hidden=j!==at});
    status.textContent=(at+1)+' of '+items.length;
    status.setAttribute('aria-label',(at+1)+' of '+items.length+' · '+items[at].querySelector('h3').textContent);
  }
  for(const button of panel.querySelectorAll('[data-sg-step]')){
    button.addEventListener('click',()=>select(at+Number(button.dataset.sgStep)));
  }
  for(const link of document.querySelectorAll('[data-sg-show]')){
    link.addEventListener('click',event=>{
      if(event.button||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
      event.preventDefault();
      const target=document.getElementById(link.getAttribute('aria-controls'));
      select(items.indexOf(target));
      document.querySelector('button[aria-controls="wf-reviews"]').click();
      panel.scrollIntoView({block:'start'});
      panel.querySelector('[data-sg-step="1"]').focus({preventScroll:true});
    });
  }
}
const css=String.raw`
#wf-reviews,.sg-index{scroll-margin-top:130px}
#wf-reviews .sg-account{display:grid;grid-template-columns:minmax(0,44%) minmax(0,1fr);overflow:hidden;border:1px solid #c8dbd7;border-radius:18px;background:#fff;color:#092f3a}
#wf-reviews .sg-account[hidden]{display:none!important}
#wf-reviews .sg-account figure{position:relative;overflow:hidden;background:#0d4450;margin:0;min-width:0}
#wf-reviews .sg-account [data-review-visual]{position:absolute;inset:0}
#wf-reviews .sg-account figure img{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#wf-reviews .sg-account figcaption{position:absolute;bottom:13px;left:14px;background:#042835da;color:#fff;font-size:13px;line-height:1.4;font-weight:650;padding:6px 10px;border-radius:6px}
#wf-reviews .sg-copy{display:grid;align-content:center;min-width:0;padding:clamp(24px,3vw,43px);gap:17px}
#wf-reviews .sg-score{display:flex;align-items:center;gap:8px 15px;flex-wrap:wrap;color:#08625e;font-size:14px;font-weight:750;line-height:1.5}
#wf-reviews .sg-score span:first-child{display:flex;color:#df761a;gap:1px}
#wf-reviews .sg-copy h3{font-family:Fraunces,Georgia,serif;color:#082f3d;font-size:clamp(27px,2.5vw,40px);line-height:1.12;letter-spacing:-.028em;text-wrap:balance;margin:0}
#wf-reviews .sg-copy h3::before,#wf-reviews .sg-copy h3>svg{display:none!important}
#wf-reviews .sg-copy p{font-size:clamp(16px,1.3vw,19px);line-height:1.58;margin:0;color:#314f57;max-width:56ch}
#wf-reviews .sg-by{display:grid;gap:5px;line-height:1.52;font-size:14px;color:#44646a;overflow-wrap:anywhere}
#wf-reviews .sg-by strong{font-size:17px;color:#0a3441;font-weight:800}
#wf-reviews .sg-actions{display:flex;flex-wrap:wrap;gap:10px 20px;margin-top:5px}
#wf-reviews .sg-actions a{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:48px;padding:12px 0;font-size:16px;font-weight:800;line-height:1.35;text-decoration:none}
#wf-reviews .sg-actions .sg-source{padding:13px 23px;border-radius:8px;background:var(--sv-orange,#ff9357);color:#fff;text-shadow:var(--sv-label-shadow,0 1px 2px #522300b3)}
#wf-reviews .sg-source svg{transform:rotate(-45deg)}
#wf-reviews .sg-actions .sg-more{color:#08645f}
#wf-reviews .sg-actions a:hover{text-decoration:underline}
#wf-reviews .sg-pager{display:flex;gap:17px;justify-content:flex-end;margin-bottom:14px;align-items:center;color:#083e47;font-weight:800}
#wf-reviews .sg-pager button{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;border:1px solid #92b4b1;background:#fff;color:#0a4b51;cursor:pointer}
#wf-reviews .sg-pager button:hover{background:#0a4b51;color:white}
#wf-reviews .sg-pager button:first-child svg{transform:rotate(180deg)}
main .sg-index{margin-block:42px 36px}
main .sg-index h2{margin:0 0 12px;font-size:clamp(27px,3vw,42px)}
main .sg-index p{margin:0 0 20px;max-width:76ch}
main .sg-index nav{display:grid;position:static;grid-template-columns:repeat(auto-fit,minmax(min(235px,100%),1fr));gap:0 26px;background:none}
main .sg-index nav a{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 4px;border-bottom:1px solid #c7dcd8;font-size:15px;font-weight:700;color:#075b58;text-decoration:none;line-height:1.5;overflow-wrap:anywhere}
main .sg-index nav svg{flex-shrink:0}
main .sg-index nav a:hover{text-decoration:underline}
main .sg-index a:focus-visible,#wf-reviews .sg-account a:focus-visible,#wf-reviews .sg-pager button:focus-visible{outline:3px solid #026e73;outline-offset:3px}
@media(max-width:800px){
 #wf-reviews .sg-account{grid-template-columns:minmax(0,1fr)}
 #wf-reviews .sg-account figure{aspect-ratio:1.75;width:100%}
 #wf-reviews .sg-copy{padding:22px 19px;gap:14px}
 #wf-reviews .sg-actions a{width:100%}
 #wf-reviews .sg-actions{gap:2px}
 #wf-reviews .sg-pager{justify-content:space-between}
}
`;
function stories(html,key){
 const isHub=key==='reviews';
 if(!isHub&&!Object.prototype.hasOwnProperty.call(pages,key))return html;
 const pane=/(<div class="wf-pane" id="wf-reviews"[^>]*>)[\s\S]*?(<\/div><div class="wf-pane" id="wf-news")/;
 if(!pane.test(html))throw Error('Cannot locate guest review panel on '+key);
 const content=isHub?pager()+home.map((i,n)=>review(i,n+1)).join(''):review(pages[key]);
 html=html.replace(pane,(_,open,end)=>open+content+end).replace('</head>','<style>'+css+'</style></head>');
 if(isHub){
   html=html.replace(/<a href="https:\/\/www\.svensonsportfishing\.com\/charter-reviews\.html"[^>]+class="btn orange">Read guest reviews/,'<a href="#wf-reviews" class="btn orange">Read guest reviews')
      .replace(/<section><h2>Read guest accounts<\/h2><p>[\s\S]*?<\/p><\/section>/,'<section><h2>Read the original accounts</h2><p>Use a guest’s Google link to read the original review. The date on each summary records when we checked the listing. Google displays the age of a review relative to that day.</p></section>')
      .replace(/<a class="sv-choice" href="https:\/\/www\.svensonsportfishing\.com\/charter-reviews\.html"[^>]*>Guest archive<\/a>/,'<a class="sv-choice" href="#guest-index">Find a guest</a>')
      .replace('Guest review guide checked <time datetime="2026-12-29">December 29, 2026</time>','Guest review guide checked <time datetime="2026-12-30">December 30, 2026</time>')
      .replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,(all,start,data,end)=>{
        const graph=JSON.parse(data);
        const page=(graph['@graph']||[graph]).find(item=>item['@type']==='WebPage');
        if(!page)return all;
        page.lastReviewed=snapshot.date;
        return start+JSON.stringify(graph).replaceAll('<','\\u003c')+end;
      })
      .replaceAll('Use the source button above. Look for the displayed reviewer name and date on the original listing.', 'Use the Google link on each summary. Match the guest’s display name to the original review.')
      .replace('<div class="max story section">',()=>index()+'<div class="max story section">')
      .replace('</body>',()=>'<script>('+browse.toString()+')();</script></body>');
   if(!html.includes('id="guest-index"'))throw Error('Review index not installed');
 }
 return html;
}
module.exports=stories;
