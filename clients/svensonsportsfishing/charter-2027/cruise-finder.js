/* Shared by the static renderer and the interactive comparison. All times are Alaska local. */
(function(root){
'use strict';
const node=typeof module!=='undefined'&&module.exports;
const S=node?require('./engine.js'):root.Svenson;
const schedule=node?require('./cruise-schedule.js'):root.SvensonCruises;
const photos=node?JSON.parse(require('fs').readFileSync(__dirname+'/ship-photos.js','utf8').split('Object.freeze(')[1].split(');')[0]):root.SvensonShipPhotos;
const data=node?require('./cruise-data.json'):JSON.parse(document.getElementById('port-data').textContent);
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const path=name=>'/cruise-ships/'+photos[name].slug+'/';
const marks={
  boat:'M4 15l-2-5 10-3 10 3-2 5M6 9V4h12v5M12 4V1m0 7v7M2 18q2 3 5 0 2 3 5 0 2 3 5 0 3 3 5 0',
  date:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5',
  tag:'M3 3h9l9 9-9 9-9-9zM8 8h.2',
  down:'m5 9 7 7 7-7', external:'M13 4h7v7M20 4 9 15M9 5H4v15h15v-5',
  reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
  filter:'M3 6h18M3 12h18M3 18h18M8 4v4m8 2v4m-6 2v4',pin:'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  phone:'M7 3H3c0 10 8 18 18 18v-5l-5-2-2 2q-4-2-6-6l2-2z',
  lens:'M17 10A7 7 0 1 1 3 10a7 7 0 1 1 14 0m-2 5 6 6'
};
function icon(id){return '<svg class="cr-icon" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+marks[id]+'"/></svg>'}
const btn=(href,label,id='date',tone='',attrs='')=>'<a class="cr-btn '+tone+'" href="'+esc(href)+'" '+attrs+'>'+icon(id)+esc(label)+'</a>';
const dates=new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'});
const fmt=d=>dates.format(new Date(d));
const clock=m=>S.time(m).replace(' AM',' am').replace(' PM',' pm').replace(':00 ',' ');
const pair=(a,b)=>clock(a)+' – '+clock(b);
const port=c=>pair(S.minutes(c.arrival),S.minutes(c.departure));
const types={salmon:'Salmon',king:'King salmon',coho:'Coho salmon',pink:'Pink salmon',halibut:'Halibut',combo:'Salmon & halibut'};
const species=fish=>['halibut','combo'].includes(fish)?fish:'salmon';
const periods={king:['06-01','06-30','June'],coho:['07-15','09-15','mid-July to mid-September'],pink:['07-15','08-31','mid-July through August'],halibut:['07-01','08-31','July and August'],combo:['07-15','08-31','mid-July through August']};
function preferred(date,fish){const d=date.slice(5),p=periods[fish];return !p||(d>=p[0]&&d<=p[1])}
const months=['April','May','June','July','August','September','October'];
const fleet=new Map(),calls=[];
for(const [date,rows] of Object.entries(schedule)){
  for(const r of rows){
    const c={...r,date,open:true,...S.cruiseWindow({...r,date})};
    if(!fleet.has(c.ship))fleet.set(c.ship,[]);
    fleet.get(c.ship).push(c);calls.push(c);
  }
}
for(const [date,ship,arrival,departure] of data.extra){
  const rows=fleet.get(ship);
  if(!rows)throw Error('Unknown vessel '+ship);
  const c={ship,date,arrival,departure,line:rows[0].line,open:false};
  rows.push(c);calls.push(c);
}
const chronological=(a,b)=>a.date.localeCompare(b.date)||a.arrival.localeCompare(b.arrival)||a.ship.localeCompare(b.ship);
for(const rows of fleet.values())rows.sort(chronological);
const ships=[...fleet.keys()].sort((a,b)=>a.localeCompare(b));
const lines=[...new Set(calls.map(c=>c.line))].sort();
const emptyFleet={bookings:[],turnaround:60,sharing:false};
function options(c,fish='salmon',length=0){
  if(!c.open)return [];
  const target=species(fish);
  c.cache||={};
  if(!c.cache[target]){
    const q={ship:c.ship,date:c.date,travel:'cruise',anglers:2,privacy:'private',shuttle:true,species:target};
    c.cache[target]=S.durations(target).flatMap(hours=>S.slots({...q,hours},emptyFleet).filter(x=>x.available).map(({start,end})=>
      ({start,end,hours,target,extra:c.latest-end,slack:c.latest-end+start-c.earliest})
    )).sort((a,b)=>b.hours-a.hours||b.extra-a.extra||a.start-b.start);
  }
  return c.cache[target].filter(x=>!length||x.hours===+length);
}
function ranked(rows,filter={}){
  const {fish='salmon',length=0,month='',day='',line='',sort='best',search=''}=filter;
  const list=[];
  for(const c of rows){
    if((month&&c.date.slice(5,7)!==month)||(day&&c.date!==day)||(line&&c.line!==line)||
      !((c.line+' '+c.ship).toLowerCase().includes(search.toLowerCase().trim())))continue;
    const o=options(c,fish,length)[0];
    if(o)list.push({c,o,peak:preferred(c.date,fish)});
  }
  return list.sort((a,b)=>(sort==='date'?a.c.date.localeCompare(b.c.date):0)||
    Number(b.peak)-Number(a.peak)||b.o.hours-a.o.hours||b.o.slack-a.o.slack||b.o.extra-a.o.extra||chronological(a.c,b.c));
}
function plan(c,o,count=2,id=''){
  const params=new URLSearchParams({date:c.date,cruise:1,ship:c.ship,species:o.target,length:o.hours,start:o.start,anglers:count,privacy:'private',mode:'guided'});
  if(id)params.set('offer',id);
  return '/book.html?'+params;
}
function photo(name){return '/assets/ships/'+photos[name].slug+'.webp'}
function poster(name){return photos[name].port?'Ketchikan waterfront':name}
function filterForm(ship){
  const selector=(name,label,opts)=>'<label>'+label+'<select name="'+name+'">'+Object.entries(opts).map(([k,v])=>'<option value="'+esc(k)+'">'+esc(v)+'</option>').join('')+'</select></label>';
  const monthsList=Object.fromEntries(months.map((m,i)=>[String(i+4).padStart(2,'0'),m]));
  const month='<label>Month<select name="month"><option value="">All months</option>'+Object.keys(monthsList).sort().filter(k=>ship||(+k>4&&+k<10)).map(k=>'<option value="'+k+'">'+monthsList[k]+'</option>').join('')+'</select></label>';
  return `<form id="cr-filter" class="cr-filter" autocomplete="off">
    ${selector('fish','Target fish',types)}
    <label>Trip length<select name="length"><option value="">Longest that fits</option>${S.durations('salmon').map(n=>'<option value="'+n+'">'+n+' hours</option>').join('')}</select></label>
    ${month}
    ${ship?'':selector('line','Cruise line',{'':'All cruise lines',...Object.fromEntries(lines.map(l=>[l,l]))})+
    selector('sort','Sort results',{best:'Best fishing fit',date:'Earliest date'})}
    <button type="reset" class="cr-reset">${icon('reset')}Reset</button>
  </form><p id="cr-note" class="cr-note"></p>`;
}
function cards(list,filter={},limit=6){
  const seen=new Set();
  const unique=list.filter(({c})=>!seen.has(c.ship)&&seen.add(c.ship));
  const {fish='salmon',length=''}=filter;
  if(!list.length)return '<div class="cr-zero"><h3>No standard charter fits those filters</h3><p>Try a shorter charter or a different month. The ship directory includes stops with limited time ashore.</p>'+btn('/cruise-ships/#ships','See every ship','boat','cr-light')+'</div>';
  return `<div class="cr-cards">${unique.slice(0,limit).map(({c,o,peak})=>{
    const link=path(c.ship)+'?'+new URLSearchParams({date:c.date,fish,length,...(filter.month?{month:filter.month}:{})})+'#schedule';
    return `<article class="cr-card">
      <a class="cr-photo" href="${esc(link)}" aria-label="${esc(c.ship)} schedule"><img loading="lazy" width="640" height="360" src="${photo(c.ship)}" alt="${esc(poster(c.ship))}"><span>${icon('date')}${fmt(c.date)}</span>${photos[c.ship].port?'<small>Ketchikan waterfront</small>':''}</a>
      <div class="cr-details"><span class="cr-brand">${esc(c.line)}</span><h3><a href="${esc(link)}">${esc(c.ship)}</a></h3>
      ${periods[fish]?'<p class="cr-peak">'+(peak?'In the seasonal window':'Outside the seasonal window')+'</p>':''}
      <dl><div><dt>In port</dt><dd>${port(c)}</dd></div><div><dt>${o.hours} hr charter</dt><dd>${pair(o.start,o.end)}</dd></div></dl>
      <div class="cr-card-actions">${btn(link,'Dates & offers','boat','cr-light')}${btn(plan(c,o),'Plan trip','date')}</div></div>
    </article>`}).join('')}</div>
    ${limit<unique.length?'<button class="cr-btn cr-light cr-more" id="cr-more" type="button">'+icon('down')+'Show more ships ('+(unique.length-limit)+')</button>':''}`;
}
function noTrip(c,fish,length){
  if(!c.open)return 'Outside charter season';
  if(S.halibutHold(c.date)&&species(fish)!=='salmon')return 'Provisional halibut hold';
  if(length&&options(c,fish).length)return 'Try '+options(c,fish)[0].hours+' hours';
  return 'No scheduled start fits';
}
function table(rows,filter={}){
  const {fish='salmon',length='',month='',date=''}=filter;
  const visible=rows.filter(c=>!month||c.date.slice(5,7)===month);
  if(!visible.length)return '<p class="cr-zero">This ship has no published Ketchikan call that month. Select another month or reset the filters.</p>';
  return `<table class="cr-table"><caption class="sr">2027 Ketchikan port calls and ${esc(types[fish])} charter options in Alaska time</caption><thead><tr><th scope="col">Port date</th><th scope="col">Arrives</th><th scope="col">Departs</th><th scope="col">Fishing time</th><th scope="col">Charter preview</th></tr></thead>
    <tbody>${visible.map(c=>{
      const fits=options(c,fish,length),o=fits[0];
      return `<tr data-date="${c.date}" class="${c.date===date?'cr-chosen':''}"><th scope="row"><time datetime="${c.date}">${fmt(c.date)}</time>${c.date===date?'<small>Selected date</small>':periods[fish]&&preferred(c.date,fish)&&o?'<small>Seasonal pick</small>':''}</th>
        <td data-label="Arrives">${clock(S.minutes(c.arrival))}</td><td data-label="Departs">${clock(S.minutes(c.departure))}</td>
        <td data-label="Charter">${o?'<b>'+o.hours+' hr</b> · '+pair(o.start,o.end):noTrip(c,fish,length)}</td>
        <td>${o?btn(plan(c,o),'Plan trip','date'):c.open?btn('tel:+19076177465','Ask the crew','phone','cr-light'):'—'}</td></tr>`;
    }).join('')}</tbody></table>`;
}
function advice(filter){
  const p=periods[filter.fish];
  return (p?'Seasonal preference for '+types[filter.fish].toLowerCase()+' is '+p[2]+'. Other dates are shown for comparison. ':'')+
   (species(filter.fish)==='salmon'?'Salmon trips can target different runs. ':'Wednesday halibut holds are provisional. ')+
   'Check current rules and confirm your all-aboard time with the crew.';
}
function scoreText(list,ship){
  const best=list[0], count=new Set(list.map(x=>x.c.ship)).size;
  if(!ship)return count+(count===1?' ship · ':' ships · ')+list.length+' matching port '+(list.length===1?'call':'calls');
  return best?list.length+' matching '+(list.length===1?'date':'dates')+' · Best fit '+fmt(best.c.date)+' for '+best.o.hours+' hours':'No matching departure for these filters';
}
const api={esc,btn,icon,ships,lines,calls,fleet,path,fmt,port,pair,ranked,plan,photo,poster,filterForm,cards,table,advice,scoreText,photos,options};
if(node){module.exports=api;return}
const $=id=>document.getElementById(id);
const filter=$('cr-filter'),ship=$('cr-page').dataset.ship;
const rows=ship?fleet.get(ship):calls;
const embedded=$('cr-finder-tab');
let limit=6,chosen='',stored;
function params(){
  const f=Object.fromEntries(new FormData(filter));
  f.date=chosen;
  return f;
}
function sync(){
  const url=new URL(location.href);
  for(const el of filter.elements)if(el.name){
    const val=url.searchParams.get(el.name);
    el.value=[...el.options].find(x=>x.value===val)?.value??el.options[0].value;
  }
  chosen=ship&&rows.some(c=>c.date===url.searchParams.get('date'))?url.searchParams.get('date'):'';
  draw(false);
}
function draw(update=true,more=false){
  const lengths=S.durations(species(filter.elements.fish.value));
  const length=filter.elements.namedItem('length');
  for(const opt of length.options)opt.disabled=!!opt.value&&!lengths.includes(+opt.value);
  if(!lengths.includes(+length.value))length.value='';
  const f=params(), list=ranked(rows,f);
  if(!more)limit=6;
  $('cr-note').textContent=advice(f);
  $('cr-count').textContent=scoreText(list,ship);
  $('cr-results').innerHTML=ship?table(rows,f):cards(list,f,limit);
  if(ship){
    const row=document.querySelector('tr.cr-chosen');
    if(row&&location.hash==='#schedule'&&!update){
      const highlight=()=>requestAnimationFrame(()=>row.scrollIntoView({block:'center',behavior:'instant'}));
      if(document.readyState==='complete')highlight();else window.addEventListener('load',highlight,{once:true});
    }
    $('cr-compare').href='/cruise-ships/?'+new URLSearchParams({fish:f.fish,length:f.length,month:f.month})+'#compare';
    if(stored)showOffers();
  }
  if(update&&!embedded){
    const u=new URL(location.href);
    for(const [k,v] of Object.entries(f)){if(v)u.searchParams.set(k,v);else u.searchParams.delete(k)}
    history.replaceState(null,'',u);
  }
}
filter.addEventListener('change',()=>{chosen='';draw()});
filter.addEventListener('reset',()=>{chosen='';setTimeout(()=>draw(),0)});
filter.addEventListener('submit',e=>{e.preventDefault();draw()});
$('cr-results').addEventListener('click',e=>{
  if(!e.target.closest('#cr-more'))return;
  const index=limit;limit+=6;draw(false,true);
  document.querySelectorAll('.cr-photo')[index]?.focus({preventScroll:true});
});
if(embedded){
  const tabs=[$('cr-plan-tab'),embedded];
  const panels=tabs.map(t=>$(t.getAttribute('aria-controls')));
  function activate(i,focus=false){
    tabs.forEach((tab,j)=>{
      tab.tabIndex=i===j?0:-1;
      tab.setAttribute('aria-selected',String(i===j));
      panels[j].hidden=i!==j;
    });
    if(i===1&&!$('cr-results').children.length)draw(false);
    if(focus){
      tabs[i].focus({preventScroll:true});
      history.replaceState(history.state,'',i?'#compare-cruises':'#booking-easy');
    }
  }
  function reveal(hash){
    if(hash==='#compare-cruises'){
      activate(1);
      $('booking-easy').scrollIntoView({block:'start',behavior:'instant'});
    }else if(['#booking-easy','#charter-details','#sv-planner'].includes(hash))activate(0);
  }
  tabs.forEach((t,i)=>{
    t.addEventListener('click',()=>activate(i,true));
    t.addEventListener('keydown',e=>{
      const target={ArrowLeft:1-i,ArrowRight:1-i,Home:0,End:1}[e.key];
      if(target===undefined)return;
      e.preventDefault();activate(target,true);
    });
  });
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if(a&&a.origin===location.origin&&a.pathname===location.pathname&&!e.metaKey&&!e.ctrlKey)reveal(a.hash);
  });
  window.addEventListener('hashchange',()=>reveal(location.hash));
  $('sv-price-tabs').hidden=false;
  reveal(location.hash);
}else{
  window.addEventListener('popstate',sync);
  sync();
}
function showOffers(){
  const month=filter.elements.month.value;
  const offers=stored.map(deal=>{
    if(!deal?.active||deal.species!=='halibut')return '';
    const list=ranked(rows,{fish:deal.species,length:deal.hours,month});
    const match=list.find(x=>x.c.date===chosen)||list[0];
    if(!match)return '';
    const {c,o}=match, n=deal.min;
    if(!S.offerFor({date:c.date,offer:deal.id,hours:o.hours,species:o.target,anglers:n,privacy:'private'},{offers:[deal]}))return '';
    const desc='$'+Number(deal.base)+' off for '+n+' anglers'+(deal.extra?', plus $'+Number(deal.extra)+' off per extra angler up to '+Number(deal.max??6):'')+'.';
    return '<div class="cr-promo"><h4>'+esc(deal.title)+'</h4><p>'+desc+' '+(deal.freeShuttle?'Ask about free shuttle seats.':'')+'</p>'+
      btn(plan(c,o,n,deal.id),fmt(c.date)+' · '+o.hours+' hr halibut','tag')+'</div>';
  }).join('');
  $('cr-promos').innerHTML=offers?offers+'<p class="cr-fine">Preview pricing for the group. Taxes and licenses are separate. Confirm the offer, departure and shuttle seats with Svenson.</p>':'';
}
if(ship&&root.findCharterOffer){
 const deals=[['halibut',4],['halibut250',8]].filter(([,n])=>rows.some(c=>options(c,'halibut',n).length));
 Promise.all(deals.map(([id])=>root.findCharterOffer({id}).catch(()=>null))).then(results=>{stored=results;showOffers()});
}
})(globalThis);
