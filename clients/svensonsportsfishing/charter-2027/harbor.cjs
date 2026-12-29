// Each map entry is built from the same directory profile and contact overrides
// as the local guide. Area-only records stay searches, never directions to a guessed address.
const fs = require('node:fs');
const path = require('node:path');
const contacts = require('./contacts.cjs');
const htmlText = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const entries = new Map();
const directory = path.join(__dirname,'directory/business');
for (const slug of fs.readdirSync(directory)) {
  const filename = path.join(directory,slug,'index.html');
  if (!fs.existsSync(filename)) continue;
  const body = fs.readFileSync(filename,'utf8').split('class="dr-profile">')[1].split('</aside>')[0];
  const read = re => (body.match(re)?.[1]||'').replace(/<[^>]+>/g,'').replaceAll('&amp;','&').replaceAll('&#x27;',"'").replaceAll('&quot;','"').trim();
  const {phone,address} = contacts[slug]||{};
  const title=read(/<h1>(.*?)<\/h1>/s), area=read(/<aside><h2>(.*?)<\/h2>/s);
  const street=address&&!/\b(Ketchikan|Saxman)\b/i.test(address)?address+', Ketchikan, AK':address||read(/<aside>.*?<p>(.*?)<\/p>/s);
  if (!title || !street) throw new Error('Missing directory location for '+slug);
  entries.set(slug,{slug,title,street,area,phone:phone||read(/href="tel:([^"]+)"/),href:'/directory/business/'+slug+'/'});
}
// Keep the charter desk's number separate from the resort's contact.
entries.set('marina',{slug:'marina',title:'Clover Pass Marina',street:entries.get('clover-pass-resort').street,
  phone:'(907) 617-7465',area:'Svenson Sportfishing',href:'/contact/'});
const itineraries = {
  'contact':['Find the marina','marina airport-ferry ketchikan-visitors-bureau downtown-shuttle'],
  'trip-planning':['Stops for your charter','marina safeway-ketchikan airport-ferry ketchikan-visitors-bureau fedex-ship-center'],
  'plan':['Around Ketchikan','marina airport-ferry inter-island-ferry-authority ketchikan-visitors-bureau downtown-shuttle'],
  'cruise-ship-fishing':['From the ship to the marina','marina ketchikan-visitors-bureau downtown-shuttle tongass-historical-museum alaska-fish-house']
};
const shapes={
  map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16M15 5v16',
  down:'M5 9l7 7 7-7',
  phone:'M6 3h3l2 5-3 2a14 14 0 0 0 6 6l2-3 5 2v3q0 3-3 3C10 20 4 14 3 6q0-3 3-3Z',
  route:'M12 2 22 12 12 22 2 12Z M9 15v-4h7m-3-3 3 3-3 3',
  open:'M14 4h6v6m0-6L9 15M10 4H4v16h16v-6',
  next:'M5 12h14m-6-6 6 6-6 6'
};
const icon=kind=>'<svg aria-hidden="true" width="18" height="18" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none" viewBox="0 0 24 24"><path d="'+shapes[kind]+'"/></svg>';
function prepare(slug) {
  const b=entries.get(slug);
  if(!b) throw new Error('Unknown map listing '+slug);
  const digits=b.phone.replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'');
  const precise=/^\d+\s/.test(b.street);
  const query=encodeURIComponent(precise?b.street:b.title+', '+b.street+(/\b(AK|Alaska)\b/i.test(b.street)?'':', Alaska'));
  return {...b,precise,query,call:digits.length===10?'+1'+digits:'',
    number:digits.length===10?digits.replace(/^(...)(...)(....)$/,'($1) $2-$3'):'',
    maps:'https://www.google.com/maps/search/?api=1&query='+query,
    directions:'https://www.google.com/maps/dir/?api=1&destination='+query};
}
module.exports=function harbor(html,rel){
  const dir=rel.startsWith('directory/'), page=rel.split('/')[0];
  if((!dir&&!itineraries[page]) || html.includes('id="harbor-map"')) return html;
  const profile=rel.match(/^directory\/business\/([^/]+)\//)?.[1];
  let slugs,heading,anchor;
  if(dir){
    if(!html.includes('class="max dr-main"')||rel.includes('submit-a-business')) return html;
    slugs=[...new Set([...html.matchAll(/data-kp-id="([^"]+)"/g)].map(m=>m[1]))];
    if(profile) {
      slugs.unshift(profile);
      if(slugs.length===1)slugs.push('marina');
      heading='Map your visit';
      anchor='<div class="dr-count"';
    } else {
      if(!slugs.length) return html;
      heading='Explore the map';
      anchor='</form>';
    }
  } else {
    [heading,slugs]=itineraries[page];
    slugs=slugs.split(' ');
    anchor={plan:'<div class="max related-title"',contact:'<div class="max story section"',
     'trip-planning':'<section class="ending"','cruise-ship-fishing':'<section class="feature '}[page];
  }
  const items=slugs.map(prepare), first=items[0];
  const linkTarget='target="_blank" rel="noopener noreferrer nofollow"';
  const list=items.map((b,i)=>`<li><a href="${htmlText(b.maps)}" ${linkTarget} data-location="${b.slug}" data-street="${htmlText(b.street)}" data-phone="${b.call}" data-profile="${b.href}" data-precise="${+b.precise}"${!i?' aria-current="location"':''}><span class="hb-pin" aria-hidden="true"></span><span><strong>${htmlText(b.title)}</strong><small>${htmlText(b.area)}</small></span>${icon('next')}</a></li>`).join('');
  const map=`<section class="hb${dir?'':' max'}" id="harbor-map" aria-labelledby="hb-title">
    <details class="hb-accordion">
      <summary class="hb-toggle" aria-controls="hb-content">
        <h2 id="hb-title">
          <span class="hb-heading"><span class="hb-kicker">${icon('map')} Ketchikan, Alaska</span>${heading}</span>
          <span class="hb-switch" aria-hidden="true"><span class="hb-show">Show map</span><span class="hb-hide">Hide map</span>${icon('down')}</span>
        </h2>
      </summary>
    <div id="hb-content">
    <div class="hb-shell">
      <div class="hb-sidebar"><div class="hb-label"><span>Places on the map</span><b id="hb-count">${items.length}</b></div><ul aria-label="Choose a place to show on the map">${list}</ul></div>
      <div class="hb-panel">
        <div class="hb-view"><noscript><iframe title="Map for ${htmlText(first.title)}" loading="lazy" src="https://www.google.com/maps?q=${first.query}&amp;output=embed" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></noscript></div>
        <div class="hb-detail">
          <div aria-live="polite" aria-atomic="true"><strong id="hb-name">${htmlText(first.title)}</strong><p id="hb-address">${htmlText(first.street)}</p><p id="hb-caution"${first.precise?' hidden':''}>Area search only. Confirm the meeting point before traveling.</p></div>
          <div class="hb-links">
          <a class="hb-route" ${linkTarget} href="${htmlText(first.directions)}"${first.precise?'':' hidden'}>${icon('route')} Directions</a>
          <a class="hb-call" ${first.call?'href="tel:'+first.call+'"':'hidden'}>${icon('phone')} <span>${first.number}</span></a>
          <a class="hb-profile" href="${first.href}"${first.href==='/'+rel.replace('index.html','')?' hidden':''}><span>${first.slug==='marina'?'Contact the crew':'View listing'}</span> ${icon('next')}</a>
          </div>
          <a class="hb-open" href="${htmlText(first.maps)}" ${linkTarget}>Open in Google Maps ${icon('open')}</a>
        </div>
      </div>
    </div>
    <div class="hb-head">${dir&&!profile?'<a href="#kp-results">View listings '+icon('next')+'</a>':'<a href="/directory/">All local places '+icon('next')+'</a>'}</div>
    </div></details></section>`;
  if (!html.includes(anchor)) anchor='</main>';
  if(anchor==='</form>') html=html.replace(/<form id="directory-filters"[\s\S]*?<\/form>/,form=>form+map);
  else html=html.replace(anchor,map+anchor);
  if (!html.includes('id="harbor-map"')) throw new Error('Missing map mount on '+rel);
  return html.replace('</head>','<link rel="stylesheet" href="/harbor.css?v=3"><script defer src="/harbor.js?v=3"></script></head>');
};
