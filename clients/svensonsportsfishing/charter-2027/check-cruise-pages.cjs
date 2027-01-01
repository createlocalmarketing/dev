#!/usr/bin/env node
// Run: node check-cruise-pages.cjs <output-directory> [--baseline] [--finder-only]
// Independent of the page generator. Run on a clean build, with the published
// booking engine, the original May–September schedule and the other CLAA calls.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const args = process.argv.slice(2);
const build = path.resolve(args.find(a => !a.startsWith('--')) || 'build');
const root = __dirname;
const source = path.resolve(process.env.SHIP_QA_SOURCE||root);
const read = file => fs.readFileSync(file, 'utf8');
const engine = require(path.join(source,'engine.js'));
const schedule = require(path.join(source,'cruise-schedule.js'));
const records=require('./cruise-data.json');
const extra=records.extra;
const photos = {};
vm.runInNewContext(read(path.join(source, 'ship-photos.js')), {window: photos});
const snapshot = engine.seed();
const issues = [];
function check(ok, text) {
  if (!ok) issues.push(text);
  return !!ok;
}
const profiles = new Map();
const companies = new Set();
const byDate = new Map();
const expected = {ships:0, lines:0, inSeason:0, otherCalls:0, salmonFits:0, noFits:0, departures:0, holds:0, offers:{}};
const actual = {ships:0, rows:0, salmonFits:0, noFits:0, otherCalls:0, bookingLinks:0, shipLinks:0, offers:{}, salmonDepartures:0};
const slugToShip = new Map();
for(const [ship,photo] of Object.entries(photos.SvensonShipPhotos)) {
  check(!slugToShip.has(photo.slug), 'Duplicate ship slug '+photo.slug);
  slugToShip.set(photo.slug,ship);
}
function add(call) {
  const {ship,date} = call;
  const calls=profiles.get(ship)||new Map();
  check(!calls.has(date), 'Duplicate source call '+ship+' '+date);
  calls.set(date,call);
  profiles.set(ship,calls);
  byDate.set(ship+' '+date,call);
}
const minute = v => Number(v.slice(0,2))*60+Number(v.slice(3));
const request = (call,species,hours,anglers=2,offer) => ({
  date:call.date, ship:call.ship, species, hours, anglers, travel:'cruise',
  privacy:'private', shuttle:anglers<=14, ...(offer?{offer}:{})
});
const key = (h,start) => h+'h@'+start;
for(const [date,rows] of Object.entries(schedule)) {
  for(const row of rows) {
    companies.add(row.line);
    const call = {...row, date, fits:new Set(), offers:new Set(), inSeason:true};
    expected.inSeason++;
    const {earliest,latest} = engine.cruiseWindow(call);
    check(earliest===minute(row.arrival)+60 && latest===minute(row.departure)-60, row.ship+' '+date+' transfer window');
    if(engine.halibutHold(date)) expected.holds++;
    for(const hours of engine.durations('salmon')) {
      for(const slot of engine.slots(request(call,'salmon',hours),snapshot)) {
        if(slot.available) call.fits.add(key(hours,slot.start));
      }
    }
    for(const {id,species,hours,min,active} of snapshot.offers) {
      if(!active) continue;
      const q=request(call,species,hours,min,id);
      if(engine.offerFor(q,snapshot) && engine.slots(q,snapshot).some(s=>s.available)) {
        call.offers.add(id);
        expected.offers[id]=(expected.offers[id]||0)+1;
      }
    }
    expected.departures+=call.fits.size;
    if(call.fits.size) expected.salmonFits++; else expected.noFits++;
    add(call);
  }
}
for(const [date,ship,arrival,departure] of extra) {
  check(!Object.hasOwn(schedule,date), 'Extra call falls inside booking season '+date);
  add({date,ship,arrival,departure,inSeason:false,fits:new Set(),offers:new Set()});
  expected.otherCalls++;
}
expected.ships=profiles.size;
expected.lines=companies.size;
check(profiles.size===47 && companies.size===21, 'Expected 47 vessels on 21 lines');
check(expected.inSeason===702 && expected.otherCalls===14,'Expected 702 seasonal and 14 other 2027 calls');
for(const ship of profiles.keys())check(photos.SvensonShipPhotos[ship], 'No photo slug for '+ship);
console.log('Engine baseline',JSON.stringify(expected));
if(args.includes('--baseline')) return finish();
const base = 'https://svenson.createlocalmarketing.com';
const pages = new Map();
function scan(dir) {
  if(!fs.existsSync(dir))return;
  for(const f of fs.readdirSync(dir,{withFileTypes:true})){
    const target=path.join(dir,f.name);
    if(f.isDirectory())scan(target);
    else if(f.name.endsWith('.html')) {
      const route='/'+path.relative(build,target).replaceAll(path.sep,'/').replace(/index\.html$/,'');
      pages.set(route,read(target));
    }
  }
}
scan(path.join(build,'cruise-ships'));
const decode = s => s.replace(/&(amp|lt|gt|quot|apos|nbsp|ndash|mdash|#\d+|#x[\da-f]+);/gi, (_,c) =>
  c[0]==='#' ? String.fromCodePoint(c[1]==='x'?parseInt(c.slice(2),16):Number(c.slice(1))) :
    ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',ndash:'–',mdash:'—'})[c]);
const text = html => decode(html.replace(/<[^>]+>/g,' ')).replace(/\s+/g,' ').trim();
const field = (tag,name) => {
  const match=new RegExp('(?:^|\\s)'+name+'\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))','i').exec(tag);
  return match && decode(match[1]??match[2]??match[3]);
};
function links(html,route) {
  const result=[];
  for(const match of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const href=field(match[1],'href');
    if(!href) continue;
    let url;
    try{url=new URL(href,base+route)}catch{issues.push(route+' invalid URL '+href);continue}
    result.push({url,label:text(match[2]),index:match.index});
  }
  return result;
}
const profileRoute=ship=>'/cruise-ships/'+photos.SvensonShipPhotos[ship]?.slug+'/';
const incoming = new Set();
const checkedUrls = new Map();
function checkBooking({url,label},ship,call,route) {
  const p=url.searchParams;
  const where=route+' '+(call?.date||'outside schedule')+' '+label;
  actual.bookingLinks++;
  const linked = byDate.get(p.get('ship')+' '+p.get('date'));
  check(!ship || p.get('ship')===ship,where+' wrong vessel '+p.get('ship'));
  check(!call || p.get('date')===call.date,where+' wrong date '+p.get('date'));
  if(!check(linked?.inSeason,where+' invalid or out-of-season sailing '+url.search))return;
  const hours=Number(p.get('length')), start=Number(p.get('start')), species=p.get('species');
  const anglers=Number(p.get('anglers')??2), offer=p.get('offer');
  check(p.get('cruise')==='1' && (p.get('privacy')??'private')==='private', where+' cruise or privacy missing/invalid');
  check(!p.has('dates') && [...p.keys()].length===new Set(p.keys()).size,where+' duplicate or multi-day parameters');
  const q=request(linked,species,hours,anglers,offer);
  if(!check(engine.durations(species).includes(hours) && p.has('start') && Number.isInteger(start),where+' invalid trip or missing start '+url.search))return;
  const slot=engine.slots(q,snapshot).find(x=>x.start===start);
  if(!check(slot?.available,where+' invalid slot '+(slot?.reason || url.search)))return;
  check(start>=minute(linked.arrival)+60 && start+hours*60<=minute(linked.departure)-60,where+' invalid margin');
  check(species==='salmon'||!engine.halibutHold(linked.date),where+' halibut hold');
  if(offer) {
    check(linked.offers.has(offer)&&engine.offerFor(q,snapshot)&&engine.quote(q,snapshot).discount>0,where+' ineligible offer '+offer);
    actual.offers[offer]=(actual.offers[offer]||0)+1;
  }
  checkedUrls.set(url.href,q);
  return q;
}
const norm = v => v.toLowerCase().replace(/\s|\./g,'').replace(/:00(?=[ap]m)/g,'').replace(/[—−-]/g,'–');
const clock = m => norm(engine.time(m));
const dateFmt=new Intl.DateTimeFormat('en-US',{day:'numeric',month:'short',weekday:'short',timeZone:'UTC'});
function checkRow(html,call,q,start){
  const where=call.ship+' '+call.date;
  const tds=[...html.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map(m=>norm(text(m[1])));
  const printedDate=html.match(/<time\b[^>]*>([^<]+)<\/time>/i)?.[1];
  check(printedDate===dateFmt.format(new Date(call.date)),where+' wrong visible date '+printedDate);
  check(tds[0]===clock(minute(call.arrival))&&tds[1]===clock(minute(call.departure)),where+' wrong arrival/departure '+tds.slice(0,2));
  if(q) {
    const pair=clock(start)+'–'+clock(start+q.hours*60);
    check(tds[2]?.includes(pair)&&tds[2]?.includes(q.hours+'hr'),where+' displayed hours differ from booking URL');
  }
}
// Test each finder option against the source engine using the full fleet seed.
// Also check whether each ship and date produces the longest eligible trip
// and, where there is a tie, the earliest available start.
function auditFinder(finder) {
  let filters=0,checks=0,departures=0,bookings=0;
  check(finder.calls.length===byDate.size,'Wrong finder record count');
  for(const fish of ['salmon','king','coho','pink','halibut','combo']){
    const target=['halibut','combo'].includes(fish)?fish:'salmon';
    for(const length of [0,3,4,6,8,10]) {
      filters++;
      const ranking=finder.ranked(finder.calls,{fish,length});
      const rankingByDate=new Map(ranking.map(({c,o})=>[c.ship+' '+c.date,o]));
      check(ranking.length===rankingByDate.size,'Duplicate ranked call '+fish+' '+length);
      for(const c of finder.calls) {
        checks++;
        const id=c.ship+' '+c.date,where=id+' '+fish+' '+length;
        const call=byDate.get(id);
        if(!check(call,where+' unknown finder row'))continue;
        const options=call.inSeason?engine.durations(target).filter(h=>!length||length===h)
          .flatMap(h=>engine.slots(request(call,target,h),snapshot).filter(s=>s.available)
            .map(s=>({hours:h,start:s.start,end:s.end})))
          .sort((a,b)=>b.hours-a.hours||a.start-b.start):[];
        const result=finder.options(c,fish,length);
        const expected=options.map(o=>key(o.hours,o.start));
        const got=result.map(o=>key(o.hours,o.start));
        check(expected.join()===got.join(),where+' expected '+expected+' got '+got);
        const o=rankingByDate.get(id);
        check(!!o===!!options.length,where+' incorrect ranked status');
        if(o)check(o.start===options[0]?.start&&o.hours===options[0]?.hours,where+' wrong top result');
        for(const r of result){
          departures++;
          const p=new URL(finder.plan(c,r),base).searchParams;
          check(r.target===target && p.get('ship')===c.ship && p.get('date')===c.date &&
            p.get('cruise')==='1' && p.get('species')===target && +p.get('length')===r.hours &&
            +p.get('start')===r.start && r.end===r.start+60*r.hours, where+' invalid generated booking URL');
        }
        if(o)bookings++;
      }
    }
  }
  console.log('Interactive finder',JSON.stringify({filters,checks,departures,bookings}));
}
if(fs.existsSync(path.join(source,'cruise-data.json')))auditFinder(require(path.join(source,'cruise-finder.js')));
else if(args.includes('--finder-only'))throw Error('No finder data at '+source);
if(args.includes('--finder-only'))return finish();
const titles = new Set(),h1s=new Set(),descriptions=new Set();
const expectedSources = {
  ships:records.ships,
  sailings:records.lines,
  offers:records.offers
};
let operatorLinks=0,alternativeLinks=0;
function auditCards(html,route,sections=[]) {
  for(const m of html.matchAll(/<article\s+class="cr-card"[^>]*>([\s\S]*?)<\/article>/gi)) {
    const body=m[1], all=links(body,route);
    const detail=all.find(({url})=>url.pathname.startsWith('/cruise-ships/'));
    const plans=all.filter(({url})=>url.pathname==='/book.html');
    sections.push([m.index,m.index+m[0].length]);
    if(!check(detail&&plans.length===1,route+' invalid recommendation links'))continue;
    const ship=slugToShip.get(detail.url.pathname.split('/')[2]);
    const date=detail.url.searchParams.get('date');
    const call=byDate.get(ship+' '+date);
    if(!check(call,route+' invalid card '+ship+' '+date))continue;
    check(text(body).includes(ship),route+' missing card name '+ship);
    for(const link of all.filter(({url})=>url.pathname.startsWith('/cruise-ships/'))) {
      check(link.url.href===detail.url.href,route+' inconsistent ship detail links');
    }
    const q=checkBooking(plans[0],ship,call,route);
    const start=+plans[0].url.searchParams.get('start');
    const t=norm(text(body));
    check(t.includes(clock(minute(call.arrival))+'–'+clock(minute(call.departure))),route+' wrong card port times');
    check(q && t.includes(clock(start)+'–'+clock(start+q.hours*60)),route+' wrong card charter times');
  }
}
if(pages.has('/cruise-ships/'))auditCards(pages.get('/cruise-ships/'),'/cruise-ships/');
for(const [ship,calls] of profiles) {
  const route=profileRoute(ship);
  const html=pages.get(route);
  if(!check(html, 'Missing ship route '+route))continue;
  actual.ships++;
  const title=text(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]||'');
  const h1=[...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m=>text(m[1]));
  const desc=field((html.match(/<meta\b[^>]*name=["']description["'][^>]*>/i)||[''])[0],'content');
  check(title.toLowerCase().includes(ship.toLowerCase())&&!titles.has(title),route+' title missing vessel or duplicate');
  check(h1.length===1 && h1[0].toLowerCase().includes(ship.toLowerCase())&&!h1s.has(h1[0]),route+' invalid h1');
  check(desc&&!descriptions.has(desc),route+' missing or duplicate description');
  titles.add(title);h1s.add(h1[0]);descriptions.add(desc);
  const line=[...calls.values()].find(c=>c.line).line;
  const operatorUrls=new Set([expectedSources.ships[ship],expectedSources.sailings[line],expectedSources.offers[line]].map(x=>x.url));
  const renderedLinks=links(html,route);
  for(const url of operatorUrls) {
    check(renderedLinks.filter(x=>x.url.href===url).length===1,route+' missing or repeated operator link '+url);
    operatorLinks++;
  }
  const alternatives=html.match(/<div class="cr-other">([\s\S]*?)<\/div>/)?.[1]||'';
  const seenShips=new Set();
  for(const {url,label} of links(alternatives,route)) {
    const alt=slugToShip.get(url.pathname.split('/')[2]);
    check(alt!==ship&&!seenShips.has(alt),route+' duplicate recommendation '+alt);
    const date=url.searchParams.get('date');
    const c=byDate.get(alt+' '+date);
    if(check(c?.fits.size,route+' unknown or invalid recommended call '+alt+' '+date)) {
      const max=Math.max(...[...c.fits].map(v=>parseInt(v)));
      check(label.includes(alt)&&label.includes(dateFmt.format(new Date(date)))&&label.includes(max+' hours'),
        route+' misleading recommended call '+label);
    }
    seenShips.add(alt);
    alternativeLinks++;
  }
  const seen=new Set();
  let previous='';
  const sections=[];
  for(const row of html.matchAll(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi)){
    const date=field(row[1],'data-date');
    if(!date)continue;
    const where=ship+' '+date;
    const call=calls.get(date);
    actual.rows++;
    if(!check(call,where+' unlisted call'))continue;
    check(!seen.has(date),where+' duplicate row');
    check(date>previous,where+' dates are out of order');
    previous=date;seen.add(date);
    const fits=new Set(), offers=new Set();
    const anchors=links(row[2],route).filter(({url})=>url.pathname==='/book.html');
    if(!anchors.length)checkRow(row[2],call);
    for(const link of anchors) {
      const q=checkBooking(link,ship,call,route);
      checkRow(row[2],call,q,Number(link.url.searchParams.get('start')));
      if(q?.species==='salmon')fits.add(key(q.hours,Number(link.url.searchParams.get('start'))));
      if(q?.offer)offers.add(q.offer);
    }
    if(!call.inSeason) actual.otherCalls++;
    else if(fits.size)actual.salmonFits++;
    else actual.noFits++;
    check(!!fits.size===!!call.fits.size,where+' wrong salmon fit, '+call.fits.size+' possible starts');
    check(call.fits.size||!anchors.length,where+' booking shown on a no-fit date');
    for(const k of fits)check(call.fits.has(k),where+' unrecognized salmon start '+k);
    if(call.fits.size) {
      const longest=[...call.fits].sort((a,b)=>parseInt(b)-parseInt(a)||+a.split('@')[1]-b.split('@')[1])[0];
      check(fits.has(longest),where+' missing longest option '+longest);
    }
    actual.salmonDepartures+=fits.size;
    sections.push([row.index,row.index+row[0].length]);
  }
  for(const date of calls.keys())check(seen.has(date),ship+' '+date+' missing date');
  auditCards(html,route,sections);
  for(const link of renderedLinks) {
    if(link.url.pathname!=='/book.html'||sections.some(([a,b])=>link.index>=a&&link.index<b))continue;
    if(link.url.searchParams.has('ship')||link.url.searchParams.has('start'))checkBooking(link,ship,null,route);
  }
}
for(const [route,html] of pages) {
  if(route.startsWith('/cruise-ships/')&&route!=='/cruise-ships/')check(slugToShip.has(route.split('/')[2]),route+' unknown ship');
  for(const link of links(html,route)) {
    const {url}=link;
    if(url.origin!==base||!url.pathname.startsWith('/cruise-ships/'))continue;
    actual.shipLinks++;
    const dest=url.pathname.replace(/index\.html$/,'');
    if(!check(pages.has(dest),route+' broken ship link '+dest))continue;
    if(url.hash){
      const anchor=decodeURIComponent(url.hash.slice(1));
      check(pages.get(dest).includes('id="'+anchor+'"')||pages.get(dest).includes("id='"+anchor+"'"), route+' missing target '+dest+url.hash);
    }
    if(route!==dest)incoming.add(dest);
  }
}
for(const ship of profiles.keys())check(incoming.has(profileRoute(ship)),ship+' has no incoming ship links');
console.log('Rendered HTML',JSON.stringify({...actual,uniqueBookings:checkedUrls.size,operatorLinks,alternativeLinks}));
finish();
function finish() {
  if(issues.length){
    console.error(issues.slice(0,18).join('\n'));
    console.error('Failures:',issues.length);
    process.exitCode=1;
  }else console.log('PASS',args.includes('--baseline')?'schedule and booking engine':args.includes('--finder-only')?'interactive finder':'schedule, booking engine, ship profiles and internal ship links');
}
