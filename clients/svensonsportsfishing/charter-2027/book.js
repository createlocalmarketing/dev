(async () => {
'use strict';
const inline=document.querySelector('[data-inline-planner]');
if(inline&&!inline.shadowRoot)return;
const root=inline?.shadowRoot||document;
const $ = selector => root.querySelector(selector);
const base=inline?'/':'';
const startStep=()=>inline?$('#progress').scrollIntoView({block:'start',behavior:'instant'}):window.scrollTo(0,0);
try { await window.prepareCharter?.() } catch (e) {
 const planner=$('#planner');
 planner.innerHTML='<section><h1>Trip planner</h1><p role="alert"></p><a href="/account/">Open my account</a> · <a href="/book.html">Reload planner</a></section>';
 planner.querySelector('p').textContent=e.message;
 return;
}
let signedIn=!!window.submitCharter;
let saving=false;
const S = window.Svenson;
const link = new URLSearchParams(inline?.dataset.inlinePlanner ?? location.search);
if(inline){
  const source=new URLSearchParams(location.search);
  for(const key of ['offer','anglers','date','dates','cruise','ship'])if(source.has(key))link.set(key,source.get(key));
}
const fish = {
  salmon: ['Salmon','salmon-trip','Troll along wooded shorelines and watch the rods for a strike.'],
  halibut: ['Halibut','catch-halibut','Drop a baited rig to the bottom and feel for a slow, heavy bite.'],
  combo: ['Salmon & halibut','combo-trip','Split the day between trolling and bottom fishing.']
};
const policies = {
  shared: ['Shared',1,5,'Join other anglers on one boat. Four seats confirm a trip.'],
  open: ['Open to pairing',1,3,'Let the crew match your small party with others on the same trip.'],
  private: ['Private',2,24,'Reserve the whole boat for your group, up to six anglers.']
};
const stages = ['Visit & dates','Group','Trip & duration','Departure','Payment plan','Checkout'];
const titles = ['How are you visiting Ketchikan?', 'How many anglers?', 'What do you want to catch?', "Choose a departure", "Who’s paying?", "Review your charter"];
const images = {sea:base+'assets/hero-poster.webp',...Object.fromEntries(Object.entries(fish).map(([k,v])=>[k,`${base}assets/${v[1]}.webp`]))};
const min = '2027-05-01', max = '2027-09-30', sample = '2027-06-14';
const dateObj = iso => new Date(iso+'T12:00:00Z');
const iso = d => d.toISOString().slice(0,10);
const fmt = (date, options={weekday:'short', month:'short', day:'numeric'}) => dateObj(date).toLocaleDateString('en-US', {...options, timeZone:'UTC'});
const offset = (date,n) => iso(new Date(dateObj(date).getTime()+n*86400000));
const inRange = d => d >= min && d <= max;
const valid = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && inRange(d) && !isNaN(dateObj(d)) && iso(dateObj(d))===d;
const restricted = S.halibutHold;
const money = n => n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2});
const escapeHTML = t => String(t).replace(/[&<>"']/g, x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const choose = (k,opts,fallback) => opts.includes(link.get(k))?link.get(k):fallback;
// Never use a price or discount from the URL. A social link identifies a
// promotion in dispatch. Guest codes resolve through the same read-only API.
const offerID=link.get('offer');
const localPreview=!window.SvensonBridge && link.get('preview')==='local';
const privateTools=!!window.SvensonBridge && !window.submitCharter;
const useCatalog=localPreview||privateTools;
async function findOffer(lookup){
  if(useCatalog){
    return S.state().offers.find(o=>o.active&&(lookup.id?o.id===lookup.id:!!lookup.code&&o.code===lookup.code))||null;
  }
  if(!window.findCharterOffer)throw Error('The offer service is unavailable.');
  return window.findCharterOffer(lookup);
}
let campaign=null,promoReviewed=false,lookupError=false;
if(S&&offerID&&!location.hash.startsWith('#invite=')&&!link.has('invite')){
  const waiting=document.createElement('p');
  waiting.textContent='Checking your charter offer…';
  waiting.setAttribute('role','status');
  $('#planner').append(waiting);
  try{campaign=await findOffer({id:offerID})}catch{lookupError=true}
}
const deal=campaign;
function cartState(){
  const state=S.state();
  if(!campaign||useCatalog||window.submitCharter)return state;
  return {...state,offers:[campaign,...state.offers.filter(o=>o.id!==campaign.id)]};
}
const priceFor=request=>S.quote(request,cartState());
const sharing=()=>S?.state().sharing===true && !deal;
const cruise=link.get('cruise')==='1';
const count=Number(choose('anglers',Array.from({length:24},(_,i)=>String(i+1)),2));
const guests=deal?Math.min(deal.max||6,Math.max(deal.min,count)):Math.max(sharing()?1:2,count);
const privacy=sharing()?choose('privacy',Object.keys(policies),guests===1?'shared':'private'):'private';
const species=deal?.species||choose('species',Object.keys(fish),'salmon');
const durations=S?.durations(species)||[];
const duration=Number(link.get('length')||(link.get('tour')==='gilligan'?3:0));
const q={
  date:valid(link.get('date'))?link.get('date'):sample,
  species,hours:deal?.hours||(durations.includes(duration)?duration:species==='combo'?8:4),
  privacy,anglers:guests,start:null,
  travel:cruise?'cruise':link.get('cruise')==='0'?'land':'',ship:'',arrival:'',departure:'',allAboard:'',
  shuttle:cruise&&guests<=14,processing:false,payment:'deposit',...(deal?{offer:deal.id}:{})
};
if(q.anglers<policies[q.privacy][1]||q.anglers>policies[q.privacy][2])q.privacy=q.anglers===1?'shared':'private';
const fullDay=()=>q.hours>=8;
// The first date anchors guest forms, the estimate and trip reminders.
// Single-day requests retain the original wire format.
const fishingDays=()=>q.dates || [q.date];
const multiDay=()=>q.dates?.length>1;
const dayCount=()=>fishingDays().length;
const seasonDays=Math.round((dateObj(max)-dateObj(min))/86400000)+1;
const dayLimit=()=>q.species==='salmon'?seasonDays:seasonDays-Array.from({length:seasonDays},(_,i)=>offset(min,i)).filter(restricted).length;
let editingDay=0, singleVisit=null;
function planDays(amount){
  if(amount===1){
    delete q.dates;
    if(singleVisit&&singleVisit.date===q.date)Object.assign(q,singleVisit);
    singleVisit=null;
  } else {
    if(!multiDay()){
      const {date,travel,ship,arrival,departure,shuttle,allAboard}=q;
      singleVisit={date,travel,ship,arrival,departure,shuttle,allAboard};
    }
    q.privacy='private';
    q.travel='land';
    q.shuttle=false;
    chooseShip('');
    if(q.anglers<2){
      q.anglers=2;
      people.push(blankPerson(1));
      q.licenses.push('self');
    }
    // Keep edited dates. Suggest nearby days inside the season, skipping
    // restricted dates for halibut. The calendar lets guests change any day.
    const eligible=d=>q.species==='salmon'||!restricted(d);
    const pick=new Set(fishingDays().filter(eligible).slice(0,amount));
    for(let d=q.date;d<=max&&pick.size<amount;d=offset(d,1))if(eligible(d))pick.add(d);
    for(let d=offset(q.date,-1);d>=min&&pick.size<amount;d=offset(d,-1))if(eligible(d))pick.add(d);
    q.dates=Array.from(pick).sort();
    q.date=q.dates[0];
  }
  editingDay=0;
  viewed=q.date.slice(0,7)+'-01';
  overrideDate=false;
}
const linkedDays=(link.get('dates')||'').split(',');
if(!deal&&!cruise&&q.privacy==='private'&&linkedDays.length>1&&S?.validDates?.({date:linkedDays[0],dates:linkedDays})){
  q.travel='land';
  q.dates=linkedDays;
  q.date=linkedDays[0];
}
const coverable=code=>!S?.products[code]?.days||S.creditDays(q).includes(S.products[code].days);
const validChoice=code=>coverable(code)?code:'self';

const coverage=choose('coverage',q.species==='halibut'?['sport1','sport3']:['sport1','sport3','both1','both3'],'self');
q.licenses=Array(q.anglers).fill(validChoice(coverage));
q.king=coverage.startsWith('both');
q.licenseConsent=false;
// Angler profiles live only inside this closure. No personal fields go to the quote, storage or URLs.
const blankPerson=(i)=>({open:i===0,residency:'Nonresident'});
let people=q.licenses.map((_,i)=>blankPerson(i));
const charterLabel=minutes=>minutes<660?'Early charter':minutes<900?'Midday charter':'Late charter';
const tripLabel=()=>q.hours===3?'Gilligan’s 3-hour tour':`${fish[q.species][0]} · ${q.hours} hr${fullDay()?' full day':''}`;
const shortDate=d=>fmt(d,{month:'short',day:'numeric'});
const changeNote=link.has('anglers')&&count!==q.anglers;

const cr = () => q.travel==='cruise';
function chooseShip(name) {
  const call=S.sailing(q.date,name);
  q.ship=call?.ship||'';
  q.arrival=call?.arrival||'';
  q.departure=call?.departure||'';
  q.allAboard='';
}
if(cruise && valid(link.get('date')))chooseShip(link.get('ship'));
// Carry only the ship deadline across a switch to the full planner.
const cutoffKey='sv-ship-cutoff';
if(q.ship)try{
  const cutoff=JSON.parse(sessionStorage.getItem(cutoffKey));
  sessionStorage.removeItem(cutoffKey);
  if(cutoff?.date===q.date&&cutoff.ship===q.ship&&cutoff.expires>Date.now()&&Number.isFinite(S.minutes(cutoff.time)))
    q.allAboard=cutoff.time;
}catch{}
function rememberCutoff(){
  try {
    if(!cr()||!q.ship||!q.allAboard)return sessionStorage.removeItem(cutoffKey);
    sessionStorage.setItem(cutoffKey,JSON.stringify({date:q.date,ship:q.ship,time:q.allAboard,expires:Date.now()+60000}));
  }catch{}
}
inline?.closest('#booking-easy')?.querySelector('.sv-book-open')?.addEventListener('click',rememberCutoff);
const compactClock=t=>S.time(S.minutes(t)).replace(' ','&nbsp;');
const nAnglers = n => n===1?'1 angler':`${n} anglers`;
const chip = label => `<span class="chip">${label}</span>`;
const paths={
  copy:'M9 8h12v13H9zM5 16H3V3h12v2',reset:'M4 10a8 8 0 1 1 1 7M4 4v6h6',
  forecast:'M7 19a5 5 0 0 1 0-10 6 6 0 0 1 11 3 3 3 0 0 1 0 7Z',
  left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',check:'M4 13l5 5L20 6',
  calendar:'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4',
  clock:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M12 6v6l4 3',
  boat:'M3 19q2 2 4 0t4 0 4 0 5 0M5 16l-2-5 9-3 9 3-2 5M6 9V5h12v4M10 5V2h4v3',
  mountain:'M2 19 10 5l8 14zm11-9 3-5 7 14h-5M7 10l3 2 2-2',
  person:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M5 20v-1a7 5 0 0 1 14 0v1',
  fish:'M5 12Q14 0 22 12 14 24 5 12L2 8v8l3-4M17 11h.3M15 6l-5-3v4',
  tag:'M2 2h9L22 13l-9 9L2 11zM7 7h.5',info:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M12 11v5M12 7h.1',
  external:'M9 5H4v15h15v-5M10 14L21 3M14 3h7v7',edit:'M3 21l1-5L17 3l4 4L8 20zM14 6l4 4'
};
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
const tick = `<span class="tick">${icon('check')}</span>`;
const notice = (text,kind='')=>`<div class="notice ${kind}">${icon('info')}<div>${text}</div></div>`;
const pressed=(field,value)=>field==='date'?(!cr()||hasDate)&&fishingDays().includes(value):q[field]===value;
const opt = (field,value,body,classes='',disabled=false,extra='')=>`<button type="button" class="option ${classes}" data-name="${field}" data-value="${value}" aria-pressed="${pressed(field,value)}" ${disabled?'disabled':''} ${extra}>${body}</button>`;
const jump = (i,body,cls='jump')=>`<button type="button" class="${cls}" data-go="${i}">${body}</button>`;
let step = 1, viewed = q.date.slice(0,7)+'-01', failure='', receipt=null;
let overrideDate = link.has('date') && !valid(link.get('date'));
const slots = () => S.slots(q,cartState());
const selected = () => slots().find(x=>x.start===q.start && x.available);
if(campaign)updateCampaign(true);
if(S&&link.has('start')&&slots().some(x=>x.available&&x.start===Number(link.get('start'))))q.start=Number(link.get('start'));
const timeText = slot => `${S.time(slot.start)} – ${S.time(slot.end)}`;
const calendarLock = d => restricted(d) && q.species!=='salmon';
function holdChoice(){
  if(q.privacy!=='open')return '';
  const v=priceFor({...q,hold:true});
  return `<div class="hold"><label class="check"><input type="checkbox" data-field="hold" ${q.hold?'checked':''}>Guarantee departure at the private rate</label>
    <p class="small">Use the private minimum of ${money(v.subtotal)} before tax, even if the boat stays under four. Once a group of four forms, the demo switches to shared pricing and credits the difference.</p></div>`;
}
// The quote's blended rate can differ from the rate on every boat.
function dailyRate(v){
  const rates=[...new Set(v.lines.map(line=>line.rate))].sort((a,b)=>a-b);
  return rates.map(money).join('–');
}
function anglerRate(v){
  return `<span class="angler-rate"><strong>${dailyRate(v)}</strong> <span>per angler per day${v.discount?' · before discount':''}</span></span>`;
}
function mobilePreview(){
  const v=priceFor(q), s=selected();
  return `<div class="mini">
    ${anglerRate(v)}
    <b>${multiDay()?dayCount()+' fishing days':fmt(q.date)} · ${s?S.time(s.start):'Choose a time'}</b>
    <span>${q.hours} hr · ${fish[q.species][0]} · ${nAnglers(q.anglers)} · ${policies[q.privacy][0]}</span>
    ${v.assisted?`<span>State credit ${money(v.licenseTotal)} + online booking fee ${money(v.serviceFee)} (${v.items} × ${money(v.itemFee)})</span>`:''}
    <span>Charter ${v.discount?`<s>${money(v.subtotal)}</s> `:''}${money(v.net)} + est. tax ${money(v.tax)}${q.shuttle?(v.freeShuttle?' · Shuttle included':' · Shuttle fee pending'):''}</span>
  </div>`;
}
function calendarCell(d,i,snapshot){
  const limited=restricted(d);
  const mayJoin=!multiDay()&&snapshot.sharing&&!deal && q.anglers<6 && S.slots({...q,date:d,privacy:'shared'},snapshot).some(x=>x.available&&x.join);
  const cls=[multiDay()&&q.dates[editingDay]===d?'editing':'',limited?'limited':'',mayJoin?'pair':''].join(' ');
  const name=fmt(d,{month:'long',weekday:'long',day:'numeric'})+(limited?', salmon only pending final halibut rules':'')+(mayJoin?', shared seats available':'');
  return opt('date',d,i+1,cls,calendarLock(d),`aria-label="${name}"`);
}

// Mount just the current step. Booking choices and guest fields live in this
// closure, so editing a completed step never sends them to a new page.
function plannerSteps(){
  const panes=[dateStep,groupStep,tripStep,timeStep,payerStep,checkout];
  const descriptions=[
    (q.ship?escapeHTML(q.ship):'Staying locally')+' · '+dateText(),
    nAnglers(q.anglers)+' · '+policies[q.privacy][0],
    tripLabel(),q.start===null?'':S.time(q.start)+' Alaska time',payerLabel(), ''
  ];
  return panes.map((pane,j)=>{
    const i=j+1, current=i===step, done=i<step;
    const name=stages[j];
    const heading=current?'h1':'h2';
    const symbol=icon(['boat','person','fish','clock','tag','check'][j]);
    const marker=done?icon('check'):i;
    return `<section id="stage-${i}" class="booking-step${current?' is-open':done?' is-done':''}">
      <${heading}><button type="button" class="step-toggle" id="step-toggle-${i}" data-go="${i}"
         aria-controls="step-body-${i}" aria-expanded="${current}" ${current?'aria-current="step" aria-disabled="true"':done?'':'disabled'}>
        <span class="step-number" aria-hidden="true">${marker}</span>
        <span class="step-caption">${current?`<span class="step-overline">${symbol} Step ${i} of ${panes.length} · ${name}</span><span class="step-question">${titles[j]}</span>`:
          `<span class="step-name">${symbol} <span class="sr">Step ${i} · </span>${name}</span>${done?`<span class="step-detail">${descriptions[j]}</span>`:''}`}</span>
        ${done?`<span class="step-edit">${icon('edit')}<span>Edit</span></span>`:''}
      </button></${heading}>
      <div id="step-body-${i}" aria-labelledby="step-toggle-${i}" role="region"${current?'':' hidden'}>${current?pane()+actions():''}</div>
    </section>`;
  }).join('');
}

function calendar() {
  const first = dateObj(viewed);
  const snapshot=S.state();
  const previous = iso(new Date(Date.UTC(2027,first.getUTCMonth()-1,1)));
  const next = iso(new Date(Date.UTC(2027,first.getUTCMonth()+1,1)));
  const days = Array.from({length:dateObj(offset(next,-1)).getUTCDate()},(_,i)=>offset(viewed,i));
  return `<div class="calendar">
    <div class="month"><button data-month="${previous}" aria-label="Previous month" ${previous<min?'disabled':''}>${icon('left')}</button>
      <strong>${fmt(viewed,{month:'long',year:'numeric'})}</strong>
      <button data-month="${next}" aria-label="Next month" ${next>max?'disabled':''}>${icon('right')}</button></div>
    ${multiDay()?`<p class="editing-label">Editing day ${editingDay+1} · ${fmt(q.dates[editingDay])}</p>`:''}
    <div class="days">${['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>`<span>${d}</span>`).join('')}
    ${'<span></span>'.repeat(first.getUTCDay())}
    ${days.map((d,i)=>calendarCell(d,i,snapshot)).join('')}</div>
    <div class="legend"><span><i></i>Selected</span><span><i></i>Salmon only · provisional</span>${!multiDay()&&snapshot.sharing&&!deal&&q.anglers<6?'<span class="pair"><i></i>Shared seats</span>':''}</div>
  </div>`;
}
// A season search is separate from the booked call. The selected date and
// canonical ship name together identify the arrival, even for identical hours.
let hasDate=valid(link.get('date'))||!!multiDay();
let lineFilter='', browsingShip='', showAll=false, calendarOpen=false;
const fleet=new Map();
if(S)for(let date=min;date<=max;date=offset(date,1)){
  for(const call of S.calls(date)){
    if(!fleet.has(call.ship))fleet.set(call.ship,[]);
    fleet.get(call.ship).push({...call,date});
  }
}
const shipLabel=(call)=>escapeHTML(call.ship);
const clockPair=call=>`<span class="ship-clock">
  <span>Arrives<b>${S.time(S.minutes(call.arrival))}</b></span>
  <span>Departs<b>${S.time(S.minutes(call.departure))}</b></span>
</span>`;
function vesselCard(call) {
  const name=shipLabel(call), visits=fleet.get(call.ship);
  const image=window.SvensonShipPhotos?.[call.ship];
  const portPhoto=image?.port;
  const visual=image?`<img src="${base}assets/ships/${image.slug}.webp" alt="${portPhoto?'Ketchikan waterfront seen from the cruise dock':name}" loading="lazy" decoding="async">${portPhoto?'<span class="port-caption">Ketchikan waterfront</span>':''}`:
    `<span class="ship-illustration" aria-hidden="true">${icon('boat')}</span>`;
  const dateLabel=hasDate?'':`<span class="first-call">${fmt(call.date)}${visits.length>1?' · +'+(visits.length-1)+' more':''}</span>`;
  const action=hasDate?q.ship===call.ship?'Selected':'Select ship':'See dates';
  return opt('ship',name,`<span class="ship-image">${visual}${tick}</span>
    <span class="ship-copy"><span class="ship-line">${escapeHTML(call.line)}</span><strong>${name}</strong>
      ${dateLabel}${clockPair(call)}<span class="ship-action">${action} ${icon(action==='Selected'?'check':'right')}</span>
    </span>`,'ship-card');
}
function photoCredits(rows){
  const credits=rows.map(call=>{
    const photo=window.SvensonShipPhotos?.[call.ship];
    if(!photo)return '';
    const file='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(photo.file.replaceAll(' ','_'));
    return `<li><a target="_blank" rel="noopener noreferrer" href="${file}">${photo.port?'Ketchikan waterfront':shipLabel(call)}</a> · ${escapeHTML(photo.author)} · <a target="_blank" rel="noopener noreferrer" href="${photo.terms}">${escapeHTML(photo.license)}</a></li>`;
  }).join('');
  return credits?`<details class="ship-credits"><summary>Ship photo credits</summary><p>Wikimedia Commons photographs resized for the planner.</p><ul>${credits}</ul></details>`:'';
}
function shipGuide(name,date=''){
  const slug=window.SvensonShipPhotos?.[name]?.slug;
  return slug?`<a href="/cruise-ships/${slug}/${date?'?date='+encodeURIComponent(date)+'#schedule':''}" target="_blank" rel="noopener">${icon('boat')} ${escapeHTML(name)} schedule &amp; offers</a>`:'';
}
function shipDates(){
  const visits=fleet.get(browsingShip);
  return `<div class="visit-list"><button type="button" class="jump" data-fleet="back">${icon('left')} All matching ships</button>
    <h3 tabindex="-1" id="call-heading">${icon('boat')} ${escapeHTML(browsingShip)} in Ketchikan</h3>
    <p>Choose the date your ship docks. All times are local to Ketchikan. ${shipGuide(browsingShip)}</p>
    <div class="call-dates">${visits.map(c=>`<button type="button" class="option" data-call="${c.date}" ${calendarLock(c.date)?'disabled':''}>
      <strong>${fmt(c.date)}</strong> ${clockPair(c)}${calendarLock(c.date)?'<span>Salmon only</span>':''}</button>`).join('')}</div>
    </div>`;
}
function timing() {
  const calls=hasDate?S.calls(q.date):[...fleet.values()].map(rows=>rows[0]).sort((a,b)=>a.line.localeCompare(b.line)||a.ship.localeCompare(b.ship));
  const lines=[...new Set(calls.map(c=>c.line))].sort();
  const visible=calls.filter(c=>!lineFilter||c.line===lineFilter);
  const cards=hasDate||showAll?visible:visible.slice(0,6);
  const call=hasDate&&S.sailing(q.date,q.ship);
  const help='<a href="tel:+19076177465">Call the crew</a>';
  const source='<a href="https://claalaska.com/wp-content/uploads/2026/10/KTN-Ketchikan-2027.pdf" target="_blank" rel="noopener noreferrer">CLAA schedule</a> · Oct 2, 2026';
  return `<div class="port-fields">
    <p><a href="/cruise-ships/" target="_blank" rel="noopener">${icon('boat')} Compare cruise dates &amp; fishing times</a></p>
    <div class="cruise-filters">
      <label>Cruise line<select data-line aria-label="Cruise line">
        <option value="">All cruise lines</option>
        ${lines.map(line=>`<option ${lineFilter===line?'selected':''}>${escapeHTML(line)}</option>`).join('')}
      </select></label>
      <div><span>Ketchikan port date</span><button class="calendar-toggle" type="button" data-fleet="calendar" aria-expanded="${calendarOpen}" aria-controls="port-calendar">${icon('calendar')}${hasDate?fmt(q.date)+', 2027':'All dates in 2027'} ${icon('right')}</button></div>
    </div>
    <div id="port-calendar"${calendarOpen?'':' hidden'}>${calendar()}<button type="button" data-fleet="reset" class="jump">Show all port dates</button></div>
    ${browsingShip?shipDates():`<div class="ship-picker">
      <h3 id="call-heading" tabindex="-1">${icon('boat')} ${hasDate?'Ships in Ketchikan · '+fmt(q.date):'Choose your cruise ship'}</h3>
      <p>${hasDate?'Select your ship below.':'Choose a ship for all its stops, or filter by your port date.'} Times are in Alaska time.</p>
      ${cards.length?`<div class="ship-cards" role="group" aria-labelledby="call-heading">${cards.map(vesselCard).join('')}</div>
      ${visible.length>6&&!hasDate?`<button type="button" class="jump more-ships" data-fleet="more">${showAll?'Show fewer ships':'Show all '+visible.length+' ships'} ${icon('right')}</button>`:''}`:
      `<p class="ship-call" role="status">No cruise ships are listed for ${fmt(q.date)}. Choose a different port date or ${help}.</p>`}
    </div>
    ${call?`<div class="selected-call" role="status"><strong>${icon('check')} ${shipLabel(call)}</strong>
      <span>${fmt(q.date)} · ${compactClock(call.arrival)} – ${compactClock(call.departure)}</span>${shipGuide(call.ship,q.date)}</div>
      <label class="boarding-time">All aboard <span>(if known)</span>
      <input type="time" data-field="allAboard" min="${call.arrival}" max="${call.departure}" value="${escapeHTML(q.allAboard)}" aria-describedby="boarding-note"></label>
      <p id="boarding-note">Your boarding deadline can be earlier than departure.</p>`:''}
    ${cards.length?`<p>Ship missing or times changed? ${help}.</p>`:''}
    <div class="ship-foot"><p class="ship-source">${source}</p>${photoCredits(cards)}</div>`}
  </div>`;
}
function dateStep(){
  const arrival=`<div class="travel" role="group" aria-label="How are you visiting Ketchikan?">
    ${opt('travel','cruise',icon('boat')+'Cruise ship')}
    ${opt('travel','land',icon('mountain')+'Staying locally')}
  </div>`;
  if(!q.travel)return `<div class="arrival">${arrival}${promoBanner()}</div>`;
  const showDate=!cr()||hasDate;
  const forecast=`<div class="when"><span>May – September 2027 · Alaska time</span>
    <button type="button" data-weather="${multiDay()?q.dates[editingDay]:q.date}" aria-haspopup="dialog">${icon("forecast")} 7-day forecast</button></div>`;
  return `<div class="arrival">${arrival}${promoBanner()}
    ${overrideDate?notice('That date is outside the May–September 2027 season. Choose a new date.','warning'):''}
    ${cr()?timing():daySelector()+forecast+`<div class="dategrid">${calendar()}
      ${multiDay()?dayEditor():`<div class="local-info"><h3>When will you be in Ketchikan?</h3><p>Choose your fishing date on the calendar. Meet the crew at Clover Pass Marina.</p>
        <a href="/contact/" target="_blank" rel="noopener">Marina directions ${icon('external')}</a></div>`}
    </div>`}
    ${cr()&&hasDate?forecast:''}
    ${showDate?fishingWindow():''}
    ${showDate&&calendarLock(q.date)&&!deal?jumpToSalmon():''}
    ${!cr()&&!multiDay()&&q.date.slice(0,7)!==viewed.slice(0,7)?notice(`Your selected date is still ${fmt(q.date)}.`):''}
  </div>`;
}
function jumpToSalmon(){
  return `<button type="button" class="jump" data-name="species" data-value="salmon">Switch to salmon for this day ${icon('right')}</button>`;
}
function boatPlan(){
  const v=priceFor(q), lines=v.lines;
  return `<div class="boatplan">
    <div class="plan-top"><div><b>${lines.length>1?`${lines.length} private boats · ${lines.map(x=>x.anglers).join(' + ')} anglers`:q.privacy==='private'?'One private boat':policies[q.privacy][0]}</b>
      <small>${tripLabel()}${multiDay()?' · '+dayCount()+' fishing days':''}</small></div>${anglerRate(v)}</div>
    ${lines.map(({anglers,rate,subtotal},i)=>`<div class="boatline">
        ${icon('boat')}<b>Group ${i+1}</b>
        <span class="seats" aria-hidden="true">${Array.from({length:6},(_,j)=>`<i class="${j<anglers?'filled':''}"></i>`).join('')}</span>
        <span>${v.floor&&anglers===1?'2-seat minimum':nAnglers(anglers)} × ${money(rate)}${multiDay()?' / day':''}</span>${lines.length>1?`<b>${money(subtotal)}${multiDay()?' / day':''}</b>`:''}
      </div>`).join('')}
    ${v.discount?`<small>Includes ${money(v.discount)} off your private charter.</small>`:''}
    <div class="party-total"><span>Group total before tax${multiDay()?' · '+money(v.daily.subtotal)+' × '+dayCount()+' days':''}</span><b>${money(v.net)}</b></div>
    ${lines.length>1?`<small>Each group pays its own rate. Dispatch assigns boat numbers at booking.</small>`:''}
  </div>`;
}
function daySelector(){
  const card=(id,title,description,image,alt)=>`<button type="button" data-name="tripKind" data-value="${id}" class="option trip-type" aria-label="${title}" aria-describedby="hint-${id}" aria-pressed="${(id==='multi')===!!multiDay()}">
    <img src="${image}" alt="${alt}">${tick}
    <span class="type-detail"><strong>${title}</strong><small id="hint-${id}">${description}</small></span>
  </button>`;
  return `<div class="trip-types" role="group" aria-label="Fishing trip length">
    ${card('single','Single day fishing trip','Pick one date and a departure time.',base+'assets/boat-salmon.webp','A charter boat turning in a forested inlet')}
    ${card('multi','Multi-day fishing trip','Fish two or more days with the same group.',base+'assets/boat-crew.webp','Four anglers with their catch at the dock')}
  </div>
  ${multiDay()?`<div class="trip-qty">
    <label for="day-count">How many days do you want to fish for?</label>
    <div class="day-counter">
      <button type="button" data-day-delta="-1" aria-label="Remove a fishing day">−</button>
      <input id="day-count" type="number" inputmode="numeric" data-field="dayCount" min="1" max="${dayLimit()}" step="1" value="${dayCount()}" required>
      <button type="button" data-day-delta="1" aria-label="Add a fishing day" ${dayCount()>=dayLimit()?'disabled':''}>+</button>
    </div>
    <small>Choose your dates below. Your private charter leaves Clover Pass Marina at the same time each day.${singleVisit?.travel==='cruise'?' Choose a single day to plan around a cruise stop.':''}</small>
  </div>`:''}`;
}

function dateText(){
  const dates=fishingDays();
  return dates.length>5?`${dates.length} fishing days · ${shortDate(dates[0])} – ${shortDate(dates.at(-1))}`:
    dates.map(shortDate).join(' · ');
}
function dayEditor(){
  return `<div class="day-editor">
    <strong>${dayCount()} fishing days</strong>
    <p class="small">Select a day below, then pick a new date on the calendar. You can leave days between trips.</p>
    <div class="day-list">${q.dates.map((date,index)=>`<div class="day-row">
      <button type="button" data-day-edit="${index}" aria-pressed="${editingDay===index}" aria-label="Edit day ${index+1}, ${fmt(date)}">
        <small>Day ${index+1}</small><b>${fmt(date)}</b>${icon('edit')}
      </button>
      <button type="button" data-weather="${date}" aria-label="7-day forecast for ${fmt(date)}" aria-haspopup="dialog">${icon('forecast')}</button>
    </div>`).join('')}</div>
  </div>`;
}
function pickDay(index,trigger){
  editingDay=index;
  viewed=q.dates[index].slice(0,7)+'-01';
  refresh(trigger);
  $('#announce').textContent=`Editing day ${index+1}, ${fmt(q.dates[index])}. Choose a date on the calendar.`;
}
function editDate(next,trigger){
  const dates=q.dates.slice();
  const exists=dates.indexOf(next);
  if(exists>=0)return pickDay(exists,trigger);
  const nextToEdit=dates[(editingDay+1)%dates.length];
  dates[editingDay]=next;
  q.dates=dates.sort();
  q.date=dates[0];
  editingDay=dates.indexOf(nextToEdit);
  overrideDate=false;
  change('dates',dates,trigger);
  $('#announce').textContent=`${fmt(next)} added. Now editing ${fmt(dates[editingDay])}.`;
}
function itineraryCard(booking){
  if(!multiDay())return '';
  return `<div class="day-review">
    <strong>${icon('calendar')} ${dayCount()} fishing days · ${tripLabel()} each day</strong>
    <small>${q.start===null?'Select a departure':S.time(q.start)+' Alaska time'} · Clover Pass Marina</small>
    <ol>${q.dates.map((day,i)=>{
      const boats=booking?.itinerary?.[i]?.boats;
      return `<li><span>Day ${i+1}</span> <b>${fmt(day)}</b> ${boats?`<span>${boats.length===1?'Boat':'Boats'} ${boats.join(', ')}</span>`:''}</li>`;
    }).join('')}</ol>
    ${booking?'':jump(1,'Edit fishing dates')}
  </div>`;
}

function groupStep(){
  const allow=sharing()&&!multiDay();
  const large=Array.from({length:18},(_,i)=>i+7);
  const counts=allow?[1,2,3,4,5,6]:[2,3,4,5,6];
  return `<p>${allow?'Count everyone in your party, including children.':'Private charters start at two anglers. Include children in your count.'} Each boat takes up to six guests.</p>
    <div class="count-grid">${counts.map(n=>opt('anglers',n,`${n}<span>${n===1?'angler':'anglers'}</span>`)).join('')}
      <label class="more ${q.anglers>6?'active':''}"><select aria-label="Groups of 7 to 24 anglers" data-field="anglers">
        <option value="" disabled ${q.anglers<7?'selected':''}>7 or more</option>
        ${large.map(n=>`<option value="${n}" ${q.anglers===n?'selected':''}>${n} anglers</option>`).join('')}
      </select></label></div>
    ${!allow&&changeNote&&count===1?notice('Choose two or more guests for a private charter. For a solo request, please call <a href="tel:+19076177465">(907) 617-7465</a>.'):''}
    ${allow?`<h3>How would you like to fish?</h3>
      <div class="three privacy">${Object.entries(policies).map(([id,[name,lo,hi,desc]])=>{
        const quote=priceFor({...q,privacy:id,hold:false,anglers:Math.min(hi,Math.max(q.anglers,lo))});
        const disabled=q.anglers<lo||q.anglers>hi;
        return opt('privacy',id,`${chip(`${lo}–${hi} anglers`)}${tick}<strong>${name}</strong><span>${desc}</span>
          <span class="price"><b>${dailyRate(quote)}</b> per angler per day${quote.discount?' · before discount':''}</span>
          <small>${disabled?`Choose ${lo}–${hi} anglers`:''}</small>`,'',disabled);
      }).join('')}</div>${holdChoice()}`:''}
    ${boatPlan()}
    <p class="small">Seven anglers split into groups of four and three. For more than 24 guests, <a href="tel:+19076177465">call the crew</a>.</p>`;
}
// Use the same per-day inventory and cruise window as checkout. Availability
// means at least one departure works on every selected date at that hour.
function fishingWindow(){
  const holds=fishingDays().filter(restricted);
  if(!holds.length)return '';
  const dates=holds.map(shortDate).join(', ');
  const action=step===3?jump(1,'Edit fishing dates'):'';
  return notice(`<strong>Salmon only · ${dates}</strong><br>Halibut and combination trips are on a provisional hold on these dates.${multiDay()?' To fish for halibut on every day, replace the marked dates.':''} ${action}`,'warning');
}
function departurePreview(){
  const times=slots().filter(x=>x.available);
  const heading=multiDay()?'Departures that fit all '+dayCount()+' days':'Departures for '+shortDate(q.date);
  if(!times.length)return notice(`No departure fits this trip${cr()?' and your time in port':''}. Try another length or ${jump(1,cr()?'change the date or ship':'edit your dates')}.${q.shuttle?' You can also review shuttle availability in the next step.':''}`,'warning');
  return `<div class="departure-preview">${icon('clock')}<div><b>${heading}</b><span>${times.map(x=>S.time(x.start)).join(' · ')} · Alaska time</span></div></div>`;
}

function tripStep(){
  const combo=q.species==='combo';
  const tourNote=q.species==='halibut'?'Switch to salmon only for this tour.':'Salmon only · Just enough time to reel in a story.';
  const desc={4:combo?'6 hr minimum':'Half day',6:combo?'Minimum':'Extended',8:'Full day',10:'Full day'};
  const rate3=dailyRate(priceFor({...q,species:'salmon',hours:3}));
  return `<p>${multiDay()?`Choose one trip and duration for all ${dayCount()} days. ${dateText()}.`:'Choose your catch and time on the water for '+shortDate(q.date)+'.'}</p>
    <div class="three fish">${Object.entries(fish).map(([key,[title,,text]])=>{
      const off=fishingDays().some(restricted)&&key!=='salmon';
      return opt('species',key,`<img src="${images[key]}" alt=""><span class="card-text"><strong>${title}</strong><span>${off?'Choose another day for this trip.':text}</span></span>${tick}`,'',off);
    }).join('')}</div>
    ${fishingWindow()}
    <h3>Time on the water</h3>
    ${combo?`<p class="combo-note"><strong>6 hours minimum · 8 recommended.</strong> A full day gives your captain more time to switch grounds between salmon and halibut.</p>`:''}
    <p class="small">Per angler per day, before tax and discounts. Six- and ten-hour rates are estimates.</p>
    <div class="lengths">${[4,6,8,10].map(h=>{
      const off=!S.durations(q.species).includes(h);
      const price=off?'':`<b class="duration-rate">${dailyRate(priceFor({...q,hours:h}))}</b>`;
      return opt('hours',h,`<strong>${h} hr</strong><small>${desc[h]}</small>${price}${combo&&h===8?'<b class="best">Recommended</b>':''}`,'',off);
    }).join('')}</div>
    ${!combo?opt('hours',3,`${icon('boat')}<span><b>Gilligan’s 3-hour tour</b><small>${tourNote}</small></span><span><b class="duration-rate">${rate3} per angler per day</b><small>30% deposit</small></span>${tick}`,'gilligan'):''}
    ${multiDay()?`<p class="small">${coverageNote()}</p>`:fullDay()?`<p class="small">For full-day trips, we offer only 3-day licenses through the booking process. Already covered? Bring your valid license.</p>`:''}
    ${departurePreview()}
    ${q.anglers>6?boatPlan():''}`;
}

function matches(){
  if(q.privacy==='private'||deal||cr()) return '';
  const candidates=[0,-1,1,-2,2].flatMap(i=>{
    const d=offset(q.date,i);
    return inRange(d)?S.slots({...q,date:d}).filter(s=>s.available&&s.join>0).map(s=>({...s,date:d})):[];
  }).slice(0,3);
  if(!candidates.length) return '';
  return `<div class="matches"><h3>Join a group nearby</h3><p class="small">Same species and trip length, with seats for your party.</p>
    ${candidates.map(s=>`<button data-match="${s.date}" data-start="${s.start}"><span><b>${fmt(s.date)} · ${S.time(s.start)}</b><small>${nAnglers(s.join)} aboard · ${s.join+q.anglers>=4?'Your group meets the four-person minimum':'Still forming'}</small></span>${icon('right')}</button>`).join('')}</div>`;
}
function timeStep(){
  const s=slots(), chosen=selected();
  const window=cr()?S.cruiseWindow(q):null;
  return `<p>${multiDay()?'Choose a departure for all '+dayCount()+' days. '+dateText():fmt(q.date,{month:'long',weekday:'long',day:'numeric'})} · ${q.hours} hours${multiDay()?' per day':''} · Clover Pass Marina · Alaska time</p>
    ${!cr()&&q.offer&&campaign.freeShuttle?`<label class="check"><input data-field="shuttle" type="checkbox" ${q.shuttle?'checked':''} ${q.anglers>14?'disabled':''}>Request free round-trip shuttle service</label>
      <p class="small">${q.anglers>14?'The shuttle seats 14. Please arrange your own transportation for larger groups.':'Confirm your pickup location and time with the crew. The shuttle seats up to 14 guests.'}</p>`:''}
    ${cr()?`<label class="check"><input data-field="shuttle" type="checkbox" ${q.shuttle?'checked':''} ${q.anglers>14?'disabled':''}>Request ${q.offer&&campaign.freeShuttle?'free ':''}round-trip shuttle service (14 seats)</label>
    <p class="small">${window.error?escapeHTML(window.error):`${escapeHTML(q.ship)} · ${S.time(S.minutes(q.arrival))} to ${S.time(S.minutes(q.departure))} in Ketchikan. We allow ${S.transfer.inbound} minutes after arrival and ${S.transfer.outbound} minutes before departure for transfers and boarding.${q.allAboard?' We also allow at least '+S.transfer.boarding+' minutes before your '+S.time(S.minutes(q.allAboard))+' all-aboard deadline.':''}`} ${jump(1,'Review ship details')}</p>`:''}
    <div class="times">${s.map(x=>opt('start',x.start,`${icon('clock')}<span><b class="daypart">${multiDay()?dayCount()+' days':shortDate(q.date)} · ${charterLabel(x.start)}</b><strong>${timeText(x)}</strong><small>${x.available?`${x.join?`${nAnglers(x.join)} on board`:`${x.boats} ${x.boats===1?'boat':'boats'} available${multiDay()?' each day':''}`}`:escapeHTML(x.reason||'Unavailable')}</small></span>${tick}`,'',!x.available)).join('')}</div>
    ${!s.some(x=>x.available)?notice(`No departure fits these selections. ${cr()?'<a href="tel:+19076177465">Ask the crew about timing</a>. ':''}${jump(1,cr()?'Change date or ship':'Change date')}${deal?'':` or ${jump(3,'try a different trip')}`}.`,'warning'):''}
    ${chosen&&q.privacy!=='private'?notice(chosen.join+q.anglers>=4?'Your party meets the minimum for this departure.':`${q.hold?'Departure guaranteed. Shared pricing needs':'Your group still needs'} ${nAnglers(4-q.anglers-(chosen.join||0))} ${q.hold?'more.':'for confirmation.'}`):''}
    ${matches()}`;
}
function displayProduct(code,itemFee){
  const labels={
    self:q.king?'I’ll handle both independently':'I’ll handle my license',
    covered:q.king?'License and stamp already held':'License already held',
    exempt:q.king?'Exempt from both, verify at dock':'Exempt, verify at dock',
    sport1:q.king?'1-day license (stamp held)':'1-day sport license',sport3:q.king?'3-day license (stamp held)':'3-day sport license',
    both1:'1-day license + king stamp',both3:'3-day license + king stamp',
    stamp1:'1-day king stamp only',stamp3:'3-day king stamp only'
  };
  const product=S.products[code];
  return `${labels[code]}${product.price?` · ${money(product.price+product.items*itemFee)}`:''}`;
}
const US_CA='AK AL AR AZ CA CO CT DC DE FL GA HI IA ID IL IN KS KY LA MA MD ME MI MN MO MS MT NC ND NE NH NJ NM NV NY OH OK OR PA RI SC SD TN TX UT VA VT WA WI WV WY AS GU MP PR VI AB BC MB NB NL NS NT NU ON PE QC SK YT Other'.split(' ');
const kingWindow=()=>q.species!=='halibut'&&fishingDays().some(d=>d.slice(5)>='06-15'&&d.slice(5)<='07-31');
const otherCoverage=code=>q.king&&(code.startsWith('stamp')?'sport fishing license':code.startsWith('sport')?'king stamp':'');
const nonresident=p=>['Nonresident','International (Nonresident Alien)'].includes(p.residency);
// Invited guests also use field index zero. Only the purchaser must be 18 today.
// A name alone suffices for guests who are under 16 on every fishing day.
function guestBirthDateLimit(){
  const last=fishingDays().at(-1);
  return `${Number(last.slice(0,4))-16}${last.slice(4)}`;
}
const fields=(p,i)=>{
  const id=`person-${i}-`;
  const control=(k,label,options=null,attrs='',optional=false)=>`<label for="${id+k}">${label}${optional?' <span>Optional</span>':''}
    <${options?'select':'input'} id="${id+k}" data-person="${i}" data-entry="${k}" autocomplete="off" ${optional?'':'required'} ${attrs} ${options?'':`value="${escapeHTML(p[k]||'')}"`}>
      ${options?options.map((opt,j)=>`<option value="${j?opt:''}" ${opt===p[k]?'selected':''}>${opt}</option>`).join('')+'</select>':''}
  </label>`;
  const cutoff=invitePage?guestBirthDateLimit():S.payerBirthDateLimit();
  const contacts=control('phone','Phone',null,'type="tel" maxlength="24"')+control('email','Email',null,'type="email" maxlength="100"');
  const fullName=control('first','Full legal first name',null,'type="text" maxlength="80"')+control('last','Full legal last name',null,'type="text" maxlength="80"');
  return `<div class="person-grid">
    ${fullName}
      ${control('middle','Middle initial',null,'type="text" maxlength="1"',true)}
      ${control('suffix','Suffix',['None','Jr.','Sr.','II','III','IV','V'], '',true)}
      ${control('dob','Date of birth',null,`type="date" min="1900-01-01" max="${cutoff}"`)}
      ${control('gender','Gender',['Choose gender','Female','Male','Prefer not to state'])}
      ${contacts}
      ${control('home','Home state or province',['Choose state / province',...US_CA])}
      ${control('residency','Residency',['Choose residency','Resident','Nonresident','Nonresident Military','International (Nonresident Alien)'])}
      ${hasLicense(q.licenses[i])?control('licenseNo','Current fishing license number',null,'type="text" maxlength="45" placeholder="Test license only"'):''}
      ${p.residency==='Resident'?`<small class="wide">When did Alaska residency begin?</small>
        ${control('month','Month',['Month',...Array.from({length:12},(_,j)=>fmt('2027-'+String(j+1).padStart(2,'0')+'-01',{month:'long'}))])}
        ${control('year','Year',null,`type="number" min="1900" max="${q.date.slice(0,4)}" inputmode="numeric"`)}
      `:''}
      <label class="check wide"><input type="checkbox" data-person="${i}" data-entry="noID" ${p.noID?'checked':''}>I don’t have a state-issued driver’s license or ID</label>
      ${p.noID?'':control('issuer','State or province',['Choose state / province',...US_CA])+control('id','Driver’s license or ID number',null,'type="text" maxlength="40" placeholder="Test ID only" spellcheck="false"')}
      ${p.residency&&!nonresident(p)?'<small class="wide">Use the official store for resident or military eligibility. Check with the crew before using nonresident items.</small>':''}
  </div>`;
};
function validation(p) {
  if(!p.first?.trim())return ['first','Add a first name.'];
  if(!p.last?.trim())return ['last','Add a last name.'];
  if(!S.validBirthDate(p.dob))return ['dob','Choose a valid date of birth.'];
  if(!invitePage&&!S.canPurchase(p.dob))return ['dob','Angler 1 must be 18 or older when booking.'];
  if(invitePage&&p.dob>guestBirthDateLimit())return ['dob','If you’ll be under 16 for the whole trip, ask the purchaser to mark you as under 16. Only your name is needed.'];
  const contact=contactValidation(p,0);if(contact)return contact;
  if(!p.home)return ['home','Choose your home state or province.'];
  if(hasLicense(q.licenses[0])&&!p.licenseNo?.trim())return ['licenseNo','Enter a fictional license number for your existing coverage.'];
  if(!p.gender)return ['gender','Choose a gender or prefer not to state.'];
  if(!p.residency)return ['residency','Select the angler’s residency.'];
  if(p.residency==='Resident'){
    if(!p.month)return ['month','Choose the month residency began.'];
    if(!/^\d{4}$/.test(p.year||'')||Number(p.year)<1900)return ['year','Enter the four-digit year residency began.'];
    const when=p.year+'-'+String(1+new Date(p.month+' 1, 2027 UTC').getUTCMonth()).padStart(2,'0');
    if(when>q.date.slice(0,7)||when<p.dob.slice(0,7))return ['year','Choose a residency start between birth and the trip date.'];
  }
  if(!p.noID){
    if(!p.issuer)return ['issuer','Select the state or province that issued the ID.'];
    if(!p.id?.trim())return ['id','Use a fictional ID or select the no-ID option.'];
  }
  return null;
}
let roster=false;
const privateInvite=window.SvensonInvite;
const inviteId=inline?null:location.hash.startsWith('#invite=')||privateInvite?'private':link.get('invite');
const invitePage=!!inviteId;
const guestNo=Number(privateInvite?.index||link.get('guest'));
const invite=privateInvite?{booking:privateInvite,code:privateInvite.license}:inviteId&&inviteId!=='private'&&!window.SvensonBridge?S?.guest?.(inviteId,guestNo):null;
if(invite){
  const b=invite.booking;
  Object.assign(q,{date:b.date,species:b.species,hours:b.hours,start:b.start,king:b.king,anglers:1,licenses:[invite.code]});
  delete q.dates;
  if(b.dates?.length>1&&S.validDates(b))q.dates=b.dates;
  people=[blankPerson(0)];
}
const hasLicense=k=>k==='covered'||k.startsWith('stamp');
const phoneValid=value=>value&&/^\+?[\d(). -]+$/.test(value)&&value.replace(/\D/g,'').length>=7&&value.replace(/\D/g,'').length<=15;
const emailValid=value=>!!value&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const sampleData=i=>({
  first:`Sample`,last:`Fisher ${i+1}`,
  email:`angler${i+1}@example.com`,phone:'+1 907 555 01'+String(i).padStart(2,'0'),
  dob:'1990-05-02',gender:'Prefer not to state',residency:'Nonresident',home:'WA',issuer:'WA',id:'TEST-ID-'+(i+1),
  licenseNo:'TEST-LICENSE-'+(i+1)
});
function demoPayer(){
  const p=people[0];
  Object.assign(p,sampleData(invite?guestNo-1:0),{noID:false,held:!!otherCoverage(q.licenses[0])});
  if(invite)renderInvite();
  else render();
  $('#person-0-first')?.focus({preventScroll:true});
}
function demoRoster(){
  people.slice(1).forEach((p,j)=>{
    const example=sampleData(j+1);
    Object.assign(p,{first:example.first,last:example.last});
    if(!p.minor)Object.assign(p,{email:example.email,phone:''});
  });
  render();
}
function inviteChannel(p,i){
  if(i===0)return 'payer';
  if(p.minor)return 'minor';
  if(emailValid(p.email))return 'email';
  if(phoneValid(p.phone))return 'phone';
  return 'missing';
}
function contactValidation(p,i){
  if(!p.first?.trim())return ['first','Enter a first name for this angler.'];
  if(!p.last?.trim())return ['last','Enter a last name for this angler.'];
  if(i>0&&p.minor)return null;
  if((i===0||p.email)&&!emailValid(p.email))return ['email','Use a test email like angler@example.com.'];
  if((i===0||p.phone)&&!phoneValid(p.phone))return ['phone','Enter a valid test phone number.'];
  if(i>0&&!p.phone&&!p.email)return ['email','Add an email address or phone number for this invitation.'];
  return null;
}
function inviteSummary(p,i){
  return contactValidation(p,i)?'Missing details':p.minor?'Name complete':inviteChannel(p,i)==='email'?'Email invite ready':'Phone invite ready';
}
function inviteFields(p,i){
  const input=(entry,label,type='text')=>`<label>${label}<input autocomplete="off" id="person-${i}-${entry}" type="${type}" data-person="${i}" data-entry="${entry}" maxlength="100" ${type==='text'?'required':''} value="${escapeHTML(p[entry]||'')}"></label>`;
  return `<div class="person-grid">
    ${input('first','First name')}${input('last','Last name')}
    ${p.minor?'':`<small class="wide">Enter a phone number or email for the invitation.</small>
      ${input('phone','Phone','tel')}${input('email','Email','email')}`}
    </div><span class="status-line" id="status-${i}">${inviteSummary(p,i)}</span>`;
}
function coverageNote(){
  if(!S.creditDays(q).length)return 'Your dates span more than three days. Arrange coverage for every fishing day directly with Alaska Fish and Game. No license fees will be added here.';
  return 'Choose a 3-day license or stamp for these dates. Each item is charged once per angler. Confirm coverage at the dock.';
}
function profile(p,i,boatIndex,unitFee){
  const code=q.licenses[i];
  const products=['self','covered','exempt'];
  if(nonresident(p)){
    for(const d of S.creditDays(q))products.push(...(q.king?['both'+d,'sport'+d,'stamp'+d]:['sport'+d]));
  }
  const held=otherCoverage(code);
  return `<div class="person" id="angler-${i}">
    <div class="person-head"><b>${icon('person')} Angler ${i+1}${i===0?' · Paying guest':''}</b>${q.anglers>6?`<small>Group ${boatIndex+1}</small>`:''}
      ${i>0?`<label class="check"><input type="checkbox" data-person="${i}" data-entry="minor" ${p.minor?'checked':''}>${multiDay()?'Under 16 on every fishing day':'Under 16 on trip day'}</label>`:'<small>Age 18+</small>'}
    </div>
    ${i>0&&p.minor?`<p>Name only. No invitation, license or stamp charge. A free harvest record card may apply.</p>`:`
    <label class="product"><span class="sr">Angler ${i+1} license choice</span><select aria-label="Angler ${i+1} license choice" data-field="license-${i}">
      ${products.map(x=>`<option value="${x}" ${code===x?'selected':''}>${displayProduct(x,unitFee)}</option>`).join('')}</select></label>
      ${!i&&held?`<label class="check"><input type="checkbox" data-person="${i}" data-entry="held" ${p.held?'checked':''}>I already hold a valid ${held} for this trip.</label>`:''}`}
    ${i?inviteFields(p,i):`<div class="demo-row"><b>Lead angler information</b><button data-sample>Fill test details ${icon('edit')}</button></div>${fields(p,0)}`}
  </div>`;
}

let inviteSaved=false;
function renderInvite(){
  $('#switch').hidden=true;
  $('#switch').removeAttribute('href');
  $('#summary').hidden=true;
  $('#progress').hidden=true;
  $('.mast .back')?.remove();
  $('.mast .brand')?.removeAttribute('href');
  $('footer')?.remove();
  $('.layout').classList.add('private-invite');
  if(!invite||invite.ready||inviteSaved){
    $('#planner').innerHTML=`<h1>${invite?'Profile complete':'Invitation unavailable'}</h1>
      <p>${invite?'Your demo status has been updated. This does not issue a fishing license. No identity or contact information was saved.':'Request a new invitation from the person who booked your trip.'}</p>`;
    return;
  }
  const held=otherCoverage(invite.code),p=people[0];
  $('#planner').innerHTML=`<div class="eyebrow">Private invitation · Angler ${guestNo}</div>
    <h1>Your fishing license details</h1>
    <p>${multiDay()?q.dates.map(d=>fmt(d)).join(" · "):fmt(q.date)}, 2027 · ${S.time(q.start)} Alaska time · ${tripLabel()}</p>
    <div class="license">
      <b>${escapeHTML(S.products[invite.code]?.label||'Manage your own license')}</b>
      <p>The lead guest selected coverage with the booking. Verify your eligibility at check-in. Ask the crew to correct any mismatched items before you fish.</p>
      ${held?`<label class="check"><input type="checkbox" data-person="0" data-entry="held" ${p.held?'checked':''}>I already hold a valid ${held} for the trip.</label>`:''}
      <p class="privacy-note"><b>Use fictional details only.</b> This test form saves only completion status. Names, contact details and ID numbers are discarded.</p>
      <div class="person"><div class="demo-row"><b>Angler ${guestNo}</b><button data-sample>Fill test details ${icon('edit')}</button></div>
      ${fields(p,0)}</div>
    </div>
    ${failure?`<div role="alert" class="error">${escapeHTML(failure)}</div>`:''}
    <div class="actions"><button class="primary" id="submit-invite">Complete test profile ${icon('right')}</button></div>`;
}
async function completeInvite(button){
  if(!invite||invite.ready||inviteSaved)return;
  if(otherCoverage(invite.code)&&!people[0].held)return showIssue(0,'held','Verify the other required item.');
  const error=validation(people[0]);
  if(error)return showIssue(0,...error);
  button.disabled=true;
  try {
    const result=privateInvite?await privateInvite.complete():S.completeGuest(inviteId,guestNo);
    if(result===false||result?.ok===false)throw Error();
    inviteSaved=true;people=[];
  } catch {failure='The profile could not be marked complete. Check the invitation and try again.';}
  renderInvite();
  startStep();
}
function partySummary(){
  const missing=people.filter((p,i)=>i>0&&contactValidation(p,i)).length;
  return `<div class="roster-cta">
    <div><b>Other anglers · ${people.length-1}</b>
    <p class="small">${missing?`${missing} ${missing===1?'guest needs':'guests need'} details. Enter just a name for guests under 16.`:'Guest details complete. Only guests 16 or older need an invitation.'}</p></div>
    <button data-roster="open">${missing?'Add anglers':'Edit anglers'} ${icon('right')}</button>
  </div>`;
}
function guestScreen(){
  const v=priceFor(q);
  const allocation=v.lines.flatMap((line,index)=>Array(line.anglers).fill(index));
  return `<section id="roster"><span class="eyebrow">Angler 1 · Paying guest</span><h1>Invite the rest of your party</h1>
    <p>Enter each guest’s name. For guests 16 or older, add a phone number or email so they can complete their own forms. You can choose their license coverage here.</p>
    <div class="demo-row"><b>Use fictional contacts only</b><button data-fill-roster>Fill test contacts ${icon('edit')}</button></div>
    <div class="license">
      <div class="deadline"><b>Missing forms appear under your order</b>
        <p>Ketchikan is often a late cruise stop. Fill out forms before sailing to avoid limited internet at sea. If a form is missing, reminders are planned for these dates in Alaska time. This test sends no messages.</p>
        ${reminderPlan()}
      </div>
      ${q.licenses.length>2?`<button class="copy-coverage" data-copy>Use Angler 1’s coverage for guests 16+ ${icon('copy')}</button>`:''}
      <p>${multiDay()?coverageNote():fullDay()?'Only 3-day products are offered on full-day trips.':''} ${S.creditDays(q).length?`Each price includes the ${money(v.itemFee)} online booking fee per license or stamp.`:''}</p>
      ${people.slice(1).map((p,j)=>profile(p,j+1,allocation[j+1],v.itemFee)).join('')}
      <div class="license-totals">
        <div><span>State license &amp; stamp credit</span><strong>${money(v.licenseTotal)}</strong></div>
        <div><span>Online booking fee (${v.items} × ${money(v.itemFee)})</span><strong>${money(v.serviceFee)}</strong></div>
        <div><span>Party license add-ons</span><strong>${money(v.licenseCredit)}</strong></div>
      </div>
    </div>
    <div class="actions"><button data-roster="back" class="backbtn">${icon('left')} Back</button><button class="primary" data-roster="save">Review checkout ${icon('right')}</button></div>
  </section>`;
}
function showRoster(open){
  roster=open;failure='';
  render();
  const el=roster?$('#roster'):$('#stage-6');
  el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});
}
function validateParty(){
  for(let i=1;i<people.length;i++){
    const error=contactValidation(people[i],i);
    if(error){
      if(!roster)showRoster(true);
      showIssue(i,...error);return false;
    }
  }
  return true;
}
function linksForGuests(){
  if(window.SvensonBridge||!receipt)return '';
  const b=receipt.booking;
  const missing=S.reminders(b).missing;
  return missing.length?`<div class="test-invites"><b>Try each guest’s invitation</b><p>No invitations were sent. Test each profile in this browser, then check the order in the dashboard.</p>
    ${missing.map(i=>`<a href="${base}book.html?invite=${encodeURIComponent(b.groupId||b.id)}&guest=${i}" target="_blank" rel="noopener noreferrer">Angler ${i} ${icon('external')}</a>`).join('')}</div>`:'';
}

function reminderPlan(){
  const dates=S.reminders({date:q.date,detailsReady:[]});
  return `<div class="reminder-plan">
    <div><b>${shortDate(dates.first)}</b>Two weeks before</div>
    <div><b>${shortDate(dates.last)}${q.start!==null?` · ${S.time(q.start)}`:''}</b>24 hours before</div>
  </div>`;
}
function licensePanel(done=false){
  const v=done?receipt.booking.quote:priceFor(q);
  const fees=`<a href="https://www.adfg.alaska.gov/index.cfm?adfg=sportlicense.main" target="_blank" rel="noopener noreferrer">ADF&amp;G requirements ${icon('external')}</a>`;
  const store=`<a href="https://store.adfg.alaska.gov/Home/Guest" target="_blank" rel="noopener noreferrer">Buy from Alaska ${icon('external')}</a>`;
  if(done){
    const missing=S.reminders(receipt.booking).missing.length;
    return `<div class="license"><strong>Fishing licenses at check-in</strong>
      <p>${v.assisted?`Your sample booking includes ${money(v.licenseTotal)} in state license credit and ${money(v.serviceFee)} in online booking fees. Complete the purchase at check-in for ${nAnglers(v.assisted)}. `:''}No license or stamp was issued.</p>
      ${linksForGuests()}
      ${missing?`<p>Missing forms for ${nAnglers(missing)}. Sample reminders only, in Alaska time.</p>${reminderPlan()}`:''}
      <p>Names and identification were cleared. The dashboard keeps only product selections and completion status for this example.</p>
      <a href="${receipt.account?'/account/':base+'dashboard.html?date='+q.date+'#license'}">Review license requests ${icon('right')}</a>${fees}${store}</div>`;
  }
  const service=v.itemFee;
  const baseFee=S.state().fee;
  const allocation=v.lines.flatMap((line,index)=>Array(line.anglers).fill(index));
  const hasKing=q.species!=='halibut';
  return `<div class="license" id="licensing">
    <div class="license-head"><h3>Alaska fishing licenses</h3><b>${nAnglers(q.anglers)}</b></div>
    <p>Choose coverage for each guest. You can buy directly or preview a license credit with Svenson for check-in at the dock. All credits and payments here are simulated.</p>
    ${fees}${store}
    <p><strong>Angler 1 must be 18 or older when booking.</strong> For additional anglers, enter just a name for anyone under 16 and invite guests 16 or older to complete their own forms.</p>
    ${hasKing?`<label class="check"><input data-field="king" type="checkbox" ${q.king?'checked':''}>We plan to fish for king salmon</label>
      ${kingWindow()?`<p class="king-tip">June 15 – July 31 · We recommend a king stamp for this trip if you plan to fish for kings. Check openings with your captain.</p>`:''}
      ${q.king?'<p>Anglers targeting kings generally need both a sport fishing license and a king stamp. Buy only missing items. Exemptions apply.</p>':''}`:''}
    <div class="license-fields">
      <div class="rateNote"><strong>Online booking fee · ${money(service)} per item</strong>
        ${q.anglers>=2?`Your group saves 50% on the ${money(baseFee)} fee for each license and stamp.`:'Two or more anglers save 50%.'} The state prices are unchanged.
        <p>${multiDay()?coverageNote():fullDay()?'Full-day charters offer 3-day credits only.':'Choose 1-day or 3-day coverage.'} ${S.creditDays(q).length?`Nonresident licenses and king stamps are ${fullDay()||multiDay()?'$30 each':'$15 each for one day or $30 each for three days'}. Each option includes the online booking fee.`:''}</p>
        <p>Planned start · ${fmt(q.date)}, 2027${q.start===null?' · select a departure':` · ${S.time(q.start)} Alaska time`}. Confirm final validity at check-in.</p>
      </div>
      <p class="privacy-note"><b>Use only fictional names, birth dates and IDs.</b> This demo checks fields on this page and discards personal details when you leave or finish.</p>
      ${profile(people[0],0,0,service)}
      ${people.length>1?partySummary():''}
      <div class="license-totals">
        <div><span>State license &amp; stamp credit</span><strong>${money(v.licenseTotal)}</strong></div>
        <div><span>Online booking fee (${v.items} × ${money(service)})</span><strong>${money(v.serviceFee)}</strong></div>
        <div><span>License add-ons</span><strong>${money(v.licenseCredit)}</strong></div>
      </div>
      ${v.assisted?`<div class="terms">
        <p>Svenson is an appointed vendor for in-person sales. Advance collection awaits approval. Bring your documents and complete the purchase at check-in before fishing.</p>
        <p>Under the sample no-show terms, the online booking fee is nonrefundable. Unissued state credit stays separate for review.</p>
        <label class="check"><input data-field="licenseConsent" type="checkbox" required ${q.licenseConsent?'checked':''}>I agree to these terms and the proposed ${money(v.licenseCredit)} prepayment.</label>
      </div>`:`<p>No license charges selected. Each guest is responsible for any required coverage.</p>`}
    </div>
  </div>`;
}

// Preview only. Price each angler before combining their shares by payer.
function payerShares(quote,assignments){
  const cents=value=>Math.round((value+Number.EPSILON)*100);
  const rounded=value=>cents(value)/100;
  const day=quote.daily||quote, days=quote.days||1;
  const groups=new Map();
  let index=0,gross=0,previousTotal=0,previousDue=0;
  day.lines.forEach((line,i)=>{
    // Follow dispatch's cumulative split across boats. The last boat takes
    // the quoted remainder, including any rounding on the discount or tax.
    gross=rounded(gross+line.subtotal);
    const last=i===day.lines.length-1;
    const discount=day.subtotal?rounded(day.discount*gross/day.subtotal):0;
    const net=rounded(gross-discount);
    const charged=rounded(net+rounded(day.taxRate*net));
    const total=last?cents(quote.charterTotal):days*cents(charged);
    const due=last?cents(quote.charterDue):day.charterDue===day.charterTotal?total:days*cents(.3*charged);
    // Split whole cents deterministically, regardless of who pays for whom.
    const seat=(amount,j)=>Math.floor(amount/line.anglers)+Number(j<amount%line.anglers);
    for(let j=0;j<line.anglers;j++,index++){
      const payer=assignments[index];
      if(!groups.has(payer))groups.set(payer,{payer,anglers:[],total:0,due:0});
      const row=groups.get(payer);
      const product=S.products[q.licenses?.[index]]||S.products.self;
      const extras=cents(product.price)+product.items*cents(quote.itemFee);
      row.anglers.push(index);
      row.total+=seat(total-previousTotal,j)+extras;
      row.due+=seat(due-previousDue,j)+extras;
    }
    previousTotal=total;
    previousDue=due;
  });
  return Array.from(groups.values(),row=>({...row,total:row.total/100,due:row.due/100})).sort((a,b)=>a.payer-b.payer);
}

let payerMode='all', customPayers=[];
const guestName=i=>i===0?'You':`Angler ${i+1}`;
function payerAssignments(){
  const canPay=i=>Number.isInteger(i)&&i>=0&&i<q.anglers&&!people[i]?.minor;
  return Array.from({length:q.anglers},(_,i)=>{
    if(i===0||!canPay(i)||payerMode==='all')return 0;
    if(payerMode==='each')return i;
    const payer=customPayers[i]??i;
    return canPay(payer)&&(customPayers[payer]??payer)===payer?payer:0;
  });
}
function payerLabel(){
  const count=new Set(payerAssignments()).size;
  return count===1?'You pay for the group':count===q.anglers?'Everyone pays separately':count+' payers';
}
function changePayer(index,payer,el){
  const a=payerAssignments();
  if(!index||people[index]?.minor||!Number.isInteger(payer)||payer<0||payer>=a.length||
     (payer!==index&&a[payer]!==payer))return;
  // Moving a payer moves the guests they cover, keeping every share assigned once.
  customPayers=a.map((p,i)=>i===index||p===index?payer:p);
  refresh(el);
  $('#announce').textContent=guestName(payer)+' now '+(payer?'covers':'cover')+' Angler '+(index+1)+'.';
}
function paymentPlan(v){
  // Choosing full payment changes only the purchaser’s initial submission.
  // Other payers choose their own amount in My trips.
  return payerShares({...v,charterDue:v.deposit,
    ...(v.daily?{daily:{...v.daily,charterDue:v.daily.deposit}}:{})},payerAssignments());
}
function myDue(v){
  const mine=paymentPlan(v)[0];
  return q.payment==='full'?mine.total:mine.due;
}
function payerBreakdown(v,editable=false){
  const shares=paymentPlan(v);
  return `<div class="payer-breakdown">
    <div class="payer-head"><b>Payment breakdown</b>${editable?jump(5,`${icon('edit')} Edit payers`):''}</div>
    ${shares.map(s=>`<div class="payer-line">
      <div><b>${guestName(s.payer)}</b><small>${s.anglers.length===1?'One angler':s.anglers.length===q.anglers?'All '+nAnglers(q.anglers):s.anglers.map(i=>i===0?'You':'Angler '+(i+1)).join(', ')}</small></div>
      <div><b class="payer-total">${money(s.total)}</b><small>${s.payer===0?'Due at booking':'Deposit due'} <span class="payer-due">${money(s.payer===0&&q.payment==='full'?s.total:s.due)}</span></small></div>
    </div>`).join('')}
    <div class="payer-group"><span>Group total · including estimated tax</span><b>${money(v.total)}</b></div>
  </div>`;
}
function invoiceLogin(){
  if(privateTools||localPreview||!window.signInForInvoice)return '';
  if(signedIn)return notice('Your preview payment will stay pending until the crew confirms it. Invite the others to their invoices from My trips.');
  return `<div class="invoice-login"><span>Sign in to save this trip and give each guest access to their invoice.</span>
    <button type="button" class="jump" data-invoice-login>${icon('person')} Sign in or create an account ${icon('right')}</button></div>`;
}
async function connectAccount(){
  if(saving)return;
  saving=true;
  try{
    if(!await window.signInForInvoice())return;
    signedIn=true;
    if(!selected()){
      q.start=null;step=4;
      return fail('Availability changed. Choose another departure for your group.');
    }
    go(step);
  }catch(e){fail(e.message||'Sign-in could not finish. Try again.')}
  finally{saving=false}
}
function payerStep(){
  const a=payerAssignments(), v=priceFor(q), minors=people.some(p=>p.minor);
  const choices=[
    ['all','I’m paying for everyone','Cover the full group on one payment.','person'],
    ['each','Everyone pays separately','Each angler covers their own share.','tag'],
    ['custom','A combination','Choose who covers each angler.','boat']
  ];
  const cards=choices.map(([id,label,desc,symbol])=>`<button type="button" class="payer-choice" data-name="payerMode" data-value="${id}" aria-pressed="${payerMode===id}" ${q.anglers===1&&id!=='all'?'disabled':''}>
    ${icon(symbol)}<span><b>${label}</b><small>${desc}</small></span>${tick}
  </button>`).join('');
  const selectors=payerMode==='custom'?`<div class="payer-assignments">
    <p>You’re Angler 1. Choose who pays for each additional angler. For a guest to cover someone else, set them to pay for themselves first.</p>
    ${a.slice(1).map((payer,j)=>{
      const i=j+1;
      return `<label><b>Angler ${i+1}</b><select data-payer="${i}" aria-label="Who pays for Angler ${i+1}?" ${people[i]?.minor?'disabled':''}>
        ${a.map((p,k)=>k===0||(!people[k]?.minor&&(p===k||k===i))?`<option value="${k}" ${payer===k?'selected':''}>${k===0?'You (Angler 1)':k===i?'Pays for themselves':guestName(k)}</option>`:'').join('')}
      </select></label>`;
    }).join('')}
  </div>`:'';
  return `<p>You’re the lead angler and must be 18 or older. Your party stays on one reservation.</p>
    <div class="payer-choices" role="group" aria-label="Payment options">${cards}</div>
    ${selectors}
    ${minors?notice('Anglers marked under 16 are included in your share.'):''}
    ${invoiceLogin()}
    ${payerBreakdown(v)}
    <p class="small">Shares use each boat’s rate. Discounts, license choices and the payment option at checkout update the amounts. This preview doesn’t charge anyone or send payment requests.</p>`;
}

function checkout(){
  const quote=priceFor(q);
  const mine=paymentPlan(quote)[0];
  const prepay=mine.anglers.some(i=>S.products[q.licenses[i]]?.price>0);
  return `<p>Review your party, license options and payment choice with a sample guest.</p>

    ${itineraryCard()}
    <label class="check"><input data-field="processing" type="checkbox" ${q.processing?'checked':''}>Ask the crew about fish processing and shipping</label><p class="small">This adds a note for the crew. No processing or shipping is booked or charged.</p>
    ${licensePanel()}
    ${promoSummary()}
    <h3>Your payment</h3>
    <p class="small">${mine.anglers.length===q.anglers?'You’re covering the whole group.':'These amounts cover your share. Other payers choose their own deposit or full payment.'}</p>
    ${mobilePreview()}
    <div class="payments">
      ${opt('payment','deposit',`<span>30% deposit${prepay?' + fees':''}</span><strong>${money(mine.due)}</strong>${tick}`)}
      ${opt('payment','full',`<span>Full amount</span><strong>${money(mine.total)}</strong>${tick}`)}
    </div>
    ${invoiceLogin()}
    ${payerBreakdown(quote,true)}
    <p class="small">Includes estimated tax${prepay?' and your assigned license items and fees':''}. ${q.payment==='deposit'?money(mine.total-mine.due)+' would remain on your share after the deposit clears. ':''}No real money is collected.</p>`;
}
function terms(o){
  const maximum=o.max||6;
  const group=maximum===o.min?nAnglers(o.min):o.min+'–'+maximum+' anglers';
  return `${o.hours} hr ${fish[o.species][0].toLowerCase()} · ${group} · Single day · Private`;
}
function promoBanner(){
  if(!campaign)return '';
  const v=priceFor(q);
  return `<div class="ad-offer ${q.offer?'':'inactive'}">
    <div>${icon('tag')}<strong>${escapeHTML(campaign.title)}</strong>
    <button type="button" class="jump" data-clear-promo>Remove offer</button></div>
    <p>${terms(campaign)}</p>
    ${q.offer?`<b>${money(v.discount)} off this booking${v.freeShuttle&&q.anglers<=14?' · Free shuttle available':''}</b>`:
    '<b>Your selection no longer qualifies. Standard rates apply.</b>'}
  </div>`;
}
function promoSummary(){
  const v=priceFor(q);
  return `<div class="promo-row">
    <div>${icon('tag')} <b>${q.offer?escapeHTML(campaign.title):'Have a promo code?'}</b>
    ${q.offer?`<small>${money(v.discount)} off${v.freeShuttle&&q.anglers<=14?' · Free shuttle available':''}</small>`:''}</div>
    <button type="button" class="jump" data-promo>${q.offer?'Review offer':'Enter code'}</button>
  </div>`;
}
function updateCampaign(autoShuttle=false){
  if(q.anglers>14)q.shuttle=false;
  if(!campaign)return;
  const wasActive=!!q.offer;
  if(S.offerFor({...q,offer:campaign.id},cartState())){
    q.offer=campaign.id;
    if(campaign.freeShuttle&&(!wasActive||autoShuttle)&&!multiDay())q.shuttle=q.anglers<=14;
    if(q.anglers>14&&campaign.freeShuttle)q.shuttle=false;
  }else{
    delete q.offer;
    if(!cr())q.shuttle=false;
  }
}
function clearCampaign(){
  campaign=null;
  delete q.offer;
  if(!cr())q.shuttle=false;
  promoReviewed=false;
  if(!inline&&offerID){
    const url=new URL(location.href);
    url.searchParams.delete('offer');
    history.replaceState(null,'',url);
  }
}
function showPromo(origin){
  if(receipt||$('#charter-promo'))return;
  const box=document.createElement('dialog');
  box.id='charter-promo';
  box.setAttribute('aria-labelledby','promo-title');
  box.innerHTML=`<form autocomplete="off">
    <div class="promo-title"><span>${icon('tag')} Svenson Sportfishing</span>
      <button type="button" data-dismiss-code aria-label="Close promo code window">×</button></div>
    <div class="promo-content"><h2 id="promo-title">Promo code</h2>
    ${q.offer?`<p><strong>${escapeHTML(campaign.title)}</strong></p>
      <p>${terms(campaign)}</p>
      <p class="promo-success">You save ${money(priceFor(q).discount)} on this booking.${campaign.freeShuttle&&q.anglers<=14?' Free shuttle available by request.':''}</p>
      <button type="button" data-remove-code class="jump">Remove offer and enter another code</button>`:
      `<p>Enter your code to check for savings before checkout.</p>
      <label for="cart-code">Your promo code</label>
      <input id="cart-code" type="text" autocapitalize="characters" spellcheck="false" maxlength="30" placeholder="Enter code" aria-describedby="cart-feedback">
      <button type="submit" class="primary">Apply code ${icon('tag')}</button>`}
    <div id="cart-feedback" role="alert"></div>
    <button type="button" class="promo-skip">${q.offer?'Keep offer and continue':'Continue without a code'} ${icon('right')}</button>
    </div></form>`;
  $('#planner').append(box);
  const form=box.querySelector('form'),input=form.querySelector('input'),feedback=form.querySelector('[role=alert]');
  box.addEventListener('close',()=>box.remove(),{once:true});
  const close=()=>{box.close();box.remove()};
  box.querySelector('[data-dismiss-code]').onclick=close;
  const review=()=>{
    close();
    promoReviewed=true;
    failure='';
    if(step<6)return go(6);
    render();
    const target=origin==='payment'?$('#advance'):origin==='sidebar'?$('#stage-6'):$('.promo-row button');
    if(target){target.tabIndex=target.tagName==='BUTTON'?0:-1;target.focus({preventScroll:true});target.scrollIntoView({block:origin==='sidebar'?'start':'center'});}
    $('#announce').textContent=(q.offer?'Offer applied. ':'')+'Review your total of '+money(priceFor(q).total)+' before confirming.';
  };
  box.querySelector('.promo-skip').onclick=review;
  box.querySelector('[data-remove-code]')?.addEventListener('click',()=>{
    close();clearCampaign();render();showPromo(origin);
  });
  form.onsubmit=async event=>{
    event.preventDefault();
    if(!input||input.disabled)return;
    const code=input.value.trim().toUpperCase();
    if(!/^[A-Z0-9_-]{3,30}$/.test(code)){
      feedback.textContent='Enter a code with 3 to 30 letters, numbers, hyphens or underscores.';
      input.focus();return;
    }
    const apply=form.querySelector('[type=submit]');
    feedback.textContent='Checking your code…';
    input.disabled=apply.disabled=true;
    try{
      const offer=await findOffer({code});
      if(!box.open)return;
      if(!offer)feedback.textContent='That code is unavailable. Check the spelling or try another code.';
      else if(!S.offerFor({...q,offer:offer.id},{offers:[offer]}))
        feedback.textContent='This offer requires a different selection. '+terms(offer)+'.';
      else{
        campaign=offer;
        updateCampaign(true);
        // Applying a discount never silently changes a selected departure.
        if(q.start!==null&&q.shuttle&&!selected())q.shuttle=false;
        review();
        return;
      }
    }catch{feedback.textContent='We couldn’t verify the code. Please try again.'}
    if(box.open){input.disabled=apply.disabled=false;input.focus();input.select()}
  };
  box.showModal();
  (input||box.querySelector('.promo-skip')).focus();
}
function selectionRow(index,name,value,ico) {
  return `<div class="pick">${icon(ico)}<div><small>${name}</small><b>${value}</b></div>${receipt||roster||index>=step?'':jump(index,`${icon('edit')}<span class="sr">Edit ${name}</span>`,'edit')}</div>`;
}
function estimate() {
  const r=receipt?.booking;
  const v=r?.quote||priceFor(q);
  const departure=r||selected();
  const time = departure? S.time(departure.start)+' – '+S.time(departure.start+60*q.hours):'Choose a departure';
  const count=v.floor?Math.max(2,q.anglers):q.anglers;
  const rates=`<div class="numbers">
      ${anglerRate(v)}
      ${v.lines.map((l,i)=>`<div><span>${v.lines.length>1?`Group ${i+1} · `:""}${money(l.rate)} × ${nAnglers(v.floor?count:l.anglers)}</span><b>${money(l.subtotal)}</b></div>`).join("")}
      ${multiDay()?`<div><span>${money(v.daily.subtotal)} per day × ${dayCount()} days</span><b>${money(v.subtotal)}</b></div>`:''}
      ${v.discount?`<div class="saving"><span>Promotion savings</span><b>−${money(v.discount)}</b></div><div><span>Charter subtotal</span><b>${money(v.net)}</b></div>`:''}
      ${q.shuttle?`<div><span>Shuttle</span><b>${v.freeShuttle?'Included':'Fee to confirm'}</b></div>`:''}
      <div><span>Est. tax (${(v.taxRate*100).toFixed(1).replace(/\.0$/,'')}%)</span><b>${money(v.tax)}</b></div>
      ${v.assisted?`<div><span>Charter with tax</span><b>${money(v.charterTotal)}</b></div>
      <div><span>State license credit</span><b>${money(v.licenseTotal)}</b></div>
      <div><span>Online booking fee (${v.items} × ${money(v.itemFee)})</span><b>${money(v.serviceFee)}</b></div>`:''}
      <div class="sum"><span>Estimated group total</span><strong>${money(v.total)}</strong></div>
      <div class="due"><span>${new Set(payerAssignments()).size>1?'Your submission':q.payment==='deposit'?(v.assisted?'Due at booking':'30% deposit'):'Full payment'}</span><strong>${money(myDue(v))}</strong></div>
      ${v.floor?'<p class="small">Private minimum until matched.</p>':''}
      ${v.estimated?'<p class="small">Illustrative rate for this length.</p>':''}
    </div>`;
  const details=q.hours===3?'gilligan-salmon-tour':q.species==='combo'?'salmon-halibut-combo-charter':'ketchikan-'+q.species+'-fishing';
  const imageText={salmon:'Three anglers holding salmon on deck',halibut:'A halibut held beside the rail',combo:'A mixed catch on the rack at Clover Pass'};
  return `<div class="slip">
    <div class="cover"><img src="${images[q.species]}" alt="${inline?imageText[q.species]:''}"><div><span>${r?'Demo reservation':'Clover Pass Marina'}</span><h2>${r?escapeHTML(r.id):'Your charter'}</h2></div>${inline?`<a class="sv-trip-info" href="/${details}/" target="_blank" rel="noopener" aria-label="Read about ${fish[q.species][0]} fishing in a new tab">Trip details ${icon('external')}</a>`:''}</div>
    <div class="selections">
      ${selectionRow(2,'Group',`${nAnglers(q.anglers)} · ${v.lines.length>1?v.lines.length+' boats':policies[q.privacy][0]}`,'person')}
      ${selectionRow(1,multiDay()?dayCount()+' fishing days':'Date',!q.travel||cr()&&!hasDate?'Choose a date':`${multiDay()?dateText():fmt(q.date)}, 2027`,'calendar')}
      ${selectionRow(3,'Trip',tripLabel(),'fish')}
      ${selectionRow(4,departure?(multiDay()?'Daily':shortDate(q.date))+' · '+charterLabel(departure.start):'Time',time,'clock')}
      ${step>=5?selectionRow(5,'Who’s paying?',payerLabel(),'tag'):''}
      ${selectionRow(1,'Charter departure',S.marina,'boat')}
      ${cr()?selectionRow(1,'Cruise ship',q.ship?`${escapeHTML(q.ship)} · ${compactClock(q.arrival)} – ${compactClock(q.departure)}${q.allAboard?' · All aboard '+compactClock(q.allAboard):''}`:'Choose your ship','clock'):''}
    </div>${rates}
  </div>`;
}
function guestAccess(){
  if(!receipt.account||!receipt.access?.length)return '';
  return `<div class="guest-access"><h3>Guest sign-in links</h3>
    <p>Share each link privately with the matching angler. After signing in, they can see the trip, pay their own invoice or cover someone else. Each link works once within seven days. You can replace it in My trips.</p>
    ${receipt.access.map(({index})=>`<div><b>Angler ${index+1}</b>
      <button type="button" data-guest-link="${index}">${icon('copy')} Copy sign-in link</button></div>`).join('')}
  </div>`;
}
async function copyGuestLink(button){
  const entry=receipt.access.find(x=>x.index===Number(button.dataset.guestLink));
  if(!entry)return;
  const link=location.origin+'/account/#join='+entry.token;
  try{
    await navigator.clipboard.writeText(link);
    button.innerHTML=icon('check')+' Link copied';
  }catch{
    const wrap=button.parentElement;
    const field=wrap.querySelector('input')||document.createElement('input');
    field.readOnly=true;
    field.setAttribute('aria-label','Sign-in link for Angler '+(entry.index+1));
    field.value=link;
    wrap.append(field);field.select();
  }
}

function finish() {
  const b=receipt.booking;
  return `<section class="finished"><span class="success">${icon('check')}</span>
    <p class="eyebrow">Demo only · ${escapeHTML(b.id)}</p>
    <h1>${b.status==='Matching'?'Waiting for a group':'Demo booking complete'}</h1>
    ${itineraryCard(b)}
    <p>${multiDay()?'':b.status==='Matching'?`Boat ${b.boat} is waiting for enough anglers to confirm. `:`Your sample trip is on ${b.boats.length>1?"boats "+b.boats.join(", "):"boat "+b.boat}. `}No real trip was reserved, no payment was made and no message was sent.</p>
    ${receipt.account?notice('Your payment is submitted and pending crew confirmation. Track the group balance and manage guest access in My trips.'):!receipt.persisted?notice('This browser blocked storage. Your example will disappear on reload.','warning'):notice('Your demo is saved in this browser. You can review it in the booking dashboard.')}
    ${b.adjustment?`<p>The group met its minimum. Your demo payment dropped by ${money(b.adjustment)} to the shared rate.</p>`:''}
    ${guestAccess()}
    ${payerBreakdown(b.quote)}
    ${licensePanel(true)}
    <div class="actions"><a href="${base}book.html">Plan another trip ${icon('calendar')}</a><a class="primary" href="${receipt.account?'/account/':base+'dashboard.html?date='+q.date}">${receipt.account?'My trips':'View dashboard'} ${icon('right')}</a></div>
  </section>`;
}
function needsAccount(){
  return !signedIn&&!localPreview&&!privateTools&&new Set(payerAssignments()).size>1;
}
function actions(){
  const final=step===6;
  const next=['','Group size','Choose a trip','Find a time','Choose who pays','Review checkout'];
  return `${failure?`<div class="error" role="alert">${escapeHTML(failure)}</div>`:''}
    <div class="actions">
      ${step>1?jump(step-1,`${icon('left')} Back`,'backbtn'):''}
      <button type="button" class="primary" id="advance" ${step===1&&(!q.travel||cr()&&!q.ship)?'disabled':''}>${final?needsAccount()?'Sign in for shared invoices':!promoReviewed?'Continue to checkout':`Simulate ${money(myDue(priceFor(q)))} ${q.payment==='deposit'&&!priceFor(q).assisted?'deposit':'payment'}`:'Next · '+next[step]} ${icon('right')}</button>
    </div>`;
}
function render(){
  if(invitePage)return renderInvite();
  $('#progress').hidden=true;
  $('#switch').hidden=true;
  $('#switch').removeAttribute('href');
  const params=new URLSearchParams({date:q.date,species:q.species,length:q.hours,anglers:q.anglers,privacy:q.privacy,cruise:Number(cr())});
  if(!q.travel)params.delete('cruise');
  if(!hasDate&&q.travel!=='land')params.delete('date');
  if(multiDay())params.set('dates',q.dates.join(','));
  if(q.offer)params.set('offer',q.offer);
  if(localPreview)params.set('preview','local');
  if(q.start!==null)params.set('start',q.start);
  if(cr()&&q.ship)params.set('ship',q.ship);
  if(inline){
    const full=inline.closest('#booking-easy').querySelector('.sv-book-open');
    full.href='/book.html?'+params;
    full.hidden=!!receipt||roster;
  }
  if(!inline&&$('#dashboard')){
    $('#dashboard').href=signedIn?'/account/':'dashboard.html?date='+q.date;
    if(signedIn)$('#dashboard').textContent='My trips';
  }
  const markup=receipt ? finish() : roster?guestScreen():plannerSteps();
  $('#planner').innerHTML=inline ? markup.replace('<h1>','<h3 class="sv-book-step">').replace('</h1>','</h3>') : markup;
  $('#summary').innerHTML=estimate();
  (inline||document.body).classList.toggle('complete',!!receipt);
}
function go(i){
  failure='';
  step=i;
  render();
  const target=$('#step-toggle-'+i)||$('#planner');
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start',behavior:'instant'});
  $('#announce').textContent=receipt?'Demo saved':`Step ${i}. ${titles[i-1]}`;
}
function refresh(trigger){
  const y=window.scrollY, top=trigger?.getBoundingClientRect().top;
  const key=trigger?.dataset || {};
  render();
  const match=[...root.querySelectorAll('#planner button,#planner select,#planner input')].find(el=>
    (key.payer!==undefined && el.dataset.payer===key.payer) ||
    (key.dayDelta && el.dataset.dayDelta===key.dayDelta) ||
    (key.dayEdit && el.dataset.dayEdit===key.dayEdit) ||
    (key.field && el.dataset.field===key.field) ||
    (key.entry && el.dataset.entry===key.entry && el.dataset.person===key.person) ||
    (key.name && el.dataset.name===key.name && el.dataset.value===key.value) ||
    (key.month && el.hasAttribute('data-month') && Math.sign(el.dataset.month.localeCompare(viewed))===Number(trigger.getAttribute('aria-label')==='Next month'?1:-1)) ||
    (key.start && el.dataset.name==='start' && el.dataset.value===key.start));
  if(match)match.focus({preventScroll:true});
  const active=$('.day-row [aria-pressed=true]');
  if(active){
    const list=$('.day-list');
    const row=active.closest('.day-row');
    const top=row.getBoundingClientRect().top-list.getBoundingClientRect().top;
    if(top<0||top+row.offsetHeight>list.clientHeight)list.scrollTop+=top;
  }
  if(trigger)window.scrollTo(0,match?window.scrollY+match.getBoundingClientRect().top-top:y);
  const v=priceFor(q);
  $('#announce').textContent=`${multiDay()?dayCount()+' fishing days':fmt(q.date)}. ${nAnglers(q.anglers)}. ${dailyRate(v)+' per angler per day. Group estimate '+money(v.total)}`;
}
function change(name,value,trigger){
  failure='';
  if(name==='payerMode'){
    payerMode=value;
    if(value==='custom'&&!customPayers.length)customPayers=Array(q.anglers).fill(0);
    return refresh(trigger);
  }
  if(['start','hours','anglers'].includes(name))value=Number(value);
  if(name.startsWith('license-')){
    const i=Number(name.slice(8));
    q.licenses[i]=value;
    q.licenseConsent=false;
    people[i].held=false;
    return refresh(trigger);
  }
  // Gilligan’s is a separate salmon charter, never a three-hour halibut booking.
  const switchTour=name==='hours' && value===3 && q.species==='halibut';
  if(switchTour){
    q.hours=3;
    name='species';
    value='salmon';
  }
  if(name==='dayCount'||name==='tripKind'){
    const amount=name==='tripKind'?(value==='multi'?2:1):Number(value);
    if(!Number.isInteger(amount)||amount<1||amount>dayLimit()){
      const field=$('#day-count');
      if(field){
        field.setCustomValidity('Choose a whole number from 1 to '+dayLimit()+'.');
        field.reportValidity();
        field.value=String(dayCount());
        field.setCustomValidity('');
      }
      return;
    }
    planDays(amount);
    name='dates';
  }else q[name]=value;
  if(name==='species'&&!S.durations(q.species).includes(q.hours))q.hours=q.species==='combo'?8:4;
  if(name==='king'||name==='species'){
    if(q.species==='halibut')q.king=false;
    if(!q.king)q.licenses=q.licenses.map(code=>({both1:'sport1',both3:'sport3',stamp1:'self',stamp3:'self'})[code]||code);
    q.licenseConsent=false;
    people.forEach(p=>p.held=false);
  }
  if(name==='travel'){
    if(cr()&&multiDay()){
      delete q.dates;
      singleVisit=null;
      editingDay=0;
      hasDate=false;
    }
    q.shuttle=cr()&&q.anglers<=14;
    lineFilter=browsingShip='';
    calendarOpen=showAll=false;
    viewed=q.date.slice(0,7)+'-01';
  }
  if(name==='ship')chooseShip(value);
  if(name==='travel'||name==='date')chooseShip('');
  if(name==='date'){
    hasDate=true;
    calendarOpen=false;
    lineFilter='';
    if(cr()&&browsingShip)chooseShip(browsingShip);
    browsingShip='';
    overrideDate=false;
    viewed=q.date.slice(0,7)+'-01';
    people.forEach(p=>p.held=false);
  }
  if(name==='anglers'){
    if(q.anglers===1)payerMode='all';
    customPayers=customPayers.slice(0,q.anglers).map(i=>i<q.anglers?i:0);
    q.licenses=Array.from({length:q.anglers},(_,i)=>q.licenses[i]||'self');
    people=q.licenses.map((_,i)=>people[i]||blankPerson(i));
    if(q.anglers>=6||!sharing())q.privacy='private';
    else if((q.privacy==='private'&&q.anglers===1)||(q.privacy==='open'&&q.anglers>3))q.privacy='shared';
  }
  if(name==='dates'){
    hasDate=true;
    people.forEach(p=>p.held=false);
    if(singleVisit&&q.date!==singleVisit.date)singleVisit=null;
  }
  q.licenses=q.licenses.map(validChoice);
  if(['anglers','species','hours','privacy','dates','date','travel'].includes(name)){
    promoReviewed=false;
    updateCampaign(name==='travel');
  }
  if(q.privacy!=='open')q.hold=false;
  if(!['start','payment','processing','hold','king','licenseConsent'].includes(name)&&!(name==='shuttle'&&selected()))q.start=null;
  if(['date','dates','start','hours','anglers','privacy','travel','ship','shuttle'].includes(name))q.licenseConsent=false;
  refresh(trigger);
  if(switchTour)$('#announce').textContent='Switched to Gilligan’s three-hour salmon tour. '+$('#announce').textContent;

  if(name==='ship' && q.ship)$('#announce').textContent=q.ship+' in Ketchikan, '+S.time(S.minutes(q.arrival))+' to '+S.time(S.minutes(q.departure))+', Alaska time.';
}
function revealSelection(){
  const target=$('.selected-call');
  if(target&&$('#advance').getBoundingClientRect().bottom>innerHeight){
    target.scrollIntoView({block:'start',behavior:'instant'});
  }
}
function updateEntry(el) {
  const {person,entry}=el.dataset;
  const i=Number(person),p=people[i];
  if(!p||(entry==='minor'&&i===0))return;
  const value=el.type==='checkbox'?el.checked:el.value;
  if(p[entry]===value)return;
  p[entry]=value;
  p.later=false;
  el.setCustomValidity('');
  if(entry==='minor'){
    people[i]={...blankPerson(i),open:true,first:p.first,last:p.last,minor:value};
    q.licenses[i]=value?'exempt':'self';
    q.licenseConsent=false;
  }else if(entry==='residency'){
    if(!nonresident(p)&&!invitePage){
      q.licenses[i]='self'; q.licenseConsent=false;p.held=false;
    }
    if(value!=='Resident'){delete p.year;delete p.month;}
  }else if(entry==='noID'&&value){delete p.issuer;delete p.id;}
  if(['minor','residency','noID'].includes(entry)){
    failure=''; if(invitePage)return renderInvite();refresh(el);return;
  }
  const status=$('#status-'+i);
  if(status)status.textContent=inviteSummary(p,i);
  if(entry==='held'&&!value){
    q.licenseConsent=false;
    const consent=$('[data-field=licenseConsent]');
    if(consent)consent.checked=false;
  }
}
function showIssue(i,k,msg){
  people[i].open=true;
  render();
  const el=k==='held'?$(`[data-person="${i}"][data-entry="held"]`):$('#person-'+i+'-'+k);
  el.focus({preventScroll:true});el.scrollIntoView({block:'center'});el.setCustomValidity(msg);el.reportValidity();
}

function fail(msg){
  failure=msg;
  render();
  const error=$('.error');
  error.tabIndex=-1;
  error.focus({preventScroll:true});
  error.scrollIntoView({block:'center'});
}
async function advance(){
  if(receipt||saving)return;
  if(!q.travel)return fail('Choose cruise ship or staying locally.');
  if(fishingDays().some(calendarLock)){
    step=1;
    return fail('Choose a different day on the calendar for this species.');
  }
  if(cr()){
    const issue=S.cruiseWindow(q).error;
    if(issue) {
      step=1;
      fail(issue);
      const field=$(q.ship?'[data-field=allAboard]':'[data-name=ship]')||$('.arrival');
      if(field){field.focus({preventScroll:true});field.scrollIntoView({block:'center'});}
      return;
    }
  }
  if(step>=4&&!selected()){
    step=4;
    fail('Select an available departure time before continuing.');
    return;
  }
  if(step<6)return step===5&&!promoReviewed?showPromo('sidebar'):go(step+1);
  if(needsAccount())return connectAccount();
  const payer=people[0];
  if(otherCoverage(q.licenses[0])&&!payer.held)return showIssue(0,'held','Confirm the other required item, or select both.');
  const error=validation(payer);
  if(error)return showIssue(0,...error);
  if(!validateParty())return;
  if(priceFor(q).assisted&&!q.licenseConsent){
    fail('Please agree to the license prepayment terms or remove the prepaid items.');
    const consent=$('[data-field=licenseConsent]');
    consent.focus({preventScroll:true});
    consent.setCustomValidity('Agree to the terms or remove the prepaid items.');
    consent.scrollIntoView({block:'center'});
    consent.reportValidity();
    return;
  }
  if(!promoReviewed)return showPromo('payment');
  if(q.offer&&!useCatalog){
    const layout=$('.layout');
    saving=true;layout.inert=true;
    let confirmed;
    try{confirmed=await findOffer({id:q.offer})}
    catch{return fail('We couldn’t verify the offer. Please retry or remove the offer.')}
    finally{saving=false;layout.inert=false}
    if(!confirmed||['id','species','hours','min','max','base','extra','freeShuttle'].some(k=>confirmed[k]!==campaign[k])){
      clearCampaign();
      return fail('This offer changed. Please review the new total or enter a different code.');
    }
  }
  const input={...q,licenses:[...q.licenses],payers:payerAssignments(),payer18Plus:S.canPurchase(payer.dob),detailsReady:people.map((p,i)=>i===0||!!p.minor),invites:people.map(inviteChannel)};
  let r;
  if(signedIn){
    saving=true;
    const layout=$('.layout');layout.inert=true;
    $('#announce').textContent='Saving your sample charter…';
    try{r=await window.submitCharter(input)}finally{saving=false;layout.inert=false}
  }else r=S.book(input,useCatalog?null:campaign);
  if(!r.ok)return fail(r.error||'This trip is unavailable. Please choose a different time.');
  customPayers=payerAssignments();
  payerMode='custom';
  people=[];
  receipt=r;
  go(6);
}
// Commit a typed quantity with the click, before blur can redraw its target.
root.addEventListener('mousedown',e=>{
  if(e.button===0&&root.activeElement?.id==='day-count'&&e.target.closest('#advance'))e.preventDefault();
});
root.addEventListener('click',event=>{
  const el=event.target.closest('button');
  if(receipt&&el?.hasAttribute('data-guest-link'))return copyGuestLink(el);
  if(!el||el.disabled||receipt||saving)return;
  const d=el.dataset;
  if(d.invoiceLogin!==undefined)return connectAccount();
  if(d.sample!==undefined)return demoPayer();
  if(invitePage){
    if(el.id==='submit-invite')return completeInvite(el);
    return;
  }
  if(d.fillRoster!==undefined)return demoRoster();
  if(d.copy!==undefined){
    q.licenses=q.licenses.map((k,i)=>i>0&&people[i].minor?'exempt':q.licenses[0]);
    q.licenseConsent=false;
    return render();
  }
  if(d.roster==='open')return showRoster(true);
  if(d.roster==='back')return showRoster(false);
  if(d.roster==='save'){if(validateParty())showRoster(false);return;}
  if(d.promo!==undefined)return showPromo('manual');
  if(d.clearPromo!==undefined){clearCampaign();render();return;}
  if(d.go)return Number(d.go)<step?go(Number(d.go)):undefined;
  if(d.dayDelta)return change('dayCount',dayCount()+Number(d.dayDelta),el);
  if(d.dayEdit!==undefined)return pickDay(Number(d.dayEdit),el);
  if(d.fleet){
    const action=d.fleet;
    if(action==='more')showAll=!showAll;
    if(action==='calendar')calendarOpen=!calendarOpen;
    if(action==='back')browsingShip='';
    if(action==='reset'){
      hasDate=calendarOpen=showAll=false;
      browsingShip=lineFilter='';
      change('ship','',el);
    }else render();
    const focus=action==='calendar'?$('.calendar-toggle'):action==='more'&&showAll?root.querySelectorAll('.ship-card')[6]:$('#call-heading');
    focus?.focus({preventScroll:true});
    if(action!=='calendar')focus?.scrollIntoView({block:'nearest'});
    return;
  }
  if(d.name==='ship'&&cr()&&!hasDate&&fleet.has(d.value)){
    browsingShip=d.value;
    calendarOpen=false;
    render();
    $('#call-heading').focus({preventScroll:true});
    $('#call-heading').scrollIntoView({block:'start'});
    return;
  }
  if(d.call&&cr()&&browsingShip&&S.sailing(d.call,browsingShip)){
    change('date',d.call,el);
    const chosen=$('.ship-card[aria-pressed=true]');
    chosen?.focus({preventScroll:true});
    chosen?.scrollIntoView({block:'center'});
    if(event.detail>0)revealSelection();
    return;
  }
  if(d.name==='date'&&multiDay())return editDate(d.value,el);
  if(d.name==='date'&&cr()){
    if(hasDate&&q.date===d.value){calendarOpen=false;render();}
    else {browsingShip='';change('date',d.value,el);}
    $('.calendar-toggle').focus({preventScroll:true});
    $('.calendar-toggle').scrollIntoView({block:'nearest'});
    return;
  }
  if(d.name==='date'&&q.date===d.value)return;
  if(el.id==='advance'){
    const days=$('#day-count');
    if(days&&days.value!==String(dayCount())){
      if(!days.reportValidity())return;
      change('dayCount',days.value,days);
    }
    return advance();
  }
  if(d.month){viewed=d.month;return refresh(el);}
  if(d.match){
    if(cr())return;
    if(q.date!==d.match)q.licenseConsent=false;
    q.date=d.match; viewed=q.date.slice(0,7)+'-01';
    change('start',d.start,el);
    root.querySelector('.times [aria-pressed="true"]')?.scrollIntoView({block:'nearest'});
    return;
  }
  if(d.name&&el.getAttribute('aria-pressed')!=='true')change(d.name,d.value,el);
  if(d.name==='ship'&&q.ship&&event.detail>0)revealSelection();
});
root.addEventListener('change',event=>{
  const el=event.target;
  if(!receipt&&el.hasAttribute('data-line')){
    lineFilter=el.value;
    browsingShip='';
    showAll=calendarOpen=false;
    if(q.ship&&lineFilter&&S.sailing(q.date,q.ship)?.line!==lineFilter)change('ship','',el);
    else render();
    $('[data-line]').focus({preventScroll:true});
    return;
  }
  if(!receipt&&el.dataset.payer!==undefined)return changePayer(Number(el.dataset.payer),Number(el.value),el);
  if(!receipt&&el.dataset.entry)return updateEntry(el);
  if(!el.dataset.field||receipt||el.type==='time')return;
  change(el.dataset.field,el.type==='checkbox'?el.checked:el.value,el);
});
root.addEventListener('input',event=>{
  const el=event.target;
  if(!receipt&&el.dataset.entry&&el.tagName==='INPUT'&&el.type!=='checkbox')return updateEntry(el);
  if(receipt||el.type!=='time'||el.dataset.field!=='allAboard')return;
  q.allAboard=el.value;
  el.setCustomValidity(S.cruiseWindow(q).error||'');
  q.licenseConsent=false;
  q.start=null;
  $('#summary').innerHTML=estimate();
});
window.addEventListener('storage',e=>{
  if(!invitePage&&S&&e.key===S.KEY&&!receipt){
    if(deal||(!sharing()&&q.privacy!=='private'))location.reload();
    else {q.licenseConsent=false;render();}
  }
});
window.addEventListener('pagehide',()=>{
  if(receipt)return;
  people=q.licenses.map((_,i)=>blankPerson(i));
  q.licenses=q.licenses.map(()=> 'self');q.licenseConsent=false;
  $('#planner').replaceChildren();
});
window.addEventListener('pageshow',e=>{if(e.persisted&&!receipt&&S)render()});
if(location.protocol==='file:')document.querySelectorAll('a[href="./"]').forEach(el=>el.href='index.html');
if(invitePage)renderInvite();else if(!S || (offerID&&!deal)){
  $('#planner').innerHTML=`<section><h1>${!S?'The planner could not load':'This offer is unavailable'}</h1><p>${!S?'Reload this page to try again.':lookupError?'We couldn’t check this offer. Reload to try again.':'The offer may have ended. You can still explore the regular charters.'}</p><a href="book.html">Open the trip planner</a></section>`;
  $('#switch').hidden=true;
  $('#switch').removeAttribute('href');
}else render();

})();


