'use strict';
(() => {
const S=window.Svenson, $=s=>document.querySelector(s);
const paths={
 copy:'M9 8h12v13H9zM5 16H3V3h12v2',edit:'M3 21l1-5L17 3l4 4L8 20zM14 6l4 4',
 boat:'M3 19q2 2 4 0t4 0 4 0 5 0M5 16l-2-5 9-3 9 3-2 5M6 9V5h12v4M10 5V2h4v3',
 book:'M5 4h14v17H5zM8 2v4m8-4v4M8 10h8m-8 4h5',
 match:'M4 5h3c4 0 6 14 10 14h4m-3-3 3 3-3 3M4 19h3q2 0 3.5-3M14 8q1.5-3 3-3h4m-3-3 3 3-3 3',
 manifest:'M3 12h2m4 0h12M3 6h2m4 0h12M3 18h2m4 0h12',
 license:'M3 4h18v13H9l-6 4zM7 9h10m-10 4h6',
 rates:'M3 6h7m4 0h7M3 18h10m4 0h4M3 12h2m4 0h12M10 4h4v4h-4zM5 10h4v4H5zM13 16h4v4h-4z',
 tag:'M3 3h9l10 10-9 9L3 12zM8 8h.2',
 pin:'M12 22c4-5 8-9 8-13a8 8 0 1 0-16 0c0 4 4 8 8 13zM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 reset:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
 external:'M9 4H4v16h16v-6M11 13 21 3m-8 0h8v8',
 menu:'M3 6h18M3 12h18M3 18h18',close:'m5 5 14 14M19 5 5 19',
 left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',plus:'M12 4v16M4 12h16',
 people:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 20a7 5 0 0 1 14 0M17 4a4 4 0 0 1 0 8m2 3q3 1 3 5',
 money:'M17 6c-1-3-10-3-10 2s10 3 10 8-9 5-11 2M12 2v20',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
 arrow:'M3 12h17m-6-6 6 6-6 6',check:'M4 12l5 5L20 6',
 print:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6z'
};
const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const pages={
 fleet:['Fleet dispatch','boat'],bookings:['Reservations','book'],match:['Boat matching','match'],
 manifests:['Crew manifests','manifest'],license:['Fishing licenses','license'],
 rates:['Trip rates','rates'],offers:['Promotions','tag']
};
const nav=$('#nav'), content=$('#content'), tools=$('#tools'), modal=$('dialog'), side=$('#side');
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2});
const cap=s=>s[0].toUpperCase()+s.slice(1);
const short=m=>S.time(m).replace(':00','').replace(' ','').toLowerCase();
const span=b=>short(b.start)+' – '+short(b.start+b.hours*60);
const crew=['','Axel','Leif','Conner','Sammy'];
const valid=s=>/^2027-\d\d-\d\d$/.test(s)&&s>='2027-05-01'&&s<='2027-09-30'&&!isNaN(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
const params=new URLSearchParams(location.search);
let date=valid(params.get('date'))?params.get('date'):S.today;
let current='fleet',data,rows,active,matches,filter='All',timer;
const timeDate=d=>new Date(d).toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric',timeZone:'UTC'});
const offset=(d,i)=>new Date(Date.parse(d)+i*864e5).toISOString().slice(0,10);
const pax=arr=>arr.reduce((n,x)=>n+x.anglers,0);
const value=(arr,k)=>arr.reduce((n,x)=>n+x.quote[k],0);
const dayByBoat=(boat)=>active.filter(b=>b.boat===boat);
const groups=boat=>dayByBoat(boat).filter(b=>S.group(data,b)[0]===b);
const parties=()=>active.filter(b=>b.groupId&&b.id===b.groupId);
const missing=b=>S.reminders(b).missing;
const orders=()=>active.filter(b=>!b.groupId||b.id===b.groupId);
const identityStatus=(b,i)=>b.invites[i]==='minor'?'Under 16 · Name only':b.invites[i]==='payer'?'Payer · Complete':b.detailsReady[i]?'Complete':b.invites[i]==='phone'?'Pending · Text invitation':b.invites[i]==='email'?'Pending · Email invitation':'Missing invitation';
// The same guest roster applies to every day. Dispatch and revenue stay per date.
const dailyParty=b=>S.itinerary(data,b).filter(x=>x.date===b.date);
const firstParty=b=>{
  const trip=S.itinerary(data,b);
  return trip.filter(x=>x.date===trip[0].date);
};
const orderMissing=b=>firstParty(b).flatMap(missing);
const countMissing=()=>active.reduce((sum,b)=>sum+missing(b).length,0);
const angler=(b,i)=>'Angler '+((b.offset||0)+i+1);
const departure=b=>b.start<660?'Early charter':b.start<900?'Midday charter':'Afternoon charter';
const trip=b=>b.hours===3?'Gilligan’s tour':b.species==='combo'?'Salmon & halibut':cap(b.species);
const view=b=>`<button class="text" data-view="${esc(b.id)}">${esc(b.id)} ${icon('right')}</button>`;
const tag=status=>`<span class="tag ${status==='Matching'?'orange':status==='Cancelled'?'grey':''}"><i></i>${esc(status)}</span>`;
const row=(key,v)=>`<div class="detail"><span>${key}</span><b>${v}</b></div>`;
const empty=(title,body,action='')=>`<div class="empty-state"><h3>${title}</h3><p>${body}</p>${action}</div>`;
const table=(head,body)=>`<div class="tablewrap"><table><thead><tr>${head.map(v=>`<th>${v}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>`;
const newLink=()=>`<a href="book.html?date=${date}" class="btn new">${icon('plus')}New booking</a>`;
function announce(message){
  const node=$('#toast');node.textContent=message;node.hidden=false;
  clearTimeout(timer);timer=setTimeout(()=>node.hidden=true,4500);
}
function result(r,success){
  modal.close();render();announce(!r.ok?r.error:r.persisted===false?'Storage unavailable. Changes only last on this page.':success);
}
function openPanel(title,body) {
  $('#panel').innerHTML=`<div class="head"><h2 id="dialog-title">${title}</h2><button class="close" data-dismiss aria-label="Close dialog">${icon('close')}</button></div><div class="padded stack">${body}</div>`;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function drawer(show){
  side.classList.toggle('shown',show);$('#shade').hidden=!show;$('#menu').setAttribute('aria-expanded',show);
  if(show)$('#close').focus();
}
function refresh() {
  data=S.state();
  rows=data.bookings.filter(b=>b.date===date).sort((a,b)=>a.start-b.start||a.boat-b.boat);
  active=rows.filter(S.active);matches=S.matches(date,data);
}
function render(){
  refresh();
  if(window.SvensonBridge){
    $('header .demo + .sub').textContent='Staging';
    $('footer').textContent='Sample reservations for staging. No real bookings, charges, refunds or messages.';
  }
  pages.match=data.sharing?['Boat matching','match']:['Multi-boat trips','people'];
  $('.demo').innerHTML='<i></i>'+ (data.sharing?'Other operator demo':'Svenson preview');
  current=Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):'fleet';
  const config=['rates','offers'].includes(current);
  const category=config?'Settings':'Operations';
  nav.innerHTML=Object.entries(pages).map(([k,[title,ic]])=>`${k==='fleet'?'<small>Operations</small>':k==='rates'?'<small>Settings</small>':''}<a href="#${k}" ${current===k?'aria-current="page"':''}>${icon(ic)}${title}${k==='match'&&matches.length?`<span class="count">${matches.length}</span>`:''}</a>`).join('');
  $('#category').textContent=category;
  $('h1').textContent=pages[current][0];document.title=pages[current][0]+' | Svenson Sportfishing';
  const picker=`<div class="date"><button aria-label="Previous day" data-diff="-1" ${!valid(offset(date,-1))?'disabled':''}>${icon('left')}</button><input type="date" id="date" min="2027-05-01" max="2027-09-30" aria-label="Dispatch date" value="${date}"><button aria-label="Next day" data-diff="1" ${!valid(offset(date,1))?'disabled':''}>${icon('right')}</button></div>`;
  tools.innerHTML=config?(current==='offers'?`<button class="btn solid" data-deal="">${icon('plus')}New promotion</button>`:''):picker+(current==='manifests'?`<button class="btn" data-print>${icon('print')} Print</button>`:newLink());
  content.innerHTML=(['fleet','bookings'].includes(current)?pendingAlert():'')+({fleet,bookings:reservations,match:matching,manifests,license:licenses,rates,offers})[current]();
}
function setDate(next) {
  if(!valid(next))return render();
  date=next;filter='All';
  const url=new URL(location.href);url.searchParams.set('date',date);history.replaceState(null,'',url);
  render();
}
function pendingAlert(){
  const outstanding=countMissing();
  if(!outstanding)return '';
  const missingCount=active.reduce((n,b)=>n+b.invites.filter((v,i)=>!b.detailsReady[i]&&!['phone','email'].includes(v)).length,0);
  const count=orders().filter(b=>orderMissing(b).length).length;
  return `<section class="form-alert" role="status">
    <span class="mark">${icon('license')}</span>
    <div><h2>${outstanding} angler form${outstanding===1?'':'s'} outstanding</h2>
    <p>${missingCount} missing invitations · ${outstanding-missingCount} pending responses · ${count} order${count===1?'':'s'}</p></div>
    <a class="btn" href="#license">Review guest forms ${icon('arrow')}</a></section>`;
}
function stats(){
  const n=active.filter(x=>x.status==='Matching').length;
  const trips=S.boats.flatMap(groups);
  const list=[
    ['boat','Departures',trips.length,`${new Set(active.map(b=>b.boat)).size} of 4 boats in use`],
    ['people','Anglers',pax(active),`${pax(active.filter(b=>b.shuttle))} need a shuttle`],
    data.sharing?['match','Awaiting a match',n,`${matches.length} compatible ${matches.length===1?'pair':'pairs'}`]:
      ['people','Private orders',orders().length,`<a class="text" href="#match">${parties().length} multi-boat trips →</a>`],
    ['money','Charter value',money(value(active,'net')),`${money(value(active.filter(b=>b.status==='Confirmed'),'net'))} confirmed`]
  ];
  return `<section class="card stats" aria-label="Selected day totals">${list.map(([ic,name,n,note])=>`<div class="stat"><div class="row">${icon(ic)}${name}</div><strong>${n}</strong><div class="sub">${note}</div></div>`).join('')}</section>`;
}
function sail(b,mobile=false){
  const n=pax(S.group(data,b)), label=b.hours===3?'Gilligan’s':cap(b.species);
  const orange=b.status==='Matching'?'orange':'';
  const type=b.privacy==='private'?'Private':S.group(data,b).length>1?'Shared':cap(b.privacy);
  const details=`${span(b)} · ${n} ${n===1?'angler':'anglers'}`;
  if(mobile)return `<button class="mobitem ${orange}" data-view="${b.id}"><span>${label} · ${type}<span class="sub">${details}</span></span>${icon('right')}</button>`;
  return `<button class="sail ${orange} ${b.hours===3?'short':''}" data-view="${b.id}" style="left:${(b.start-360)/840*100}%;width:${b.hours/14*100}%" aria-label="${type} ${label}, ${details}, ${b.status}"><span class="line">${label} · ${b.hours}h${b.hours>=4?' · '+type:''}</span><span class="line">${b.hours===3?n+' anglers':details}</span></button>`;
}
function schedule(){
  const labels=['6 am','8 am','10 am','12 pm','2 pm','4 pm','6 pm','8 pm'];
  const boat=i=>`<div class="boat"><span class="mark">${icon('boat')}</span><div><b>Boat ${i}</b><span class="sub">Capt. ${crew[i]}</span></div></div>`;
  return `<section class="card"><div class="head"><div><h2>Boat schedule</h2><div class="sub">${timeDate(date)} · Alaska time</div></div><div class="legend"><span><i></i>Confirmed</span>${data.sharing?'<span><i></i>Matching</span>':''}<span><i></i>Open time</span></div></div>
    <div class="grid desktop"><div class="schedule"><div class="axis"><span>Vessel</span><div class="ticks">${labels.map(l=>`<span>${l}</span>`).join('')}</div></div>
      ${S.boats.map(i=>`<div class="lane">${boat(i)}<div class="track ${groups(i).length?'':'empty'}">${groups(i).map(b=>sail(b)).join('')||`<a href="book.html?date=${date}">+ Available all day</a>`}</div></div>`).join('')}
    </div></div>
    <div class="mobile">${S.boats.map(i=>`<div class="boat"><div class="row"><span class="mark">${icon('boat')}</span> <b>Boat ${i}</b></div><span class="sub">Capt. ${crew[i]}</span></div>${groups(i).map(b=>sail(b,true)).join('')||`<a class="mobitem" href="book.html?date=${date}">Available all day ${icon('plus')}</a>`}`).join('')}</div>
    <div class="footline">${icon('clock')} 60 minutes between trips · Six anglers per boat${S.halibutHold(date)?' · Salmon only · provisional halibut hold':''}</div></section>`;
}
function matchCard(m){
  const {a,b,count}=m;
  return `<div class="pair"><div class="row"><span class="mark">${icon('match')}</span><div><h2>${count} anglers can fish together</h2><p>Boat ${a.boat} and Boat ${b.boat} · ${cap(a.species)} · ${span(a)} · Free up Boat ${b.boat}</p></div></div><button class="btn" data-merge="${a.id},${b.id}">Review match ${icon('arrow')}</button></div>`;
}
function listTable(arr) {
  return arr.length?table(['Reservation','Trip','Departure','Boat','Anglers','Status','Value'],arr.map(b=>`<tr>
    <td>${view(b)}${b.tripId?`<div class="sub">Multi-day · ${esc(b.tripId)}</div>`:''}${S.active(b)&&missing(b).length?`<br><button class="text danger" data-forms="${esc(b.id)}">${missing(b).length} missing form${missing(b).length>1?'s':''}</button>`:''}${b.groupId?`<div class="sub">Party of ${b.partySize} · ${esc(b.groupId)}</div>`:''}</td><td><b>${trip(b)} · ${b.hours}h</b><div class="sub">${cap(b.privacy)}</div></td><td data-lbl="Departure">${S.time(b.start)}<div class="sub">${departure(b)}</div></td><td data-lbl="Boat">${b.boat} · ${crew[b.boat]}</td><td data-lbl="Anglers">${b.anglers}</td><td>${tag(b.status)}</td><td data-lbl="Before tax"><b>${money(b.quote.net)}</b></td></tr>`).join('')):empty('No reservations here','Choose another date or try a sample reservation.',newLink());
}
function fleet(){
  return stats()+schedule()+(matches.length?matchCard(matches[0]):'')+`<section class="card"><div class="head"><h2>Reservations</h2><a class="text" href="#bookings">View all ${icon('arrow')}</a></div>${listTable(active.slice(0,5))}</section>`;
}
function reservations(){
  return `<section class="card"><div class="head"><h2>${timeDate(date)}</h2><select id="filter" aria-label="Filter reservations">${(data.sharing?['All','Confirmed','Matching','Cancelled']:['All','Confirmed','Cancelled']).map(f=>`<option ${f===filter?'selected':''}>${f}</option>`).join('')}</select></div>${listTable(rows.filter(b=>filter==='All'||b.status===filter))}</section>`;
}
function partyCard(b){
  const group=dailyParty(b);
  return `<section class="card padded stack">
    <div class="row between wrap"><h2>${b.partySize} anglers · ${group.length} boats</h2><span class="tag">Group ${esc(b.groupId)}</span></div>
    <p>${timeDate(b.date)} · ${departure(b)} · ${span(b)} · ${trip(b)} · ${b.hours}h</p>
    <div class="smallgrid">${group.map(x=>`<div class="callout stack">
      <div class="row wrap between"><b>Boat ${x.boat} · Capt. ${crew[x.boat]}</b>${view(x)}</div>
      ${row('Anglers '+(x.offset+1)+'–'+(x.offset+x.anglers),x.anglers+' × '+money(x.quote.rate))}
      ${row('Before tax',money(x.quote.net))}
    </div>`).join('')}</div>
    <div><button class="text" data-forms="${esc(b.id)}">Review order · ${orderMissing(b).length} forms pending ${icon('right')}</button></div>
    ${row('Combined fare',money(value(group,'net')))}
    ${row('Combined total including estimated tax and extras',money(value(group,'total')))}
  </section>`;
}
function matching(){
  if(!data.sharing)return `<section class="pair"><div><h2>One departure, up to four boats</h2><p>Seven anglers ride four on one boat and three on another. Each boat uses its own rate.</p></div>
    <a class="btn" href="book.html?date=${date}&anglers=7&species=combo&length=8">Try a party of seven ${icon('arrow')}</a></section>
    ${parties().map(partyCard).join('')||`<section class="card">${empty('No multi-boat trips on '+timeDate(date),'Book seven or more anglers to see the split and combined fare here.')}</section>`}`;

  return (matches.map(matchCard).join('')||`<section class="card">${empty('No compatible pairs','Groups must have the same trip, date, departure and duration, with four to six anglers together.')}</section>`)+`<div class="notice">Only shared and open groups can pair. Private bookings stay on their own boat. Merging preserves each party’s reservation and releases one boat for the same time.</div><section class="card"><div class="head"><h2>Shared and open parties</h2></div>${listTable(active.filter(b=>b.privacy!=='private'))}</section>`;
}
function manifests(){
  const vans=active.filter(b=>b.shuttle);
  const pickups=[...new Set(vans.map(b=>b.start))];
  return `<section class="card"><div class="head"><h2>Shuttle pickups</h2><span class="sub">14 seats · To Clover Pass Marina · Confirm pickup time with the crew</span></div>${pickups.length?table(['Charter start','Cruise ship','Seats on run','Boat'],vans.map(b=>`<tr><td data-lbl="Charter start">${S.time(b.start)}</td><td>${esc(S.sailing(b.date,b.ship)?.ship||'Confirm ship')} · ${view(b)}</td><td data-lbl="Seats on run">${pax(vans.filter(x=>x.start===b.start))} / 14</td><td data-lbl="Boat">${b.boat}</td></tr>`).join('')):empty('No pickups scheduled','Guests for this day are meeting at the marina.')}</section>
    <div class="smallgrid">${S.boats.map(i=>`<article class="card padded stack"><div class="row between"><h2>Boat ${i} · Capt. ${crew[i]}</h2>${icon('boat')}</div>${dayByBoat(i).map(b=>`<div class="rule"></div><div class="row between">${view(b)} ${tag(b.status)}</div>${row(span(b),cap(b.species)+' · '+b.anglers+' anglers')}${row('Processing',b.processing?'Requested':'No')}${row('Balance',money(b.quote.balance))}`).join('')||'<p class="sub">No trips assigned.</p>'}${dayByBoat(i).length?`<button class="btn" data-crew="${i}">${icon('license')}Preview captain text</button>`:''}</article>`).join('')}</div>`;
}
const licenseName=code=>code==='self'?'Guest handles':code==='exempt'?'Exemption claimed':code==='covered'?'Existing coverage':S.products[code].label;
function creditRow(b,c,i){
  const key=esc(b.id)+','+i+',';
  const act=(name,title,style='')=>`<button class="btn ${style}" data-credit="${key+name}">${title} ${icon('right')}</button>`;
  const actions=[];
  if(c.status==='Pending')actions.push(act('arrive','Confirm arrival','solid'),act('miss','No-show'));
  if(['Pending','Arrived'].includes(c.status))actions.push(act('cancel','Cancel license request'));
  if(c.cancelled&&c.service&&!c.feeReturned)actions.push(act('refundFee','Record fee return'));
  if(c.status==='Arrived')actions.push(act('issue','Record dockside issue','solid'));
  if(['No-show','Cancelled'].includes(c.status))actions.push(act('return','Record state credit return'));
  if(c.noShow&&c.service&&!c.retained)actions.push(act('retain','Retain agreed fee'));
  const status=c.status==='Issued externally'?'Applied · issued at dock':c.status==='Returned'?(c.noShow?'No-show · state credit returned':'State credit returned'):c.status;
  const review=['No-show','Cancelled'].includes(c.status);
  return `<li class="credit"><div class="row between wrap"><b>${angler(b,i)}</b><span class="tag ${review?'orange':c.status==='Pending'||!c.price?'grey':''}">${status}</span></div>
    <div>${licenseName(c.code)}</div><div class="sub">${identityStatus(b,i)}</div>
    ${c.price?`<div class="sub">Planned start ${timeDate(b.date)}, 2027 · ${S.time(b.start)} AK</div>
    ${row(review?'State amount for review':c.applied?'State amount applied':c.status==='Returned'?'State amount returned':'State amount held',money(c.price))}
    ${row('Online booking fee · '+c.items+(c.items===1?' item':' items')+' × '+money(b.quote.itemFee),money(c.service)+(c.retained?' retained':c.feeReturned?' returned':(c.noShow||c.cancelled)&&c.service?' for review':''))}
    ${c.code.startsWith('stamp')?'<p class="sub">Verify existing sport fishing license first.</p>':''}
    ${c.updated?`<p class="sub">Updated ${new Date(c.updated).toLocaleString('en-US',{timeZone:'America/Anchorage'})} AK</p>`:''}
    ${actions.length?`<div class="row wrap">${actions.join('')}</div>`:''}`:''}</li>`;
}
function credits(){
  const assisted=rows.filter(b=>b.quote.assisted);
  const all=assisted.flatMap(b=>b.credits.filter(c=>c.price));
  const held=all.filter(c=>['Pending','Arrived'].includes(c.status)).reduce((v,c)=>v+c.price,0);
  const review=all.filter(c=>['No-show','Cancelled'].includes(c.status)).reduce((v,c)=>v+c.price,0);
  const kept=all.filter(c=>c.retained).reduce((v,c)=>v+c.service,0);
  return `<section class="card padded stack"><div class="row wrap between"><h2>Trip-day license credits</h2><a class="text" href="#rates">Set online booking fee ${icon('arrow')}</a></div>
    <div class="notice">This preview models a trip-day credit. Svenson is an appointed vendor for dockside sales. Advance collection is pending approval. Confirm arrival and eligibility, then record issuance after the dockside sale. No license is issued here.</div>
    ${row('State amount held for arrival',money(held))}${row('Unissued state amount for review',money(review))}${row('Online booking fees retained on no-show',money(kept))}
    <p class="sub">No-show and cancellation credits require separate review. The state amount is never forfeited here. A separately accepted online booking fee can be marked retained on a guest no-show.</p>
    <a class="text" href="https://www.adfg.alaska.gov/index.cfm?adfg=sportlicense.prices" target="_blank" rel="noopener noreferrer">Check ADF&amp;G nonresident prices ${icon('external')}</a></section>
    ${assisted.map(b=>`<section class="card padded stack"><div class="row wrap between"><h2>${view(b)} · Boat ${b.boat}</h2>${tag(b.status)}</div>
    <div class="sub">${timeDate(b.date)} · ${span(b)} · ${b.king?'King salmon targeted':'No king preference'} · ${b.anglers} anglers · ${b.anglers>=2?'50% off online booking fees':'Solo rate'} · Terms accepted in demo</div>
    <ul class="credit-grid">${b.credits.map((c,i)=>creditRow(b,c,i)).join('')}</ul></section>`).join('')||`<section class="card">${empty('No trip-day credits','There are no assisted purchases for this date.')}</section>`}`;
}
function creditAction(key){
  const [id,i,action]=key.split(','),b=rows.find(x=>x.id===id),c=b.credits[Number(i)];
  const details={
    arrive:['Confirm arrival','Record arrival for this angler. The credit remains held until dockside issuance is verified.'],
    issue:['Record dockside issue',`Mark ${money(c.price)} as applied only if the product was issued through an authorized channel. This action does not issue a license.`],
    cancel:['Cancel this license request',`Hold ${money(c.price)} in unissued state credit and ${money(c.service)} in online booking fees for review. This keeps the charter and all other anglers’ selections unchanged.`],
    refundFee:['Record online fee return',`Simulate returning ${money(c.service)} in online booking fees for this angler. The state credit is handled separately.`],
    miss:['Record a no-show',`Hold ${money(c.price)} for review. No state amount will be forfeited. The separate ${money(c.service)} online booking fee remains unchanged until reviewed.`],
    return:['Record state credit return',`Simulate returning the unissued ${money(c.price)} state amount. This does not change the separate online booking fee.`],
    retain:['Retain agreed fee',`Record ${money(c.service)} of the agreed online booking fee as retained for a guest no-show. The state amount remains separate.`]
  }[action];
  openPanel(details[0],`<h3>${esc(id)} · ${angler(b,Number(i))}</h3><p>${licenseName(c.code)}</p><p>${details[1]}</p><div class="row wrap"><button class="btn" data-dismiss>${icon('left')} Go back</button><button class="btn solid" data-apply="${esc(key)}">${icon('check')} Confirm simulation</button></div>`);
}


function guestRow(b,i){
  const kind=b.invites[i],ready=b.detailsReady[i],fixed=['payer','minor'].includes(kind);
  const number=1+i+(b.offset||0),order=b.groupId||b.id,where=esc(b.id)+','+i;
  const link='book.html?invite='+encodeURIComponent(order)+'&amp;guest='+number;
  const records=data.log.filter(l=>l.id===b.id&&l.index===i);
  return `<div class="passenger">
    <div class="row between wrap"><b>${angler(b,i)}</b><span class="tag ${ready?'':'orange'}">${identityStatus(b,i)}</span></div>
    <div class="sub">${licenseName(b.licenses[i])}${records.length?' · '+records.length+' simulated reminders':''}</div>
    ${fixed?'':`<div class="row wrap">
      ${!ready?(window.SvensonBridge?
        `<button class="btn" data-copy="${where}">${icon('copy')} Copy invite link</button>`:
        `<a class="btn" href="${link}">Open guest form ${icon('external')}</a>`):''}
      ${!ready&&['email','phone'].includes(kind)?`<button class="btn" data-reminder="${where}">${icon('clock')} Simulate reminder</button>`:''}
      <button class="btn ${ready?'':'solid'}" data-complete="${where},${ready?'0':'1'}">${icon(ready?'reset':'check')} ${ready?'Reopen':'Mark complete'}</button>
    </div>`}
    <div class="guest-result sub" role="status"></div>
  </div>`;
}
function formPanel(id){
  const selected=data.bookings.find(x=>x.id===id&&S.active(x));
  if(!selected)return;
  const group=firstParty(selected),b=group[0],r=S.reminders(b),left=orderMissing(b).length;
  openPanel('Order '+esc(b.id)+' · Guest forms',`
    <div class="notice">Simulation only. Marking a form complete stops reminders. A completed form does not issue a fishing license.</div>
    ${b.tripId?'<p>One form covers each angler for all dates. Boat assignments below are for the first day.</p>':''}
    ${row(b.tripId?'First trip':'Trip',timeDate(b.date)+' · '+S.time(b.start)+' AK')}
    ${row('Passengers',pax(group)+' anglers · '+left+' pending')}
    ${left?`<p>Follow up on ${timeDate(r.first)} and again on ${timeDate(r.last)} at ${S.time(b.start)} AK if still incomplete.</p>`:'<p>All forms are complete. No reminders are needed.</p>'}
    ${group.map(x=>`<section class="passengers">
      <h3>Boat ${x.boat} · Capt. ${crew[x.boat]} · ${x.anglers} anglers</h3>
      ${x.invites.map((_,i)=>guestRow(x,i)).join('')}
    </section>`).join('')}
    <button type="button" class="btn" data-dismiss>${icon('check')} Done</button>`);
}
async function copyInvite(button){
  const [id,i]=button.dataset.copy.split(',');
  const target=button.closest('.passenger').querySelector('.guest-result');
  button.disabled=true;
  target.textContent='Preparing invite…';
  try{
    const link=await window.SvensonBridge.invite(id,Number(i));
    const parsed=new URL(link);
    if(!['https:','http:'].includes(parsed.protocol)||parsed.origin!==location.origin)throw new Error('Unexpected link origin');
    try{
      await navigator.clipboard.writeText(link);target.textContent='Invite copied for this guest.';
    }catch{
      target.textContent='Copy this private link manually.';
      const input=document.createElement('input');input.readOnly=true;input.value=link;input.setAttribute('aria-label','Invite URL');
      target.append(input);input.select();
    }
  }catch{target.textContent='Unable to create an invite. Check your access and try again.';}
  finally{button.disabled=false;}
}
function licenses(){
  const log=data.log.filter(x=>rows.some(b=>b.id===x.id));
  const incomplete=orders().filter(b=>orderMissing(b).length);
  return `<section class="card"><div class="head"><div><h2>Angler forms · ${countMissing()} pending</h2><div class="sub">${timeDate(date)} · Alaska time</div></div><span class="tag ${incomplete.length?'orange':''}">${pax(active)-countMissing()} of ${pax(active)} ready</span></div>
    <div class="notice inset">Ketchikan may be the last port on a cruise. Remind guests before they sail, while they have reliable internet, then follow up 24 hours before departure if forms are still missing. This preview only tracks completion flags. No identity details are stored and no messages are sent.</div>
    ${incomplete.length?table(['Order','Missing forms','14 days before','24 hours before','Sample message'],incomplete.map(b=>{
      const r=S.reminders(firstParty(b)[0]);r.missing=orderMissing(b);
      return `<tr><td>${view(b)}<br><button class="text" data-forms="${b.id}">Review forms</button></td><td data-lbl="Missing forms">${r.missing.length>6?r.missing.length+' pending across '+dailyParty(b).length+' boats':'Angler'+(r.missing.length>1?'s':'')+' '+r.missing.join(', ')}</td>
      <td data-lbl="14 days before">${timeDate(r.first)} · ${short(b.start)}</td>
      <td data-lbl="24 hours before">${timeDate(r.last)} · ${short(b.start)}</td>
      <td><button class="text" data-license="${b.id}">Simulate resend</button></td></tr>`;
    }).join('')):empty('No reminders due',active.length?'All angler forms have been marked complete.':'No active departures on this date.')}</section>`+credits()+`
  <section class="card padded stack"><h2>Resend history</h2><div class="stack resends">${log.map(x=>row(esc(x.id)+(x.index!==undefined?' · '+angler(rows.find(b=>b.id===x.id),x.index):'')+' · simulation',new Date(x.time).toLocaleString('en-US',{timeZone:'America/Anchorage'})+' AK')).join('')||'<p class="sub">No resends for these reservations.</p>'}</div></section>`;
}
function rates(){
  const cols=['Shared / open','Private 2','Private 3','Private 4–6'];
  const visible=i=>i||data.sharing;
  return `<form id="fee" class="card padded stack"><h2>Online booking fee</h2><p class="sub">State prices stay fixed. Svenson charges half the solo fee per item on bookings for two or more anglers, even if only one requests a license. A license and a king stamp count as two items. Changes affect new sample bookings only.</p><div class="notice">Solo · ${money(data.fee)} per item &nbsp; / &nbsp; 2+ anglers · ${money(Math.round(data.fee*50)/100)} per item (50% off)</div><p class="sub">Rates are locked when each party books.</p><div class="row wrap"><label class="field">Solo fee per license or stamp ($)<input name="fee" type="number" min="0" max="9999" step=".01" required value="${data.fee}"></label><button class="btn solid" type="submit">${icon('check')} Save fee</button></div></form>
    <div class="notice">Prices are in USD per angler. Seven guests pay the four-person rate for boat one and the three-person rate for boat two. Six- and ten-hour rates are estimates. Edits only affect future samples.</div>
    <form id="rates" class="card"><div class="head"><h2>Rate matrix</h2><button class="btn solid" type="submit">${icon('check')} Save rates</button></div>
    <div class="tablewrap"><table class="rates"><thead><tr><th>Trip</th>${cols.filter((_,i)=>visible(i)).map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${S.species.map(s=>Object.entries(data.rates[s]).map(([h,vals])=>`<tr class="${Number(h)===S.durations(s)[0]?'rate-start':''}"><td><b>${h==='3'?'Gilligan’s':cap(s)} · ${h}h</b> ${h==='3'?'<small>Salmon</small>':['6','10'].includes(h)?'<small>Estimate</small>':''}</td>${vals.map((v,i)=>!visible(i)?'':`<td><input type="number" required min="1" max="9999" name="${s}-${h}-${i}" value="${v}" aria-label="${cap(s)} ${h} hours ${cols[i]}"></td>`).join('')}</tr>`).join('')).join('')}</tbody></table></div></form>
    <section class="card padded stack"><h2>Planning assumptions</h2>${row('Turnaround','60 minutes')}${data.sharing?row('Shared confirmation','4 anglers'):row('Private party','2–24 anglers')}${row('Maximum load','6 anglers')}${row('Shuttle','14 seats')}${row('Standard deposit','30% including estimated tax')}${row('Preview tax','8% Apr–Sep · 6.5% Oct–Mar')}${row('Provisional halibut holds','Wednesdays, May 12 – Sep 8, pending 2027 rules')}<p class="sub">Confirm actual rates, taxes, regulations and schedules before accepting reservations.</p></section>
    <section class="card padded stack"><div class="row between wrap"><h2>Operator preview</h2><span class="tag">${data.sharing?'Other charter company':'Svenson · Private only'}</span></div>
      <p class="sub">Svenson books private boats. A separate sample company offers shared and open departures. Switching changes this browser’s booking flow, rate card and fleet. Each keeps its own records.</p>
      <div><button type="button" class="btn" data-operator>${icon('people')} ${data.sharing?'Return to Svenson':'Preview another operator'}</button></div></section>`;
}
const promoSizes=new Map();
const promoLink=(id,n)=>{
  const url=new URL('https://svenson.createlocalmarketing.com/book.html');
  url.searchParams.set('offer',id);
  url.searchParams.set('anglers',n);
  if(!window.SvensonBridge)url.searchParams.set('preview','local');
  return url.href;
};
function promoPrice(offer,anglers){
  // Run the same private rate, group discount and price cap as checkout.
  const request={species:offer.species,hours:offer.hours,privacy:'private',offer:'example',anglers,date};
  return S.quote(request,{...data,offers:[{...offer,id:'example',active:true}]});
}
function promoBoats(o,n){
  const groups=S.split(n);
  const boats=groups.length===1?'One private boat':groups.length+' private boats · '+groups.join(' + ')+' anglers';
  return boats+(o.freeShuttle&&n>14?' · The shuttle seats 14. Opt out or arrange a separate transfer.':'');
}
function promoCart(o){
  if(!o.active)return '<p class="sub">Activate this promotion to make its cart available.</p>';
  const n=Math.min(o.max||6,Math.max(o.min,promoSizes.get(o.id)||o.min));
  const link=esc(promoLink(o.id,n));
  const choices=Array.from({length:(o.max||6)-o.min+1},(_,i)=>i+o.min);
  return `<div class="rule"></div>
    <div class="row between wrap">
      <label class="field">Anglers in cart<select data-prefill="${esc(o.id)}">${choices.map(v=>`<option value="${v}" ${v===n?'selected':''}>${v} anglers</option>`).join('')}</select></label>
      <div><p class="sub">Before tax</p><b class="amount" data-cart-price aria-live="polite">${money(promoPrice(o,n).net)}</b></div>
    </div>
    <p class="sub" data-cart-boats>${promoBoats(o,n)}</p>
    <label class="field">Prefilled cart link<input type="url" data-cart-link readonly spellcheck="false" value="${link}"></label>
    <div class="row wrap"><button type="button" class="btn" data-copy-cart>${icon('copy')} Copy link</button>
      <a class="btn solid" data-open-cart href="${link}" target="_blank" rel="noopener noreferrer">Open cart ${icon('external')}</a></div>`;
}
function offers(){
  return `<div class="notice stack">
    <div><h2>Private charters · 2–24 anglers · Single day</h2>
      <p>Each boat takes up to six anglers. The base discount applies once per group, plus the extra discount for each guest above the minimum. Free shuttle service depends on availability.</p>
    </div>
    ${window.SvensonBridge?
      '<p>After the promotion syncs, share its cart link or give guests the code to use in checkout.</p>':
      '<div class="row between wrap"><b>Demo changes stay in this browser. Create shareable guest offers in the staff dashboard.</b><a class="btn" href="https://svenson.createlocalmarketing.com/dashboard/#offers">Staff promotions '+icon('external')+'</a></div>'}
  </div>
  <div class="smallgrid">${data.offers.map(o=>`<section data-promotion="${esc(o.id)}" class="card padded stack" style="overflow-wrap:anywhere">
    <div class="row between wrap"><span class="tag ${o.active?'':'grey'}"><i></i>${o.active?'Active':'Paused'}</span>
      <button class="btn" type="button" data-deal="${esc(o.id)}">${icon('edit')} Edit offer</button></div>
    <div><h2>${esc(o.title)}</h2><p class="sub">${esc(trip(o))} · ${o.hours} hours · ${o.min===(o.max||6)?o.min:o.min+'–'+(o.max||6)} anglers</p></div>
    ${row('Promotion code',o.code?esc(o.code):'Link only')}
    ${row('Group discount',money(o.base))}${row('Per extra angler',money(o.extra))}
    ${row('Shuttle',o.freeShuttle?'Free if available':'Standard')}
    ${promoCart(o)}
  </section>`).join('')}</div>`;
}
function updateCart(select){
  const n=Number(select.value),o=data.offers.find(x=>x.id===select.dataset.prefill);
  if(!o?.active||!Number.isInteger(n)||n<o.min||n>(o.max||6))return;
  promoSizes.set(o.id,n);
  const card=select.closest('[data-promotion]');
  const link=promoLink(o.id,n);
  card.querySelector('[data-cart-link]').value=link;
  card.querySelector('[data-open-cart]').href=link;
  card.querySelector('[data-cart-price]').textContent=money(promoPrice(o,n).net);
  card.querySelector('[data-cart-boats]').textContent=promoBoats(o,n);
}
async function copyCart(button){
  const input=button.closest('[data-promotion]').querySelector('[data-cart-link]');
  try{
    await navigator.clipboard.writeText(input.value);
    announce(window.SvensonBridge?'Cart link copied.':'Demo cart link copied. Local edits work only in this browser.');
  }catch{
    input.focus();input.select();
    announce('Cart link selected. Use Copy on your device.');
  }
}
function tripSchedule(b){
  if(!b.tripId)return '';
  const all=S.itinerary(data,b);
  const days=Array.from(new Set(all.map(x=>x.date)));
  const items=days.map(day=>{
    const rows=all.filter(x=>x.date===day);
    const label=day===b.date?timeDate(day):`<button class="text" data-trip-day="${esc(rows[0].id)}">${timeDate(day)}</button>`;
    return row(label,(rows.length===1?'Boat ':'Boats ')+rows.map(x=>x.boat).join(', '));
  }).join('');
  return `<div class="callout stack"><b>${days.length} fishing days · Order ${esc(b.tripId)}</b>
    ${days.length>7?`<details><summary>All fishing dates and boats</summary>${items}</details>`:items}
    ${row('All dates and boats',money(value(all,'total')))}
    ${row('Total charter balance',money(value(all,'balance')))}
    <p class="sub">Amounts below are for ${timeDate(b.date)}. Review license credits on the first date.</p></div>`;
}
function reservation(id){
  refresh();const b=rows.find(x=>x.id===id);if(!b)return;
  const g=S.group(data,b), q=b.quote, party=dailyParty(b);
  openPanel(`Reservation ${esc(b.id)}`,`<div class="row between"><h3>${trip(b)} · ${b.hours}h · ${cap(b.privacy)}</h3>${tag(b.status)}</div>
    ${row(timeDate(b.date),departure(b)+' · '+span(b))}${tripSchedule(b)}
    ${b.groupId?`<div class="callout stack"><b>Party of ${b.partySize} · ${party.length} boats</b>${party.map(x=>row(view(x)+' · Boat '+x.boat,x.anglers+' × '+money(x.quote.rate))).join('')}${row('Party fare before tax',money(value(party,'net')))}</div>`:''}${row('Boat '+b.boat,'Capt. '+crew[b.boat])}${row('Party',b.anglers+' anglers')}
    ${g.length>1?`<div class="callout">Also aboard · ${g.filter(x=>x.id!==b.id).map(view).join(' ')}<br>${pax(g)} of 6 seats occupied</div>`:''}
    ${row('Charter marina',S.marina)}
    ${b.travel==='cruise'?(S.sailing(b.date,b.ship)?row('Cruise ship',esc(b.ship))+row('In Ketchikan',esc(b.arrival)+' – '+esc(b.departure)+' AK')+row('All aboard',b.allAboard?esc(b.allAboard):'Confirm with ship'):row('Cruise ship','Confirm ship and times')):row('Meeting point',S.marina)}
    ${S.active(b)?`<button class="text" data-forms="${esc(b.id)}">Review order forms · ${pax(party)-orderMissing(b).length} of ${pax(party)} complete ${icon('right')}</button>`:''}
    ${row('Shuttle',b.shuttle?'Requested':'No')}${row('Fish processing',b.processing?'Requested':'No')}
    <div class="rule"></div>${row(q.estimated?'Estimated fare':'Fare',money(q.subtotal))}
    ${q.discount?row('Promo savings','−'+money(q.discount)):''}${row('Estimated tax',money(q.tax))}
    ${row('Charter total',money(q.charterTotal))}${row(b.payment==='full'?'Sample charter payment':'Sample charter deposit',money(q.charterDue))}
    ${q.assisted?`<div class="notice stack">${row('State prepayment',money(q.licenseTotal))}${row('Online booking fee · '+q.items+' × '+money(q.itemFee)+(b.anglers>=2?' (50% off)':''),money(q.serviceFee))}${row('Total due at checkout',money(q.due))}<button class="text" data-ledger>Review angler credits →</button></div>`:''}
    ${row(b.status==='Cancelled'?'Charter refund preview':'Charter balance',money(b.status==='Cancelled'?q.charterDue:q.balance))}
    ${b.adjustment?row('Match refund preview',money(b.adjustment)):''}
    ${S.active(b)?`<div class="rule"></div><div class="row between"><label class="field">${b.tripId?'Move this day only':g.length>1?'Move all parties':'Move trip'}<select id="vessel">${S.boats.filter(n=>n!==b.boat).map(n=>`<option value="${n}">Boat ${n} · ${crew[n]}</option>`).join('')}</select></label><button class="btn" data-move="${b.id}">${icon('match')} Reassign</button></div><div id="err" class="danger" role="alert"></div><div class="row wrap"><button class="btn danger" data-cancel="${b.id}">${icon('close')} ${b.tripId?'Cancel all fishing days':b.groupId?'Cancel entire party':'Cancel reservation'}</button><button class="btn" data-license="${b.id}">${icon('license')} Simulate link resend</button></div>`:''}`);
}
function confirmMerge(ids){
  const m=matches.find(x=>x.a.id+','+x.b.id===ids);
  if(!m)return;
  const {a,b,count}=m;
  openPanel('Combine parties',`<p>${timeDate(date)} · ${span(a)} · ${cap(a.species)}</p>
    ${[a,b].map(x=>row('Boat '+x.boat,S.group(data,x).map(y=>y.id+' · '+y.anglers+' anglers').join('<br>'))).join('')}
    <div class="notice">Boat ${a.boat} will carry ${count} of 6 anglers. Boat ${b.boat} becomes available for the same departure. All parties will be confirmed in this preview.</div>
    <button class="btn solid" data-combine="${ids}">${icon('match')}Combine on Boat ${a.boat}</button>`);
}
function dealForm(id){
  const o=data.offers.find(x=>x.id===id)||{title:'',species:'salmon',hours:4,min:2,max:24,base:100,extra:0,active:true,freeShuttle:false};
  const options=(values,current,unit='')=>values.map(v=>`<option value="${v}" ${v===current?'selected':''}>${v==='combo'?'Salmon &amp; halibut':cap(String(v))}${unit}</option>`).join('');
  const sizes=min=>Array.from({length:25-min},(_,i)=>min+i);
  openPanel(id?'Edit promotion':'New promotion',`<form id="offer" data-id="${esc(id)}" class="stack">
    <p class="sub">Private charter · Up to six guests per boat · Single day</p>
    <label class="field">Offer title<input name="title" required maxlength="80" autocomplete="off" value="${esc(o.title)}" placeholder="Full-day halibut special"></label>
    <label class="field">Promotion code (optional)<input name="code" minlength="3" maxlength="30" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(o.code||'')}" placeholder="HALIBUT250" aria-describedby="code-help"></label>
    <p id="code-help" class="sub">Use 3–30 letters, numbers, hyphens or underscores. Leave blank to offer a cart link only.</p>
    <div class="fields">
      <label>Trip<select name="species">${options(S.species,o.species)}</select></label>
      <label>Length<select name="hours">${options(S.durations(o.species),o.hours,' hours')}</select></label>
      <label>Minimum party<select name="min">${options(sizes(2),o.min,' anglers')}</select></label>
      <label>Maximum party<select name="max">${options(sizes(o.min),o.max||6,' anglers')}</select></label>
      <label>Base discount ($)<input name="base" type="number" min="0" max="9999" required value="${o.base}"></label>
      <label>Per extra angler ($)<input name="extra" type="number" min="0" max="9999" required value="${o.extra}"></label>
    </div>
    <label class="field check"><input type="checkbox" name="free" ${o.freeShuttle?'checked':''}>Include free shuttle if available</label>
    <label class="field check"><input type="checkbox" name="active" ${o.active?'checked':''}>${window.SvensonBridge?'Active for guest checkout':'Active in this browser'}</label>
    <div class="notice" id="example" aria-live="polite"></div>
    <p id="promo-error" class="danger" role="alert" hidden></p>
    <button class="btn solid" type="submit">${icon('check')} Save promotion</button></form>`);
  const form=$('#offer');
  form.addEventListener('input',e=>{
    const field=e.target;
    field.setCustomValidity('');
    $('#promo-error').hidden=true;
    if(field.name==='species'){
      const hours=form.elements.hours,durations=S.durations(field.value);
      hours.innerHTML=options(durations,durations.includes(+hours.value)?+hours.value:durations[0],' hours');
    }
    if(field.name==='min'){
      const max=form.elements.max,min=Number(field.value);
      max.innerHTML=options(sizes(min),Math.max(min,Number(max.value)),' anglers');
    }
    if(field.name==='code'||field.name==='title')return;
    offerExample();
  });
  form.elements.code.addEventListener('change',e=>{e.target.value=e.target.value.trim().toUpperCase()});
  offerExample();
}
function offerData(){
  const el=$('#offer'),f=new FormData(el);
  return {id:el.dataset.id,title:f.get('title').trim(),code:f.get('code').trim().toUpperCase(),species:f.get('species'),hours:+f.get('hours'),min:+f.get('min'),max:+f.get('max'),base:+f.get('base'),extra:+f.get('extra'),freeShuttle:f.has('free'),active:f.has('active')};
}
function offerExample(){
  const o=offerData(),prices=[];
  for(let n=o.min;n<=o.max;n++){
    const q=promoPrice(o,n);
    prices.push(row(n+' anglers',money(q.net)+' ('+money(q.discount)+' off)'));
  }
  $('#example').innerHTML='<h3>Group total before tax</h3><div tabindex="0" role="region" aria-label="Discounted charter totals" style="max-height:125px;overflow:auto">'+prices.join('')+'</div>';
}
async function saveOffer(form){
  const o=offerData(),fields=form.elements,error=$('#promo-error');
  const invalid=(input,message)=>{input.setCustomValidity(message);input.reportValidity()};
  if(!o.title||o.title.length>80||/[<>@\x00-\x1f\x7f]/.test(o.title))return invalid(fields.title,'Enter a title of up to 80 characters without <, > or @.');
  if(o.code&&!/^[A-Z0-9_-]{3,30}$/.test(o.code))return invalid(fields.code,'Use 3–30 letters, numbers, hyphens or underscores.');
  if(o.code&&data.offers.some(other=>other.id!==o.id&&other.code?.toUpperCase()===o.code))return invalid(fields.code,'This code belongs to another promotion. Choose a unique code.');
  const submit=form.querySelector('[type=submit]');
  if(submit.disabled)return;
  submit.disabled=true;
  const staff=window.SvensonBridge;
  try{
    const ok=S.offer(o);
    if(!ok||staff?.sync&&!await staff.sync())throw new Error('Offer was not saved');
    if(!form.isConnected)return;
    promoSizes.delete(o.id);
    modal.close();render();
    announce(staff?'Promotion saved to the guest preview.':'Promotion saved in this browser.');
  }catch{
    submit.disabled=false;
    error.textContent=staff?'Check the offer settings and sync status. Reload before sharing a cart link.':'Check the offer settings and browser storage.';
    error.hidden=false;
    error.scrollIntoView({block:'nearest'});
  }
}
function crewText(n){
  const text=`Boat ${n} · Capt. ${crew[n]} · ${timeDate(date)} AK<br>${dayByBoat(n).map(b=>`${span(b)} · ${b.id} · ${b.status}<br>${b.anglers} anglers · ${cap(b.species)} · ${money(b.quote.balance)} due · Shuttle ${b.shuttle?'yes':'no'}`).join('<br><br>')}`;
  openPanel('Captain text preview',`<div class="callout">${text}</div><p class="sub">Sample manifest only. Nothing is sent.</p><button class="btn" data-dismiss>${icon('check')} Done</button>`);
}
$('#menu').onclick=()=>drawer(true);
$('#shade').onclick=$('#close').onclick=()=>drawer(false);
nav.onclick=()=>drawer(false);
$('#reset').onclick=()=>openPanel('Reset this preview?',`<p>This restores the sample schedule, rates and promotions and removes any test reservations you added in this browser.</p><div class="row"><button class="btn" data-dismiss>${icon('check')} Keep changes</button><button class="btn danger" data-reset>${icon('reset')} Reset sample data</button></div>`);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&side.classList.contains('shown')){drawer(false);$('#menu').focus()}});
document.addEventListener('change',e=>{
  if(e.target.hasAttribute('data-prefill'))return updateCart(e.target);
  if(e.target.id==='date')setDate(e.target.value);
  if(e.target.id==='filter'){filter=e.target.value;render()}
});
document.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  const d=button.dataset;
  if('dismiss' in d)return modal.close();
  if('diff' in d)return setDate(offset(date,Number(d.diff)));
  if('tripDay' in d){
    const target=data.bookings.find(b=>b.id===d.tripDay);
    if(target){setDate(target.date);reservation(target.id)}
    return;
  }
  if('view' in d)return reservation(d.view);
  if('merge' in d)return confirmMerge(d.merge);
  if('combine' in d)return result(S.merge(...d.combine.split(',')),'Parties combined. The second boat is free for this departure.');
  if('move' in d){
    const response=S.update(d.move,'move',Number($('#vessel').value));
    if(!response.ok){$('#err').textContent=response.error;return}
    result(response,'Boat assignment updated.');return;
  }
  if('cancel' in d){
    const b=rows.find(x=>x.id===d.cancel),party=S.itinerary(data,b);
    const dates=[...new Set(party.map(x=>x.date))];
    const scope=b.tripId?`${pax(dailyParty(b))} seats per day on all ${dates.length} dates, including all boats`:`${pax(party)} seats${party.length>1?' across all '+party.length+' boats':''}`;
    openPanel('Cancel '+esc(b.tripId||b.id)+'?',`${b.tripId?`<p>${dates.map(timeDate).join(' · ')}</p>`:''}<p>Release ${scope} and simulate a ${money(value(party,'charterDue'))} charter refund. ${party.some(x=>x.quote.assisted)?'Unissued state credits require separate review.':''} ${b.privacy!=='private'?'Any parties left below four anglers return to matching.':''}</p><div class="row"><button class="btn" data-view="${b.id}">${icon('left')} Go back</button><button class="btn danger" data-confirm="${b.id}">${icon('close')} Confirm cancellation</button></div>`);return;
  }
  if('confirm' in d)return result(S.update(d.confirm,'cancel'),'Test booking cancelled. No payment was changed.');
  if('ledger' in d){modal.close();location.hash='license';return}
  if('credit' in d)return creditAction(d.credit);
  if('forms' in d)return formPanel(d.forms);
  if('copyCart' in d)return copyCart(button);
  if('copy' in d)return copyInvite(button);
  if('reminder' in d){
    const [id,i]=d.reminder.split(','),r=S.reminder(id,Number(i));
    if(!r.ok)return result(r,'');
    const pos=modal.scrollTop;render();formPanel(id);modal.scrollTop=pos;
    return;
  }
  if('complete' in d){
    const [id,i,value]=d.complete.split(','),r=S.formStatus(id,Number(i),value==='1');
    if(!r.ok)return result(r,'');
    const pos=modal.scrollTop;render();formPanel(id);modal.scrollTop=pos;
    return;
  }
  if('apply' in d){const [id,n,action]=d.apply.split(',');return result(S.fulfill(id,Number(n),action),'Demo credit record updated. No funds moved.')}
  if('license' in d)return result(S.update(d.license,'license'),'Sample resend recorded. No text was sent.');
  if('deal' in d)return dealForm(d.deal);
  if('operator' in d){
    const ok=S.sharing(!data.sharing);
    filter='All';render();announce(ok?(data.sharing?'Other charter company selected.':'Svenson private charters selected.'):'Browser storage unavailable.');
    window.scrollTo(0,0);return;
  }
  if('crew' in d)return crewText(Number(d.crew));
  if('print' in d)return window.print();
  if('reset' in d){drawer(false);filter='All';S.reset();modal.close();setDate(S.today);announce('Sample data restored.')}
});
document.addEventListener('submit',event=>{
  event.preventDefault();
  if(event.target.id==='fee'){
    const ok=S.fee(Number(new FormData(event.target).get('fee')));render();announce(ok?'Online booking fee saved for new bookings.':'Check the amount and browser storage.');
  }
  if(event.target.id==='rates'){
    const f=new FormData(event.target), next=structuredClone(data.rates);
    for(const [k,v] of f){const [s,h,i]=k.split('-');next[s][h][i]=Number(v)}
    const ok=S.rates(next);render();announce(ok?'Rates saved for new test bookings.':'Check rates and browser storage.');
  }
  if(event.target.id==='offer')return saveOffer(event.target);
});
window.addEventListener('hashchange',()=>{filter='All';render();window.scrollTo(0,0);$('#main').focus({preventScroll:true})});
window.addEventListener('svenson:refresh',()=>{modal.close();render()});
window.addEventListener('storage',event=>{if(!window.SvensonBridge&&event.key===S.KEY){modal.close();render();announce('Preview updated from another tab.')}});
window.addEventListener('pageshow',e=>{if(e.persisted)render()});
render();
})();
