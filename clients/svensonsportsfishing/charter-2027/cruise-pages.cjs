'use strict';
const fs=require('node:fs'),path=require('node:path');
const D=require('./cruise-data.json'),F=require('./cruise-finder.js');
const {esc,btn,icon,ships,lines,fleet,calls,fmt,port,pair,ranked,plan,filterForm,cards,table,scoreText}=F;
const S=require('./engine.js'),notes=require('./port-notes.json');
const hub='/cruise-ships/',css='/cruise-pages.css?v=20261231b';
const anchor=(href,label)=>'<a href="'+esc(href)+'">'+esc(label)+'</a>';
function credit(p){
 const link=p.source||'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(p.file.replaceAll(' ','_'));
 return anchor(link,p.file)+' by '+esc(p.author)+' · '+(p.terms?anchor(p.terms,p.license):esc(p.license));
}
function credits(items){
 return '<details class="port-credits"><summary>Photo credits</summary><p>Images via Wikimedia Commons, resized and cropped for display.</p><ul>'+items.map(p=>'<li>'+credit(p)+'</li>').join('')+'</ul></details>';
}
function base(name){
 const ship=!!name,rows=ship?fleet.get(name):calls,line=ship?rows[0].line:'',list=ranked(rows),best=list[0];
 if(ship&&(!notes[name]?.intro||!notes[name].advice?.length))throw Error('Missing port note for '+name);
 const route=ship?F.path(name):hub;
 const p=ship?D.photos[name]||F.photos[name]:D.hero;
 const image=D.photos[name]||!ship?'/assets/ports/'+p.slug+'.webp':F.photo(name);
 const title=ship?name+' in Ketchikan | 2027 Port Dates & Fishing':'Ketchikan Cruise Schedule 2027 | Compare Fishing Trips';
 const desc=ship?name+' has '+rows.length+' Ketchikan '+(rows.length===1?'visit':'visits')+' in 2027, starting '+fmt(rows[0].date)+'. Check '+line+' port times, fishing options, offers and transfers.':
   'Compare '+ships.length+' cruise ships by Ketchikan port date, fishing season and time ashore. See which 2027 stops fit a private salmon, halibut or combination charter.';
 const summary=ship?notes[name].intro:
   'Pick a fish and a month. Compare how much time you could spend on the water before you choose an Alaska cruise.';
 return {name,ship,rows,line,list,best,route,p,image,title,desc,summary};
}
function hero(m){
 const {ship,name,line,summary,image,p}=m;
 return `<section class="cr-hero"><div class="max cr-hero-inner"><div>
   <div class="cr-over">${icon(ship?'boat':'pin')}${ship?esc(line):'Ketchikan, Alaska'} · 2027</div>
   <h1>${ship?esc(name):'Find a cruise for'} <em>${ship?'in Ketchikan':'your fishing trip'}</em></h1>
   <p>${esc(summary)}</p>
   <div class="cr-actions">${ship?btn('#schedule','Port schedule')+btn('#ship-offers','Specials & offers','tag','cr-glass'):btn('#compare','Compare dates','lens')+btn('#ships','All '+ships.length+' ships','boat','cr-glass')}</div>
   </div><figure><img src="${image}" alt="${esc(p.alt||F.poster(name))}" fetchpriority="high">${p.port?'<figcaption>Ketchikan, Alaska</figcaption>':''}</figure></div></section>`;
}
function directoryEntry(name){
 const rows=fleet.get(name),matches=ranked(rows),best=matches[0];
 const bottom=ranked(rows,{fish:'halibut'}),both=ranked(rows,{fish:'combo'});
 const count=n=>n+' '+(n===1?'visit':'visits');
 const details=best?'Best fit · '+fmt(best.c.date)+' · '+best.o.hours+' hr':'No scheduled charter fits';
 const dates=rows.length>1?fmt(rows[0].date)+' – '+fmt(rows.at(-1).date):fmt(rows[0].date);
 const options=matches.length?matches.length+' salmon · '+bottom.length+' halibut · '+both.length+' combo':'Ask about a custom departure';
 return `<a href="${F.path(name)}">${icon('boat')}<div>${esc(name)}<br><small>${count(rows.length)} · ${dates}<br>${details}<br>${options}</small></div></a>`;
}
function directory(){
 return `<section class="cr-band" id="ships"><div class="max"><div class="cr-over">${icon('boat')} Ketchikan directory</div><h2>All ${ships.length} ships by cruise line</h2>
 <p>Compare each vessel’s longest salmon trip and the number of port dates that fit each type of charter. The same date can work for more than one trip.</p>
 <div class="cr-directory">${lines.map(line=>`<div><h3>${esc(line)}</h3>${ships.filter(name=>fleet.get(name)[0].line===line).map(directoryEntry).join('')}</div>`).join('')}</div></div></section>`;
}
function offers(m){
 const {line,name,rows,best}=m;
 const links=[D.offers[line],D.ships[name],D.lines[line]];
 const choices=links.filter((x,i)=>x&&i===links.findIndex(l=>l?.url===x.url));
 const external=choices.map(({url,label})=>{
   const u=new URL(url);if(u.protocol!=='https:')throw Error('Expected HTTPS for '+name);
   return btn(url,label,'external','cr-light','target="_blank" rel="noopener noreferrer"');
 }).join('');
 const short=ranked(rows,{length:3})[0];
 const suggestion=short?'Salmon preview · $250 per angler on '+fmt(short.c.date)+' · '+pair(short.o.start,short.o.end)+'. Tax and licenses extra.':best?name+' fits a '+best.o.hours+'-hour departure on '+fmt(best.c.date)+'. Ask for group pricing.':'Ask the crew about a custom start for '+name+'.';
 return `<section id="ship-offers" class="cr-band"><div class="max"><div class="cr-over">${icon('tag')} ${esc(line)}</div><h2>${esc(name)} specials &amp; fares</h2>
   <div class="cr-offers">
    <section><h3>Cruise offers</h3><p>Check ${esc(name)} fare conditions with ${esc(line)}.</p><div class="cr-actions">${external}</div></section>
    <section><h3>Fishing offers</h3><div id="cr-promos"></div><p>${esc(suggestion)}</p><div class="cr-actions">${short?btn(plan(short.c,short.o),'Plan a 3-hour trip'):btn('tel:+19076177465','Call the crew','phone')}${btn('/deals/#charter-offers','All charter offers','tag','cr-light')}</div></section>
   </div>
 </div></section>`;
}
function sailingPrompt({rows,name,best}){
 const stop=best?.c||rows.find(c=>c.open);
 if(!stop)throw Error('No in-season stop recorded for '+name);
 const title=rows.length===1?'One visit on '+fmt(stop.date):rows.length+' calls · '+fmt(rows[0].date)+' through '+fmt(rows.at(-1).date);
 const sample=best?best.o.hours+' hours of fishing · '+pair(best.o.start,best.o.end)+(rows.length===1?'':' on '+fmt(stop.date)):'No regular departure fits '+name;
 return '<p class="cr-intro"><strong>'+esc(title)+'</strong>. '+esc(sample)+'.</p>'+
   '<p class="cr-note">Allow 60 minutes each way. '+esc(name)+' guests have '+pair(stop.earliest,stop.latest)+' at Clover Pass on '+fmt(stop.date)+'. Check '+esc(name)+'’s all-aboard time. Earlier boarding shortens your window.</p>';
}
function seasonGuide({name,rows}){
 const dates=[];
 for(const [fish,label] of [['king','King salmon'],['coho','Coho salmon'],['pink','Pink salmon'],['halibut','Halibut'],['combo','Salmon and halibut']]){
   const matches=ranked(rows,{fish,sort:'date'}).filter(x=>x.peak);
   if(!matches.length)continue;
   const links=matches.map(({c})=>anchor('?fish='+fish+'&date='+c.date+'#schedule',fmt(c.date).split(', ')[1]));
   dates.push('<p><strong>'+label+'</strong> · '+links.join(' · ')+'</p>');
 }
 const holds=rows.filter(c=>c.open&&S.halibutHold(c.date));
 return '<h2>'+esc(name)+' fishing tips</h2>'+notes[name].advice.map(p=>'<p>'+esc(p)+'</p>').join('')+
   (dates.length?'<p>Seasonal picks for '+esc(name)+'. Verify current regulations.</p>'+dates.join(''):
    '<p>'+anchor(hub+'#seasons','Compare fish seasons')+' before choosing '+esc(name)+'.</p>')+
   (holds.length?'<p>Provisional salmon-only Wednesdays on '+esc(name)+' pending 2027 halibut rules · '+holds.map(c=>fmt(c.date)).join(' · ')+'</p>':'');
}
function alternatives(m){
 // Compare sailings near the guest's actual day in port, never arbitrary dates months apart.
 const distance=(a,b)=>Math.abs(Date.parse(a)-Date.parse(b))/86400000;
 const candidates=ranked(calls.filter(c=>c.ship!==m.name));
 const focus=m.best?.c||m.rows.find(c=>c.open);
 const near=c=>candidates.filter(x=>distance(c.date,x.c.date)<=7)
    .sort((a,b)=>Number(b.c.line===m.line)-Number(a.c.line===m.line)||b.o.hours-a.o.hours||
      distance(a.c.date,c.date)-distance(b.c.date,c.date)||b.o.extra-a.o.extra);
 const list=near(focus).filter((x,i,arr)=>arr.findIndex(y=>x.c.ship===y.c.ship)===i).slice(0,3);
 return `<section class="max cr-section"><div class="cr-over">${icon('boat')} Alternatives to ${esc(m.name)}</div><h2>Other ships near ${fmt(focus.date)}</h2>
 <div class="cr-other">${list.map(({c,o})=>`<a href="${F.path(c.ship)}?date=${c.date}#schedule"><strong>${icon('boat')}${esc(c.ship)}</strong><span>${fmt(c.date)} · ${o.hours} hours</span></a>`).join('')}</div>
</section>`;
}
function main(m){
 const {name,ship,rows,list}=m;
 const items=ship?[m.p]:[m.p,...ships.map(n=>F.photos[n])];
 return `<main id="main"><div id="cr-page" data-ship="${esc(name)}">
 <div class="crumb" role="navigation" aria-label="Breadcrumb"><div class="max">${anchor('/','Svenson Sportfishing')} / ${anchor('/cruise-ship-fishing/','Cruise fishing')} / ${ship?anchor(hub,'Compare ships')+' / '+esc(name):'Compare ships'}</div></div>
 ${hero(m)}
 <section id="${ship?'schedule':'compare'}" class="max cr-section">
   <div class="cr-over">${icon('date')} 2027 · Alaska time</div>
   <h2>${ship?esc(name)+' port schedule':'Which ships give you time to fish?'}</h2>
   ${ship?sailingPrompt(m):'<p class="cr-intro">See one recommended date per ship. We favor the target fish’s usual season, then longer charters and more spare time ashore. We allow an hour after arrival and an hour before departure. An earlier all-aboard time can shorten your trip.</p>'}
   ${filterForm(ship)}
   <div class="cr-count-line"><strong id="cr-count" aria-live="polite">${esc(scoreText(list,ship))}</strong>${ship?'<a id="cr-compare" href="/cruise-ships/#compare">'+icon('filter')+'Compare other ships</a>':'<a href="#seasons">'+icon('date')+'Fishing seasons</a>'}</div>
   <div id="cr-results">${ship?table(rows):cards(list)}</div>
   <p class="cr-note">${ship?'Confirm boat availability and '+esc(name)+' pickup with the crew.':'Times show a schedule match only. Boat availability, pickup and return times need crew confirmation.'} ${anchor('/cruise-ship-fishing/#harbor-map','Shuttle details')}.</p>
 </section>
 ${ship?offers(m):directory()}
 ${ship?alternatives(m):''}
 <section class="max cr-sources" id="seasons">
   ${ship?seasonGuide(m):`<h2>When to fish in Ketchikan</h2>
   <p>For mature kings, start with June. For coho, look from mid-July to mid-September. Pink salmon often overlap from mid-July through August. For a halibut trip, start with July or August. These are historical patterns. Runs, openings and retention rules change.</p>
   <p>The planner reserves Wednesdays from May 12 through September 8 for salmon only while 2027 halibut rules are pending. Confirm current restrictions and any earlier boarding deadline before booking travel.</p>`}
   <p>${ship?esc(name)+' dates · ':''}${anchor('https://claalaska.com/wp-content/uploads/2026/10/KTN-Ketchikan-2027.pdf','CLAA · Oct 2, 2026')} · ${anchor('https://www.ketchikan.gov/Tourism','Ketchikan tourism')} · ${anchor('https://www.adfg.alaska.gov/static-sf/Region1/guides/PDFs/ktn_salmon.pdf','ADF&G salmon guide')} · ${anchor('https://www.adfg.alaska.gov/Static-sf/Region1/guides/pdfs/ktn1-20.pdf','Ketchikan guide')} · ${anchor('https://www.adfg.alaska.gov/sf/EONR/index.cfm','Current fishing notices')}</p>
   ${credits(items)}
 </section></div></main>`;
}
function plannerTabs(planner){
 return `<section class="max sv-book" id="booking-easy" aria-label="Cruise guest planning">
   <div id="sv-price-tabs" role="tablist" aria-label="Cruise guest options" hidden>
     <button type="button" id="cr-plan-tab" role="tab" aria-selected="true" aria-controls="sv-planner">${icon('date')}<span>Book a trip</span></button>
     <button type="button" id="cr-finder-tab" role="tab" aria-selected="false" aria-controls="cr-page" tabindex="-1">${icon('boat')}<span>Compare cruises</span></button>
   </div>
   <div id="sv-planner" role="tabpanel" aria-labelledby="cr-plan-tab">${planner}</div>
   <div id="cr-page" data-ship="" role="tabpanel" aria-labelledby="cr-finder-tab" hidden>
     <div class="sv-book-intro">
       <div><span class="kicker">Ketchikan · 2027</span><h2>Which cruise fits your fishing trip?</h2>
       <p>Choose your fish and month to see the best stop for each ship. Times are local, with an hour for each transfer.</p></div>
       <a class="cr-btn" href="${hub}#ships">${icon('boat')}All ${ships.length} ships</a>
     </div>
     ${filterForm(false)}
     <div class="cr-count-line"><strong id="cr-count" aria-live="polite"></strong><a href="${hub}#seasons">${icon('date')}Fishing seasons</a></div>
     <div id="cr-results"></div>
     <p class="cr-note">Check boat availability and your all-aboard deadline with the crew before booking travel.</p>
     ${credits(ships.map(n=>F.photos[n]))}
   </div>
   <noscript>${anchor(hub,'Compare cruise ships and dates')}</noscript>
 </section>`;
}
function prepare(out){
 const guideFile=path.join(out,'cruise-ship-fishing/index.html');
 const guide=fs.readFileSync(guideFile,'utf8');
 const origin=new URL(guide.match(/<link rel="canonical" href="([^"]+)"/)[1]).origin;
 const abs=s=>s.replaceAll('"../','"/');
 const head=abs(guide.slice(0,guide.indexOf('</head>')));
 const links=head.match(/<link rel="(?:stylesheet|icon|preconnect)"[^>]+>/g).join('');
 const script=head.match(/<script defer src="[^"]+"><\/script>/g).filter(x=>!/(harbor|showcase|waterfront|booking-inline|book|guide-motion)\.js/.test(x)).join('');
 const top=abs(guide.slice(guide.indexOf('<body'),guide.indexOf('<main id="main">')));
 const bottom=abs(guide.slice(guide.indexOf('</main>')+7));
 const records=['',...ships].map(base);
 const asJson=o=>JSON.stringify(o).replaceAll('<','\\u003c');
 for(const m of records){
   const url=origin+m.route,doc=path.join(out,m.route,'index.html');
   const trail=[['Home','/'],['Cruise ship fishing','/cruise-ship-fishing/'],['Compare cruise ships',hub],...(m.ship?[[m.name,m.route]]:[])];
   const schema={'@context':'https://schema.org','@graph':[
     {'@type':'BreadcrumbList',itemListElement:trail.map(([name,href],i)=>({'@type':'ListItem',position:i+1,name,item:origin+href}))},
     {'@type':m.ship?'WebPage':'CollectionPage',url,name:m.title,description:m.desc,image:origin+m.image,mainEntity:m.ship?
      {'@type':'ItemList',name:m.name+' Ketchikan stops',itemListElement:m.rows.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.date+' · '+port(c)}))}:
      {'@type':'ItemList',itemListElement:ships.map((name,i)=>({'@type':'ListItem',position:i+1,url:origin+F.path(name),name}))}}]};
   const page=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${esc(m.title)}</title><meta name="description" content="${esc(m.desc)}"><link rel="canonical" href="${url}">
   <meta property="og:type" content="website"><meta property="og:title" content="${esc(m.title)}"><meta property="og:description" content="${esc(m.desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin+m.image}"><meta name="twitter:card" content="summary_large_image">
   ${links}<link rel="stylesheet" href="${css}"><script type="application/ld+json">${asJson(schema)}</script><script type="application/json" id="port-data">${asJson({extra:D.extra})}</script>${script}<script defer src="/cruise-finder.js?v=20261231b"></script></head>${top}${main(m)}${bottom}`;
   fs.mkdirSync(path.dirname(doc),{recursive:true});fs.writeFileSync(doc,page);
 }
 let n=0;
 const updated=guide.replace(/<div class="max story section wf-port"><article>[\s\S]*?<\/aside>/,block=>block.replaceAll('<section><div>',()=>{
    const p=D.guide[n++];return `<section><img loading="lazy" decoding="async" src="/assets/ports/${p.slug}.webp" width="${p.width}" height="${p.height}" alt="${esc(p.alt)}"><div>`;
 })+credits(D.guide)).replace('</head>',`<link rel="stylesheet" href="/compare-rates.css?v=2"><link rel="stylesheet" href="${css}"><script type="application/json" id="port-data">${asJson({extra:D.extra})}</script><script defer src="/cruise-finder.js?v=20261231b"></script></head>`)
 .replace(/<section class="max sv-book" id="booking-easy"[^>]*>([\s\S]*?)<\/section>/,(_,planner)=>plannerTabs(planner))
 .replace('before choosing a trip.</p></div>','before choosing a trip. '+anchor(hub+'#ships','Look up your ship’s port dates')+'.</p></div>');
 if(n!==D.guide.length)throw Error('Unexpected number of port cards '+n);
 if(!updated.includes('id="cr-finder-tab"'))throw Error('Cruise booking section missing');
 fs.writeFileSync(guideFile,updated);
 const sitemap=path.join(out,'sitemap/index.html');
 const map=fs.readFileSync(sitemap,'utf8').replace('<h2 id="coast-part-2">','<h2 id="ships">Ketchikan cruise ships</h2><div>'+records.map(m=>'<a class="text-link" href="'+m.route+'">'+esc(m.name||'Compare cruises by fishing date')+icon('boat')+'</a>').join('')+'</div><h2 id="coast-part-2">');
 fs.writeFileSync(sitemap,map);
 const catalog=records.map(m=>({title:m.title,description:m.desc,route:m.route.slice(1),terms:m.line+' cruise schedule salmon halibut',section:'Cruise ships',cover:m.image.slice(8,-5)}));
 fs.appendFileSync(path.join(out,'catalog.js'),'\nwindow.SV_CATALOG.push(...'+asJson(catalog)+');\n');
 function patch(dir){
   for(const e of fs.readdirSync(dir,{withFileTypes:true})){
     const file=path.join(dir,e.name);
     if(e.isDirectory()&&e.name!=='assets')patch(file);
     else if(e.isFile()&&e.name.endsWith('.html')){
       const old=fs.readFileSync(file,'utf8');
       const html=old.replace(/(<footer>[\s\S]*?<a [^>]+>Cruise ship trips<\/a>)/,s=>s+'<a class="sv-foot-mark" href="/cruise-ships/">'+icon('boat')+'Compare cruise ships</a>').replace(/((?:book|catalog|visual-menu)\.js\?v=)[\w.-]+/g,(_,prefix)=>prefix+'20261231a');
       if(html!==old)fs.writeFileSync(file,html);
     }
   }
 }
 patch(out);
}
module.exports={prepare};
