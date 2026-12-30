'use strict';
// This edition adds original decision aids to the December 2026 guides.
// Dates describe these edits only. They do not certify prices, rules or a personal review.
const fs=require('node:fs'),path=require('node:path');
const updated='2026-12-30', dateLabel='December 30, 2026';
const guides={
 'first-time-trolling':[
  'Reading the rods together','What you see','What to compare',
  [['Both tips rise','Watch the next wave pass the stern.'],['One tip jumps','Point it out to the crew and watch the other rod.'],['The boat turns','Compare the rod on the inside of the turn with the outside one.']],
  'Taking a turn at the stern',
  [['Can I sit out the first bite?','Yes. Tell the captain who wants the first turn and where you would like to fit in. Watching a reset can help you recognize a change in the line.'],['How can a child help while someone else is fishing?','Give them the job of keeping the turn order or spotting which tip moved first. Ask the crew for a good place to watch.']]],
 'king-salmon-stamp':[
  'A stamp checklist for the trip organizer','Angler’s plan','Question to settle',
  [['Fishing for kings','Has the angler checked stamp requirements for their age and residency?'],['Using an earlier license','Will it still cover the scheduled return to Clover Pass?'],['Still choosing a target','Who will check the area notice before the group buys anything?']],
  'Before anyone buys a stamp',
  [['Does a stamp tell me when I can fish for kings?','No. Check the rules for the fishing area and date with Alaska Fish and Game. The purchase alone tells you nothing about an opening.'],['Should I put license numbers in the family chat?','Keep those details private. A note beside each name can tell the organizer what is settled and who needs a follow-up.']]],
 'last-port-fishing':[
  'Where to keep the last few details','Save this','Who needs it',
  [['Ship and berth','Anyone returning separately from town'],['Pickup instructions','The group going to the marina'],['Delivery contact','The person arranging the fish shipment']],
  'Between the marina and the ship',
  [['Should we squeeze in another errand if we finish early?','Keep the extra time for meeting your party and getting back aboard. A shuttle line can use up a short break.'],['What if nobody will be home when the fish arrives?','Ask the processor whether a later dispatch is possible. Agree on delivery arrangements before leaving the dock.']]],
 'seven-anglers-two-boats':[
  'Building the seven-person subtotal','Boat assignment','Base cost to enter',
  [['Four guests','4 × the per-person price in the four-to-six column'],['Three guests','3 × the per-person price in the three-person column'],['Whole party','Add the two boat amounts before any tax or individual extras.']],
  'Coordinating two fishing crews',
  [['Can the two boats fish in different places?','Yes. Agree on a meeting point back at Clover Pass so each captain can choose fishing grounds independently.'],['Can we use the six-person rate for all seven?','The smaller boat uses its own three-person tier. Applying one price to all seven misses that difference.']]],
 'six-or-eight-hours':[
  'Illustrative combo prices for four anglers','Duration','Group base price',
  [['Six hours','4 × $475 = $1,900'],['Eight hours','4 × $550 = $2,200'],['Two more hours','$300 more for the group, or $75 each']],
  'Dividing a combo day',
  [['Does a six-hour combo mean three hours per species?','The split can change. Travel between spots and a change of tackle take time. Pick the fish you most want to try for first.'],['What if we can spare only four hours?','Choose salmon or halibut for that outing. The shortest combined trip takes six hours.']]],
 'three-hour-salmon-trip':[
  'A sample port call from 9 a.m. to 3 p.m.','Part of the day','Time available',
  [['Entire shore visit','Six hours from leaving the ship to being back aboard'],['Salmon trolling','Three hours on the water'],['Everything ashore','Three hours shared by transfers, check-in and boarding']],
  'Making a short outing fit',
  [['How much should two people allow for the tour?','The preview starts at $500 for two anglers. Leave room in the budget for taxes, licenses and any extras you choose.'],['Can we add a halibut stop to the Gilligan?','This trip stays with salmon. If your party wants both species, compare the longer combination outings before settling on a departure.']]],
 'two-mornings-or-one-full-day':[
  'Two ways to spend eight hours fishing','Two four-hour mornings','One eight-hour outing',
  [['Two trips to the marina','One round trip to Clover Pass'],['Both afternoons open','Lunch and an afternoon aboard'],['Check the end time on day two','Check license coverage through the single return']],
  'Planning the overnight break',
  [['Do the two mornings include a place to stay?','Arrange your own accommodation. Ask about access to the marina early in the morning and space to dry your gear.'],['Can I combine the two days of fish in one shipment?','Ask your processor before handing over the first catch. Save the order number so staff can find it when you return.']]]
};
const hubs={
 blog:['Choosing a guide for your party','When you are deciding','Start here',[
  ['How to divide a group of seven','<a href="/blog/seven-anglers-two-boats/">Work out the two boat totals</a>'],
  ['How long to leave for two species','<a href="/blog/six-or-eight-hours/">Compare the extra two hours</a>'],
  ['What to do with fish before flying home','<a href="/blog/last-port-fishing/">Plan the final port stop</a>']]],
 news:['Which date matters for your trip?','In this edition','What the date means',[
  ['<a href="#rockfish">Southeast rockfish</a>','December 28 is the announcement date. The season described is in 2027.'],
  ['<a href="#marine-highway">Summer ferries</a>','May through September is the proposed sailing period. Check the booking calendar before paying.'],
  ['<a href="#wearable-art">Wearable Art Show</a>','February 4 is the stage opening. The gallery exhibit begins February 12.']]]
};
const css=`<style id="guide-clarity">
main .gc-compare{margin-block:26px 38px;width:100%;table-layout:fixed;border:1px solid #bed1ce;border-radius:12px;border-spacing:0;border-collapse:separate;overflow:hidden;background:#fff;color:#102f3a}
main .gc-compare caption{font:700 clamp(21px,2.1vw,30px)/1.25 Fraunces,Georgia,serif;text-align:left;padding-bottom:16px;color:#103443}
main .gc-compare :is(th,td){font-size:clamp(15px,1.05vw,18px);line-height:1.5;padding:clamp(10px,1.2vw,19px);vertical-align:top;text-align:left;white-space:normal;overflow-wrap:anywhere}
main .gc-compare thead th{color:#fff;background:#0b3544}
main .gc-compare tbody tr:nth-child(odd)>*{background:#ebf5f2}
main .gc-compare tbody tr:is(:hover,:focus-within)>*{background:#ffebcf;color:#0b3544}
main .gc-compare a{display:inline-flex;align-items:center;min-height:44px;text-decoration:underline;text-underline-offset:.17em;color:#075d55}
main .gc-answers details{border-top:1px solid #b3cbc6;padding:0}
main .gc-answers summary{font-weight:750;line-height:1.5;cursor:pointer;padding:16px 0;color:#095f58}
main .gc-answers details p{margin:0 0 20px}
main .gc-note{font-size:16px;line-height:1.6;color:#345860;padding-block:10px 24px}
main .gc-note a{display:inline-flex;align-items:center;min-height:36px;text-decoration:underline;color:#08615b}
main .gc-hub{max-width:min(92%,1000px);margin-inline:auto}
</style>`;
function table([caption,a,b,rows]){
 return '<table class="gc-compare"><caption>'+caption+'</caption><thead><tr><th scope="col">'+a+'</th><th scope="col">'+b+'</th></tr></thead><tbody>'+rows.map(([x,y])=>'<tr><th scope="row">'+x+'</th><td>'+y+'</td></tr>').join('')+'</tbody></table>';
}
function insert(s,needle,replacement){
 if(!s.includes(needle))throw Error('Missing editorial slot '+needle);
 return s.replace(needle,()=>replacement);
}
module.exports.prepare=out=>{
 const slugs=[...Object.keys(guides).map(k=>'blog/'+k),'blog','news','faq','rates'];
 for(const slug of slugs){
  const file=path.join(out,slug,'index.html');
  let html=fs.readFileSync(file,'utf8');
  if(html.includes('id="guide-clarity"'))continue;
  const guide=guides[slug.split('/')[1]],hub=hubs[slug];
  let changed=false;
  html=html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,(full,start,s,end)=>{
   const doc=JSON.parse(s),g=doc['@graph'];
   if(!g)return full;
   const pg=g.find(v=>v['@id']?.endsWith('/'+slug+'/#page'));
   if(!pg)return full;
   if(changed)throw Error('Duplicate page graph '+slug);
   changed=true;
   pg.dateModified=updated;
   if(guide){
    const post=g.find(v=>v['@type']==='BlogPosting');
    const operator=g.find(v=>v.name==='Svenson Sportfishing'&&v['@id']?.endsWith('#operator'));
    if(!operator||post?.author?.['@id']!==operator['@id'])throw Error('Unverified guide author for '+slug);
    post.dateModified=updated;
    const faqId=pg.url+'#trip-questions';
    pg.hasPart=[].concat(pg.hasPart||[],{'@id':faqId});
    g.push({'@type':'FAQPage','@id':faqId,url:pg.url,name:guide[4],inLanguage:'en',isPartOf:{'@id':pg['@id']},mainEntity:guide[5].map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))});
   }
   return start+JSON.stringify(doc).replaceAll('<','\\u003c')+end;
  });
  if(!changed)throw Error('Missing guide page schema '+slug);
  const stamp='<time datetime="'+updated+'">'+dateLabel+'</time>';
  if(guide){
   const intro='<div class="max byline">Svenson Sportfishing <span>·</span> <time datetime="2026-12-28">Updated December 28, 2026</time>';
   html=insert(html,intro,'<div class="max byline">Written by Svenson Sportfishing, Ketchikan charter operator <span>·</span> Updated '+stamp);
   const questions=guide[5].map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('');
   html=insert(html,'</article><aside>',table(guide)+'<section class="gc-answers" id="trip-questions"><h2>'+guide[4]+'</h2>'+questions+'</section></article><aside>');
  }else if(hub){
   const note=slug==='news'?'Alaska News edition by Svenson Sportfishing · Updated ':'Fishing guides by Svenson Sportfishing in Ketchikan · Index updated ';
   const anchor='<section id="read"';
   html=insert(html,anchor,'<div class="gc-hub">'+table(hub)+'<div class="gc-note">'+note+stamp+'</div></div>'+anchor);
  }else{
   const note=slug==='faq'?'The purchaser must be at least 18. Select Under 16 only when adding a younger guest. <a href="/#booking-easy">Enter your group in the planner</a>':'For seven guests, compare the four-person and three-person subtotals before adding tax. <a href="/blog/seven-anglers-two-boats/">Follow the two-boat calculation</a>';
   html=insert(html,'</main>','<div class="max gc-note">'+note+'<br>'+(slug==='faq'?'Guest instructions updated ':'Rate examples updated ')+stamp+'</div></main>');
  }
  html=insert(html,'</head>',css+'</head>');
  fs.writeFileSync(file,html);
 }
};
