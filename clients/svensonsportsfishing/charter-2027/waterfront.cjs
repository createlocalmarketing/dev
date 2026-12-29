// Public editorial modules. All dates describe the source or the date of the check.
// Never derive an aggregate rating or a video upload date from a page timestamp.
const fs=require('node:fs'),path=require('node:path');
const base='https://svenson.createlocalmarketing.com';
const archive='https://www.svensonsportfishing.com/photosvideos.html';
const reviews='https://www.svensonsportfishing.com/charter-reviews.html';
// Titles verified against the three embedded Svenson players on Dec 29, 2026.
const clips=[
 {id:'',label:'Boat ride',title:'Across the Inside Passage',description:'Follow the wake of a Svenson charter boat between the forested islands outside Ketchikan.'},
 {id:'uj2NX9fw9A0',label:'Feeding whale',title:'Whale feeding in Ketchikan',description:'Watch a whale feeding in the waters off Ketchikan, filmed by the Svenson crew.'},
 {id:'ZcHF5Z8MLMA',label:'Sleeper shark',title:'An unexpected catch',description:'The crew films a sleeper shark on the line. Svenson estimated its weight at 700 pounds.'},
 {id:'JXqQLnGMHEM',label:'Sea lions',title:'Sea lions from above',description:'See Alaska’s sea lions from the air in this close-up drone footage from the crew.'}
];
const pictures=[
 ['salmon-trip','Salmon on deck','Three guests holding salmon by the cabin after a day of trolling.','/ketchikan-salmon-fishing/','Explore salmon fishing'],
 ['catch-halibut','A Pacific halibut','A guest shows the flat profile of a halibut beside the rail.','/ketchikan-halibut-fishing/','See halibut trips'],
 ['combo-trip','Back at Clover Pass','Salmon and bottom fish on the rack at the end of a charter.','/salmon-halibut-combo-charter/','Plan a combo trip'],
 ['boat-gear','Ready for a strike','A rod bends over the rail as an angler works the line.','/boats-and-gear/','See the gear'],
 ['ketchikan-creek-street','On the boardwalk','Brightly painted shops line the boardwalk on Creek Street.','/ketchikan/','Walk through town'],
 ['ketchikan-tongass-trail','Under the canopy','A wooden trail cuts through the green understory of the Tongass.','/hiking-trails/','Pick a trail'],
 ['sv-ktn-floatplane','Above the waterfront','A floatplane crosses the harbor below Ketchikan’s hillside homes.','/directory/tours/floatplane/','Find flightseeing tours'],
 ['sv-ktn-eagle','A lookout in the grass','A bald eagle perches among tall grasses in Alaska. Bring binoculars to look for birds from the boat.','/directory/tours/wildlife/','Find wildlife tours'],
 ['sv-ktn-creek','Ketchikan Creek','Water rushes between mossy rocks upstream of the boardwalk.','/things-to-do/historic-downtown/','Explore downtown']
];
const more='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
const a=(url,label)=>'<a class="wf-btn" href="'+url+'"'+(url.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':'')+'>'+label+more+'</a>';
const img=(file,alt)=>'<img loading="lazy" decoding="async" width="640" height="425" src="/assets/'+file+'.webp" alt="'+alt+'">';
const photoCard=([file,title,caption,url,call],i)=>'<article class="wf-frame"><button type="button" data-wf-photo="'+i+'" aria-label="Enlarge '+title+'">'+img(file,caption)+'<span aria-hidden="true">⤢</span></button><div><h3>'+title+'</h3><p>'+caption+'</p>'+a(url,call)+'</div></article>';
const topics=['At the dock','On the water','Explore town'];
const icon=(d)=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'"/></svg>';
const tools=[['Gallery','M3 4h18v16H3zM3 16l5-5 5 5 3-3 5 5M16 8h.1'],['Videos','M2 5h13v14H2zM15 10l7-4v12l-7-4z'],['Reviews','M3 4h18v13H8l-5 4zM7 9h10M7 13h6'],['News','M3 4h14v16H3zM17 7h4v11a2 2 0 0 1-2 2h-2M7 9h6M7 13h6M7 17h4'],['Deals','M3 13 13 3h8v8L11 21zM16 8h.1']];
function media(first){
 const gallery='<div class="wf-gallery">'+pictures.map(photoCard).join('')+'</div>'+a('/photos-videos/','Browse the full catch gallery');
 const choices=clips.map(({id,label,title,description},i)=>
   '<button type="button" data-film="'+id+'" data-title="'+title+'" data-caption="'+description+'" aria-pressed="'+(!i)+'">'+icon('M7 4l12 8-12 8z')+label+'</button>'
 ).join('');
 const films='<div class="wf-player"><div><video preload="none" muted playsinline loop controls poster="/assets/hero-poster.webp" aria-label="A Svenson charter boat on the Inside Passage"><source src="/assets/svenson-hero-background.mp4" type="video/mp4"></video></div>'+
   '<aside><small>From the Svenson archive</small><div class="wf-caption" aria-live="polite" aria-atomic="true"><h3>'+clips[0].title+'</h3><p>'+clips[0].description+'</p></div>'+
   '<div class="wf-choices" role="group" aria-label="Choose a film">'+choices+'</div><p class="wf-service">Selecting a wildlife film loads the YouTube player.</p>'+
   '<a id="wf-original" href="'+archive+'" target="_blank" rel="noopener">Visit Svenson’s original gallery ↗</a><a href="https://www.facebook.com/svensonsportfishing/posts/1618533585105596/" target="_blank" rel="noopener">See the crew’s Facebook post ↗</a></aside></div>';
 const guest='<div class="wf-guest"><div><small>Cruise guest · June 5, 2016</small><h3>A smaller boat for a port day</h3><blockquote>“We were in town on a cruise and I wanted something different from the crowds”</blockquote><p>Marcus C. also recalled seeing whales, bald eagles and deer that day.</p>'+a(reviews,'Read the original reviews')+'</div><div><small>Salmon charter · July 20, 2016</small><h3>One day on the salmon grounds</h3><blockquote>“AWESOME DAY.... salmon fishing can’t wait to go again....”</blockquote><p>Cindy B. shared this after her trip. These archive excerpts describe individual days on the water.</p>'+a('/ketchikan-salmon-fishing/','Compare salmon trips')+'</div></div>';
 const dated='<div class="wf-news">'+[
 ['guest-trip','Cruise calendar','The 2027 port schedule','The city still listed the 2027 berthing calendar as forthcoming on December 29. Recheck your ship’s berth before arranging a pickup.','https://www.ketchikan.gov/port','Check port notices'],
 ['ketchikan-creek-street','Getting around','Downtown shuttle stops','The downtown route serves designated stops. Use the borough schedule for your visit date and arrange the trip to Clover Pass separately.','https://www.kgbak.us/145/Transit','See transit updates'],
 ['sv-ktn-harbor','Fishing updates','Before choosing a species','Check the dated Ketchikan notices and emergency orders. Ask your captain how a change affects the fishing grounds on your date.','/news/fishing-hunting/','Follow fishing updates']
 ].map(([file,rubric,title,desc,url,label])=>'<article>'+img(file,{'sv-ktn-harbor':'Ketchikan’s fishing boats under snowy peaks','guest-trip':'Ketchikan’s waterfront with cruise ships alongside the docks','ketchikan-creek-street':'The Creek Street boardwalk in downtown Ketchikan','fishing-report':'A fishing day in Ketchikan'}[file])+'<div><small>'+rubric+'</small><h3>'+title+'</h3><p>'+desc+'</p>'+a(url,label)+'</div></article>').join('')+'</div>'+a('/news/','Browse local news &amp; notices');
 const deals='<div class="wf-guest"><div><small>2027 TourSaver · Lodging</small><h3>$100 off at The Landing Hotel</h3><p>Book at least two nights. Call the hotel directly for a new reservation and mention the coupon on your first call. Online reservations do not qualify. Subject to availability.</p>'+a('https://toursaver.com/the-landing-hotel/','Check the hotel terms')+'</div><div><small>2027 TourSaver · Mill Street</small><h3>Two beer flights for the price of one</h3><p>At Baleen Brewing, buy one flight and present the applicable coupon on arrival for a second. The provider lists savings up to $17. For guests of legal drinking age.</p>'+a('https://toursaver.com/baleen-brewing-company/','Check the brewery terms')+'</div></div><p>Both offers require a purchased 2027 Alaska TourSaver book or app and expire December 31, 2027. Leave print coupons attached. Confirm availability with each provider.</p>'+a('/deals/','Check more local offers');
 const views=[gallery,films,guest,dated,deals];
 const start=tools.findIndex(([k])=>k===first);
 return '<section class="wf-zone max" id="on-shore" aria-label="Fishing and Ketchikan highlights"><div class="wf-top"><div><small>Ketchikan, Alaska</small><h2>On the water &amp; ashore</h2></div><div class="wf-options" role="group" aria-label="Explore Ketchikan">'+tools.map(([k,d],i)=>'<button type="button" aria-controls="wf-'+k.toLowerCase()+'" aria-pressed="'+(i===start)+'">'+icon(d)+k+'</button>').join('')+'</div></div>'+views.map((v,i)=>'<div class="wf-pane" id="wf-'+tools[i][0].toLowerCase()+'"'+(i===start?'':' hidden')+'>'+v+'</div>').join('')+'<dialog class="wf-lightbox" aria-label="Photo viewer"><form method="dialog"><button aria-label="Close photo" value="close">×</button></form><div></div><div class="wf-step"><button type="button" aria-label="Previous photo">←</button><span aria-live="polite"></span><button type="button" aria-label="Next photo">→</button></div></dialog></section>';
}
const targets=['','directory','cruise-ship-fishing','ketchikan-fishing-charters','ketchikan-salmon-fishing','ketchikan-halibut-fishing','salmon-halibut-combo-charter','gilligan-salmon-tour','all-day-fishing-charters','ketchikan','trip-planning','travel-guides','inside-ketchikan','contact','plan','deals','news','reviews','photos-videos','boats-and-gear','captains','blog','things-to-do','about-svenson','fishing-reports','events'];
const names={reviews:'Reviews','photos-videos':'Videos',news:'News',blog:'News',deals:'Deals'};
module.exports=(html,rel)=>{
 const key=rel.replace(/\/?index\.html$/,'');
 if(!targets.includes(key))return html;
 const root=base+'/'+(key?key+'/':'');
 const section=media(names[key]||'Gallery');
 // The same hosted clip appears in each visible video picker. Give it one identity.
 const clip={'@context':'https://schema.org','@type':'VideoObject','@id':base+'/photos-videos/#boat-video',name:'Svenson Sportfishing on the Inside Passage',description:'A short look at a charter boat on the water near Ketchikan, Alaska.',contentUrl:base+'/assets/svenson-hero-background.mp4',thumbnailUrl:base+'/assets/hero-poster.webp',duration:'PT4S',publisher:{'@id':base+'/#operator'},isPartOf:{'@id':root+'#page'}};
 html=html.replace('</head>','<script type="application/ld+json">'+JSON.stringify(clip)+'</script></head>');
 let insert=html.includes('<section class="ending">')?'<section class="ending">':'</main>';
 if(key==='reviews')insert='<div class="max story section">';
 if(key==='news')insert='<section class="max section ed-shelf">';
 if(key==='photos-videos')insert='<section class="max section">';
 if(key==='cruise-ship-fishing'){
   const jumps='<div class="wf-jump max">'+[['harbor-map','Map &amp; pickup'],['wf-gallery','Photo gallery'],['wf-videos','Watch videos'],['wf-reviews','Guest reviews'],['wf-news','Port news'],['wf-deals','Local offers']].map(([id,t])=>'<a href="#'+id+'">'+t+more+'</a>').join('')+'</div>';
   html=html.replace('<section class="max decision">',jumps+'<section class="max decision">');
   const steps=[['sv-ktn-port','Downtown Ketchikan seen from a cruise ship’s rail','#harbor-map','Find your stop'],['shuttle','The van used for transfers to Clover Pass','/contact/','Confirm a pickup'],['boat-gear','Trolling aboard a charter boat','#trip-fit','Try the port planner'],['sv-ktn-binoculars','A cruise passenger scanning the coast through binoculars','tel:+19076177465','Call the crew']];
   let n=0;
   html=html.replace(/<div class="max story section"><article>([\s\S]*?)<\/article>/,(_,body)=>'<div class="max story section wf-port"><article>'+body.replace(/<section>([\s\S]*?)<\/section>/g,(match,text)=>{
    if(n>=steps.length)return match;
    const [file,alt,url,call]=steps[n++];
    return '<section>'+img(file,alt)+'<div>'+text+a(url,call)+'</div></section>';
   })+'</article>');
 }
 if(!html.includes(insert))insert='</main>';
 html=html.replace(insert,section+insert);
 if(key==='photos-videos'){
   const gallery={'@context':'https://schema.org','@type':'ImageGallery','@id':root+'#catch-gallery',url:root,name:'Ketchikan fishing photos',isPartOf:{'@id':root+'#page'},image:pictures.map(([file,name,caption])=>({'@type':'ImageObject',name,caption,contentUrl:base+'/assets/'+file+'.webp'})),video:clips.slice(1).map(({id:v,title:name,description})=>({'@type':'VideoObject',name,description,publisher:{'@type':'Organization',name:'Svenson Sportfishing'},embedUrl:'https://www.youtube-nocookie.com/embed/'+v,url:'https://www.youtube.com/watch?v='+v,thumbnailUrl:'https://i.ytimg.com/vi/'+v+'/hqdefault.jpg'}))};
   html=html.replace('</head>','<script type="application/ld+json">'+JSON.stringify(gallery)+'</script></head>');
 }
 return html.replace('</head>','<link rel="stylesheet" href="/waterfront.css?v=3"><script defer src="/waterfront.js?v=2"></script></head>');
};
