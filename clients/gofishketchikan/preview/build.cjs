'use strict';
const fs=require('node:fs'),path=require('node:path');
const shapes=require('./icons.json'),photos=require('./photos.json'),articles=require('./content.cjs');
const origin='https://gofish.createlocalmarketing.com', fh='https://fareharbor.com/embeds/book/gofishketchikan/?full-items=yes';
const out=path.join(__dirname,'dist'), dates=require('./ports.json');
fs.mkdirSync(out,{recursive:true});
for(const name of ['assets','main.css','ports.json','icons.json','planner.css','planner.js','site.js','ports.css','ports.js']) fs.cpSync(path.join(__dirname,name),path.join(out,name),{recursive:true});
const put=(name,s)=>{const file=path.join(out,name);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,s)};
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function icon(k){if(!shapes[k])throw Error('unknown icon '+k);return `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${shapes[k]}"/></svg>`}
const btn=(url,label,k='calendar',cls='orange')=>`<a class="btn ${cls}" href="${esc(url)}">${icon(k)}${esc(label)}</a>`;
const {slides,cards,heads}=require('./art.json');
const vessel=require('./vessel-view.cjs');
const used=new Set();
function photo(n,priority=false){
 const p=photos[n];if(!p||used.has(n))throw Error('invalid or repeated photo '+n);
 used.add(n);
 return `<img src="/assets/fish/${p.file}" alt="${esc(p.alt)}" width="${p.width}" height="${p.height}" ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
}
const logo='<img src="/assets/fish/logo.webp" alt="Go Fish Ketchikan Charters" width="480" height="76">';
const groups=[
 ['Fishing trips','fish',[['salmon-fishing','Salmon trolling','Four or six hours','hook'],['halibut-fishing','Halibut & combo','Deep water trips','fish'],['all-day-charters','Full days','Eight to ten hours','sun'],['multi-day-charters','Stay & fish','Overnight packages','stay']]],
 ['Cruise guests','ship',[['cruise-ships','Ship finder','Search 2027 arrivals','calendar'],['cruise-ship-fishing','Port excursions','Allow time for the ride','ship'],['getting-here','Getting here','Taxi and airport tips','road'],['map','Marina map','Find Knudson Cove','pin']]],
 ['Meet the crew','anchor',[['your-guide','Joe Bowen','Meet your captain','person'],['boat','The Josie Lyn','On deck and in the cabin','boat'],['gallery','Photo gallery','A look at the catch','camera'],['contact','Get in touch','Ask about dates','phone']]],
 ['Trip planning','compass',[['gofish-ketchikan-charters-information','Fishing rates','Pricing and deposits','tag'],['faq','Common questions','Gear, licenses and shipping','help'],['book.html','Plan a charter','Work out a trip estimate','calendar'],['contact','Call Joe','Check availability','phone']]]];
const link=s=>'/'+s+(s.endsWith('html')?'':'/');
const menus=groups.map(([title,k,links],i)=>`<div class="menu"><button type="button" aria-expanded="false" aria-controls="group${i}">${icon(k)}${title}${icon('more')}</button><div class="panel" id="group${i}" hidden>${links.map(([url,name,sub,key])=>`<a href="${link(url)}">${icon(key)}<span><b>${name}</b><small>${sub}</small></span>${icon('next')}</a>`).join('')}</div></div>`);
const header=`<a href="#main" class="skip">Skip to content</a><header>
<div class="utility"><div class="max"><a href="/map/">${icon('pin')}Knudson Cove Marina <span>· Ketchikan, Alaska</span></a><a href="tel:+12069100853">${icon('phone')}(206) 910-0853</a><a href="/contact/">${icon('mail')}Contact Joe</a></div></div>
<nav class="max" aria-label="Main"><a class="brand" href="/">${logo}</a><button id="toggle" aria-expanded="false" aria-controls="menus" aria-label="Menu">${icon('menu')}</button><div id="menus">${menus.join('')}</div>${btn('/book.html','Book now')}</nav></header>`;
const footer=`<footer><div class="max"><div><a class="brand" href="/">${logo}</a><p>Knudson Cove Marina<br>Ketchikan, Alaska</p><a href="tel:+12069100853">${icon('phone')}(206) 910-0853</a><a href="mailto:gofishketchikan@aol.com">${icon('mail')}gofishketchikan@aol.com</a></div>${groups.map(([title,k,links])=>`<div><strong>${icon(k)}${title}</strong>${links.map(([url,name])=>`<a href="${link(url)}">${name}</a>`).join('')}</div>`).join('')}</div><div class="fine max">© Go Fish Charters Ketchikan · Captain Joe Bowen</div></footer>`;
let all=[];
function render({slug,title,h1,description,body,hero,custom=false,port=false,kind='WebPage',extra=[]}){
 const route=slug?link(slug):'/',url=origin+route;
 if(all.some(p=>p.route===route||p.h1===h1||p.description===description||p.title===title))throw Error('same page data '+route);
 all.push({route,h1,description,title});
 const profile=port?vessel.details(slug):null;
 const image=profile?origin+profile.src:hero!=null?origin+'/assets/fish/'+photos[hero].file:'';
 const primary=profile?profile.img:photos[hero];
 const operator={'@type':'SportsActivityLocation','@id':origin+'/#outfitter',name:'Go Fish Charters Ketchikan',url:origin+'/',telephone:'+12069100853',email:'gofishketchikan@aol.com',areaServed:'Ketchikan, Alaska',logo:origin+'/assets/fish/logo.webp'};
 const pg={'@type':kind,'@id':url+'#page',url,name:title,description,inLanguage:'en-US',publisher:{'@id':operator['@id']},isPartOf:{'@id':origin+'/#site'},...(image?{image}:{})};
 if(primary)pg.primaryImageOfPage={'@type':'ImageObject',url:image,width:primary.width,height:primary.height,caption:primary.alt};
 if(port)pg.mainEntity=vessel.roster(url,slug);
 const graph=[operator,{'@type':'WebSite','@id':origin+'/#site',url:origin+'/',name:'Go Fish Ketchikan',publisher:{'@id':operator['@id']}},pg,...extra];
 if(slug)graph.push({'@type':'BreadcrumbList',itemListElement:[['Go Fish',origin+'/'],...(slug.startsWith('cruise-ships/')?[['Ketchikan ship finder',origin+'/cruise-ships/']]:[]),[h1,url]].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))});
 const top=custom?'':`<div class="port-head"><div class="max split-lead"><div><a class="label" href="${slug.startsWith('cruise-ships/')?'/cruise-ships/':'/'}">${icon(port?'ship':'fish')}${port?'Ketchikan port calendar · 2027':'Go Fish Ketchikan'}</a><h1>${esc(h1)}</h1><p>${esc(description)}</p></div><figure>${profile?profile.picture:photo(hero,true)}</figure></div></div>`;
 put(route.endsWith('/')?route+'index.html':route,`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${url}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website"><meta property="og:url" content="${url}">${image?`<meta property="og:image" content="${image}"><meta name="twitter:card" content="summary_large_image">`:''}
<link rel="stylesheet" href="/assets/fonts.css"><link rel="stylesheet" href="/main.css?v=2"><link rel="stylesheet" href="/planner.css"><script defer src="/site.js?v=1"></script>${port?'<link rel="stylesheet" href="/ports.css"><script defer src="/ports.js"></script>':''}
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script></head><body>${header}<main id="main">${top}${body}</main>${footer}</body></html>`);
}

const planner=`<section id="plan" class="max plan"><div id="planner"><p>Loading trip options…</p></div><noscript>${btn(fh,'Check FareHarbor')}</noscript><script defer src="/planner.js?v=2"></script></section>`;
const features=[
 ['Knudson Cove · Alaska','Ketchikan','fishing charters','Fish for salmon and halibut with Captain Joe Bowen. Bring up to six people aboard the Josie Lyn for a port day or a longer stay.','/your-guide/','Meet Joe','person'],
 ['29-foot C-Hawk','Aboard the','Josie Lyn','Take a look around the covered fishing deck and heated cabin before heading out from Knudson Cove.','/boat/','Explore the boat','boat'],
 ['Eight to ten hours','A full day','on the water','Start at first coffee and give your group time to troll for salmon and try a deep drop for halibut.','/all-day-charters/','See full days','sun'],
 ['Cruise visitors','A few hours','for salmon','Choose your ship and see how much time you have between arriving at the pier and heading back aboard.','/cruise-ships/','Find my ship','ship'],
 ['Fishing and lodging','One more','morning out','Stay near the water for two, three or four fishing days. Arrange the nights between them with Joe.','/multi-day-charters/','See packages','stay'],
 ['Guest photographs','Fresh from','the net','See the people and catches behind Joe’s stories, from a first salmon to a long fight on the bottom.','/gallery/','Browse photos','camera']
];
const hero=`<section class="feature" aria-label="Charter highlights"><div class="max deck">${features.map(([eyebrow,first,last,copy,url,label,key],i)=>`<div class="slide" ${i?'hidden':''}><figure>${photo(slides[i],!i)}</figure><div><span class="label">${icon('pin')}${eyebrow}</span><${i?'h2':'h1'}>${first} <em>${last}</em></${i?'h2':'h1'}><p>${copy}</p><div class="pair">${btn(url,label,key,'outline')}${btn('#plan','Plan my trip')}</div></div></div>`).join('')}
<div class="dots"><button data-step="-1" aria-label="Previous slide">${icon('back')}</button>${features.map((v,i)=>`<button data-at="${i}" aria-label="${v[1]} ${v[2]}" aria-pressed="${!i}"></button>`).join('')}<button data-step="1" aria-label="Next slide">${icon('next')}</button></div></div></section>`;
const choices=[
 ['ship','Cruise excursions','See how a four-hour charter fits between port calls.','cruise-ship-fishing','Check my stop'],
 ['fish','Salmon trolling','Learn what happens when a salmon takes the bait.','salmon-fishing','Explore salmon'],
 ['hook','Halibut trips','Compare bottom fishing with a mixed-species day.','halibut-fishing','See halibut trips'],
 ['stay','Fishing & lodging','Pair a rental with several mornings on the boat.','multi-day-charters','Plan a stay']
];
const shortcuts=`<section class="max choices" aria-label="Choose an outing">${choices.map(([key,title,sub,slug,label],i)=>`<article>${photo(cards[i])}<div><h2>${icon(key)}${title}</h2><p>${sub}</p>${btn(link(slug),label,'next')}</div></article>`).join('')}</section>`;
render({slug:'',h1:'Ketchikan fishing charters',title:'Ketchikan Fishing Charters with Joe Bowen | Go Fish',description:'Plan a private salmon or halibut trip aboard the Josie Lyn from Knudson Cove. Compare port days, full days and stays with lodging for up to six guests.',hero:slides[0],custom:true,body:hero+shortcuts+planner});
render({slug:'book.html',hero:23,h1:'Plan your charter',title:'Plan a Ketchikan Fishing Trip | Go Fish Reservations',description:'Choose a local stay or cruise arrival to estimate the cost for your party. Check openings directly with Joe or use Go Fish’s FareHarbor calendar.',body:planner});
const usedByGuide=new Set([...Object.values(heads),20]);
for(const [slug,h1,flag,description,a,p,b,q,url,action] of articles){
 const n=heads[slug],className=slug==='boat'||slug==='getting-here'?'wide':photos[n].height>photos[n].width?'tall':'';
 let more='',kind='WebPage',extra=[];
 if(slug==='gallery'){
   kind='ImageGallery';
   more=`<div class="frames">${photos.map((pic,i)=>used.has(i)||usedByGuide.has(i)?'':`<button class="frame-photo" aria-label="Enlarge photo ${i+1}">${photo(i)}${i===39?'<small>Photo by Nick Prebezac</small>':''}</button>`).join('')}</div><dialog id="lightbox"><button aria-label="Close">${icon('close')}</button><figure></figure><p></p></dialog>`;
 }
 if(slug==='your-guide'){kind='AboutPage';extra.push({'@type':'Person',name:'Joe Bowen',jobTitle:'Charter captain',image:origin+'/assets/fish/'+photos[n].file,url:origin+'/your-guide/'})}
 if(slug==='contact'){kind='ContactPage';more=`<div class="pair">${btn('mailto:gofishketchikan@aol.com','Email Joe','mail','teal')}${btn(fh,'Open FareHarbor')}</div>`}
 if(slug==='faq')more=`<h2>Where can I check license requirements?</h2><p>Before you leave for Alaska, check eligibility, fishing dates and any stamps you need with the <a href="https://www.adfg.alaska.gov/index.cfm?adfg=license.main">Alaska Department of Fish and Game</a>.</p>`;
 if(slug==='getting-here')more=btn('tel:+19072255544','Call Sourdough Cab','phone','teal');
 if(slug==='map')more=`<details class="map"><summary>${icon('map')} Show the marina map</summary><iframe title="Knudson Cove Marina in Ketchikan" loading="lazy" data-src="https://maps.google.com/maps?q=Knudson+Cove+Marina+Ketchikan+AK&amp;output=embed"></iframe></details>`;
 if(slug==='gofish-ketchikan-charters-information')more=`<h2>2026 rates per person</h2><p>For four guests, salmon outings were listed at $265 for four hours and $375 for six. Four hours of halibut fishing was $295 and a six-hour combo was $425. All-day fishing was $450 per person for four to six. Use these amounts for planning and ask Joe for a current quote.</p>${btn(fh,'Check current openings','calendar','teal')}`;
 const intro=`<section class="story-top"><div class="max ${className}"><div><span class="label">${icon('anchor')}${esc(flag)}</span><h1>${esc(h1)}</h1><p>${esc(description)}</p>${btn(url,action,slug==='contact'?'phone':slug==='map'?'map':'next')}</div><figure>${photo(n,true)}</figure></div></section>`;
 render({slug,h1,title:h1+' | Go Fish Ketchikan',description,hero:n,kind,extra,custom:true,body:intro+`<div class="max story"><div><h2>${esc(a)}</h2><p>${esc(p)}</p><h2>${esc(b)}</h2><p>${esc(q)}</p>${more}</div><aside><h3>${icon('compass')} Trip resources</h3>${[['book.html','Choose a date','calendar'],['cruise-ships','Compare ship schedules','ship'],['gofish-ketchikan-charters-information','Prices and deposits','tag'],['boat','Boat features','boat'],['getting-here','Travel to the marina','map'],['contact','Reach the captain','phone']].filter(([s])=>s!==slug).map(([s,t,k])=>btn(link(s),t,k,'lite')).join('')}</aside></div>`});
}
for(const page of require('./ports.cjs').pages())render({...page,hero:page.slug==='cruise-ships'?20:undefined,port:true});
put('404.html',`<!doctype html><html lang="en"><meta name="robots" content="noindex"><title>Page unavailable | Go Fish</title><link rel="stylesheet" href="/main.css"><main class="max story"><div><h1>We couldn’t find that page.</h1>${btn('/','Go Fish home','anchor')}</div></main></html>`);
put('robots.txt','User-agent: *\nDisallow: /\n');
put('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+all.filter(p=>p.route!='/book.html').map(p=>'<url><loc>'+origin+p.route+'</loc></url>').join('')+'</urlset>');
if(used.size!==photos.length)throw Error('Incomplete photo collection');
console.log(all.length,'routes,',used.size,'unique photographs');

require('./check.cjs')(out,all);
