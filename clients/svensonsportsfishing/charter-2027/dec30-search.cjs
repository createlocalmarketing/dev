'use strict';
// Enrich the JSON-LD already present in the completed HTML. No network,
// indexability changes, invented reviews, publication dates or credentials.
const entities = {amp:'&',quot:'"',apos:"'",nbsp:' ',lt:'<',gt:'>',rsquo:'’',ndash:'–',mdash:'—'};
function text(s) {
  return s.replace(/<svg\b[\s\S]*?<\/svg>/gi,' ').replace(/<[^>]*>/g,' ')
    .replace(/&(#x[\da-f]+|#\d+|\w+);/gi,(all,v)=>v.startsWith('#x')?String.fromCodePoint(parseInt(v.slice(2),16)):v.startsWith('#')?String.fromCodePoint(+v.slice(1)):entities[v]??all)
    .replace(/\s+/g,' ').trim();
}
const cleanJSON=x=>JSON.stringify(x).replaceAll('<','\\u003c');
const id=x=>({'@id':x});
const many=x=>x==null?[]:[].concat(x);
const has=(x,k)=>many(x?.['@type']).includes(k);
function connect(node,key,ref){
  const links=many(node[key]);
  if(links.some(v=>v['@id']===ref))return;
  links.push(id(ref));
  node[key]=links.length===1 && key!=='hasPart'?links[0]:links;
}
// Only attach subtypes directly supported by the on-page description.
// A tour, business and meeting point can represent different entities.
const places={
  '108-tap-house-burger-bar':'Restaurant',
  'airport-lounge-snack-bar':'FoodEstablishment',
  'alaska-car-rental-ketchikan':'AutoRental',
  'alaska-eagle-arts':'ArtGallery',
  'alaska-fish-house':'Restaurant',
  'annabelles-keg-chowder-house':'Restaurant',
  'baleen-brewing-co':'Brewery',
  'budget-car-rental-ketchikan-airport':'AutoRental',
  'cape-fox-lodge':'LodgingBusiness',
  'chinook-shores-lodge':'LodgingBusiness',
  'clover-pass-resort':'Resort',
  'dsantas-restaurant':'Restaurant',
  'fat-stans-sports-bar-pizzeria':'Restaurant',
  'fish-creek-company':'Store',
  'fishes-and-dishes':'FoodEstablishment',
  'good-fortune-chinese-restaurant':'Restaurant',
  'heen-kahidi-dining-room-cape-fox-lodge':'Restaurant',
  'highlander-laundromat':'DryCleaningOrLaundry',
  'inn-at-creek-street':'LodgingBusiness',
  'ketchikan-mining-company':'JewelryStore',
  'ketchikan-visitors-bureau':'TouristInformationCenter',
  'peacehealth-medical-center':'Hospital',
  'petro-one-town-center':'GasStation',
  'safeway-ketchikan':'GroceryStore',
  'salmon-etc':'Store',
  'settlers-cove-state-recreation-site':'Park',
  'signal-creek-campground':'Campground',
  'super-8-ketchikan':'LodgingBusiness',
  'the-landing-hotel':'Hotel',
  'the-tipsy-crab':'Restaurant',
  'tongass-historical-museum':'Museum',
  'tongass-outfitters':'SportingGoodsStore',
  'totem-heritage-center':'Museum'
};
function addSubType(o,key){
  const subtype=places[key.split('/').pop()];
  if (!subtype) return;
  o['@type']=['Place',subtype];
  // Split only street addresses already shown in this precise format.
  if(typeof o.address==='string'){
    const a=o.address.match(/^(\d+ [^,]+(?:, Suite \d+)?), Ketchikan, AK(?: (\d{5}))?$/);
    if(a)o.address={'@type':'PostalAddress',streetAddress:a[1],addressLocality:'Ketchikan',addressRegion:'AK',addressCountry:'US',...(a[2]?{postalCode:a[2]}:{})};
  }
}
function listFromLinks(html,key,page){
  const hike=key==='hiking-trails';
  const fragment=hike?html.match(/class="max follow-links">([\s\S]*?)<\/(?:section|div|nav)>/)?.[1]:html.match(/class="sv-tabs max"[^>]*>([\s\S]*?)<\/div>/)?.[1];
  if(!fragment)return;
  const entries=[];
  for(const m of fragment.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)){
    const url=new URL(m[1],page.url).href;
    if(url===page.url||!url.startsWith(page.url)||entries.some(e=>e.url===url))continue;
    entries.push({'@type':'ListItem',position:entries.length+1,name:text(m[2]),url});
  }
  if(entries.length)return {'@type':'ItemList',name:hike?'Related guides':'Deal categories',itemListElement:entries};
}
function pageCopy(html,key){
  if(key===''){
    // Replace questions that otherwise repeat word for word on the detailed FAQ page.
    html=html.replace('<section class="max section questions">','<section class="max section questions" id="charter-questions">')
      .replace('<summary>Can we fish while our cruise ship is in port?','<summary>Which port times do you need to plan a fishing trip?')
      .replace('<p>Often, yes. Send the crew your ship, berth, arrival and all-aboard time before you book.','<p>Send the crew your ship, berth, arrival and all-aboard time before you book.')
      .replace('<summary>How many people can fish together?','<summary>Who counts toward the six guests on a boat?')
      .replace('<summary>Do I need my own rods and tackle?','<summary>What gear will be ready on the boat?')
      .replace('<summary>What happens to my catch?','<summary>Can someone in Clover Pass pack fish for the trip home?');
  }
  if(key==='faq')html=html.replace('<p>Can seven guests fish together? Will a charter fit between your ship’s arrival and all-aboard? Find answers about boat assignments, pickup, licenses and taking your fish home.</p>',
    '<p>Seven guests need two boats. The person booking must be at least 18. Only additional guests can use the Under 16 option. Find answers about cruise pickup, licenses and taking your fish home.</p>');
  if(key==='blog/first-time-trolling')html=html.replace('<p>The boat is moving, the rods are in their holders and nothing seems to be happening. Here’s what to look for while you wait.</p>',
    '<p>Watch the bend in each rod as the boat moves. When one tip starts moving differently from the others, ask your captain what to look for next.</p>');
  if(key==='blog/king-salmon-stamp')html=html.replace('<p>Start with the person holding the rod. A family can have several different answers on the same salmon charter.</p>',
    '<p>Check each angler separately. Tell the crew who plans to fish for kings, then confirm the stamp requirements for those anglers with Alaska Fish and Game.</p>');
  if(key==='captains')html=html.replace('<h2>Axel Svenson</h2>','<h2 id="axel">Axel Svenson</h2>').replace('<h2>Leif Svenson</h2>','<h2 id="leif">Leif Svenson</h2>')
    .replace('<h2>Conner and Sammy Vacca</h2>','<h2><span id="conner">Conner</span> and <span id="sammy">Sammy Vacca</span></h2>');
  return html;
}
function improveSearch(input,key){
  let html=pageCopy(input,key);
  const tag=/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  const docs=Array.from(html.matchAll(tag),m=>JSON.parse(m[1]));
  const main=docs.find(d=>Array.isArray(d['@graph']))?.['@graph'];
  if(!main)throw Error('No core graph on '+key);
  const all=docs.flatMap(d=>d['@graph']||[d]);
  const page=main.find(o=>o['@id']?.endsWith('#page'));
  const operator=main.find(o=>o['@id']?.endsWith('#operator'));
  const site=main.find(o=>has(o,'WebSite'));
  if(!page?.url||!operator||!site)throw Error('Incomplete primary identity on '+key);
  const url=page.url,pid=page['@id'],op=operator['@id'];
  const add=o=>{main.push(o);all.push(o);};
  const body=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]||'';
  const title=text(body.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]||'')||page.name;
  const intro=text(body.match(/<p\b[^>]*>([\s\S]*?)<\/p>/)?.[1]||'');
  site.inLanguage=['en','de','es','fr','ja'];
  // A check or review of existing facts is not a new publication.
  const checked=body.match(/<p class="wf-checked">[^<]*checked\s*<time datetime="(\d{4}-\d\d-\d\d)">/i)?.[1];
  if(checked)page.lastReviewed=checked;
  const updated=body.match(/<div class="max byline">Svenson Sportfishing[^<]*<span>[^<]+<\/span>\s*<time datetime="(\d{4}-\d\d-\d\d)">Updated /)?.[1];
  if(updated){
    page.author=id(op);
    page.dateModified=updated;
  }
  if(page.primaryImageOfPage?.url){
    page.primaryImageOfPage['@id']=url+'#primary-image';
    page.primaryImageOfPage.contentUrl=page.primaryImageOfPage.url;
  }
  if(key==='captains' && /Conner and Sammy Vacca/.test(text(body)) && /captains on the Svenson roster/.test(body)){
    for(const [slug,name] of [['conner','Conner Vacca'],['sammy','Sammy Vacca']]){
      if(!all.some(o=>has(o,'Person')&&o.name===name))add({'@type':'Person','@id':url+'#'+slug,name,jobTitle:'Fishing captain',worksFor:id(op)});
    }
  }
  if(!key && !all.some(o=>has(o,'FAQPage'))){
    const questions=body.match(/<section class="max section questions" id="charter-questions">([\s\S]*?)<\/section>/)?.[1]||'';
    const qa=Array.from(questions.matchAll(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>/g),m=>({'@type':'Question',name:text(m[1]),acceptedAnswer:{'@type':'Answer',text:text(m[2])}}));
    if(qa.length)add({'@type':'FAQPage','@id':url+'#charter-questions',url,name:'Charter FAQs',mainEntity:qa});
  }
  const itemLists=all.filter(o=>has(o,'ItemList'));
  for(const o of many(page.mainEntity))if(has(o,'ItemList'))itemLists.push(o);
  if((key==='deals'||key==='hiking-trails')&&!itemLists.length){
    const o=listFromLinks(body,key,page);
    if(o){add(o);itemLists.push(o);}
  }
  for(const [i,o] of itemLists.entries()){
    o['@id'] ||= url+'#list-'+(i+1);
    o.name ||= title;
    o.numberOfItems=many(o.itemListElement).length;
    // Keep a nested list if one already exists. Do not duplicate the entity.
    if(!many(page.mainEntity).includes(o))connect(page,'mainEntity',o['@id']);
  }
  if(key==='deals/how-to-use'&&!all.some(o=>has(o,'HowTo'))){
    const steps=Array.from(body.matchAll(/Step (\d+) · [^<]+<\/span>\s*<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g),m=>({'@type':'HowToStep',position:Number(m[1]),name:text(m[2]),text:text(m[3])}));
    if(steps.length===3&&steps.every((v,i)=>v.position===i+1)){
      const how={'@type':'HowTo','@id':url+'#instructions',name:'From first call to confirmation',description:intro,step:steps,inLanguage:page.inLanguage,mainEntityOfPage:id(pid),publisher:id(op)};
      if(page.primaryImageOfPage?.['@id'])how.image=id(page.primaryImageOfPage['@id']);
      add(how);connect(page,'mainEntity',how['@id']);
    }
  }
  // The Arts Council lists this date range. No specific venue or ticket
  // offer is assumed. Require the visible dates and source link in the guide.
  const eventSource='https://www.ketchikanarts.org/events/annual-blueberry-arts-festival.html';
  if(key==='events/blueberry-arts-festival-2027'&&body.includes(eventSource)&&/August 6–8, 2027/.test(intro)&&!all.some(o=>has(o,'Event'))){
    const event={'@type':'Event','@id':url+'#festival',name:title,url:eventSource,startDate:'2027-08-06',endDate:'2027-08-08',
      description:intro,organizer:{'@type':'Organization',name:'Ketchikan Area Arts and Humanities Council',url:'https://www.ketchikanarts.org/'},
      location:{'@type':'Place',name:'Ketchikan, Alaska',address:{'@type':'PostalAddress',addressLocality:'Ketchikan',addressRegion:'AK',addressCountry:'US'}}};
    add(event);connect(page,'about',event['@id']);
    const article=all.find(o=>has(o,'Article'));
    if(article)connect(article,'about',event['@id']);
  }
  for(const o of all){
    if(has(o,'BreadcrumbList')){
      o['@id']=url+'#breadcrumb';
      page.breadcrumb=id(o['@id']);
    }
    if(has(o,'Article')||has(o,'BlogPosting')){
      o['@id'] ||= url+'#article';
      if(updated)o.dateModified=updated;
      connect(page,'mainEntity',o['@id']);
    }
    if(has(o,'Person')&&key==='captains'){
      connect(page,'about',o['@id']);
      if(body.includes('id="'+o['@id'].split('#').pop()+'"'))o.url=o['@id'];
    }
    if(has(o,'Service')){
      o['@id'] ||= url+'#service';
      connect(page,'mainEntity',o['@id']);
      o.mainEntityOfPage=id(pid);
    }
    if(has(o,'Place')&&key.startsWith('directory/business/')){
      addSubType(o,key);
      o.mainEntityOfPage=id(pid);
    }
    if(has(o,'FAQPage')&&o!==page&&o['@id']){
      o.isPartOf=id(pid);
      o.inLanguage=page.inLanguage;
      connect(page,'hasPart',o['@id']);
    }
    if(has(o,'VideoObject')){
      if(!o.publisher||o.publisher.name===operator.name)o.publisher=id(op);
      o.isPartOf=id(pid);
      if(o['@id'])connect(page,'hasPart',o['@id']);
      if(key==='photos-videos'&&o.contentUrl?.includes('/cinema/')){
        const transcript=html.match(/<details><summary>Read the video transcript<\/summary>([\s\S]*?)<\/details>/)?.[1];
        if(transcript)o.transcript=text(transcript);
      }
    }
  }
  let ix=0;
  html=html.replace(tag,()=>'<script type="application/ld+json">'+cleanJSON(docs[ix++])+'</script>');
  let extra='';
  const meta=(kind,key,value)=>{
    if(!value||html.includes(kind+'="'+key+'"'))return;
    extra+='<meta '+kind+'="'+key+'" content="'+value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')+'">';
  };
  meta('property','og:site_name',site.name);
  meta('name','twitter:title',text(html.match(/<meta property="og:title" content="([^"]+)"/)?.[1]||''));
  meta('name','twitter:description',text(html.match(/<meta name="description" content="([^"]+)"/)?.[1]||''));
  return html.replace('</head>',()=>extra+'</head>');
}
module.exports=improveSearch;

