'use strict';
const fs = require('node:fs'), path = require('node:path');
// Source dates are separate from the publication date of our digest.
// In the events listings we use the dates of the events themselves.
const sources = {
  "meeting": [
    "Jan 25–28, 2027",
    "International Pacific Halibut Commission",
    "https://www.iphc.int/meetings/103rd-session-of-the-iphc-annual-meeting-am103/"
  ],
  "cruise": [
    "May 7, 2026",
    "KRBD",
    "https://www.krbd.org/2026/05/07/cruise-line-association-city-of-ketchikan-to-establish-new-guidelines/"
  ],
  "whole": [
    "Apr 13, 2026",
    "Alaska Fish and Game",
    "https://newsrelease.adfg.alaska.gov/sf/EONR/index.cfm?ADFG=region.NR&NRID=4023&Year=2026"
  ],
  "captain": [
    "May 11, 2026",
    "Alaska Fish and Game",
    "https://newsrelease.adfg.alaska.gov/sf/EONR/index.cfm?ADFG=region.NR&NRID=4032&Year=2026"
  ],
  "bay": [
    "Apr 30, 2026",
    "Alaska Fish and Game",
    "https://newsrelease.adfg.alaska.gov/sf/EONR/index.cfm?ADFG=region.NR&NRID=4028&Year=2026"
  ],
  "river": [
    "Jan 23, 2026",
    "KRBD",
    "https://www.krbd.org/2026/01/23/adfg-predicts-unuk-river-king-runs-will-fall-short-of-2026-escapement-goals/"
  ],
  "rock": [
    "Dec 28, 2026",
    "Alaska Fish and Game",
    "https://newsrelease.adfg.alaska.gov/sf/EONR/index.cfm?ADFG=region.NR&NRID=4124&Year=2026"
  ],
  "pots": [
    "Dec 16, 2026",
    "Alaska Fish and Game",
    "https://newsrelease.adfg.alaska.gov/sf/EONR/index.cfm?ADFG=region.NR&NRID=4123&Year=2026"
  ],
  "survey": [
    "Oct 21, 2026",
    "Alaska Fish and Game",
    "https://newsrelease.adfg.alaska.gov/sf/EONR/index.cfm?ADFG=region.NR&NRID=4117&Year=2026"
  ],
  "king": [
    "Jul 31, 2026",
    "Alaska Fish and Game",
    "https://newsrelease.adfg.alaska.gov/sf/EONR/index.cfm?ADFG=region.NR&NRID=4096&Year=2026"
  ],
  "report": [
    "Sep 16, 2026",
    "Ketchikan fishing report",
    "https://www.adfg.alaska.gov/sf/FishingReports/index.cfm?ADFG=R1.ReportDetail&area_key=6"
  ],
  "hal": [
    "Dec 2026",
    "North Pacific Fishery Management Council",
    "https://www.npfmc.org/december-2026-newsletter/"
  ],
  "summer": [
    "Nov 30, 2026",
    "Alaska Marine Highway",
    "https://dot.alaska.gov/comm/pressbox/arch2026/PR26-0031.shtml"
  ],
  "winter": [
    "Aug 5, 2026",
    "Alaska Marine Highway",
    "https://dot.alaska.gov/comm/pressbox/arch2026/PR26-0022.shtml"
  ],
  "port": [
    "Oct 2, 2026",
    "Ketchikan schedule (PDF)",
    "https://claalaska.com/wp-content/uploads/2026/10/KTN-Ketchikan-2027.pdf"
  ],
  "race": [
    "Dec 28, 2026",
    "KRBD",
    "https://www.krbd.org/2026/12/28/2026-year-in-review-revisiting-a-year-of-news-in-ketchikan/"
  ],
  "engine": [
    "Nov 2, 2026",
    "KRBD",
    "https://www.krbd.org/2026/11/02/state-ferry-columbia-delayed-in-ketchikan/"
  ],
  "residents": [
    "Jun 18, 2026",
    "KRBD",
    "https://www.krbd.org/2026/06/18/ketchikan-visitors-bureau-asks-for-community-feedback-on-how-tourism-impacts-residents/"
  ],
  "walk": [
    "Jul 8, 2026",
    "KRBD",
    "https://www.krbd.org/2026/07/08/walking-tour-highlights-ketchikans-paranormal-history/"
  ],
  "ice": [
    "Jul 6, 2026",
    "KRBD",
    "https://www.krbd.org/2026/07/06/new-food-stands-expand-ketchikan-sweet-treat-options/"
  ],
  "lituya": [
    "Mar 18, 2026",
    "KRBD",
    "https://www.krbd.org/2026/03/18/m-v-lituya-to-begin-daily-ferry-service/"
  ],
  "show": [
    "May 8, 2026",
    "KRBD",
    "https://www.krbd.org/2026/05/08/businesses-expand-north-with-ward-cove-developments/"
  ],
  "berry": [
    "Aug 6–8, 2027",
    "Ketchikan Area Arts and Humanities Council",
    "https://www.ketchikanarts.org/exhibitions/ketchikan-area-artists.html/event/2027/08/08/1817722800/annual-blueberry-arts-festival/516660"
  ],
  "art": [
    "Feb 4, 2027",
    "Ketchikan Area Arts and Humanities Council",
    "https://www.ketchikanarts.org/events/wearable-art-ketchikan/wearable-art-show/wearable-artists-info.html"
  ],
  "noaa": [
    "Dec 14, 2026",
    "NOAA Fisheries",
    "https://www.fisheries.noaa.gov/action/incidental-take-authorization-ketchikan-dock-company-llcs-ketchikan-berth-iv-expansion"
  ],
  "hatch": [
    "Jul 31, 2026",
    "KRBD",
    "https://www.krbd.org/2026/07/31/metlakatla-indian-community-awarded-over-16m-for-fish-hatchery-improvements/"
  ]
};

// Page-specific angles. No syndicated body copy or stock headline fallback.
const panes = {
  '': ['rock','fishing','Southeast rockfish season gets shorter in 2027','Alaska has narrowed the window for nonresidents to keep certain bottomfish. For a Ketchikan charter, the species and the day on the calendar both matter.'],
  'travel-guides': ['summer','travel','A first look at next summer’s ferry routes','Alaska’s proposed timetable spans May through September 2027. Look for Ketchikan on both legs of a proposed route before checking the booking calendar for confirmed sailings.'],
  plan: ['port','travel','Cruise planners have a new set of port times','The October edition of the 2027 ship calendar lists arrivals and departures for Ketchikan. Find your ship by name and date, then check the berth against your cruise line’s itinerary.'],
  'things-to-do': ['walk','tourism','The ghost stories along Mission Street','A walking tour takes visitors through downtown Ketchikan after a different kind of local history. KRBD followed along to hear the tales behind familiar storefronts.'],
  'boats-and-gear': ['pots','fishing','Where shrimp pots will stay out of the water','Alaska extended a shrimp pot closure near Prince of Wales Island through 2027. The map shows which parts of Kasaan Bay and Skowl Arm are affected.'],
  deals: ['ice','tourism','A sweet stop on the way back to the ship','Summer brought new food stands to Ketchikan, including Ketchicones at Berth IV. The local roundup takes in ice cream and miniature doughnuts along the waterfront.'],
  'cruise-ship-fishing': ["cruise", "travel", "The cost of hosting a cruise ship", "At a spring meeting, Ketchikan council members asked cruise lines to help shoulder the cost of water, sewer and other services during the busy season. The debate centered on the strain that ship days place on public infrastructure."],
  events: ['berry','tourism','Blueberry weekend lands in early August','Ketchikan’s arts council has put the 2027 Blueberry Arts Festival on its calendar. A Friday arrival gives you the whole festival weekend to explore town.'],
  'salmon-halibut-combo-charter': ['hal','fishing','A two-species charter has two rulebooks','The December council meeting outlined options for next year’s guided halibut trips. Salmon rules follow a separate process, so the halibut decision covers only part of a combination day.'],
  'all-day-fishing-charters': ["whole", "fishing", "Why fish came back to the dock whole", "During Ketchikan’s 2026 dock surveys, crews waited to fillet certain catches, including some rockfish. Seeing whole fish helps biologists estimate the harvest and identify hatchery salmon."],
  'gilligan-salmon-tour': ['report','fishing','Where September trollers found coho','The September field report singled out the stretch from Pup Island toward Tatoosh. In a short session, knowing which shore produced fish recently can help a captain choose the first pass.'],
  reviews: ['survey','fishing','What Alaska wants to hear about a day of fishing','The state’s annual sport fishing survey goes to about 47,000 households. If one reaches your home, a trip without a single fish is part of the picture, too.'],
  directory: ['show','tourism','Ward Cove adds a second lumberjack venue','The Great Alaskan Lumberjack Show expanded north of downtown. Guests meeting friends for a performance should compare the venue on their tickets before choosing a shuttle.'],
  ketchikan: ['residents','tourism','What does a busy ship day mean to locals?','Ketchikan’s visitors bureau invited residents to describe how tourism affects daily life. KRBD’s June coverage looks at the town beyond the view from the ship.'],
  'ketchikan-halibut-fishing': ["meeting", "fishing", "Pacific halibut commission sets January meeting", "Victoria, British Columbia, will host the commission’s 103rd annual session. The agenda includes stock projections and a look at harvest choices for the next three years."],
  'trip-planning': ['winter','travel','Taking a vehicle to Ketchikan this winter','The winter ferry timetable runs through April 30, 2027. Check vehicle space as well as passenger availability if you’re bringing a car along the Inside Passage.'],
  blog: ['hatch','fishing','Hatchery investment south of Ketchikan','The Metlakatla Indian Community received more than $16 million for hatchery improvements. Read how the neighboring island community plans to put the funding to work.'],
  'inside-ketchikan': ["lituya", "travel", "Another way to cross to Annette Island", "A March announcement outlined a shift from five days of service to seven for the Lituya. KRBD spoke with the mayor of Metlakatla about what more frequent sailings from Ketchikan mean for the island."],
  news: ['race','tourism','An engineless finish in Thomas Basin','Ketchikan marked the end of another Race to Alaska, with crews reaching the harbor under their own power or sail from Washington. KRBD looks back at the finish in its year-end edition.'],
  'captains': ["captain", "fishing", "Before the first busy weekend on the water", "In May, state biologists invited Ketchikan’s charter operators to a local briefing on the 2026 season. The announcement shows where skippers could take questions about changes to the rules."],
  'fishing-reports': ["river", "fishing", "Why the age of returning kings matters", "Research in Behm Canal points to a shift toward younger female Chinook. In a look at the Unuk River forecast, a state biologist explained why that can make one weak year harder to absorb."],
  'ketchikan-fishing-charters': ['king','fishing','The midseason change that mattered for kings','Alaska revised Southeast king salmon limits at the end of July. That adjustment expired in September, a good reason to check the order for your own sailing date.'],
  'ketchikan-salmon-fishing': ["bay", "fishing", "Where the Herring Bay boundary mattered", "A hatchery opening changed king salmon limits in a small corner of Ketchikan in June and July. The state’s map shows exactly where that summer exception applied before it expired."],
  'photos-videos': ['noaa','tourism','Watching for marine mammals at Berth IV','A new NOAA filing includes spring monitoring reports from the Ketchikan waterfront. The documents give a shore-level view of how observers track marine mammals near construction.'],
  contact: ['engine','travel','When the ferry puts your arrival on hold','Engine trouble delayed the Columbia in Ketchikan this November. If your sailing changes, send the vessel name and revised arrival time so we can check your pickup.']
};
const issue = {
  fishing: [
    ['rock','rockfish','A shorter window for some Southeast rockfish','For nonresident anglers, the 2027 Southeast Alaska season for demersal shelf rockfish will run from July 1 through August 25. The December 28 announcement replaces a year-round season for this group, which includes yelloweye and quillback.','Alaska Fish and Game says the timing helps protect yelloweye during reproduction in early summer. Its notice includes a species identification sheet, harvest limits and special rules for waters farther offshore.'],
    ['hal','halibut','What January will settle for halibut anglers','At its December meeting, the North Pacific Fishery Management Council recommended measures for guided halibut fishing in Southeast and Southcentral Alaska. Ketchikan falls in Area 2C. The Southcentral options under Area 3A apply to a different stretch of coast.','The council considered several possible catch allocations. The International Pacific Halibut Commission meets January 25–28 to decide the limits that guide the next step. Treat any early size chart for 2027 as provisional.'],
    ['pots','shrimp','Shrimp pot closure continues into 2027','Across Clarence Strait from Ketchikan, parts of Kasaan Bay and Skowl Arm will stay closed to sport and personal use shrimp pots throughout 2027. The state’s December 16 notice maps the boundary at Kasaan Point.','In the fall survey, the number of shrimp caught for the effort put in was among the lowest recorded since district surveys began in 2011. Biologists plan to reassess after next fall’s survey.']
  ],
  travel: [
    ['noaa','berth-iv','Why Berth IV is back in the Federal Register','Ketchikan Dock Company asked NOAA Fisheries to renew an authorization covering disturbance to marine mammals during work on its cruise berth in East Tongass Narrows. NOAA published the proposed renewal in December and set December 30 as the close of comments.','The filing includes two monitoring reports from May. For ship assignments, use the port schedule separately. A request to continue construction does not tell you where a particular vessel will tie up.'],
    ['summer','marine-highway','Summer ferry proposal covers five months','On November 30 the Alaska Marine Highway System released its proposed schedule for May 1 through September 30, 2027. For travelers boarding in Bellingham, the arrival date in Ketchikan matters as much as the departure day in Washington.','Use the draft to sketch your route. Before paying for a room or a charter, match both ends of the trip to the live ferry reservation calendar, including any space you need on the vehicle deck.'],
    ['port','ship-calendar','Ketchikan’s 2027 cruise calendar, one call at a time','The October revision of the ship calendar lets you compare days when several vessels arrive together with days when calls are spread apart. Find the date first, then follow your ship’s row across to the berth and hours.','A call at Ward Cove adds a transfer for anyone headed downtown. Check your final itinerary and the ship’s all-aboard time before agreeing on a meeting point.']
  ],
  tourism: [
    ['race','thomas-basin','The race that brought the finish line to Ketchikan','This year’s Race to Alaska gave Ketchikan a ringside seat for the end of an unusual passage from Washington. Crews made the trip without engines, relying on wind and muscle to reach Thomas Basin.','The local public radio team revisited the race in its December 28 roundup. The same retrospective looks across the water at growing cruise traffic on Prince of Wales Island.'],
    ['art','wearable-art','Wearable art returns to the Ted Ferry Civic Center','The arts council lists the opening performance of its Wearable Art Show for 7 p.m. on Thursday, February 4. Ketchikan artists build pieces for a moving model, so the performance is a chance to see how each design changes on the runway.','For a closer look at the work, the show moves to Main Street Gallery for an exhibit opening on February 12. The council lists a two-hour reception starting at 5 p.m.'],
    ['berry','blueberry','Three August days for the Blueberry Arts Festival','The 2027 festival is on Ketchikan’s calendar for August 6 through 8. That places the celebration on the first full weekend in August, when many visitors are also arranging a day on the water.','A ship in town for one afternoon will catch only part of the weekend. Compare the arts council’s listings with your hours in port as individual activities are announced.']
  ]
};
const title = 'Alaska News | Ketchikan Fishing and Travel | Svenson';
const description = 'Read Alaska News from Ketchikan for sport fishing updates, ferry and cruise schedules, waterfront projects and local festivals, with dated sources.';
const topics = Object.keys(issue);
const label = t => t.charAt(0).toUpperCase() + t.slice(1);
const esc = v => v.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const artwork=require('./issue-photos.json');
function illustration(id,topic){
 const {src,width,height,source,alt}=artwork[id];
 return '<div class="ak-art"><img width="'+width+'" height="'+height+'" src="'+src+'" alt="'+esc(alt)+'" loading="lazy" decoding="async"><div>'+byline(id,topic)+'<a href="'+esc(source)+'" target="_blank" rel="noopener noreferrer" aria-label="Illustrative photograph on Unsplash, '+esc(alt)+'">Illustration · Unsplash ↗</a></div></div>';
}
function byline(id,topic){
  const [date,source,url] = sources[id];
  return `<div class="ak-by"><small>`+label(topic)+`</small> · `+(['art','berry','meeting'].includes(id)?'Event ':'')+date+`</div>`;
}
function sourceLink(id){
  const [,source,url] = sources[id];
  return `<a class="ak-cite" href="`+esc(url)+`" target="_blank" rel="noopener noreferrer">`+esc(source)+` <span aria-hidden="true">↗︎</span></a>`;
}
const topicLink = topic => `<a href="/news/#`+topic+`">`+label(topic)+`</a>`;
function pane(key){
  const [id,topic,heading,body] = panes[key];
  return `<article class="ak-lead"><div data-news-visual></div><div class="ak-copy">`+byline(id,topic)+`<h3>`+esc(heading)+`</h3><p>`+esc(body)+`</p>`+sourceLink(id)+
   `<div class="ak-links"><a class="ak-all" href="/news/`+(key==='news'?'#latest':'')+`">Alaska News <span aria-hidden="true">→</span></a>`+[topic,...topics.filter(t=>t!==topic)].map(topicLink).join('')+`</div></div></article>`;
}
function digest(){
  return `<div id="latest" class="ak-issue"><div class="max">
   <div class="ak-mast"><div><span class="kicker">Ketchikan, Alaska</span><h2>From the waterfront</h2></div><div class="ak-date">Svenson Sportfishing · <time datetime="2026-12-30">December 30, 2026</time></div></div>
   <nav class="ak-links" aria-label="Alaska News sections">`+topics.map(topicLink).join('')+`<a href="/blog/">Fishing guide archive</a><a href="#read">Local resources</a></nav>`+
   topics.map(topic=>`<section id="`+topic+`" class="ak-section"><h2>`+label(topic)+`</h2><div class="ak-grid">`+issue[topic].map(([id,anchor,headline,lead,detail])=>`<article id="`+anchor+`">`+illustration(id,topic)+`<h3>`+esc(headline)+`</h3><p>`+esc(lead)+`</p><p>`+esc(detail)+`</p>`+sourceLink(id)+`</article>`).join('')+`</div></section>`).join('')+
   `<div class="ak-back"><a href="/blog/">Read all seven Ketchikan fishing guides →</a><a href="#latest">Back to this edition ↑</a></div></div></div>`;
}
function schema(doc){
  const graph = doc['@graph'] || [].concat(doc);
  const page = graph.find(g => g['@type']==='CollectionPage');
  if(!page) throw Error('No CollectionPage for Alaska News');
  page.name='Alaska News';
  page.description=description;
  const referenceList=graph.find(g=>g['@type']==='ItemList' && g['@id']===page.url+'#list-1');
  if(referenceList){
    referenceList.name='Ketchikan reference guides';
    page.mentions={'@id':referenceList['@id']};
  }
  const author = page.publisher;
  page.mainEntity = {'@type':'Blog','@id':page.url+'#latest',name:page.name,description,author,publisher:author,inLanguage:'en',
    blogPost:topics.flatMap(topic => issue[topic].map(([id,anchor,headline,lead,detail])=>({
      '@type':'BlogPosting','@id':page.url+'#'+anchor,url:page.url+'#'+anchor,headline,articleSection:label(topic),
      image:new URL(artwork[id].src,page.url).href,description:lead,dateModified:'2026-12-30',articleBody:lead+' '+detail,datePublished:'2026-12-30',citation:sources[id][2],author,publisher:author,inLanguage:'en'
    })))
  };
  return JSON.stringify(doc).replaceAll('<','\\u003c');
}
function landing(html){
  return html.replace(/<title>[^<]+<\/title>/,'<title>'+title+'</title>')
    .replace(/(<meta (?:name|property)="((?:(?:og|twitter):)?(?:title|description))" content=")[^"]+(")/g,(_,prefix,key,suffix)=>prefix+(key.endsWith('title')?title:description)+suffix)
    .replace('Ketchikan news and visitor notices</h1>','Alaska News</h1>')
    .replaceAll('Ketchikan news and notices','Alaska News')
    .replaceAll('Ketchikan news and visitor notices','Alaska News')
    .replace(/<span class="kicker">Inside Ketchikan<\/span><h1>Alaska News<\/h1><p>[^<]*<\/p><a href="#read" class="btn orange">Browse 6 articles/,'<span class="kicker">Fishing · Travel · Tourism</span><h1>Alaska News</h1><p>Start in Ketchikan with the latest fishing decisions, ship and ferry updates, and a look at what’s happening in town.</p><a href="#latest" class="btn orange">Read the latest')
    .replace('<section id="read"',digest()+'<section id="read"')
    .replace('<h2>Local notices</h2>','<h2>Ketchikan reference guides</h2>')
    .replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,(all,prefix,body,suffix)=>body.includes('"CollectionPage"')?prefix+schema(JSON.parse(body))+suffix:all);
}
function news(html,key){
  html = html.replace(/<div class="svm-pair [^"]*" data-menu="blog">[\s\S]*?<\/div>/g,m=>m.replace(/href="[^"]*\/blog\/"/,'href="/news/"').replaceAll('Fishing blog','Alaska News').replace('<b>Blog</b>','<b>News</b>'))
    .replaceAll('>Local news</a>','>Alaska News</a>').replaceAll('>Fishing blog</a>','>Fishing guides</a>')
    .replace(/(visual-menu\.js)(?:\?v=[^"]+)?"/g,'$1?v=ak20261230a"');
  if(!key) html = html.replace(/<span class="kicker">Fishing blog<\/span><h3>Notes from Clover Pass<\/h3><p>[^<]*<\/p><a href="\.\/blog\/" class="text-link">Read the blog/,'<span class="kicker">Alaska News</span><h3>Ketchikan headlines</h3><p>Read the latest from Southeast fisheries, ferry routes and events along the waterfront.</p><a href="/news/" class="text-link">Read Alaska News')
    .replace('>Local updates<svg','>Alaska News<svg');
  if(key==='news') html = landing(html);
  if(key==='blog') html = html.replace('<section id="read"','<div class="max ak-back"><a href="/news/">Read Alaska News for fishing updates, travel and tourism →</a></div><section id="read"');
  if(html.includes('id="wf-news"')){
    if(!panes[key]) throw Error('Missing Alaska News entry for '+key);
    html=html.replace(/(<div class="wf-pane" id="wf-news"[^>]*>)[\s\S]*?(<\/div><div class="wf-pane" id="wf-deals")/,(_,prefix,suffix)=>prefix+pane(key)+suffix)
      .replace(/(aria-controls="wf-news"[^>]*><svg[^>]*>.*?<\/svg>)News<\/button>/,'$1Alaska News</button>')
      .replace('</head>','<link rel="stylesheet" href="/alaska-news.css?v=ak20261230a"></head>');
    if(!html.includes('<div data-news-visual></div>'))throw Error('News markup changed on '+key);
  }
  return html;
}
function menu(s){
  const start=s.lastIndexOf(')("<div')+2,end=s.lastIndexOf(');');
  if(start<2 || end<=start) throw Error('Unknown visual-menu.js format');
  const original=JSON.parse(s.slice(start,end));
  const changed=original
    .replaceAll('Notes from Clover Pass','Alaska News')
    .replaceAll('aria-label="Fishing blog"','aria-label="Alaska News"')
    .replace('Read up on local species, planning a charter and taking your fish home.','Catch up on fishing, travel and tourism in Ketchikan and across Southeast Alaska.')
    .replace('href="/blog/">Read all posts','href="/news/">Read Alaska News')
    .replace('<strong>Fishing blog</strong>','<strong>Fishing guide archive</strong>')
    .replace('Browse all posts','Browse fishing guides')
    .replace('<strong>Local notices</strong>','<strong>Alaska News</strong>')
    .replace('Look up port updates, fishing reports and community calendars.','See what’s changing at the port, on the fishing grounds and around town.')
    .replace('Check local updates','Read the latest');
  if(!changed.includes('href="/news/">Read Alaska News')) throw Error('No Alaska News menu');
  return s.slice(0,start)+JSON.stringify(changed)+s.slice(end);
}
const css=`
.ak-issue{background:#f7f8f2;padding:clamp(32px,5vw,76px) 0 30px;color:#103340}
.ak-issue,.ak-section,.ak-issue article{scroll-margin-top:120px}
.ak-mast,.ak-back,.ak-links{display:flex;gap:12px 24px;align-items:center;flex-wrap:wrap}
.ak-mast,.ak-back{justify-content:space-between}
.ak-mast{border-bottom:2px solid #103340;padding-bottom:18px;align-items:end}
.ak-mast h2{font-size:clamp(34px,4.8vw,66px);margin:6px 0 0}
.ak-date,.ak-by{font-size:14px;font-weight:700;color:#406067}
.ak-by small{font-size:12px;letter-spacing:.09em;text-transform:uppercase;font-weight:800;color:#06675e}
.ak-issue nav.ak-links{display:flex;padding-block:12px}
.ak-links a,.ak-back a,.ak-cite{display:inline-flex;gap:.4em;align-items:center;min-height:44px;font-size:16px;font-weight:800;color:#06675e;text-decoration:underline;text-underline-offset:4px}
.ak-links a:hover,.ak-back a:hover,.ak-cite:hover{color:#143445}
.ak-section{border-top:1px solid #afc6bf;padding:32px 0 40px}
.ak-section h2{font-size:clamp(29px,3.2vw,46px);margin:0 0 24px}
.ak-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(26px,3.3vw,54px)}
.ak-grid article{display:flex;flex-direction:column;align-items:flex-start;border-top:4px solid #087368;padding-top:18px}
.ak-art{width:100%;display:flex;align-items:center;gap:16px;margin-bottom:8px}
.ak-art img{display:block;width:min(42%,144px);height:104px;object-fit:cover;border-radius:9px}
.ak-art div{min-width:0}
.ak-art a{display:inline-flex;align-items:center;min-height:44px;font-size:14px;color:#10645f;font-weight:600}
@media(max-width:420px){.ak-art img{width:36%;height:96px}}
.ak-grid article:first-child{border-color:#f79259}
.ak-grid h3,.ak-lead h3{font-size:clamp(25px,2.25vw,35px);line-height:1.12;margin:12px 0}
.ak-grid p,.ak-lead p{font-size:clamp(16px,1.22vw,19px);line-height:1.62;margin:0 0 14px;color:#33555d}
.ak-grid .ak-cite{margin-top:auto}
.ak-back{border-top:1px solid #afc6bf;padding-block:20px}
.ak-lead{display:grid;grid-template-columns:min(36%,420px) minmax(0,1fr);align-items:center;gap:clamp(20px,3vw,44px);padding:clamp(16px,2vw,32px);border:1px solid #ccdad5;border-radius:16px;background:#fff}
.ak-lead>img,.ak-lead>picture,.ak-lead>[data-news-visual]{display:block;width:100%;aspect-ratio:1.55;overflow:hidden;object-fit:cover;border-radius:12px}
.ak-lead [data-news-visual] img,.ak-lead>picture img{display:block;width:100%;height:100%;object-fit:cover}
.ak-lead>[data-news-visual]:empty{display:none}
.ak-lead:has(>[data-news-visual]:empty){grid-template-columns:1fr}
.ak-lead .ak-links{margin-top:12px}
.ak-links .ak-all{background:#086b62;color:#fff;padding:0 18px;border-radius:8px;text-decoration:none}
.ak-links .ak-all:hover{background:#103340;color:#fff}
@media(max-width:900px){.ak-grid{grid-template-columns:1fr}.ak-section{padding:22px 0}.ak-lead{grid-template-columns:1fr}.ak-lead>img,.ak-lead>picture,.ak-lead>[data-news-visual]{max-width:420px}.ak-links{gap:6px 16px}}
`;
news.prepare = out => {
  fs.mkdirSync(path.join(out,'assets/edition'),{recursive:true});
  for(const {src,bytes} of Object.values(artwork))fs.writeFileSync(path.join(out,src),Buffer.from(bytes,'base64'));
  const js=path.join(out,'visual-menu.js');
  fs.writeFileSync(js,menu(fs.readFileSync(js,'utf8')));
  fs.writeFileSync(path.join(out,'alaska-news.css'),css);
};
module.exports=news;
