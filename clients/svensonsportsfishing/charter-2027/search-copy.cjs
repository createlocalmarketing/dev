'use strict';
const copy=require('./search-copy.json');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const headings={
 '/':[['Ketchikan','Fishing Charters'],['Salmon & halibut','fishing trips'],['Ketchikan cruise','fishing trips'],['Three-hour','salmon tour'],['Salmon & halibut','combo charter'],['Private charters','for groups']],
 '/ketchikan-fishing-charters/':[['Ketchikan','Fishing Trips'],['Private boats','for groups'],['Full-day','fishing charters']]
};
const photos={
 'salmon-action':[960,786,'An angler holds a salmon beside the boats at the marina'],
 'salmon-trip':[1067,800,'Three anglers display salmon on the deck of a charter boat'],
 'hero-poster':[1280,720,'A charter boat leaves a long wake in the Inside Passage'],
 'combo-trip':[1067,800,'Salmon and bottom fish on the rack at Clover Pass Marina'],
 'trip-gear':[1066,800,'Anglers beside their halibut at Clover Pass Marina']
};
function dimensions(url){return photos[(url||'').split('/').pop().split('.')[0]]}
module.exports=function searchCopy(html,rel){
 const route='/'+rel.replace(/index\.html$/,'');
 const record=copy[route],lines=headings[route];
 if(route==='/fishing-seasons/ketchikan/')html=html.replace('<h2>King and silver salmon</h2>','<h2>When do king and silver salmon run in Ketchikan?</h2>');
 if(!html.includes('<main'))return html;
 if(record){
  const {title,h1,description,lead}=record;
  const match=html.match(/<h1>([^]*?)<\/h1>(?:\s*<p>([^]*?)<\/p>)?/);
  if(!match||(!match[2]&&route!=='/sitemap/'))throw Error('Unexpected landing page '+route);
  const extra=route==='/directory/submit-a-business/'?' Read the <a href="/listing-policy/">listing guidelines</a>.':'';
  html=html.replace(match[0],'<h1>'+escape(h1)+'</h1><p>'+escape(lead)+extra+'</p>')
   .replace(/<title>[^<]*<\/title>/,'<title>'+escape(title)+'</title>')
   .replace(/(<meta (?:property|name)="(?:og:title|twitter:title)" content=")[^"]*"/g,(_,start)=>start+escape(title)+'"')
   .replace(/(<meta (?:property|name)="(?:description|og:description|twitter:description)" content=")[^"]*"/g,(_,start)=>start+escape(description)+'"');
 }
 if(lines){
  let index=0;
  html=html.replace(/<section class="hero"[^]*?<\/section>/,hero=>hero.replace(/<(h1|h2)>[^]*?<\/\1>/g,(_,level)=>{
   const [label,accent]=lines[index++];
   return '<'+level+'>'+escape(label)+' <br><em>'+escape(accent)+'</em></'+level+'>';
  }));
  if(index!==lines.length)throw Error('Check banner count on '+route);
  if(route==='/')html=html.replace('Drop a baited hook over the rail or watch a line peel off the reel. Your captain will show you how each method works.','Troll along the shoreline for salmon or drop a baited rig for halibut. Compare trip lengths and see what gear you’ll use on the boat.')
    .replace('Three hours · Salmon only','Gilligan’s tour · Ketchikan').replace('A rod, a reel and a return ticket. Take a short salmon trip with your own captain for $250 per person.','Fish the shoreline with your own captain for $250 per angler. Allow extra time to get from the ship to Clover Pass Marina and back.');
 }
 if(route==='/blog/two-mornings-or-one-full-day/')html=html.replace(/(<h1>[^<]*<\/h1><p>[^<]*<\/p>)/,'$1<a href="/book.html" class="btn orange">Plan a multi-day trip</a>')
   .replace(/(<article[^>]*>)(?=<section><h2>Count the trips to the dock)/,'$1<section><h2>What does a multi-day charter cover?</h2><p>Some Alaskan fishing expeditions combine lodging and meals with time on the boat. The Svenson planner prices private fishing days from Clover Pass Marina. Arrange <a href="/directory/stay/">lodging</a> separately and allow time for the trip to the dock each morning.</p></section>');
 const og=dimensions(html.match(/<meta property="og:image" content="([^"]+)"/)?.[1]);
 if(og)for(const [n,v] of [['width',og[0]],['height',og[1]],['alt',og[2]]]){
  html=html.replace(new RegExp('(<meta property="og:image:'+n+'" content=")[^"]*"'),(_,a)=>a+escape(String(v))+'"');
 }
 html=html.replace(/<script type="application\/ld\+json">([^]*?)<\/script>/g,(tag,raw)=>{
  const schema=JSON.parse(raw);
  for(const node of schema['@graph']||[schema]){
   if(record&&node['@type']==='Service')node.name=record.h1;
   if(record&&['Article','BlogPosting'].includes(node['@type']))node.headline=record.h1;
   if(!node['@id']?.endsWith('#page'))continue;
   if(record){node.name=record.h1;node.description=record.description}
   const img=node.primaryImageOfPage,dim=dimensions(img?.url);
   if(dim){img.width=dim[0];img.height=dim[1]}
  }
  return '<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>';
 });
 if(route==='/rates/'){
  const pairs=Array.from(html.matchAll(/<h2>(How do private boat rates work\?|What’s due at checkout\?)<\/h2><p>([^<]+)<\/p>/g));
  if(pairs.length===2){
   const faq={'@context':'https://schema.org','@type':'FAQPage',mainEntity:pairs.map(([,name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))};
   html=html.replace('</head>','<script type="application/ld+json">'+JSON.stringify(faq)+'</script></head>');
  }
 }
 return html;
};
