// Sevalla preview. Keep preview metadata on the selected host, including redirect pages.
const fs = require('node:fs');
const path = require('node:path');
// Read the source site's canonical origin so legacy preview domains stay out of this build config.
const canonical = fs.readFileSync(path.join(__dirname,'index.html'),'utf8').match(/<link rel="canonical" href="(https:\/\/[^"]+)"/);
if (!canonical) throw Error('A source canonical URL is required');
const previous = new URL(canonical[1]).origin;
const preview = 'https://svenson.createlocalmarketing.com';
const roots = `dashboard account fr ja about-svenson accessibility accessibility-statement advertise
alaska-fishing-guide alaska-history alaska-hunting-guide
all-day-fishing-charters assets blog boats-and-gear book captains contact
cruise-guests cruise-ship-fishing de deals directory editorial-policy es events
events-calendar faq fish-processing-and-shipping fish-processing-shipping
fishing-charters fishing-license fishing-reports fishing-seasons fleet-captain
gallery gilligan-salmon-tour hiking-trails inside-ketchikan ketchikan
ketchikan-fishing-charters ketchikan-halibut-fishing ketchikan-salmon-fishing
license-guide listing-policy news parks-public-lands photos-videos plan policies
privacy rates rates-availability real-estate reviews safety-guide
safety-survival salmon-halibut-combo-charter search shop site-map sitemap terms
things-to-do travel-guides trip-planning what-to-bring`.split(/\s+/);
const out = path.join(__dirname, 'dist');
let pages = 0;
// Configure the three finished media URLs at build time. No film source in this web root.
const visitorOrigin=new URL(process.env.SVENSON_VISITOR_BASE).origin;
const cinema=visitorOrigin+'/cinema/';
function screens(html){
  return html.replaceAll('__FRAME_ORIGIN__',visitorOrigin).replace(/(?:https:\/\/svenson\.createlocalmarketing\.com|(?:\.\.\/|\.\/)*)\/?assets\/(fishing-ketchikan-svenson-1080p\.mp4|ketchikan-harbor-clover-passage\.mp4|fishing-ketchikan-poster\.webp)/g,(_,name)=>cinema+name)
   .replace(/<video\b[^>]*>/g,tag=>tag.includes('/cinema/')?tag.replace('<video ','<video crossorigin="anonymous" '):tag);
}
function publish(rel) {
  const src = path.join(__dirname, rel);
  const dest = path.join(out, rel);
  const info = fs.lstatSync(src);
  if (info.isDirectory()) {
    fs.mkdirSync(dest, {recursive:true});
    for (const file of fs.readdirSync(src)) {
      if (!file.startsWith('.')) publish(path.join(rel, file));
    }
  } else if (rel==='mega.js')return;
  else if (!info.isFile()) {
    throw Error('Unexpected special file in preview: ' + rel);
  } else if (rel.endsWith('.html')) {
    const html = fs.readFileSync(src,'utf8').replaceAll(previous, preview);
    if (!html.includes('noindex') || !html.includes(preview + '/')) {
      throw Error('Check preview metadata for ' + rel);
    }
    let page=require('./search-copy.cjs')(require('./banner-photos.cjs')(injectGuestUi(html,rel),rel),rel);
    if(!page.includes('http-equiv="refresh"')){
      for (const step of ['guide-depth','directory-depth','visitor-edits','natural-copy','two-guides','media-seo']) page=require('./'+step+'.cjs')(page,rel);
    }
    // Only booking and dispatch need the full cruise calendar.
    if (page.includes('book.js?')||rel==='dashboard.html'){
      page=page.replace(/<script defer src="[^"]*engine\.js[^"]*"><\/script>/,
        '<script defer src="/cruise-schedule.js?v=20261002"></script><script defer src="/engine.js?v=11"></script>');
      if(page.includes('book.js?'))page=page.replace('<script defer src="/cruise-schedule.js','<script defer src="/ship-photos.js?v=20261230"></script><script defer src="/cruise-schedule.js');
      if(!page.includes('cruise-schedule.js')) throw Error('Missing ship schedule on '+rel);
    }
    fs.writeFileSync(dest,screens(page)
      .replace('Try the Ketchikan charter planner with sample dates, group pricing and license options.','Plan a charter from Clover Pass Marina with scheduled Ketchikan cruise calls, group rates and license options.')
      .replace('Fictional details only. No actual payments or bookings.', 'Use fictional guest details. No live bookings or payments.')
      .replace('src="dashboard.js"','src="dashboard.js?v=3"')
      .replaceAll('engine.js?v=8','engine.js?v=11')
      .replaceAll('book.css?v=7','book.css?v=9')
      .replaceAll('catalog.js?v=9','catalog.js?v=13')
      .replaceAll('book.js?v=14','book.js?v=18')
      .replaceAll('weather.js?v=10','weather.js?v=13')
      .replaceAll('weather.css?v=10','weather.css?v=14'));
    pages++;
  } else if (rel==='dashboard/frame.js') {
    fs.writeFileSync(dest,fs.readFileSync(src,'utf8').replaceAll('__FRAME_ORIGIN__',visitorOrigin));
  } else if (rel==='showcase.js') {
    const carousel=require('./deals-pages.cjs').showcase(fs.readFileSync(src,'utf8'));
    fs.writeFileSync(dest,require('./local-events.cjs').showcase(carousel.replace("function companion(panel){","function companion(panel){\n    if(panel.querySelector('.sv-copy .sv-pair'))return;")));
  } else if (rel==='angler.js') {
    // Configure the public, unauthenticated guest API origin at build time.
    const visitor = new URL(process.env.SVENSON_VISITOR_BASE);
    if(visitor.protocol!=='https:' || visitor.pathname!=='/visitor/' || visitor.username || visitor.password || visitor.hash || visitor.search)throw Error('Invalid guest API origin');
    const guestScript=fs.readFileSync(src,'utf8').replace("'__PUBLIC_VISITOR_ENDPOINT__'",JSON.stringify(visitor.href));
    fs.writeFileSync(dest, require('./cruise-copy.cjs').tripCard(guestScript));
  } else {
    fs.copyFileSync(src,dest);
  }
}
for (const required of ['index.html','book.html','dashboard.html','directory/index.html','shop/index.html','blog/index.html']) {
  fs.accessSync(path.join(__dirname,required));
}
if (!fs.readFileSync(path.join(__dirname,'robots.txt'),'utf8').includes('Disallow: /')) throw Error('Missing preview exclusion');
fs.mkdirSync(out, {recursive:true});
Object.assign(require('./contacts.cjs'),require('./directory-depth.cjs').contacts);
const places=require('./places.cjs'), harbor=require('./harbor.cjs'), waterfront=require('./waterfront.cjs');
let menu;
const build=async()=>{
await require('./photo-set.cjs')(out);
menu = require('./mega.cjs')(out);



for (const rel of roots) publish(rel);
fs.rmSync(path.join(out,'assets/svenson-ketchikan-fishing-charters.mp4'),{force:true});
for (const file of fs.readdirSync(__dirname)) {
  if (/\.(html|css|js)$/.test(file) || file === 'robots.txt') publish(file);
}
waterfront.prepare(out);
require('./guide-depth.cjs').catalog(out);
require('./media-seo.cjs').prepare(out);
require('./share-cards.cjs').prepare(out);
require('./one-use.cjs').prepare(out);
require('./two-guides.cjs').prepare(out);
require('./dec30-motion.cjs').prepare(out);
require('./dec30-news.cjs').prepare(out);
require('./guest-images.cjs').prepare(out);
require('./responsive.cjs').prepare(out);
require('./rate-tabs.cjs').prepare(out);
require('./dec30-links.cjs').prepare(out);
require('./dec30-clarity.cjs').prepare(out);
require('./dec30-entities.cjs').prepare(out);
require('./trip-comparisons.cjs').prepare(out);
require('./cruise-pages.cjs').prepare(out);
require('./visitor-fixes.cjs').prepare(out);
console.log('Prepared',pages,'preview pages for',preview);
};
build().catch(err=>{console.error(err);process.exitCode=1});


// Every visitor page gets the same navigation, session state and section marks.
// Redirects and the isolated staff application have no visitor navigation.
function injectGuestUi(html,rel){
  if (!/<script[^>]+src="[^"]*\b(?:site|book)\.js(?:\?|")/.test(html))return html;
  html=require('./cruise-copy.cjs')(html,rel);
  const descriptions={'combo-trip':'A mixed catch on the rack at Clover Pass Marina','salmon-action':'An angler holding a salmon at the dock','ketchikan-creek-street':'Colorful storefronts on the Creek Street boardwalk','ketchikan-tongass-trail':'Wooden trail through the Tongass rainforest'};
  html=html.replace(/<img [^>]*alt=""[^>]*>/g,tag=>{
    const file=tag.match(/assets\/([a-z-]+)\.webp/);
    if(!file||!descriptions[file[1]])return tag;
    return tag.replace('alt=""','alt="'+descriptions[file[1]]+'"');
  });
  html=(rel==='book.html'?require('./booking-header.cjs')(html,menu):menu(html,rel)).replace('site.js?v=9','site.js?v=11');
  // Keep the gallery deep link available before the carousel initializes.
  html=html.replace('<div class="gallery">','<div class="gallery" id="sv-read">');
  const directory=rel.startsWith('directory/');
  if (directory)html=places(html,rel).replace('directory-ui.js?v=1','directory-ui.js?v=2');
  html=waterfront(harbor(html,rel),rel);
  html=require('./charter-finder.cjs')(html,rel);
  // Keep the localized booking link with the marina contact details.
  const end=html.match(/<section class="ending">[\s\S]*?<\/section>/)?.[0];
  if(end){
    const booking=end.match(/<a [^>]*class="btn orange"[^>]*>[\s\S]*?<\/a>/)?.[0];
    const phone=/(<footer[^>]*><div class="max foot-grid"><div>[\s\S]*?<a [^>]*class="phone"[^>]*>[\s\S]*?<\/a>)/;
    if(!booking||!phone.test(html))throw Error('Missing footer contact on '+rel);
    const link=booking.replace('class="btn orange"','class="sv-foot-plan"').replace(/<svg[\s\S]*?<\/svg>/,'');
    html=html.replace(end,'').replace(phone,(_,contact)=>contact+link);
  }
  const guides = {en:'trip-planning',es:'es',fr:'fr',de:'de',ja:'ja'};
  if (Object.values(guides).some(dir=>rel===dir+'/index.html')){
    const alternates = Object.entries({...guides,'x-default':guides.en}).map(([language,dir])=>
      '<link rel="alternate" hreflang="'+language+'" href="'+preview+'/'+dir+'/">').join('');
    html = html.replace(/<link[^>]*hreflang=[^>]+>/g,'').replace('</head>',alternates+'</head>');
  }
  const css=(directory?'<link rel="stylesheet" href="/places.css?v=3">':'')+'<link rel="stylesheet" href="/mega.css?v=5"><link rel="stylesheet" href="/showcase.css?v=3">'+'<link rel="stylesheet" href="/nav.css?v=3"><link rel="stylesheet" href="/icons.css?v=3"><link rel="stylesheet" href="/actions.css?v=6"><link rel="stylesheet" href="/charter-brand.css?v=3">';
  const account='<script defer src="/angler.js?v=6"></script>';
  const ui='<script defer src="/nav.js?v=4"></script><script defer src="/icons.js?v=3"></script><script defer src="/visual-menu.js?v=4"></script>'+(directory?'<script defer src="/places.js?v=1"></script>':'')+'<script defer src="/showcase.js?v=6"></script>';
  if (rel==='book.html'){
    html=html.replace(/<script defer src="book\.js[^"]*"><\/script>/,'');
    return html.replace('</head>',css+account+'<script defer src="/book.js?v=14"></script>'+ui+'</head>');
  }
  html=html.replace('</head>',css+account+ui+'</head>');
  html=require('./local-events.cjs')(html,rel);
  html=require('./deals-home.cjs')(html,rel);
  html=require('./deals-pages.cjs')(html,rel);
  html=require('./booking-inline.cjs')(html,rel);
  return require('./charter-film.cjs')(html,rel,preview);
}
