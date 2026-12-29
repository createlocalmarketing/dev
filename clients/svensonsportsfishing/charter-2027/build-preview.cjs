// Sevalla preview. Keep preview metadata on the selected host, including redirect pages.
const fs = require('node:fs');
const path = require('node:path');
const previous = 'https://svenson-sportfishing-previe-e606j.kinsta.page';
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
function publish(rel) {
  const src = path.join(__dirname, rel);
  const dest = path.join(out, rel);
  const info = fs.lstatSync(src);
  if (info.isDirectory()) {
    fs.mkdirSync(dest, {recursive:true});
    for (const file of fs.readdirSync(src)) {
      if (!file.startsWith('.')) publish(path.join(rel, file));
    }
  } else if (!info.isFile()) {
    throw Error('Unexpected special file in preview: ' + rel);
  } else if (rel.endsWith('.html')) {
    const html = fs.readFileSync(src,'utf8').replaceAll(previous, preview);
    if (!html.includes('noindex') || !html.includes(preview + '/')) {
      throw Error('Check preview metadata for ' + rel);
    }
    fs.writeFileSync(dest,injectGuestUi(html,rel));
    pages++;
  } else {
    fs.copyFileSync(src,dest);
  }
}
for (const required of ['index.html','book.html','dashboard.html','directory/index.html','shop/index.html','blog/index.html']) {
  fs.accessSync(path.join(__dirname,required));
}
if (!fs.readFileSync(path.join(__dirname,'robots.txt'),'utf8').includes('Disallow: /')) throw Error('Missing preview exclusion');
fs.mkdirSync(out, {recursive:true});
for (const rel of roots) publish(rel);
for (const file of fs.readdirSync(__dirname)) {
  if (/\.(html|css|js)$/.test(file) || file === 'robots.txt') publish(file);
}
console.log('Prepared',pages,'preview pages for',preview);


// Every visitor page gets the same navigation, session state and section marks.
// Redirects and the isolated staff application have no visitor navigation.
function injectGuestUi(html,rel){
  if (!/<script[^>]+src="[^"]*\b(?:site|book)\.js(?:\?|")/.test(html))return html;
  const guides = {en:'trip-planning',es:'es',fr:'fr',de:'de',ja:'ja'};
  if (Object.values(guides).some(dir=>rel===dir+'/index.html')){
    const alternates = Object.entries({...guides,'x-default':guides.en}).map(([language,dir])=>
      '<link rel="alternate" hreflang="'+language+'" href="'+preview+'/'+dir+'/">').join('');
    html = html.replace(/<link[^>]*hreflang=[^>]+>/g,'').replace('</head>',alternates+'</head>');
  }
  const css='<link rel="stylesheet" href="/nav.css?v=3"><link rel="stylesheet" href="/icons.css?v=3">';
  const account='<script defer src="/angler.js?v=3"></script>';
  const ui='<script defer src="/nav.js?v=3"></script><script defer src="/icons.js?v=3"></script>';
  if (rel==='book.html'){
    html=html.replace(/<script defer src="book\.js[^"]*"><\/script>/,'');
    return html.replace('</head>',css+account+'<script defer src="/book.js?v=12"></script>'+ui+'</head>');
  }
  return html.replace('</head>',css+account+ui+'</head>');
}
