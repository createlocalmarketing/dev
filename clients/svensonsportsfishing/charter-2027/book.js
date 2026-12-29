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
const signedIn=!!window.submitCharter;
let saving=false;
const S = window.Svenson;
const link = new URLSearchParams(inline?.dataset.inlinePlanner ?? location.search);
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
const stages = ['Group','Date','Trip','Time','Checkout'];
const titles = ['How many anglers?', 'When will you be in Ketchikan?', 'What do you want to catch?', 'Choose a departure', 'Review your charter'];
const images = {sea:base+'assets/hero-poster.webp',...Object.fromEntries(Object.entries(fish).map(([k,v])=>[k,`${base}assets/${v[1]}.webp`]))};
const min = '2027-05-01', max = '2027-09-30', sample = '2027-06-14';
const dateObj = iso => new Date(iso+'T12:00:00Z');
const iso = d => d.toISOString().slice(0,10);
const fmt = (date, options={weekday:'short', month:'short', day:'numeric'}) => dateObj(date).toLocaleDateString('en-US', {...options, timeZone:'UTC'});
const offset = (date,n) => iso(new Date(dateObj(date).getTime()+n*86400000));
const inRange = d => d >= min && d <= max;
const valid = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && inRange(d) && !isNaN(dateObj(d)) && iso(dateObj(d))===d;
const restricted = d => dateObj(d).getUTCDay()===2;
const money = n => n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2});
const escapeHTML = t => String(t).replace(/[&<>"']/g, x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const choose = (k,opts,fallback) => opts.includes(link.get(k))?link.get(k):fallback;
const offerID = link.get('offer');
const deal = S?.state().offers.find(o=>o.id===offerID && o.active);
const express = !!deal || link.get('mode')==='express';
const sharing=()=>S?.state().sharing===true && !deal;
const cruise=link.get('cruise')==='1';
const count=Number(choose('anglers',Array.from({length:24},(_,i)=>String(i+1)),2));
const guests=deal?Math.min(6,Math.max(deal.min,count)):Math.max(sharing()?1:2,count);
const privacy=sharing()?choose('privacy',Object.keys(policies),guests===1?'shared':'private'):'private';
const species=deal?.species||choose('species',Object.keys(fish),'salmon');
const durations=S?.durations(species)||[];
const duration=Number(link.get('length')||(link.get('tour')==='gilligan'?3:0));
const q={
  date:valid(link.get('date'))?link.get('date'):sample,
  species,hours:deal?.hours||(durations.includes(duration)?duration:species==='combo'?8:4),
  privacy,anglers:guests,start:null,
  travel:cruise?'cruise':'land',ship:'',arrival:'',departure:'',allAboard:'',
  shuttle:cruise,processing:false,payment:'deposit',...(deal?{offer:deal.id}:{})
};
if(q.anglers<policies[q.privacy][1]||q.anglers>policies[q.privacy][2])q.privacy=q.anglers===1?'shared':'private';
const fullDay=()=>q.hours>=8;
const coverage=choose('coverage',q.species==='halibut'?['sport1','sport3']:['sport1','sport3','both1','both3'],'self');
q.licenses=Array(q.anglers).fill(fullDay()&&coverage.endsWith('1')?'self':coverage);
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
// Carry only the ship deadline across a switch to the full or express planner.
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
$('#switch')?.addEventListener('click',rememberCutoff);
inline?.closest('#booking-easy')?.querySelector('.sv-book-open')?.addEventListener('click',rememberCutoff);
const compactClock=t=>S.time(S.minutes(t)).replace(' ','&nbsp;');
const nAnglers = n => n===1?'1 angler':`${n} anglers`;
const chip = label => `<span class="chip">${label}</span>`;
const paths={
  forecast:'M7 19a5 5 0 0 1 0-10 6 6 0 0 1 11 3 3 3 0 0 1 0 7Z',
  left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',next:'M3 12h18m-7-7 7 7-7 7',check:'M4 13l5 5L20 6',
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
const opt = (field,value,body,classes='',disabled=false,extra='')=>`<button type="button" class="option ${classes}" data-name="${field}" data-value="${value}" aria-pressed="${q[field]===value}" ${disabled?'disabled':''} ${extra}>${body}</button>`;
const jump = (i,body,cls='jump')=>`<button class="${cls}" data-go="${i}">${body}</button>`;
const panel = (i,body)=>`<section id="stage-${i}">${!express?`<span class="eyebrow">Step ${i} of 5</span><h1>${titles[i-1]}</h1>`:`<h2>${titles[i-1]}</h2>`}${body}</section>`;
let step = 1, viewed = q.date.slice(0,7)+'-01', failure='', receipt=null;
let overrideDate = link.has('date') && !valid(link.get('date'));
let informed = link.has('species') || !!deal || express;
const slots = () => S.slots(q);
const selected = () => slots().find(x=>x.start===q.start && x.available);
const timeText = slot => `${S.time(slot.start)} – ${S.time(slot.end)}`;
const calendarLock = d => restricted(d) && q.species!=='salmon' && informed;
function holdChoice(){
  if(q.privacy!=='open')return '';
  const v=S.quote({...q,hold:true});
  return `<div class="hold"><label class="check"><input type="checkbox" data-field="hold" ${q.hold?'checked':''}>Guarantee departure at the private rate</label>
    <p class="small">Use the private minimum of ${money(v.subtotal)} before tax, even if the boat stays under four. Once a group of four forms, the demo switches to shared pricing and credits the difference.</p></div>`;
}
function mobilePreview(){
  const v=S.quote(q), s=selected();
  return `<div class="mini">
    <b>${fmt(q.date)} · ${s?S.time(s.start):'Choose a time'}</b>
    <span>${q.hours} hr · ${fish[q.species][0]} · ${nAnglers(q.anglers)} · ${policies[q.privacy][0]}</span>
    ${v.assisted?`<span>State credit ${money(v.licenseTotal)} + online booking fee ${money(v.serviceFee)} (${v.items} × ${money(v.itemFee)})</span>`:''}
    <span>Charter ${v.discount?`<s>${money(v.subtotal)}</s> `:''}${money(v.net)} + est. tax ${money(v.tax)}${q.shuttle?(v.freeShuttle?' · Shuttle included':' · Shuttle fee pending'):''}</span>
  </div>`;
}
function calendarCell(d,i,snapshot){
  const limited=restricted(d);
  const mayJoin=snapshot.sharing&&!deal && q.anglers<6 && S.slots({...q,date:d,privacy:'shared'},snapshot).some(x=>x.available&&x.join);
  const cls=[limited?'limited':'',mayJoin?'pair':''].join(' ');
  const name=fmt(d,{month:'long',weekday:'long',day:'numeric'})+(limited?', salmon only':'')+(mayJoin?', shared seats available':'');
  return opt('date',d,i+1,cls,calendarLock(d),`aria-label="${name}"`);
}

function progress() {
  if(express || receipt) return '';
  return `<div class="track">${stages.map((name,j)=>`<button data-go="${j+1}" class="${j+1<step?'done':''}" ${j+1===step?'aria-current="step"':''} ${j+1>step?'disabled':''}><b>${j+1<step?icon('check'):j+1}</b><span>${name}</span></button>`).join('')}</div>
  <div class="progress"><i style="width:${20*step}%"></i></div>`;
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
    <div class="days">${['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>`<span>${d}</span>`).join('')}
    ${'<span></span>'.repeat(first.getUTCDay())}
    ${days.map((d,i)=>calendarCell(d,i,snapshot)).join('')}</div>
    <div class="legend"><span><i></i>Selected</span><span><i></i>Salmon only</span>${snapshot.sharing&&!deal&&q.anglers<6?'<span class="pair"><i></i>Shared seats</span>':''}</div>
  </div>`;
}
function timing() {
  const calls=S.calls(q.date);
  const call=S.sailing(q.date,q.ship);
  const help='<a href="tel:+19076177465">Call the crew</a>';
  const source='<a href="https://claalaska.com/wp-content/uploads/2026/10/KTN-Ketchikan-2027.pdf" target="_blank" rel="noopener noreferrer">CLAA schedule</a> · Oct 2, 2026';
  return `<div class="port-fields">
    ${calls.length?`<label>Your cruise ship · ${fmt(q.date)}
      <select data-field="ship" required>
        <option value="" disabled ${!call?'selected':''}>Choose your ship</option>
        ${calls.map(c=>`<option value="${escapeHTML(c.ship)}" ${c.ship===q.ship?'selected':''}>${escapeHTML(c.ship)}</option>`).join('')}
      </select></label>
    ${call?`<div class="ship-call" role="status">
      <strong>${escapeHTML(call.line)}</strong>
      <span>Ketchikan · Alaska time</span>
      <div class="ship-clock">
        <div>Ship arrives<b>${S.time(S.minutes(call.arrival))}</b></div>
        <div>Ship departs<b>${S.time(S.minutes(call.departure))}</b></div>
      </div>
    </div>
    <label class="boarding-time">All aboard <span>(if known)</span>
      <input type="time" data-field="allAboard" min="${call.arrival}" max="${call.departure}" value="${escapeHTML(q.allAboard)}" aria-describedby="boarding-note">
    </label>
    <p id="boarding-note">Check your ship’s boarding deadline. It can be earlier than departure.</p>`:
    `<p>Choose a ship to see its scheduled times in Ketchikan.</p>`}
    <p>Ship missing or times changed? ${help}.</p>`:
    `<p class="ship-call" role="status">No cruise ships are listed for ${fmt(q.date)}. Check your date or ${help} to confirm your itinerary.</p>`}
    <p class="ship-source">${source}</p>
  </div>`;
}
function dateStep(){
  return panel(2,`<div class="when"><span>May – September 2027 · Alaska time</span><button type="button" data-weather="${q.date}" aria-haspopup="dialog">${icon("forecast")} 7-day forecast</button></div>
    ${overrideDate ? notice('That date falls outside the preview season. We selected June 14 so you can explore the calendar.','warning'):''}
    <div class="ship-base">${icon('boat')}<span>Every charter leaves from <strong>Clover Pass Marina</strong> in Ketchikan.</span></div>
    <div class="dategrid">${calendar()}
      <div class="arrival">
        <h3>How are you visiting?</h3>
        <div class="travel">${opt('travel','land',`${icon('mountain')}Staying locally`,'')}
        ${opt('travel','cruise',`${icon('boat')}Cruise ship`)}</div>
        ${cr()?timing():`<div class="arrival-image"><img src="${base}assets/boat-salmon.webp" alt="Charter boat circling in a forested inlet"></div><p class="small">Meet the crew at Clover Pass Marina. ${inline?'<a href="/contact/" target="_blank" rel="noopener">See marina directions</a>':''}</p>`}
      </div>
    </div>
    ${calendarLock(q.date)?notice(`Select another date for ${fish[q.species][0].toLowerCase()}. The demo fleet runs salmon trips only on Tuesdays.`,'warning'):''}
    ${q.date.slice(0,7)!==viewed.slice(0,7)?notice(`Your selected date is still ${fmt(q.date)}.`):''}`);
}
function boatPlan(){
  const v=S.quote(q), lines=v.lines;
  return `<div class="boatplan">
    <div class="plan-top"><div><b>${lines.length>1?`${lines.length} private boats · ${lines.map(x=>x.anglers).join(' + ')} anglers`:q.privacy==='private'?'One private boat':policies[q.privacy][0]}</b>
      <small>${tripLabel()} · before tax</small></div><strong>${money(v.subtotal)}</strong></div>
    ${lines.map(({anglers,rate,subtotal},i)=>`<div class="boatline">
        ${icon('boat')}<b>Group ${i+1}</b>
        <span class="seats" aria-hidden="true">${Array.from({length:6},(_,j)=>`<i class="${j<anglers?'filled':''}"></i>`).join('')}</span>
        <span>${nAnglers(anglers)} × ${money(rate)}</span>${lines.length>1?`<b>${money(subtotal)}</b>`:''}
      </div>`).join('')}
    ${lines.length>1?`<small>Each group pays its own rate. Dispatch assigns boat numbers at booking.</small>`:''}
  </div>`;
}
function groupStep(){
  const allow=sharing();
  const large=Array.from({length:18},(_,i)=>i+7);
  const counts=allow?[1,2,3,4,5,6]:[2,3,4,5,6];
  return panel(1,`<p>${allow?'Count everyone in your party, including children.':'Private charters start at two anglers. Include children in your count.'} Each boat takes up to six guests.</p>
    <div class="count-grid">${counts.map(n=>opt('anglers',n,`${n}<span>${n===1?'angler':'anglers'}</span>`)).join('')}
      <label class="more ${q.anglers>6?'active':''}"><select aria-label="Groups of 7 to 24 anglers" data-field="anglers">
        <option value="" disabled ${q.anglers<7?'selected':''}>7 or more</option>
        ${large.map(n=>`<option value="${n}" ${q.anglers===n?'selected':''}>${n} anglers</option>`).join('')}
      </select></label></div>
    ${!allow&&changeNote&&count===1?notice('Choose two or more guests for a private charter. For a solo request, please call <a href="tel:+19076177465">(907) 617-7465</a>.'):''}
    ${allow?`<h3>How would you like to fish?</h3>
      <div class="three privacy">${Object.entries(policies).map(([id,[name,lo,hi,desc]])=>{
        const rate=S.quote({...q,privacy:id,hold:false,anglers:Math.min(hi,Math.max(q.anglers,lo))}).rate;
        const disabled=q.anglers<lo||q.anglers>hi;
        return opt('privacy',id,`${chip(`${lo}–${hi} anglers`)}${tick}<strong>${name}</strong><span>${desc}</span>
          <span class="price">${q.anglers>6&&id==='private'?'By boat':`<b>${money(rate)}</b> / person`}</span>
          <small>${disabled?`Choose ${lo}–${hi} anglers`:''}</small>`,'',disabled);
      }).join('')}</div>${holdChoice()}`:''}
    ${boatPlan()}
    ${!express?`<p class="small">This estimate updates when you choose a trip. ${jump(3,'Explore trip options')}</p>`:''}
    ${inline?`<p class="small">For more than 24 guests, <a href="tel:+19076177465">call the crew</a>.</p>`:`<div class="crew-note"><img src="assets/boat-crew.webp" alt="Guests fishing together in Ketchikan"><div><b>Fishing with a big crew?</b>
    <p class="small">Seven guests sail together on two boats, four on one and three on the other. For more than 24 guests, <a href="tel:+19076177465">call the crew</a>.</p></div></div>`}`);
}
function tripStep(){
  const combo=q.species==='combo';
  const tourNote=q.species==='halibut'?'Switch to salmon only for this tour.':'Salmon only · Just enough time to reel in a story.';
  const desc={4:combo?'6 hr minimum':'Half day',6:combo?'Minimum':'Extended',8:'Full day',10:'Full day'};
  const rate3=S.quote({...q,species:'salmon',hours:3}).rate;
  return panel(3,`<p>Choose your catch and time on the water for ${shortDate(q.date)}.</p>
    <div class="three fish">${Object.entries(fish).map(([key,[title,,text]])=>{
      const off=restricted(q.date)&&key!=='salmon';
      return opt('species',key,`<img src="${images[key]}" alt=""><span class="card-text"><strong>${title}</strong><span>${off?'Choose another day for this trip.':text}</span></span>${tick}`,'',off);
    }).join('')}</div>
    ${restricted(q.date)?notice(`Our sample fleet offers salmon only on Tuesdays. ${jump(2,'Change date')}`,'warning'):''}
    <h3>Time on the water</h3>
    ${combo?`<p class="combo-note"><strong>6 hours minimum · 8 recommended.</strong> A full day gives your captain more time to switch grounds between salmon and halibut.</p>`:''}
    <div class="lengths">${[4,6,8,10].map(h=>opt('hours',h,`<strong>${h} hr</strong><small>${desc[h]}</small>${combo&&h===8?'<b class="best">Recommended</b>':''}`,'',!S.durations(q.species).includes(h))).join('')}</div>
    ${!combo?opt('hours',3,`${icon('boat')}<span><b>Gilligan’s 3-hour tour</b><small>${tourNote}</small></span><span><b>${money(rate3)} / person</b><small>30% deposit</small></span>${tick}`,'gilligan'):''}
    ${fullDay()?`<p class="small">For full-day trips, we offer only 3-day licenses through the booking process. Already covered? Bring your valid license.</p>`:''}
    ${cr()?`<p class="small">We’ll check each departure against your ship’s port times.</p>`:''}
    ${q.anglers>6?boatPlan():''}`);
}

function matches(){
  if(q.privacy==='private'||deal||cr()) return '';
  const candidates=[0,-1,1,-2,2].flatMap(i=>{
    const d=offset(q.date,i);
    return inRange(d)?S.slots({...q,date:d}).filter(s=>s.available&&s.join>0).map(s=>({...s,date:d})):[];
  }).slice(0,3);
  if(!candidates.length) return '';
  return `<div class="matches"><h3>Join a group nearby</h3><p class="small">Same species and trip length, with seats for your party.</p>
    ${candidates.map(s=>`<button data-match="${s.date}" data-start="${s.start}"><span><b>${fmt(s.date)} · ${S.time(s.start)}</b><small>${nAnglers(s.join)} aboard · ${s.join+q.anglers>=4?'Your group meets the four-person minimum':'Still forming'}</small></span>${icon('next')}</button>`).join('')}</div>`;
}
function timeStep(){
  const s=slots(), chosen=selected();
  const window=cr()?S.cruiseWindow(q):null;
  return panel(4,`<p>${fmt(q.date,{month:'long',weekday:'long',day:'numeric'})} · ${q.hours} hours · Clover Pass Marina · Alaska time</p>
    ${cr()?`<label class="check"><input data-field="shuttle" type="checkbox" ${q.shuttle?'checked':''}>Request round-trip shuttle service</label>
    <p class="small">${window.error?escapeHTML(window.error):`${escapeHTML(q.ship)} · ${S.time(S.minutes(q.arrival))} to ${S.time(S.minutes(q.departure))} in Ketchikan. We allow ${S.transfer.inbound} minutes after arrival and ${S.transfer.outbound} minutes before departure for transfers and boarding.${q.allAboard?' We also allow at least '+S.transfer.boarding+' minutes before your '+S.time(S.minutes(q.allAboard))+' all-aboard deadline.':''}`} ${jump(2,'Review ship details')}</p>`:''}
    <div class="times">${s.map(x=>opt('start',x.start,`${icon('clock')}<span><b class="daypart">${shortDate(q.date)} · ${charterLabel(x.start)}</b><strong>${timeText(x)}</strong><small>${x.available?`${x.join?`${nAnglers(x.join)} on board`:`${x.boats} ${x.boats===1?'boat':'boats'} available`}`:escapeHTML(x.reason||'Unavailable')}</small></span>${tick}`,'',!x.available)).join('')}</div>
    ${!s.some(x=>x.available)?notice(`No departure fits these selections. ${cr()?'<a href="tel:+19076177465">Ask the crew about timing</a>. ':''}${jump(2,cr()?'Change date or ship':'Change date')}${deal?'':` or ${jump(3,'try a different trip')}`}.`,'warning'):''}
    ${chosen&&q.privacy!=='private'?notice(chosen.join+q.anglers>=4?'Your party meets the minimum for this departure.':`${q.hold?'Departure guaranteed. Shared pricing needs':'Your group still needs'} ${nAnglers(4-q.anglers-(chosen.join||0))} ${q.hold?'more.':'for confirmation.'}`):''}
    ${matches()}`);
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
const kingWindow=()=>q.species!=='halibut'&&q.date.slice(5)>='06-15'&&q.date.slice(5)<='07-31';
const otherCoverage=code=>q.king&&(code.startsWith('stamp')?'sport fishing license':code.startsWith('sport')?'king stamp':'');
const nonresident=p=>['Nonresident','International (Nonresident Alien)'].includes(p.residency);
const fields=(p,i)=>{
  const id=`person-${i}-`;
  const control=(k,label,options=null,attrs='',optional=false)=>`<label for="${id+k}">${label}${optional?' <span>Optional</span>':''}
    <${options?'select':'input'} id="${id+k}" data-person="${i}" data-entry="${k}" autocomplete="off" ${optional?'':'required'} ${attrs} ${options?'':`value="${escapeHTML(p[k]||'')}"`}>
      ${options?options.map((opt,j)=>`<option value="${j?opt:''}" ${opt===p[k]?'selected':''}>${opt}</option>`).join('')+'</select>':''}
  </label>`;
  const cutoff=`${Number(q.date.slice(0,4))-16}${q.date.slice(4)}`;
  const contacts=control('phone','Phone',null,'type="tel" maxlength="24"')+control('email','Email',null,'type="email" maxlength="100"');
  const fullName=control('first','Full legal first name',null,'type="text" maxlength="80"')+control('last','Full legal last name',null,'type="text" maxlength="80"');
  return `<div class="person-grid">
    ${fullName}
    ${p.minor?'':`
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
    `}
  </div>`;
};
function validation(p) {
  if(!p.first?.trim())return ['first','Add a first name.'];
  if(!p.last?.trim())return ['last','Add a last name.'];
  if(p.minor)return null;
  const contact=contactValidation(p,0);if(contact)return contact;
  if(!p.home)return ['home','Choose your home state or province.'];
  if(hasLicense(q.licenses[0])&&!p.licenseNo?.trim())return ['licenseNo','Enter a fictional license number for your existing coverage.'];
  if(!p.dob||p.dob<'1900-01-01')return ['dob','Choose a valid date of birth.'];
  if(p.dob>`${Number(q.date.slice(0,4))-16}${q.date.slice(4)}`)return ['dob','Choose the under-16 option for an angler under 16 on the trip date.'];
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
  if(p.minor)return null;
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
function profile(p,i,boatIndex,unitFee){
  const code=q.licenses[i];
  const products=['self','covered','exempt'];
  if(nonresident(p)){
    for(const d of fullDay()?[3]:[1,3])products.push(...(q.king?['both'+d,'sport'+d,'stamp'+d]:['sport'+d]));
  }
  const held=otherCoverage(code);
  return `<div class="person" id="angler-${i}">
    <div class="person-head"><b>${icon('person')} Angler ${i+1}${i===0?' · Paying guest':''}</b>${q.anglers>6?`<small>Group ${boatIndex+1}</small>`:''}
      <label class="check"><input type="checkbox" data-person="${i}" data-entry="minor" ${p.minor?'checked':''}>Under 16 on trip day</label>
    </div>
    ${p.minor?`<p>Name only. No invitation, license or stamp charge. A free harvest record card may apply.</p>`:`
    <label class="product"><span class="sr">Angler ${i+1} license choice</span><select aria-label="Angler ${i+1} license choice" data-field="license-${i}">
      ${products.map(x=>`<option value="${x}" ${code===x?'selected':''}>${displayProduct(x,unitFee)}</option>`).join('')}</select></label>
      ${!i&&held?`<label class="check"><input type="checkbox" data-person="${i}" data-entry="held" ${p.held?'checked':''}>I already hold a valid ${held} for this trip.</label>`:''}`}
    ${i?inviteFields(p,i):`<div class="demo-row"><b>Lead angler information</b><button data-sample>Fill test details</button></div>${fields(p,0)}`}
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
    <p>${fmt(q.date)}, 2027 · ${S.time(q.start)} Alaska time · ${tripLabel()}</p>
    <div class="license">
      <b>${escapeHTML(S.products[invite.code]?.label||'Manage your own license')}</b>
      <p>The lead guest selected coverage with the booking. Verify your eligibility at check-in. Ask the crew to correct any mismatched items before you fish.</p>
      ${held?`<label class="check"><input type="checkbox" data-person="0" data-entry="held" ${p.held?'checked':''}>I already hold a valid ${held} for the trip.</label>`:''}
      <p class="privacy-note"><b>Use fictional details only.</b> This test form saves only completion status. Names, contact details and ID numbers are discarded.</p>
      <div class="person"><div class="demo-row"><b>Angler ${guestNo}</b><button data-sample>Fill test details</button></div>
      ${fields(p,0)}</div>
    </div>
    ${failure?`<div role="alert" class="error">${escapeHTML(failure)}</div>`:''}
    <div class="actions"><button class="primary" id="submit-invite">Complete test profile ${icon('next')}</button></div>`;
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
    <p class="small">${missing?`${missing} ${missing===1?'guest needs':'guests need'} a name and an invite method. Children under 16 only need a name.`:'Contact details ready. Adult guests will complete their own forms.'}</p></div>
    <button data-roster="open">${missing?'Add anglers':'Edit anglers'} ${icon('next')}</button>
  </div>`;
}
function guestScreen(){
  const v=S.quote(q);
  const allocation=v.lines.flatMap((line,index)=>Array(line.anglers).fill(index));
  return `<section id="roster"><span class="eyebrow">Angler 1 · Paying guest</span><h1>Invite the rest of your party</h1>
    <p>Enter each guest’s name and either a phone number or an email. They’ll use their own invitation to complete their license details. Select any license items you want to cover for them here.</p>
    <div class="demo-row"><b>Use fictional contacts only</b><button data-fill-roster>Fill test contacts</button></div>
    <div class="license">
      <div class="deadline"><b>Missing forms appear under your order</b>
        <p>Ketchikan is often a late cruise stop. Fill out forms before sailing to avoid limited internet at sea. If a form is missing, reminders are planned for these dates in Alaska time. This test sends no messages.</p>
        ${reminderPlan()}
      </div>
      ${q.licenses.length>2&&!people[0].minor?`<button class="copy-coverage" data-copy>Use Angler 1’s coverage for all adults</button>`:''}
      <p>${fullDay()?'Only 3-day products are offered on full-day trips. ':''}Each price includes the ${money(v.itemFee)} online booking fee per license or stamp.</p>
      ${people.slice(1).map((p,j)=>profile(p,j+1,allocation[j+1],v.itemFee)).join('')}
      <div class="license-totals">
        <div><span>State license &amp; stamp credit</span><strong>${money(v.licenseTotal)}</strong></div>
        <div><span>Online booking fee (${v.items} × ${money(v.itemFee)})</span><strong>${money(v.serviceFee)}</strong></div>
        <div><span>Party license add-ons</span><strong>${money(v.licenseCredit)}</strong></div>
      </div>
    </div>
    <div class="actions"><button data-roster="back" class="backbtn">${icon('left')} Back</button><button class="primary" data-roster="save">Review checkout ${icon('next')}</button></div>
  </section>`;
}
function showRoster(open){
  roster=open;failure='';
  render();
  const el=roster?$('#roster'):$('#stage-5');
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
  const v=done?receipt.booking.quote:S.quote(q);
  const fees=`<a href="https://www.adfg.alaska.gov/index.cfm?adfg=sportlicense.main" target="_blank" rel="noopener noreferrer">ADF&amp;G requirements ${icon('external')}</a>`;
  const store=`<a href="https://store.adfg.alaska.gov/Home/Guest" target="_blank" rel="noopener noreferrer">Buy from Alaska ${icon('external')}</a>`;
  if(done){
    const missing=S.reminders(receipt.booking).missing.length;
    return `<div class="license"><strong>Fishing licenses at check-in</strong>
      <p>${v.assisted?`Your sample booking includes ${money(v.licenseTotal)} in state license credit and ${money(v.serviceFee)} in online booking fees. Complete the purchase at check-in for ${nAnglers(v.assisted)}. `:''}No license or stamp was issued.</p>
      ${linksForGuests()}
      ${missing?`<p>Missing forms for ${nAnglers(missing)}. Sample reminders only, in Alaska time.</p>${reminderPlan()}`:''}
      <p>Names and identification were cleared. The dashboard keeps only product selections and completion status for this example.</p>
      <a href="${receipt.account?'/account/':base+'dashboard.html?date='+q.date+'#license'}">Review license requests ${icon('next')}</a>${fees}${store}</div>`;
  }
  const service=v.itemFee;
  const baseFee=S.state().fee;
  const allocation=v.lines.flatMap((line,index)=>Array(line.anglers).fill(index));
  const hasKing=q.species!=='halibut';
  return `<div class="license" id="licensing">
    <div class="license-head"><h3>Alaska fishing licenses</h3><b>${nAnglers(q.anglers)}</b></div>
    <p>Choose coverage for each guest. You can buy directly or preview a license credit with Svenson for check-in at the dock. All credits and payments here are simulated.</p>
    ${fees}${store}
    <p>Angler 1 pays for the party. Other adult anglers receive an invitation to complete their own details. Guests under 16 need only a name and an adult to handle payment.</p>
    ${hasKing?`<label class="check"><input data-field="king" type="checkbox" ${q.king?'checked':''}>We plan to fish for king salmon</label>
      ${kingWindow()?`<p class="king-tip">June 15 – July 31 · We recommend a king stamp for this trip if you plan to fish for kings. Check openings with your captain.</p>`:''}
      ${q.king?'<p>Anglers targeting kings generally need both a sport fishing license and a king stamp. Buy only missing items. Exemptions apply.</p>':''}`:''}
    <div class="license-fields">
      <div class="rateNote"><strong>Online booking fee · ${money(service)} per item</strong>
        ${q.anglers>=2?`Your group saves 50% on the ${money(baseFee)} fee for each license and stamp.`:'Two or more anglers save 50%.'} The state prices are unchanged.
        <p>${fullDay()?'Full-day charters offer 3-day credits only.':'Choose 1-day or 3-day coverage.'} Nonresident licenses and king stamps are ${fullDay()?'$30 each':'$15 each for one day or $30 each for three days'}. Each option includes the online booking fee.</p>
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

function checkout(){
  const quote=S.quote(q);
  const prepay=quote.licenseCredit;
  return panel(5,`<p>Review your party, license options and payment choice with a sample guest.</p>

    <label class="check"><input data-field="processing" type="checkbox" ${q.processing?'checked':''}>Ask about fish processing and shipping</label>
    ${licensePanel()}
    <h3>Payment preview</h3>
    ${mobilePreview()}
    <div class="payments">
      ${opt('payment','deposit',`<span>30% deposit${prepay?' + fees':''}</span><strong>${money(quote.deposit+prepay)}</strong>${tick}`)}
      ${opt('payment','full',`<span>Full amount</span><strong>${money(quote.total)}</strong>${tick}`)}
    </div>
    <p class="small">Includes estimated tax. ${prepay?`The deposit option includes ${money(quote.deposit)} toward the charter and ${money(prepay)} in full for license credit and online booking fees. `:''}${quote.balance?`${money(quote.balance)} would remain after the deposit.`:'No remaining balance.'} No charge will be made.</p>`);
}
function offerIntro() {
  const v=S.quote(q);
  const options=Array.from({length:7-deal.min},(_,index)=>deal.min+index);
  return `<section class="special"><span class="eyebrow">${icon('tag')} Private charter offer</span>
    <h1>${escapeHTML(deal.title)}</h1>
    <p>${q.hours} hours of ${fish[q.species][0].toLowerCase()} fishing. Save ${money(deal.base)} for ${nAnglers(deal.min)}${deal.min<6?` and another ${money(deal.extra)} for each additional guest`:''}.${deal.freeShuttle?' Includes a complimentary shuttle for cruise guests.':''}</p>
    <div class="promos">${options.map(n=>opt('anglers',n,`<strong>${nAnglers(n)}</strong><small>Save ${money(S.quote({...q,anglers:n}).discount)}</small>`)).join('')}</div>
    <div class="promoPrice"><s>${money(v.subtotal)}</s><strong>${money(v.net)}</strong> before tax</div>
  </section>`;
}
function selectionRow(index,name,value,ico) {
  return `<div class="pick">${icon(ico)}<div><small>${name}</small><b>${value}</b></div>${receipt||roster||(deal&&index===3)?'':jump(index,`${icon('edit')}<span class="sr">Edit ${name}</span>`,'edit')}</div>`;
}
function estimate() {
  const r=receipt?.booking;
  const v=r?.quote||S.quote(q);
  const show=i=>express || step>=i || !!r;
  const departure=r||selected();
  const time = departure? S.time(departure.start)+' – '+S.time(departure.start+60*q.hours):'Choose a departure';
  const count=v.floor?Math.max(2,q.anglers):q.anglers;
  const rates=show(1)?`<div class="numbers">
      ${v.lines.map((l,i)=>`<div><span>${v.lines.length>1?`Group ${i+1} · `:""}${money(l.rate)} × ${nAnglers(v.floor?count:l.anglers)}</span><b>${v.discount?`<s>${money(l.subtotal)}</s>`:money(l.subtotal)}</b></div>`).join("")}
      ${v.discount?`<div class="saving"><span>Group savings</span><b>−${money(v.discount)}</b></div><div><span>Charter subtotal</span><b>${money(v.net)}</b></div>`:''}
      ${q.shuttle?`<div><span>Shuttle</span><b>${v.freeShuttle?'Included':'Fee to confirm'}</b></div>`:''}
      <div><span>Est. tax (${(v.taxRate*100).toFixed(1).replace(/\.0$/,'')}%)</span><b>${money(v.tax)}</b></div>
      ${v.assisted?`<div><span>Charter with tax</span><b>${money(v.charterTotal)}</b></div>
      <div><span>State license credit</span><b>${money(v.licenseTotal)}</b></div>
      <div><span>Online booking fee (${v.items} × ${money(v.itemFee)})</span><b>${money(v.serviceFee)}</b></div>`:''}
      <div class="sum"><span>Estimated total</span><strong>${money(v.total)}</strong></div>
      <div class="due"><span>${q.payment==='deposit'?(v.assisted?'Due at booking':'30% deposit'):'Full payment'}</span><strong>${money(v.due)}</strong></div>
      ${v.floor?'<p class="small">Private minimum until matched.</p>':''}
      ${v.estimated?'<p class="small">Illustrative rate for this length.</p>':''}
    </div>`:'';
  const details=q.hours===3?'gilligan-salmon-tour':q.species==='combo'?'salmon-halibut-combo-charter':'ketchikan-'+q.species+'-fishing';
  const imageText={salmon:'Three anglers holding salmon on deck',halibut:'A halibut held beside the rail',combo:'A mixed catch on the rack at Clover Pass'};
  return `<div class="slip">
    <div class="cover"><img src="${images[q.species]}" alt="${inline?imageText[q.species]:''}"><div><span>${r?'Demo reservation':'Clover Pass Marina'}</span><h2>${r?escapeHTML(r.id):'Your charter'}</h2></div>${inline?`<a class="sv-trip-info" href="/${details}/" target="_blank" rel="noopener" aria-label="Read about ${fish[q.species][0]} fishing in a new tab">Trip details</a>`:''}</div>
    <div class="selections">
      ${selectionRow(1,'Group',`${nAnglers(q.anglers)} · ${v.lines.length>1?v.lines.length+' boats':policies[q.privacy][0]}`,'person')}
      ${selectionRow(2,'Date',`${fmt(q.date)}, 2027`,'calendar')}
      ${selectionRow(3,'Trip',tripLabel(),'fish')}
      ${show(4)?selectionRow(4,departure?shortDate(q.date)+' · '+charterLabel(departure.start):'Time',time,'clock'):''}
      ${selectionRow(2,'Charter departure',S.marina,'boat')}
      ${cr()?selectionRow(2,'Cruise ship',q.ship?`${escapeHTML(q.ship)} · ${compactClock(q.arrival)} – ${compactClock(q.departure)}${q.allAboard?' · All aboard '+compactClock(q.allAboard):''}`:'Choose your ship','clock'):''}
    </div>${rates}
  </div>
  ${express&&!r&&!roster?`<button data-go="${selected()?5:4}" class="toCheckout">${selected()?"Review checkout":"Choose a departure"} ${icon('next')}</button>`:''}`;
}
function finish() {
  const b=receipt.booking;
  return `<section class="finished"><span class="success">${icon('check')}</span>
    <p class="eyebrow">Demo only · ${escapeHTML(b.id)}</p>
    <h1>${b.status==='Matching'?'Waiting for a group':'Demo booking complete'}</h1>
    <p>${b.status==='Matching'?`Boat ${b.boat} is waiting for enough anglers to confirm. `:`Your sample trip is on ${b.boats.length>1?"boats "+b.boats.join(", "):"boat "+b.boat}. `}No real trip was reserved, no payment was made and no message was sent.</p>
    ${receipt.account?notice('Your preview trip is saved to My trips and staff dispatch. Create angler invitation links in My trips.'):!receipt.persisted?notice('This browser blocked storage. Your example will disappear on reload.','warning'):notice('Your demo is saved in this browser. You can review it in the booking dashboard.')}
    ${b.adjustment?`<p>The group met its minimum. Your demo payment dropped by ${money(b.adjustment)} to the shared rate.</p>`:''}
    ${licensePanel(true)}
    <div class="actions"><a href="${base}book.html">Plan another trip</a><a class="primary" href="${receipt.account?'/account/':base+'dashboard.html?date='+q.date}">${receipt.account?'My trips':'View dashboard'} ${icon('next')}</a></div>
  </section>`;
}
function actions(){
  const final=express||step===5;
  const next=['','Choose a date','Choose a trip','Find a time','Review checkout'];
  return `${failure?`<div class="error" role="alert">${escapeHTML(failure)}</div>`:''}
    <div class="actions">
      ${!express&&step>1?jump(step-1,`${icon('left')} Back`,'backbtn'):express?`<a href="book.html">Start over</a>`:''}
      <button class="primary" id="advance">${final?`Simulate ${money(S.quote(q).due)} ${q.payment==='deposit'&&!S.quote(q).assisted?'deposit':'payment'}`:next[step]} ${icon('next')}</button>
    </div>`;
}
function render(){
  if(invitePage)return renderInvite();
  $('#progress').innerHTML=roster?'':progress();
  const mode=$('#switch');
  mode.hidden=!!receipt||roster;
  mode.textContent=express?'Step-by-step planner':'Express checkout';
  const params=new URLSearchParams({date:q.date,species:q.species,length:q.hours,anglers:q.anglers,privacy:q.privacy,cruise:Number(cr())});
  if(cr()&&q.ship)params.set('ship',q.ship);
  if(inline){
    const full=inline.closest('#booking-easy').querySelector('.sv-book-open');
    full.href='/book.html?'+params;
    full.hidden=!!receipt||roster;
  }
  if(!express)params.set('mode','express');
  mode.href=base+'book.html?'+params;
  if(!inline){
    $('#dashboard').href=signedIn?'/account/':'dashboard.html?date='+q.date;
    if(signedIn)$('#dashboard').textContent='My trips';
  }
  const stages=[groupStep,dateStep,tripStep,timeStep,checkout];
  const guided=()=>stages[step-1]();
  const all=()=>deal ? offerIntro()+dateStep()+timeStep()+checkout() :
    `<h1 class="expressTitle">Express checkout</h1>${stages.map(f=>f()).join('')}`;
  const markup=receipt ? finish() : roster?guestScreen(): (express?all():guided())+actions();
  $('#planner').innerHTML=inline ? markup.replace('<h1>','<h3 class="sv-book-step">').replace('</h1>','</h3>') : markup;
  $('#summary').innerHTML=estimate();
  (inline||document.body).classList.toggle('express',express&&!receipt);
  (inline||document.body).classList.toggle('complete',!!receipt);
}
function go(i){
  failure='';
  if(express&&!receipt){
    const el=$('#stage-'+i)||$('.special');
    if(el){el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});}
    return;
  }
  step=i;
  if(step>=3) informed=true;
  render();
  $('#planner').focus({preventScroll:true});
  startStep();
  $('#announce').textContent=receipt?'Demo saved':`Step ${i}. ${titles[i-1]}`;
}
function refresh(trigger){
  const y=window.scrollY, top=trigger?.getBoundingClientRect().top;
  const key=trigger?.dataset || {};
  render();
  const match=[...root.querySelectorAll('#planner button,#planner select,#planner input')].find(el=>
    (key.field && el.dataset.field===key.field) ||
    (key.entry && el.dataset.entry===key.entry && el.dataset.person===key.person) ||
    (key.name && el.dataset.name===key.name && el.dataset.value===key.value) ||
    (key.month && el.hasAttribute('data-month') && Math.sign(el.dataset.month.localeCompare(viewed))===Number(trigger.getAttribute('aria-label')==='Next month'?1:-1)) ||
    (key.start && el.dataset.name==='start' && el.dataset.value===key.start));
  if(match)match.focus({preventScroll:true});
  if(trigger)window.scrollTo(0,match?window.scrollY+match.getBoundingClientRect().top-top:y);
  const v=S.quote(q);
  $('#announce').textContent=`${fmt(q.date)}. ${nAnglers(q.anglers)}. ${step>=3||express?'Estimate '+money(v.total):''}`;
}
function change(name,value,trigger){
  failure='';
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
  q[name]=value;
  if(name==='species'&&!S.durations(q.species).includes(q.hours))q.hours=q.species==='combo'?8:4;
  if(name==='king'||name==='species'){
    if(q.species==='halibut')q.king=false;
    if(!q.king)q.licenses=q.licenses.map(code=>({both1:'sport1',both3:'sport3',stamp1:'self',stamp3:'self'})[code]||code);
    q.licenseConsent=false;
    people.forEach(p=>p.held=false);
  }
  if(name==='travel')q.shuttle=cr();
  if(name==='ship')chooseShip(value);
  if(name==='travel'||name==='date')chooseShip('');
  if(name==='date'){
    overrideDate=false;
    viewed=q.date.slice(0,7)+'-01';
    if(restricted(q.date)&&!informed)q.species='salmon';
    people.forEach(p=>p.held=false);
  }
  if(name==='anglers'){
    q.licenses=Array.from({length:q.anglers},(_,i)=>q.licenses[i]||'self');
    people=q.licenses.map((_,i)=>people[i]||blankPerson(i));
    if(q.anglers>=6||!sharing())q.privacy='private';
    else if((q.privacy==='private'&&q.anglers===1)||(q.privacy==='open'&&q.anglers>3))q.privacy='shared';
  }
  if(fullDay())q.licenses=q.licenses.map(code=>code.endsWith('1')?'self':code);
  if(q.privacy!=='open')q.hold=false;
  if(!['start','payment','processing','hold','king','licenseConsent'].includes(name))q.start=null;
  if(['date','start','hours','anglers','privacy','travel','ship','shuttle'].includes(name))q.licenseConsent=false;
  refresh(trigger);
  if(switchTour)$('#announce').textContent='Switched to Gilligan’s three-hour salmon tour. '+$('#announce').textContent;
  if(name==='ship' && q.ship)$('#announce').textContent=q.ship+' in Ketchikan, '+S.time(S.minutes(q.arrival))+' to '+S.time(S.minutes(q.departure))+', Alaska time.';
  if(name==='date')window.SvensonWeather?.(q.date);
}
function updateEntry(el) {
  const {person,entry}=el.dataset;
  const i=Number(person),p=people[i];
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
  if((step>=2||express)&&calendarLock(q.date)) return fail('Choose a different day on the calendar for this species.');
  if((step>=2||express)&&cr()){
    const issue=S.cruiseWindow(q).error;
    if(issue) {
      if(express)go(2);
      fail(issue);
      const field=$(q.ship?'[data-field=allAboard]':'[data-field=ship]')||$('.arrival');
      if(field){field.focus({preventScroll:true});field.scrollIntoView({block:'center'});}
      return;
    }
  }
  if((step>=4||express)&&!selected()){
    fail('Select an available departure time before continuing.');
    if(express)go(4);
    return;
  }
  if(step<5&&!express)return go(step+1);
  const payer=people[0];
  if(otherCoverage(q.licenses[0])&&!payer.held)return showIssue(0,'held','Confirm the other required item, or select both.');
  const error=validation(payer);
  if(error)return showIssue(0,...error);
  if(!validateParty())return;
  if(S.quote(q).assisted&&!q.licenseConsent){
    fail('Please agree to the license prepayment terms or remove the prepaid items.');
    const consent=$('[data-field=licenseConsent]');
    consent.focus({preventScroll:true});
    consent.setCustomValidity('Agree to the terms or remove the prepaid items.');
    consent.scrollIntoView({block:'center'});
    consent.reportValidity();
    return;
  }
  const input={...q,licenses:[...q.licenses],detailsReady:people.map((p,i)=>i===0||!!p.minor),invites:people.map(inviteChannel)};
  let r;
  if(signedIn){
    saving=true;
    const layout=$('.layout');layout.inert=true;
    $('#announce').textContent='Saving your sample charter…';
    try{r=await window.submitCharter(input)}finally{saving=false;layout.inert=false}
  }else r=S.book(input);
  if(!r.ok)return fail(r.error||'This trip is unavailable. Please choose a different time.');
  people=[];
  receipt=r;
  go(5);
}
root.addEventListener('click',event=>{
  const el=event.target.closest('button');
  if(!el||el.disabled||receipt||saving)return;
  const d=el.dataset;
  if(d.sample!==undefined){if(!invitePage&&people[0].minor){people[0].first='Sample';people[0].last='Child';render();return;}return demoPayer();}
  if(invitePage){
    if(el.id==='submit-invite')return completeInvite(el);
    return;
  }
  if(d.fillRoster!==undefined)return demoRoster();
  if(d.copy!==undefined){
    if(!people[0].minor){
      q.licenses=q.licenses.map((k,i)=>people[i].minor?'exempt':q.licenses[0]);
      q.licenseConsent=false;
      render();
    }
    return;
  }
  if(d.roster==='open')return showRoster(true);
  if(d.roster==='back')return showRoster(false);
  if(d.roster==='save'){if(validateParty())showRoster(false);return;}
  if(d.go)return go(Number(d.go));
  if(d.name==='date'&&q.date===d.value)return window.SvensonWeather?.(q.date);
  if(el.id==='advance')return advance();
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
});
root.addEventListener('change',event=>{
  const el=event.target;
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
  if(express){
    $('#stage-4').outerHTML=timeStep();
    $('#stage-5').outerHTML=checkout();
  }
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
  $('#planner').innerHTML=`<section><h1>${!S?'The planner could not load':'This offer is unavailable'}</h1><p>${!S?'Reload this page to try again.':'The offer may have ended. You can still explore the regular charters.'}</p><a href="book.html">Open the trip planner</a></section>`;
  $('#switch').hidden=true;
  $('#switch').removeAttribute('href');
}else render();

})();


