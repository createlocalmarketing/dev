'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const media=require('./media-seo.cjs'),share=require('./share-cards.cjs');
const photos=media.photos;
const shots=require('./charter-images.cjs');
const products=require('./merch-small.json');
const intermediate=require('./hero-688.json');
const origin='https://svenson.createlocalmarketing.com';
const strip=t=>t.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const plain=t=>strip(t).replaceAll('&amp;','&').replaceAll('&#x27;',"'").replaceAll('&#39;',"'").replaceAll('&quot;','"');
const escape=t=>String(t).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const headlines={
 'cruise-ship-fishing':'shuttle','ketchikan-salmon-fishing':2,
 'ketchikan-halibut-fishing':'trip-gear','salmon-halibut-combo-charter':'license-guide',
 'gilligan-salmon-tour':'fishing-report',
 'ketchikan':6,'trip-planning':'sv-ktn-binoculars',
 'travel-guides':'ketchikan-downtown-shuttle','inside-ketchikan':'ketchikan-historical-museum',
 'contact':'sv-ktn-harbor','plan':'sv-ktn-port','deals':'ketchikan-ketch-inn',
 'news':7,'reviews':'sv-ktn-eagle',
 'boats-and-gear':'boat-gear','captains':3,
 'blog':'sv-ktn-creek','things-to-do':'sv-ktn-floatplane',
 'fishing-reports':4,'events':8,
 'directory':'ketchikan-alaska-fish-house','alaska-fishing-guide/rockfish':5,
 'hiking-trails':'ketchikan-tongass-trail','parks-public-lands':'sv-ktn-valley',
 'travel-guides/senior-visitors':'ketchikan-rainforest-tour',
 'deals/shopping':'ketchikan-local-jewelry'
};
const slides={'':['guest-catch',0,'guest-trip','salmon-action',1,'boat-crew'],
 'ketchikan-fishing-charters':['charter','all-day','hero-poster']};
function photoMarkup(id,first=true){
 if(typeof id==="number")return shots.markup(shots.registry.wide[id],"feature",first);
 const p=photos[id];
 if(!p)throw Error('Unknown editorial image '+id);
 // Carousel shots fill a taller crop than their width implies. Use the full source.
 return media.images('<img src="'+p.src+'" alt="'+escape(p.alt)+'">','en',!first).replace(/ (srcset|sizes)="[^"]*"/g,'');
}
function relocate(html,key,card){
 const bookingTitles={'':'Plan your private charter','ketchikan-fishing-charters':'Compare departure times and rates','cruise-ship-fishing':'Find an opening during your port call','gilligan-salmon-tour':'Choose a three-hour salmon departure','ketchikan-salmon-fishing':'Plan a salmon troll','ketchikan-halibut-fishing':'Choose a day for halibut','salmon-halibut-combo-charter':'Set aside time for both species','all-day-fishing-charters':'Plan eight or ten hours on the water'};
 const relatedTitles={'real-estate':'Getting around from a new address','plan':'More ways to get around Ketchikan','alaska-fishing-guide':'On the water and at the dock','alaska-history':'Explore the stories along the creek','safety-survival':'Equipment and route references','safety-guide':'From the marina to the trailhead','parks-public-lands':'Waterfront walks and forest routes','alaska-hunting-guide':'Land access and game care','alaska-fishing-guide/rockfish':'Beyond the bottom fish','alaska-fishing-guide/catch-care':'Planning for pickup and delivery','alaska-fishing-guide/salmon-identification':'Where and when to look for salmon'};
 if(bookingTitles[key])html=html.replace('>Booking Is Easy</h2>','>'+bookingTitles[key]+'</h2>');
 if(relatedTitles[key])html=html.replace('>Plan your next stop</h2>','>'+relatedTitles[key]+'</h2>');
 if(key.startsWith('directory/')){
   const category=strip(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]||'');
   if(category)html=html.replace('Missing a local listing?',category+' · Suggest a change');
 }
 const isAlbum=key==='photos-videos';
 const isHero=key in slides;
 const photo=headlines[key];
 let count=0;
 let menu=[];
 // The destinations below each hero double as its table of contents.
 html=html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g,(tag,attrs,content)=>{
   const title=strip(content);
   if(isHero||photo||menu.length===3||title.length>72||title.length<7||/(Explore the map|Show map|Hide map|Ketchikan, AlaskaExplore|Keep exploring|Plan your next stop)/.test(title)||attrs.includes('hidden'))return tag;
   const id=attrs.match(/\bid="([^"]+)"/)?.[1]||'coast-part-'+(menu.length+1);
   menu.push([title,id]);
   return attrs.includes('id="')?tag:tag.replace('<h2','<h2 id="'+id+'"');
 });
 const lang={es:'En esta guía',fr:'Dans ce guide',de:'In diesem Reiseführer',ja:'このガイドの内容'}[key]||'On this page';
 function contents(){
   if(!menu.length)return '<div class="frame coast-empty"></div>';
   return '<div class="frame coast-index"><nav aria-label="'+lang+'"><strong>'+lang+'</strong>'+menu.map(([h,id])=>'<a href="#'+id+'">'+h+'<span aria-hidden="true">↓</span></a>').join('')+'</nav></div>';
 }
 // Suppress generic scene photos but keep area captions, Save controls and dates.
 html=html.replace(/<figure class="kp-view"[^>]*>[\s\S]*?<\/figure>/g,tag=>!tag.includes('data-kp-save')?'':tag.replace(/<figcaption>[\s\S]*?<\/figcaption>/g,'').replace(/<a[^>]*>\s*<img [^>]*>\s*<\/a>/,'').replace(/<img [^>]*>/g,''))
 .replace(/<section class="max section proof">[\s\S]*?<\/section>/,tag=>tag.includes('class="gallery"')?'<div class="max coast-album" id="sv-read"><a href="/photos-videos/#sv-read">Explore guest photos from the dock and the boat <span aria-hidden="true">→</span></a></div>':tag)
 .replace(/<div class="picture"><img [^>]+>/g,()=>'<div class="picture">'+photoMarkup(slides[key][count],count++===0).replace('<img ','<img data-dock-image '))
 .replace(/<div class="frame">\s*<img [^>]+>\s*<\/div>/g,()=>{
   if(isHero||count++)return '';
   if(!photo)return contents();
   return '<div class="frame">'+photoMarkup(photo).replace('<img ','<img data-dock-image ')+'</div>';
 })
 .replace(/<div class="sv-still"><img [^>]*><\/div>/g,()=>{
   if(photo&&!count++)return '<div class="sv-still">'+photoMarkup(photo).replace('<img ','<img data-dock-image ')+'</div>';
   return '';
 })
 .replace(/<button class="photo"[^>]*>[\s\S]*?<\/button>/g,tag=>{
   if(!isAlbum||!tag.includes(photos['trip-captain'].src))return '';
   return tag.replace(/aria-label="[^"]*"/,'aria-label="Enlarge the underside of a halibut"').replace('<img ','<img data-dock-image ');
 })
 .replace(/<article class="wf-feature"><figure>[\s\S]*?<\/figure>/g,'<article class="wf-feature">')
 .replace(/<section class="wf-faq max"([^>]*)><figure>[\s\S]*?<\/figure>/g,'<section class="wf-faq max"$1>')
 .replace(/<button type="button" data-wf-photo="(\d+)"[^>]*>[\s\S]*?<\/button>/g,(tag,i)=>{
    if(isAlbum){
      return tag.replace('<img ','<img data-dock-image ');
    }
    return '<span class="coast-step" aria-hidden="true">0'+(Number(i)+1)+'</span>';
 })
 .replace(/<div class="dp-picture">(?:<img [^>]*>)?<\/div>/g,'')
 .replace(/<div><img [^>]*><\/div>(?=<div class="info">)/g,'')
 .replace(/<img [^>]+>/g,tag=>tag.includes('data-dock-image')||tag.includes('locker-')?tag.replace(' data-dock-image',''):'')
 .replace(/<div(?: class="(?:frame|dp-picture)")?>\s*<\/div>(?=\s*<div class="(?:info|dp-content|dp-body)")/g,'')
 .replace(/<video\b[^>]*>/g,tag=>tag.includes('wf-tips')?tag.replace(/ poster="[^"]*"/,' poster="'+new URL(card.url).pathname+'"'):tag.includes('aria-hidden="true"')?tag.replace(/ poster="[^"]*"/,''):tag);
 if(key==='shop')html=html.replace(/<img [^>]*src="(\/assets\/locker-[^"]+-tee)\.webp"[^>]*>/g,(tag,src)=>tag.replace('loading="lazy"','loading="lazy" sizes="auto, (max-width: 640px) 89vw, 294px" srcset="'+src+'-384.webp 384w, '+src+'.webp 1000w"'));
 html=html.replace(/(\/assets\/field\/([a-z0-9-]+))-384.webp 384w, /g,(tag,stem,slug)=>intermediate[slug]?tag+stem+'-688.webp 688w, ':tag);
 if(!isAlbum)html=html.replace(/(aria-controls="wf-gallery"[^>]*>[\s\S]*?<\/svg>)Gallery/,'$1Guide').replace(/>Photo gallery(?=<svg)/g,'>Trip guide');
 if(key==='events'){
   const seen=new Set();
   html=html.replace(/(<article class="ke-card"[^>]*data-days="([^"]+)"[^>]*>)/g,(_,tag,days)=>tag+days.split(' ').filter(d=>!seen.has(d)&&seen.add(d)).map(d=>'<span id="calendar-'+d+'" class="coast-anchor"></span>').join(''));
 }
 return html;
}
function schema(html,card,key){
 const h1=plain(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]||'');
 const desc=plain(html.match(/<meta name="description" content="([^"]*)"/)?.[1]||'');
 const {url,width,height,caption}=card;
 html=html.replace(/<meta (?:name|property)="(?:og:image(?::[^"]+)?|twitter:image(?::[^"]+)?)"[^>]*>/g,'');
 const tags={'og:image':url,'og:image:width':width,'og:image:height':height,'og:image:type':'image/png','og:image:alt':caption,'twitter:image':url,'twitter:image:alt':caption};
 html=html.replace('</head>',Object.entries(tags).map(([k,v])=>'<meta '+(k.startsWith('twitter')?'name':'property')+'="'+k+'" content="'+escape(v)+'">').join('')+'<link rel="stylesheet" href="/coast.css?v=2026123007"></head>');
 return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(_,raw)=>{
   const doc=JSON.parse(raw);
   const nodes=doc['@graph']||[].concat(doc);
   for(const n of nodes){
    if(n.primaryImageOfPage||n['@id']?.endsWith('#page'))n.primaryImageOfPage={'@type':'ImageObject',url,width,height,caption};
    if(['BlogPosting','Article'].includes(n['@type']))n.image=[url];
    
    if(n['@type']==='FAQPage'){
      n.name=h1;
      n.url=origin+'/'+(key?key+'/':'');
      if(key==='rates')n['@id']=n.url+'#rate-questions';
    }
    if(n['@type']==='CollectionPage'&&key==='hiking-trails')n.name=h1;
    if(n['@type']==='Place'){
      if(n.url&&/(?:visitktn\.com|bbb\.org|hornandfin\.com|alaskafieldguide\.com)/i.test(n.url)){
        n.subjectOf={'@type':'WebPage',url:n.url};delete n.url;
      }
      if(key.startsWith('directory/business/'))n.name=h1;
    }
    if(n['@type']==='Place'&&!n.description)n.description=desc;
    if(n['@type']==='VideoObject'&&n.contentUrl?.includes('/assets/guides/'))n.thumbnailUrl=url;
    if(n['@type']==='ImageGallery'&&n['@id']?.endsWith('#wf-gallery')){
     const items=n.image||[];
     if(key==='photos-videos'){
       n.image=items.map((v,i)=>{ const p=photos[['salmon-trip','catch-halibut','combo-trip'][i]];return {...v,contentUrl:origin+p.src,width:p.width,height:p.height,description:p.alt} });
     }else{
       n['@type']='CreativeWorkSeries';delete n.image;
       n.hasPart=items.map(({name,caption})=>({'@type':'CreativeWork',name,description:caption}));
     }
    }
   }
   return '<script type="application/ld+json">'+JSON.stringify(doc).replaceAll('<','\\u003c')+'</script>';
 });
}
function prepare(out){
 shots.prepare(out);
 const files=fs.readdirSync(out,{recursive:true}).filter(rel=>rel.endsWith('.html'));
 const edit=(rel,fn)=>{
  const f=path.join(out,rel);fs.writeFileSync(f,fn(fs.readFileSync(f,'utf8')));
 };
 for(const [id,bytes] of Object.entries(intermediate))fs.writeFileSync(path.join(out,'assets/field',id+'-688.webp'),Buffer.from(bytes,'base64'));
 for(const [id,bytes] of Object.entries(products))fs.writeFileSync(path.join(out,'assets',id+'-384.webp'),Buffer.from(bytes,'base64'));
 const used=new Map(),routes=[],copy=new Map(),cards=new Set();
 const unique=(s,rel)=>{
   const key=plain(s).toLowerCase();
   if(key.split(/\s+/).length<6)return;
   const seen=copy.get(key);
   if(seen)throw Error('Repeated editorial passage in '+rel+' and '+seen+': '+key.slice(0,85));
   copy.set(key,rel);
 };
 for(const rel of files){
   const card=share.card(rel);
   if(!card)continue;
   const key=rel.replace(/(?:^|\/)index\.html$/,'');
   edit(rel,html=>{
     html=html.replace(/(<main\b[^>]*>)([\s\S]*?)<\/main>/,(_,tag,content)=>{
       let body=shots.illustrate(shots.cards(relocate(content,key,card),key),key);
       const hash=crypto.createHash('sha256').update(fs.readFileSync(path.join(out,new URL(card.url).pathname))).digest('hex');
       if(cards.has(hash))throw Error('Repeated social artwork '+rel);
       cards.add(hash);
       for(const [,kind,text] of body.matchAll(/<(p|blockquote|li)\b[^>]*>([\s\S]*?)<\/\1>/ig))unique(text,rel);
       for(const [,url] of body.matchAll(/<img [^>]*\bsrc="(\/assets\/[^"]+)"/g)){
         const hash=crypto.createHash('sha256').update(fs.readFileSync(path.join(out,url))).digest('hex');
         if(used.has(hash))throw Error('Repeated editorial image '+url+' in '+rel+' and '+used.get(hash));
         used.set(hash,rel);
       }
       return tag+body+'</main>';
     });
     if(key==='rates')html=html.replace(/<section><h2([^>]*)>(How do private boat rates work\?|What’s due at checkout\?)<\/h2><p>(.*?)<\/p><\/section>/g,
      (_,attrs,q,a)=>'<details open class="coast-rate"'+attrs+'><summary>'+q+'</summary><p>'+a+'</p></details>').replace('<article><details open class="coast-rate"','<article id="rate-questions"><details open class="coast-rate"');
     html=html.replace(/<details><summary>Read the video transcript<\/summary><p>(.*?)<\/p><\/details>/g,'<details><summary>Read the video transcript</summary><div>$1</div></details>');
     html=schema(html,card,key)
       .replace('Ketchikan, AK <span id="clock">','Ketchikan<span class="coast-state">, AK</span> <span id="clock">')
       .replaceAll('(max-width: 800px) 96vw, (max-width: 1440px) 50vw, 720px','(max-width: 800px) 88vw, (max-width: 1350px) 44vw, 610px')
       .replaceAll('href="/fishing-charters/"','href="/ketchikan-fishing-charters/"')
       .replaceAll('href="/license-guide/"','href="/fishing-license/"');
     if(['fr','ja'].includes(key))html=html.replace('</head>','<style>body .localbar .max>a{font-size:12px}</style></head>');
     if(['parks-public-lands','alaska-fishing-guide'].includes(key))html=html.replace('</head>','<style>body main p>a{padding-block:5px}</style></head>');
     html=require('./dec30-pages.cjs')(html,key);
     html=require('./dec30-motion.cjs')(html,key);
     html=require('./dec30-copy.cjs')(html,key);
     html=require('./dec30-search.cjs')(html,key);
     html=require('./dec30-reviews.cjs')(html,key);
     html=require('./dec30-news.cjs')(html,key);
     html=require('./guest-images.cjs')(html,key);
     routes.push([key,html]);
     return html;
   });
 }
 edit('showcase.js',s=>s.replace('const section=band||','if(!lead)return;\n    const section=band||').replace('const panels=choose(lead,band).map(item=>item===lead?lead:addPanel(stage,item));','const panels=[lead];'));
 edit('showcase.js',s=>s.replace(/const trip=\(\{[^\n]+photoKey\(pic\.src\)[^\n]+/,"const trip=cover.dataset.trip||'fishing';").replace('pic.alt=item[6];','if(pic)pic.alt=item[6];'));
 // Shadow planners repeat on several landing pages. A selector needs the trip
 // name, group size and price, not another copy of the same three photographs.
 edit('book.js',s=>s.replace('<div class="cover"><img \${plannerPhoto(images[q.species])} alt="\${inline?imageText[q.species]:\'\'}">','<div class="cover" data-trip="\${q.species}">')
    .replace(/<img \$\{plannerPhoto[^>]+>/g,'').replace(/<div class="arrival-image"><\/div>/g,''));
 edit('book.css',s=>s+'\n.fish .option{grid-template-columns:1fr}.fish .option .card-text{grid-column:1;padding:24px 16px 16px 42px}.trip-type .tick{top:12px;right:10px;left:auto}.trip-type .card-text{padding-right:35px}.cover[data-trip]{min-height:130px;height:auto;background:linear-gradient(110deg,#0d4750,#092f40)}.cover[data-trip]>div{position:static;padding:26px 19px}.cover[data-trip] h2{padding-right:58px}.trip-type{border-top-color:#0d4750}\n');
 edit('offers-ui.js',s=>s.replace('img.dataset.tee = photo ===',`img.removeAttribute('srcset');
        if(photo.dataset.photo.endsWith('-tee.webp'))img.srcset=photo.dataset.photo.replace('.webp','-384.webp')+' 384w, '+photo.dataset.photo+' 1000w';
        img.dataset.tee = photo ===`));
 edit('style.css',s=>s.replace(/\.hero\.still\{background:[^}]+\}/g,'.hero.still{background:linear-gradient(120deg,#072b39,#0c4853)}'));
 edit('angler.css',s=>s.replace(/,url\([^)]*\) 52% center\/cover/,',#0c4853'));
 edit('angler.js',s=>s.replace(/(<article class="ga-trip"><div>)<img [^>]*>/g,'$1'));
 edit('booking-inline.js',s=>s.replaceAll('book.css?v=9','book.css?v=10'));
 for(const rel of files)edit(rel,s=>s.replace(/(angler\.css|angler\.js|style\.css|book\.css|book\.js|booking-inline\.js|showcase\.js|offers-ui\.js|deals-home\.js|site\.js|nav\.js|visual-menu\.js|catalog\.js)\?v=\d+/g,'$1?v=2026123007'));
 edit('deals-home.js',s=>s.replace(/<img loading="lazy" [^>]*>/g,''));
 edit('catalog.js',s=>{
   const records=JSON.parse(s.slice(s.indexOf('['),s.lastIndexOf(']')+1));
   for(const [key,html] of routes){
    const id=key?key+'/':'';
    const r=records.find(r=>r.route===id);
    const fields={title:plain(html.match(/<title>([^<]+)<\/title>/)[1].split(' | ')[0]),description:plain(html.match(/<meta name="description" content="([^"]+)"/)[1])};
    if(r)Object.assign(r,fields);
    else records.push({...fields,route:id,section:'Svenson Sportfishing',terms:fields.title,cover:''});
   }
   return s.slice(0,s.indexOf('['))+JSON.stringify(records)+s.slice(s.lastIndexOf(']')+1);
 });
 console.log('Distinct editorial passages:',copy.size,'Distinct editorial images:',used.size,'Pages:',routes.length);
}
module.exports={prepare};
