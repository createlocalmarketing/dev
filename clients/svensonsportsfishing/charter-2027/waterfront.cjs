// Public editorial modules. All dates describe the source or the date of the check.
// Never derive an aggregate rating or a video upload date from a page timestamp.
const fs=require('node:fs'),path=require('node:path');
const base='https://svenson.createlocalmarketing.com';
// Titles verified against the three embedded Svenson players on Dec 29, 2026.
const clips=[
 {id:'',label:'Boat ride',title:'Across the Inside Passage',description:'Follow the wake of a Svenson charter boat between the forested islands outside Ketchikan.'},
 {id:'uj2NX9fw9A0',label:'Feeding whale',title:'Whale feeding in Ketchikan',description:'Watch a whale feeding in the waters off Ketchikan, filmed by the Svenson crew.'},
 {id:'ZcHF5Z8MLMA',label:'Sleeper shark',title:'An unexpected catch',description:'The crew films a sleeper shark on the line. Svenson estimated its weight at 700 pounds.'},
 {id:'JXqQLnGMHEM',label:'Sea lions',title:'Sea lions from above',description:'See Alaska’s sea lions from the air in this close-up drone footage from the crew.'}
];
const more='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
const icon=(d)=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'"/></svg>';
const tools=[['Gallery','M3 4h18v16H3zM3 16l5-5 5 5 3-3 5 5M16 8h.1'],['Videos','M2 5h13v14H2zM15 10l7-4v12l-7-4z'],['Reviews','M3 4h18v13H8l-5 4zM7 9h10M7 13h6'],['News','M3 4h14v16H3zM17 7h4v11a2 2 0 0 1-2 2h-2M7 9h6M7 13h6M7 17h4'],['Deals','M3 13 13 3h8v8L11 21zM16 8h.1']];
const names={reviews:'Reviews','photos-videos':'Videos',news:'News',blog:'News',deals:'Deals'};
const {photos,pages:guides}=require('./shore-guides.json');
const archive=guides['photos-videos'];
const charterFilm={
 title:'Fishing Ketchikan with Svenson Sportfishing',
 description:'Fly over Ketchikan’s harbor, ride through Clover Passage and see the salmon and halibut Svenson guests brought back to the dock.',
 file:'/assets/fishing-ketchikan-svenson-1080p.mp4',
 poster:'/assets/fishing-ketchikan-poster.webp',
 captions:'/assets/fishing-ketchikan-en.vtt',
 actions:[['Compare charters','/ketchikan-fishing-charters/'],['Check Fishing Trips','/#booking-easy']]
};
// Use the narrated film on the archive page. Its lightbox owns the single VideoObject.
const pages={...guides,'photos-videos':{
 ...archive,
 eyebrow:'Svenson Sportfishing · Clover Pass Marina',
 heading:'Ketchikan charters and wildlife',
 film:charterFilm,
 gallery:[
  {photo:'salmon-trip',heading:'Salmon on the back deck',body:'Three anglers show the salmon they brought to the boat. Look behind the cabin for the rods the crew uses to troll.',actions:[['Salmon charters','/ketchikan-salmon-fishing/'],['Watch the trip','#wf-videos']]},
  {photo:'catch-halibut',heading:'A Pacific halibut at the rail',body:'A guest lifts a halibut beside the rail after the long pull up from the bottom. Compare the heavier tackle with a salmon setup.',actions:[['Boats and gear','/boats-and-gear/'],['Halibut trips','/ketchikan-halibut-fishing/']]},
  {photo:'combo-trip',heading:'Back at Clover Pass Marina',body:'Salmon hang above the bottom fish on the dock. Allow at least six hours to fish for both species on a private charter.',actions:[['Combo trips','/salmon-halibut-combo-charter/'],['Check Fishing Trips','/#booking-easy']]}
 ],
 news:{...archive.news,photo:'trip-gear'},
 deal:{...archive.deal,heading:'Two seats on a Misty Fjords cruise'},
 faq:{...archive.faq,heading:'Ketchikan charter videos and guest photos',body:'Find the narrated charter film, wildlife clips and full-size guest photos.',
 entries:[
  ['What does the Ketchikan charter film show?','In one minute and twenty seconds, see Ketchikan’s waterfront, a close-up of a trolling reel, and photos of salmon and halibut caught by Svenson guests. Choose English captions in the player or open the film in the banner for the transcript.'],
  ...archive.faq.entries.filter(([question])=>!question.includes('photo guide'))
 ]}
}};
// The original catch thumbnails are too small for full-width features.
for(const page of Object.values(pages)){
 for(const item of [...page.gallery,page.review,page.news,page.deal,page.faq].filter(Boolean)){
  if(item.photo==='salmon')item.photo='salmon-action';
  if(item.photo==='fishing-line')item.photo='combo-trip';
  if(item.photo==='crew-photo')item.photo='trip-gear';
 }
}
const escape=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const file=id=>'/assets/field/'+photos[id].slug+'.webp';
function poster(p){return file(p.gallery.find(c=>!['ketchikan-blueberry-festival','ketchikan-alaska-fish-house','ketchikan-downtown-shuttle','ketchikan-hillside-homes'].includes(c.photo)).photo);}
function img(id,alt){
 const p=photos[id];
 return '<img loading="lazy" decoding="async" width="'+p.width+'" height="'+p.height+'" data-scene="'+id+'" src="'+file(id)+'" alt="'+escape(alt||p.alt)+'">';
}
function link(url,label,cls){
 const external=url.startsWith('https://');
 const symbol=url.includes('/book.html')?icon('M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M9 15l2 2 4-4'):'';
 return '<a class="'+cls+'" href="'+escape(url)+'"'+(external?' target="_blank" rel="noopener noreferrer"':'')+'>'+symbol+escape(label)+'</a>';
}
const a=(url,label)=>link(url,label,'wf-btn');
const pair=actions=>'<div class="sv-pair sv-compact">'+actions.map(([label,url])=>link(url,label,'sv-choice')).join('')+'</div>';
function card(story,i){
 return '<article class="wf-frame"><button type="button" data-wf-photo="'+i+'" aria-label="Enlarge photo for '+escape(story.heading)+'">'+img(story.photo)+'<span aria-hidden="true">⤢</span></button><div><h3>'+escape(story.heading)+'</h3><p>'+escape(story.body)+'</p>'+pair(story.actions)+'</div></article>';
}
function feature(story,review=false){
 const mark=review?'Visitor review · '+story.subject:story.credit;
 const credit=review?'<p class="wf-source">Summary of '+escape(story.author)+'’s account · '+escape(story.source)+' · '+escape(story.date)+'</p>':'';
 return '<article class="wf-feature"><figure>'+img(story.photo)+(review?'<figcaption>'+escape(photos[story.photo].alt)+'</figcaption>':'')+'</figure><div><small>'+escape(mark)+'</small><h3>'+escape(story.heading)+'</h3><p>'+escape(story.body)+'</p>'+credit+pair(story.actions)+'</div></article>';
}
function archivePlayer(movie){
 const play=icon('M7 4l12 8-12 8z');
 const others=clips.map(({id,label,title,description})=>'<button type="button" data-film="'+(id||'boat')+'" data-title="'+escape(title)+'" data-caption="'+escape(description)+'" aria-pressed="false">'+play+escape(label)+'</button>').join('');
 return '<div class="wf-player wf-cinema"><div class="wf-screen">'+
   '<video preload="none" playsinline controls width="1920" height="1080" poster="'+movie.poster+'" aria-label="'+escape(movie.title)+'" aria-describedby="wf-synopsis">'+
   '<source src="'+movie.file+'" type="video/mp4"><track kind="captions" srclang="en" label="English" src="'+movie.captions+'"></video></div>'+
   '<aside><div class="wf-caption" aria-live="polite"><small>Narrated charter film · <time datetime="PT1M20S">1:20</time></small><h3>'+escape(movie.title)+'</h3><p id="wf-synopsis">'+escape(movie.description)+'</p></div>'+
   pair(movie.actions)+'</aside>'+
   '<section class="wf-choices" role="group" aria-label="Choose a film"><button type="button" data-film="charter" aria-pressed="true">'+play+'Fishing Ketchikan · 1:20</button>'+others+'</section></div>';
}
function media(page,key){
 const gallery='<div class="wf-gallery">'+page.gallery.map(card).join('')+'</div>';
 const guide=page.film;
 const films=key==='photos-videos'?archivePlayer(guide):
  '<div class="wf-player"><div><video preload="none" muted playsinline controls width="960" height="540" poster="'+poster(page)+'" aria-label="'+escape(guide.title)+'" aria-describedby="wf-tips"><source src="'+guide.file+'" type="video/mp4"></video></div><aside><div class="wf-caption" aria-live="polite"><small>Silent photo guide · 21 seconds</small><h3>'+escape(guide.title)+'</h3><p>'+escape(guide.description)+'</p><ol id="wf-tips">'+page.gallery.map(c=>'<li>'+escape(c.tip)+'</li>').join('')+'</ol></div>'+pair(guide.actions)+'</aside></div>';
 const views=[gallery,films,feature(page.review,true),feature(page.news),feature(page.deal)];
 const start=tools.findIndex(([k])=>k===(names[key]||'Gallery'));
 return '<section class="wf-zone max" id="on-shore" aria-labelledby="wf-title"><div class="wf-top"><div><small>'+escape(page.eyebrow)+'</small><h2 id="wf-title">'+escape(page.heading)+'</h2></div><div class="wf-options" role="group" aria-label="Choose a section">'+tools.map(([k,d],i)=>'<button type="button" aria-controls="wf-'+k.toLowerCase()+'" aria-pressed="'+(i===start)+'">'+icon(d)+k+'</button>').join('')+'</div></div>'+views.map((v,i)=>'<div class="wf-pane" id="wf-'+tools[i][0].toLowerCase()+'"'+(i===start?'':' hidden')+'>'+v+'</div>').join('')+'<dialog class="wf-lightbox" aria-label="Photo viewer"><form method="dialog"><button aria-label="Close photo" value="close">×</button></form><div></div><div class="wf-step"><button type="button" aria-label="Previous photo">←</button><span aria-live="polite"></span><button type="button" aria-label="Next photo">→</button></div></dialog><p class="wf-checked">Content checked <time datetime="2026-12-29">December 29, 2026</time> · <a href="/editorial-policy/">Editorial policy</a></p></section>';
}
function questions(p,root,html) {
 if(!p.faq)return '';
 const {heading,entries,body,photo,actions}=p.faq;
 const previous=html.match(/<section class="max section questions">[\s\S]*?<\/section>/)?.[0]||'';
 const existing=(previous.match(/<details>[\s\S]*?<\/details>/g)||[]).join('').replace(/<svg class="ic plus"[\s\S]*?<\/svg>/g,'');
 const text=s=>s.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').trim();
 const prior=[...html.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p>/gs)].map(m=>[text(m[1]),text(m[2])]);
 const schema={'@context':'https://schema.org','@type':'FAQPage','@id':root+'#visitor-questions',name:p.h1,url:root,headline:heading,isPartOf:{'@id':root+'#page'},mainEntity:[...prior,...entries].map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))};
 const rows=entries.map(([q,a])=>'<details><summary>'+escape(q)+'</summary><p>'+escape(a)+'</p></details>').join('');
 return '<section class="wf-faq max" id="visitor-questions"><figure>'+img(photo)+'</figure><div><h2>'+escape(heading)+'</h2><p>'+escape(body)+'</p><div class="wf-answers">'+existing+rows+'</div>'+pair(actions)+'</div></section><script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>';
}
function describe(html,p,key,root){
 const home=key==='';
 const text=escape(p.title);
 const desc=escape(p.description);
 const pic=key==='gilligan-salmon-tour'?'guest-catch':'salmon';
 const correct=photos[pic];
 html=html.replace(/<title>.*?<\/title>/,'<title>'+text+'</title>')
   .replace(/<h1([^>]*)>[\s\S]*?<\/h1>/,(_,attrs)=>'<h1'+attrs+'>'+(home?'Ketchikan <br><em>Fishing Charters</em>':escape(p.h1))+'</h1>')
   .replace(/<meta (name|property)="(description|og:title|og:description|twitter:title|twitter:description)" content="[^"]*"/g,(_,n,tag)=>'<meta '+n+'="'+tag+'" content="'+(tag.endsWith('title')?text:desc)+'"')
   .replace(/<img [^>]*trip-island\.webp[^>]*>/g,tag=>tag.replace('trip-island.webp',pic+'.webp').replace(/alt="[^"]*"/,'alt="'+correct.alt+'"').replace(/width="\d+"/,'width="'+correct.width+'"').replace(/height="\d+"/,'height="'+correct.height+'"'));
 if(key==='gilligan-salmon-tour')html=html.replaceAll('trip-island.webp','guest-catch.webp')
   .replaceAll('"width":262,"height":349','"width":1067,"height":800')
   .replaceAll('image:width" content="262"','image:width" content="1067"').replaceAll('image:height" content="349"','image:height" content="800"').replaceAll('Salmon on the deck',correct.alt);
 const ref={'@id':root+'#page'};
 const gallery={'@type':'ImageGallery','@id':root+'#wf-gallery',name:p.heading,url:root+'#wf-gallery',isPartOf:ref,image:p.gallery.map(c=>({
   '@type':'ImageObject',name:c.heading,caption:c.body,description:photos[c.photo].alt,contentUrl:base+file(c.photo),width:photos[c.photo].width,height:photos[c.photo].height
 }))};
 const transcript=p.gallery.map(c=>c.tip).join(' ');
 const video=key==='photos-videos'?null:{'@type':'VideoObject','@id':root+'#wf-videos',name:p.film.title,description:p.film.description,transcript,contentUrl:base+p.film.file,
  thumbnailUrl:base+poster(p),duration:'PT21S',uploadDate:'2026-12-29',inLanguage:'en',publisher:{'@id':base+'/#operator'},isPartOf:ref};
 html=html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(tag,body)=>{
   const doc=JSON.parse(body),page=(doc['@graph']||[doc]).find(n=>n['@id']===ref['@id']);
   if(!page)return tag;
   for(const entity of doc['@graph']||[]){
     if(entity['@type']==='Service')entity.name=p.h1;
     if(entity['@type']==='Article')entity.headline=p.h1;
   }
   Object.assign(page,{name:p.h1,description:p.description,hasPart:[...(page.hasPart?[page.hasPart].flat():[]),{'@id':gallery['@id']},{'@id':video?video['@id']:root+'#fishing-ketchikan'}]});
   return '<script type="application/ld+json">'+JSON.stringify(doc).replaceAll('<','\\u003c')+'</script>';
 });
 return html.replace('</head>',[gallery,video].filter(Boolean).map(data=>'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...data}).replaceAll('<','\\u003c')+'</script>').join('')+'</head>');
}
module.exports=(html,rel)=>{
 const key=rel.replace(/\/?index\.html$/,'');
 if(!Object.hasOwn(pages,key))return html;
 const page=pages[key],root=base+'/'+(key?key+'/':'');
 html=describe(html,page,key,root);
 const section=media(page,key);
 const answers=questions(page,root,html);
 if(key==='ketchikan-fishing-charters')html=html.replace(/<section class="max section questions">[\s\S]*?<\/section>/,'');
 if(key==='events')html=html.replace('<h2>Local events</h2>','<h2>Local events</h2><label>Show <select id="wf-event-filter"><option value="">All topics</option><option value="annual-calendar">Calendar planning</option><option value="blueberry-arts-festival-2027">Blueberry Arts Festival</option><option value="organizer-guide">For organizers</option></select></label>');
 let insert=html.includes('<section class="ending">')?'<section class="ending">':'</main>';
 if(key==='reviews')insert='<div class="max story section">';
 if(key==='news')insert='<section class="max section ed-shelf">';
 if(key==='photos-videos')insert='<section class="max section">';
 if(key==='cruise-ship-fishing'){
   const jumps='<div class="wf-jump max">'+[['harbor-map','Map &amp; pickup'],['wf-gallery','Photo gallery'],['wf-videos','Watch videos'],['wf-reviews','Guest reviews'],['wf-news','Port news'],['wf-deals','Local offers']].map(([id,t])=>'<a href="#'+id+'">'+t+more+'</a>').join('')+'</div>';
   html=html.replace('<section class="max decision">',jumps+'<section class="max decision">');
   const steps=[['sv-ktn-port','Downtown Ketchikan seen from a cruise ship’s rail','#harbor-map','View the map'],['shuttle','The van used for transfers to Clover Pass','/contact/','Confirm a pickup'],['boat-gear','Trolling aboard a charter boat','#booking-easy','Find my ship'],['sv-ktn-binoculars','A cruise passenger scanning the coast through binoculars','tel:+19076177465','Call the crew']];
   let n=0;
   html=html.replace(/<div class="max story section"><article>([\s\S]*?)<\/article>/,(_,body)=>'<div class="max story section wf-port"><article>'+body.replace(/<section>([\s\S]*?)<\/section>/g,(match,text)=>{
    if(n>=steps.length)return match;
    const [file,alt,url,call]=steps[n++];
    return '<section>'+img(file,alt)+'<div>'+text+a(url,call)+'</div></section>';
   })+'</article>');
 }
 if(!html.includes(insert))insert='</main>';
 html=html.replace(insert,section+insert).replace('</main>',answers+'</main>');
 return html.replace('</head>','<link rel="stylesheet" href="/waterfront.css?v=7"><script defer src="/waterfront.js?v=4"></script></head>');
};
module.exports.prepare=out=>{
 for(const asset of [charterFilm.captions])fs.accessSync(path.join(out,asset));
 // Exclude the retired photo lesson from the published assets, including stale builds.
 for(const ext of ['mp4','vtt'])fs.rmSync(path.join(out,'assets','guides','wildlife-photography.'+ext),{force:true});
 const dir=path.join(out,'assets','field');
 fs.mkdirSync(dir,{recursive:true});
 for(const [id,p] of Object.entries(photos))fs.copyFileSync(path.join(out,'assets',id+'.webp'),path.join(dir,p.slug+'.webp'));
 // The search dialog should show the same trip and photo as the destination.
 const catalog=path.join(out,'catalog.js');
 const rows=JSON.parse(fs.readFileSync(catalog,'utf8').replace(/^window\.SV_CATALOG=/,'').replace(/;\s*$/,''));
 for(const row of rows){
   const key=row.route.replace(/\/$/,'');
   const route=key?'/'+key+'/':'/';
   const brief=require('./search-copy.json')[route];
   if(brief){row.title=brief.h1;row.description=brief.description;row.terms+=' '+brief.h1}
   if(!Object.hasOwn(pages,key))continue;
   const p=pages[key];
   row.title=brief?.h1||p.h1;
   row.description=brief?.description||p.description;
   if(key==='gilligan-salmon-tour')row.cover='guest-catch';
   row.terms+=' '+p.heading+' '+p.gallery.map(x=>x.heading).join(' ');
 }
 fs.writeFileSync(catalog,'window.SV_CATALOG='+JSON.stringify(rows)+';\n');
 const values=Object.values(pages);
 if(values.length!==25)throw Error('Incomplete field guide catalog');
 for(const selector of [p=>p.title,p=>p.heading,p=>p.film.file,p=>p.description,p=>p.review.heading,p=>p.news.heading,p=>p.deal.heading]){
   if(new Set(values.map(selector)).size!==values.length)throw Error('Repeated field guide content');
 }
 for(const p of values){
   if(p.film!==charterFilm)fs.accessSync(path.join(out,p.film.file));
   if(p.gallery.length!==3||new Set(p.gallery.map(c=>c.photo)).size!==3)throw Error('Check photos for '+p.title);
   for(const item of [...p.gallery,p.film,p.news,p.review,p.deal]){
     if(item.actions.length!==2)throw Error('Missing actions on '+p.title);
     for(const [label,url] of item.actions)if(url.startsWith('/'))fs.accessSync(path.join(out,new URL(url,base).pathname));
   }
 }
};
