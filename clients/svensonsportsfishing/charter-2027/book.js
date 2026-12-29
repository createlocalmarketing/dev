'use strict';
const $ = selector => document.querySelector(selector);
const S = window.Svenson;
const link = new URLSearchParams(location.search);
const fish = {
  salmon: ['Salmon','salmon-trip','Troll along wooded shorelines and watch the rods for a strike.'],
  halibut: ['Halibut','catch-halibut','Drop a baited rig to the bottom and feel for a slow, heavy bite.'],
  combo: ['Salmon & halibut','combo-trip','Split the day between trolling and bottom fishing.']
};
const policies = {
  shared: ['Shared',1,5,'Join other anglers on one boat. Four seats confirm a trip.'],
  open: ['Open to pairing',1,3,'Let the crew match your small party with others on the same trip.'],
  private: ['Private',2,6,'Reserve the whole boat for your group, up to six anglers.']
};
const stages = ['Date','Trip','Group','Time','Checkout'];
const titles = ['When will you be in Ketchikan?', 'What do you want to catch?', 'Who’s coming aboard?', 'Choose a departure', 'Review your charter'];
const images = {sea:'assets/hero-poster.webp',...Object.fromEntries(Object.entries(fish).map(([k,v])=>[k,`assets/${v[1]}.webp`]))};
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
const cruise = deal?.hours===2 || link.get('cruise')==='1';
const count = Number(choose('anglers',['1','2','3','4','5','6'],2));
const privacy = deal?'private':choose('privacy',Object.keys(policies),count===1?'shared':'private');
const q = {
  date:valid(link.get('date'))?link.get('date'):sample,
  species:deal?.species||choose('species',Object.keys(fish),'salmon'),
  hours:deal?.hours||Number(choose('length',cruise?['2','4','6','8','10']:['4','6','8','10'],4)),
  privacy, anglers:deal?Math.max(deal.min,count):count, start:null,
  travel:cruise?'cruise':'land',ship:'Aurora',port:'downtown',arrival:'07:00',departure:'17:00',
  shuttle:cruise,processing:false,payment:'deposit',...(deal?{offer:deal.id}:{})
};
if (q.anglers < policies[q.privacy][1] || q.anglers > policies[q.privacy][2]) q.privacy=count===1?'shared':'private';
const coverage=choose('coverage',q.species==='halibut'?['sport1','sport3']:['sport1','sport3','both1','both3'],'self');
let assistance=coverage!=='self';
q.licenses=Array(q.anglers).fill(coverage);
q.king=coverage.startsWith('both');
q.licenseConsent=false;
const cr = () => q.travel==='cruise';
const nAnglers = n => n===1?'1 angler':`${n} anglers`;
const chip = label => `<span class="chip">${label}</span>`;
const paths={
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
    ${v.assisted?`<span>State credit ${money(v.licenseTotal)} + assistance ${money(v.serviceFee)} (${v.items} × ${money(v.itemFee)})</span>`:''}
    <span>Charter ${v.discount?`<s>${money(v.subtotal)}</s> `:''}${money(v.net)} + est. tax ${money(v.tax)}${q.shuttle?(v.freeShuttle?' · Shuttle included':' · Shuttle fee pending'):''}</span>
  </div>`;
}
function calendarCell(d,i,snapshot){
  const limited=restricted(d);
  const mayJoin=!deal && q.anglers<6 && S.slots({...q,date:d,privacy:'shared'},snapshot).some(x=>x.available&&x.join);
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
    <div class="legend"><span><i></i>Selected</span><span><i></i>Salmon only</span>${!deal&&q.anglers<6?'<span class="pair"><i></i>Shared seats</span>':''}</div>
  </div>`;
}
function timing() {
  return `<div class="port-fields">
    ${select('ship','Sample ship',[['Aurora'],['Northern Star'],['Pacific Sky'],['Other']])}
    ${select('port','Arrival point',[['downtown','Downtown'],['ward','Ward Cove'],['tender','Tender']])}
    ${['arrival','departure'].map((field,i)=>`<label>Ship ${field}<input type="time" data-field="${field}" required value="${q[field]}"></label>`).join('')}
    <p class="muted small">Use local port times. Allow extra time for the transfer and boarding.</p>
  </div>`;
}
function select(name,label,options){
  return `<label>${label}<select data-field="${name}">${options.map(([value,text])=>`<option ${q[name]===value?'selected':''} value="${value}">${text||value}</option>`).join('')}</select></label>`;
}
function dateStep(){
  return panel(1,`<p>May–September 2027 · Alaska time</p>
    ${overrideDate ? notice('That date falls outside the preview season. We selected June 14 so you can explore the calendar.','warning'):''}
    <div class="dategrid">${calendar()}
      <div class="arrival">
        <h3>How are you arriving?</h3>
        <div class="travel">${opt('travel','land',`${icon('mountain')}Staying locally`,'',deal?.hours===2)}
        ${opt('travel','cruise',`${icon('boat')}Cruise ship`)}</div>
        ${cr()?timing():`<div class="arrival-image"><img src="assets/boat-salmon.webp" alt="Charter boat circling in a forested inlet"></div><p class="small">Meet the crew at Clover Pass Marina.</p>`}
      </div>
    </div>
    ${calendarLock(q.date)?notice(`Select another date for ${fish[q.species][0].toLowerCase()}. The demo fleet runs salmon trips only on Tuesdays.`,'warning'):''}
    ${q.date.slice(0,7)!==viewed.slice(0,7)?notice(`Your selected date is still ${fmt(q.date)}.`):''}`);
}
function tripStep() {
  const choices = cr()?[2,4,6,8,10]:[4,6,8,10];
  return panel(2,`<p>Pick a target and choose how long you want to spend on the water.</p>
    <div class="three fish">${Object.entries(fish).map(([key,[title,,desc]])=>{
      const off=restricted(q.date)&&key!=='salmon';
      return opt('species',key,`<img src="${images[key]}" alt=""><span class="card-text"><strong>${title}</strong><span>${off?'Choose another day for this trip.':desc}</span></span>${tick}`,'',off);
    }).join('')}</div>
    ${restricted(q.date)?notice(`Our sample fleet offers salmon trips only on Tuesdays. ${jump(1,'Change date')}`,'warning'):''}
    <h3>Time on the water</h3>
    <div class="lengths">${choices.map(hours=>opt('hours',hours,`<strong>${hours} hr</strong><small>${hours===2?'Cruise only':hours===4?'Half day':hours===6?'Extended':hours===8?'Full day':'Long range'}</small>`)).join('')}</div>
    ${cr()?`<p class="small">We’ll check each departure against your ship’s port times.</p>`:''}`);
}
function groupStep(){
  const p=policies[q.privacy];
  return panel(3,`<p>Each boat takes up to six people. Choose your group size to compare per-person pricing.</p>
    <div class="anglers">${Array.from({length:6},(_,i)=>opt('anglers',i+1,`${i+1}<span> ${i===0?'angler':'anglers'}</span>`)).join('')}</div>
    <p class="small">${q.anglers===1?'Private boats require at least two anglers.':q.anglers===6?'Six anglers reserve the whole boat.':''}</p>
    <h3>How would you like to fish?</h3>
    <div class="three privacy">${Object.entries(policies).map(([id,[name,lo,hi,desc]])=>{
      const rate=S.quote({...q,privacy:id,hold:false,anglers:Math.min(hi,Math.max(q.anglers,lo))}).rate;
      const disabled=q.anglers<lo||q.anglers>hi;
      return opt('privacy',id,`${chip(`${lo}–${hi} anglers`)}${tick}<strong>${name}</strong><span>${desc}</span>
        <span class="price"><b>${money(rate)}</b> / person</span>
        <small>${disabled?`Choose ${lo}–${hi} anglers`:`${money(rate*q.anglers)} for your group`}</small>`,'',disabled);
    }).join('')}</div>
    ${holdChoice()}
    ${p===policies.private||q.hold?'':notice('Shared trips need four anglers. If you’re open to a match, you can also guarantee departure at a higher price.')}`);
}
function matches(){
  if(q.privacy==='private'||deal) return '';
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
  const [before,after]={downtown:[30,60],ward:[50,80],tender:[60,90]}[q.port];
  return panel(4,`<p>${fmt(q.date,{month:'long',weekday:'long',day:'numeric'})} · ${q.hours} hours · Alaska time</p>
    ${cr()?`<label class="check"><input data-field="shuttle" type="checkbox" ${q.shuttle?'checked':''}>Request round-trip shuttle service</label>
    <p class="small">For your ${q.arrival}–${q.departure} port call, we allow ${before} minutes after arrival and ${after} before departure, including transfers. Check the all-aboard time with your ship. ${jump(1,'Edit port times')}</p>`:''}
    <div class="times">${s.map(x=>opt('start',x.start,`${icon('clock')}<span><strong>${timeText(x)}</strong><small>${x.available?`${x.join?`${nAnglers(x.join)} on board`:`${x.boats} ${x.boats===1?'boat':'boats'} available`}`:escapeHTML(x.reason||'Unavailable')}</small></span>${tick}`,'',!x.available)).join('')}</div>
    ${!s.some(x=>x.available)?notice(`No departure fits these selections. ${jump(1,'Change date or arrival')}${deal?'':` or ${jump(2,'try a different trip')}`}.`,'warning'):''}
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
function licensePanel(done=false){
  const v=done?receipt.booking.quote:S.quote(q);
  const fees=`<a href="https://www.adfg.alaska.gov/index.cfm?adfg=sportlicense.prices" target="_blank" rel="noopener noreferrer">Review ADF&amp;G fees ${icon('external')}</a>`;
  const store=`<a href="https://store.adfg.alaska.gov/" target="_blank" rel="noopener noreferrer">Visit the official store ${icon('external')}</a>`;
  if(done){
    return `<div class="license"><strong>Fishing licenses at check-in</strong>
      <p>${v.assisted?`Your sample booking includes ${money(v.licenseTotal)} in state license credit and ${money(v.serviceFee)} in assistance fees. Complete the purchase at check-in for ${nAnglers(v.assisted)}. `:''}No license or stamp has been issued. A reservation alone gives you no fishing rights.</p>
      ${v.assisted?`<a href="dashboard.html?date=${q.date}#license">Review sample license requests ${icon('next')}</a>`:''}
      ${fees}${store}</div>`;
  }
  const products=['self','covered','exempt','sport1','sport3',...(q.king?['both1','both3','stamp1','stamp3']:[])];
  const service=v.itemFee;
  const base=S.state().fee;
  return `<div class="license" id="licensing">
    <strong>Alaska fishing licenses</strong>
    <p>Buy directly from Alaska Fish and Game or ask Svenson, an appointed vendor, for help at the dock. Advance payment is proposed and unavailable here. Alaska residents, military guests and anyone with special eligibility should use the official store.</p>
    ${fees}${store}
    <label class="check"><input type="checkbox" data-field="assistance" ${assistance?'checked':''}>Preview proposed license prepayment</label>
    ${assistance?`<div class="license-fields">
      <p>Choose for each angler. One-day and three-day nonresident sport licenses cost $15 and $30. ${q.species!=='halibut'?'A matching king salmon stamp costs an additional $15 or $30 when required.':''}</p>
      ${q.species!=='halibut'?`<label class="check"><input data-field="king" type="checkbox" ${q.king?'checked':''}>We plan to fish for king salmon</label>`:''}
      ${q.king?`<p>Select a license alone only if the angler already has a valid king stamp. Select a stamp alone only if they already have a valid sport license for those dates.</p>`:''}
      <p class="rateNote"><strong>${q.anglers>=2?'50% off Svenson assistance':'Solo assistance'} · ${money(service)} per item</strong>
      ${q.anglers>=2?`Two or more anglers are booked, so the usual ${money(base)} assistance fee is halved for each license or stamp, even if only one person needs help.`:'Groups of two or more save 50% on assistance.'} State prices stay the same. The options below include assistance.</p>
      ${q.licenses.map((code,i)=>`<label><span>Angler ${i+1}</span><select data-field="license-${i}">
        ${products.map(x=>`<option value="${x}" ${code===x?'selected':''}>${displayProduct(x,service)}</option>`).join('')}</select></label>`).join('')}
      ${q.king?`<p>A three-day license and king stamp cost ${money(60+2*service)} per angler, including $60 in state charges and ${money(2*service)} for two items.</p>`:''}
      <div class="license-totals">
        <div><span>State license &amp; stamp credit</span><strong>${money(v.licenseTotal)}</strong></div>
        <div><span>Assistance (${v.items} × ${money(service)})</span><strong>${money(v.serviceFee)}</strong></div>
        <div><span>Proposed prepayment</span><strong>${money(v.licenseCredit)}</strong></div>
      </div>
      ${v.assisted?`<div class="terms">
        <p>Complete the license purchase at check-in before fishing. Booking alone gives you no fishing rights. Bring the documents needed to verify eligibility.</p>
        <p>If you miss the trip, the disclosed assistance fee is nonrefundable. Unused state credit stays on hold for review. You do not automatically lose it.</p>
        <label class="check"><input data-field="licenseConsent" type="checkbox" required ${q.licenseConsent?'checked':''}>I agree to these terms and the proposed ${money(v.licenseCredit)} prepayment.</label>
      </div>`:`<p>No license charges selected. Your party will handle any required purchases independently.</p>`}
    </div>`:''}
  </div>`;
}
function checkout(){
  const quote=S.quote(q);
  const prepay=quote.licenseCredit;
  return panel(5,`<p>Try a deposit or a full payment using a sample guest. No card or contact details are collected.</p>
    <div class="guest">${icon('person')}<div><strong>Sample guest</strong><small>guest@example.com · ${nAnglers(q.anglers)}</small></div></div>
    <label class="check"><input data-field="processing" type="checkbox" ${q.processing?'checked':''}>Ask about fish processing and shipping</label>
    ${licensePanel()}
    <h3>Payment preview</h3>
    ${mobilePreview()}
    <div class="payments">
      ${opt('payment','deposit',`<span>30% deposit${prepay?' + fees':''}</span><strong>${money(quote.deposit+prepay)}</strong>${tick}`)}
      ${opt('payment','full',`<span>Full amount</span><strong>${money(quote.total)}</strong>${tick}`)}
    </div>
    <p class="small">Includes estimated tax. ${prepay?`The deposit option includes ${money(quote.deposit)} toward the charter and ${money(prepay)} in full for license credit and assistance. `:''}${quote.balance?`${money(quote.balance)} would remain after the deposit.`:'No remaining balance.'} No charge will be made.</p>`);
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
  return `<div class="pick">${icon(ico)}<div><small>${name}</small><b>${value}</b></div>${receipt||(deal&&index===2)?'':jump(index,`${icon('edit')}<span class="sr">Edit ${name}</span>`,'edit')}</div>`;
}
function estimate() {
  const r=receipt?.booking;
  const v=r?.quote||S.quote(q);
  const show=i=>express || step>=i || !!r;
  const departure=r||selected();
  const time = departure? S.time(departure.start)+' – '+S.time(departure.start+60*q.hours):'Choose a departure';
  const count=v.floor?Math.max(2,q.anglers):q.anglers;
  const rates=show(3)?`<div class="numbers">
      <div><span>${money(v.rate)} × ${nAnglers(count)}</span><b>${v.discount?`<s>${money(v.subtotal)}</s>`:money(v.subtotal)}</b></div>
      ${v.discount?`<div class="saving"><span>Group savings</span><b>−${money(v.discount)}</b></div><div><span>Charter subtotal</span><b>${money(v.net)}</b></div>`:''}
      ${q.shuttle?`<div><span>Shuttle</span><b>${v.freeShuttle?'Included':'Fee to confirm'}</b></div>`:''}
      <div><span>Est. tax (${(v.taxRate*100).toFixed(1).replace(/\.0$/,'')}%)</span><b>${money(v.tax)}</b></div>
      ${v.assisted?`<div><span>Charter with tax</span><b>${money(v.charterTotal)}</b></div>
      <div><span>State license credit</span><b>${money(v.licenseTotal)}</b></div>
      <div><span>Assistance (${v.items} × ${money(v.itemFee)})</span><b>${money(v.serviceFee)}</b></div>`:''}
      <div class="sum"><span>Estimated total</span><strong>${money(v.total)}</strong></div>
      <div class="due"><span>${q.payment==='deposit'?(v.assisted?'Due at booking':'30% deposit'):'Full payment'}</span><strong>${money(v.due)}</strong></div>
      ${v.floor?'<p class="small">Private minimum until matched.</p>':''}
      ${v.estimated?'<p class="small">Illustrative rate for this length.</p>':''}
    </div>`:'';
  return `<div class="slip">
    <div class="cover"><img src="${images[show(2)&&step!==2 ||express||r?q.species:'sea']}" alt=""><div><span>${r?'Demo reservation':'Clover Pass Marina'}</span><h2>${r?escapeHTML(r.id):'Your charter'}</h2></div></div>
    <div class="selections">
      ${selectionRow(1,'Date',`${fmt(q.date)}, 2027`,'calendar')}
      ${show(2)?selectionRow(2,'Trip',`${fish[q.species][0]} · ${q.hours} hr`,'fish'):''}
      ${show(3)?selectionRow(3,'Group',`${nAnglers(q.anglers)} · ${policies[q.privacy][0]}`,'person'):''}
      ${show(4)?selectionRow(4,'Time',time,'clock'):''}
      ${selectionRow(1,'Arrival',cr()?`${escapeHTML(q.ship)} · ${q.arrival}–${q.departure}`:'Meet at the marina','boat')}
    </div>${rates}
    ${!show(3)?`<p class="tip">Your estimate will appear here once you choose a group size.</p>`:''}
  </div>
  ${express&&!r?`<button data-go="${selected()?5:4}" class="toCheckout">${selected()?"Review checkout":"Choose a departure"} ${icon('next')}</button>`:''}`;
}
function finish() {
  const b=receipt.booking;
  return `<section class="finished"><span class="success">${icon('check')}</span>
    <p class="eyebrow">Demo only · ${escapeHTML(b.id)}</p>
    <h1>${b.status==='Matching'?'Waiting for a group':'Demo booking complete'}</h1>
    <p>${b.status==='Matching'?`Boat ${b.boat} is waiting for enough anglers to confirm. `:`Your sample trip is on Boat ${b.boat}. `}No real trip was reserved, no payment was made and no message was sent.</p>
    ${!receipt.persisted?notice('This browser blocked storage. Your example will disappear on reload.','warning'):notice('Your demo is saved in this browser. You can review it in the booking dashboard.')}
    ${b.adjustment?`<p>The group met its minimum. Your demo payment dropped by ${money(b.adjustment)} to the shared rate.</p>`:''}
    ${licensePanel(true)}
    <div class="actions"><a href="book.html">Plan another trip</a><a class="primary" href="dashboard.html?date=${q.date}">View dashboard ${icon('next')}</a></div>
  </section>`;
}
function actions(){
  const final=express||step===5;
  const next=['','Choose a trip','Choose your group','Find a time','Review checkout'];
  return `${failure?`<div class="error" role="alert">${escapeHTML(failure)}</div>`:''}
    <div class="actions">
      ${!express&&step>1?jump(step-1,`${icon('left')} Back`,'backbtn'):express?`<a href="book.html">Start over</a>`:''}
      <button class="primary" id="advance">${final?`Simulate ${money(S.quote(q).due)} ${q.payment==='deposit'&&!S.quote(q).assisted?'deposit':'payment'}`:next[step]} ${icon('next')}</button>
    </div>`;
}
function render(){
  $('#progress').innerHTML=progress();
  const mode=$('#switch');
  mode.hidden=!!receipt;
  mode.textContent=express?'Step-by-step planner':'Express checkout';
  const params=new URLSearchParams({date:q.date,species:q.species,length:q.hours,anglers:q.anglers,privacy:q.privacy,cruise:Number(cr())});
  if(!express)params.set('mode','express');
  mode.href='book.html?'+params;
  $('#dashboard').href='dashboard.html?date='+q.date;
  const stages=[dateStep,tripStep,groupStep,timeStep,checkout];
  const guided=()=>stages[step-1]();
  const all=()=>deal ? offerIntro()+dateStep()+timeStep()+checkout() :
    `<h1 class="expressTitle">Express checkout</h1>${stages.map(f=>f()).join('')}`;
  $('#planner').innerHTML=receipt ? finish() : (express?all():guided())+actions();
  $('#summary').innerHTML=estimate();
  document.body.classList.toggle('express',express&&!receipt);
  document.body.classList.toggle('complete',!!receipt);
}
function go(i){
  failure='';
  if(express&&!receipt){
    const el=$('#stage-'+i)||$('.special');
    if(el){el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});}
    return;
  }
  step=i;
  if(step>=2) informed=true;
  render();
  $('#planner').focus({preventScroll:true});
  window.scrollTo(0,0);
  $('#announce').textContent=receipt?'Demo saved':`Step ${i}. ${titles[i-1]}`;
}
function refresh(trigger){
  const y=window.scrollY;
  const key=trigger?.dataset || {};
  render();
  const match=[...document.querySelectorAll('#planner button,#planner select,#planner input')].find(el=>
    (key.field && el.dataset.field===key.field) ||
    (key.name && el.dataset.name===key.name && el.dataset.value===key.value) ||
    (key.month && el.hasAttribute('data-month') && Math.sign(el.dataset.month.localeCompare(viewed))===Number(trigger.getAttribute('aria-label')==='Next month'?1:-1)) ||
    (key.start && el.dataset.name==='start' && el.dataset.value===key.start));
  if(match)match.focus({preventScroll:true});
  if(trigger)window.scrollTo(0,y);
  const v=S.quote(q);
  $('#announce').textContent=`${fmt(q.date)}. ${nAnglers(q.anglers)}. ${step>=3||express?'Estimate '+money(v.total):''}`;
}
function change(name,value,trigger){
  failure='';
  if(['start','hours','anglers'].includes(name))value=Number(value);
  if(name.startsWith('license-')){
    q.licenses[Number(name.slice(8))]=value;
    q.licenseConsent=false;
    refresh(trigger);
    return;
  }
  if(name==='assistance'){
    assistance=value;
    if(!value){
      q.licenses=Array(q.anglers).fill('self');
      q.king=false;
      q.licenseConsent=false;
    }
    refresh(trigger);
    return;
  }
  q[name]=value;
  if(name==='king'||name==='species'){
    if(q.species==='halibut')q.king=false;
    if(name==='king'&&q.king)q.licenses=q.licenses.map(code=>['sport1','sport3','covered','exempt'].includes(code)?'self':code);
    if(!q.king)q.licenses=q.licenses.map(code=>({both1:'sport1',both3:'sport3',stamp1:'self',stamp3:'self'})[code]||code);
    q.licenseConsent=false;
  }
  if(name==='travel'){
    q.shuttle=cr();
    if(!cr()&&q.hours===2)q.hours=4;
  }
  if(name==='date'){
    q.licenseConsent=false;
    overrideDate=false;
    viewed=q.date.slice(0,7)+'-01';
    if(restricted(q.date)&&!informed)q.species='salmon';
  }
  if(name==='anglers'){
    q.licenses=Array.from({length:q.anglers},(_,i)=>q.licenses[i]||'self');
    q.licenseConsent=false;
    if(q.anglers===6)q.privacy='private';
    if((q.privacy==='private'&&q.anglers===1)||(q.privacy==='open'&&q.anglers>3))q.privacy='shared';
  }
  if(q.privacy!=='open')q.hold=false;
  if(!['start','payment','processing','hold','king','licenseConsent'].includes(name)) q.start=null;
  refresh(trigger);
}
function fail(msg){
  failure=msg;
  render();
  const error=$('.error');
  error.tabIndex=-1;
  error.focus({preventScroll:true});
  error.scrollIntoView({block:'center'});
}
function advance(){
  if(receipt)return;
  if(calendarLock(q.date)) return fail('Choose a different day on the calendar for this species.');
  if(cr()&&(!q.arrival||!q.departure||q.arrival>=q.departure))return fail('Enter a ship arrival time before your departure time.');
  if((step>=4||express)&&!selected()){
    fail('Select an available departure time before continuing.');
    if(express)go(4);
    return;
  }
  if(step<5&&!express)return go(step+1);
  if(S.quote(q).assisted&&!q.licenseConsent){
    fail('Please agree to the license prepayment terms or remove the prepaid items.');
    const consent=$('[data-field=licenseConsent]');
    consent.focus({preventScroll:true});
    consent.setCustomValidity('Agree to the terms or remove the prepaid items.');
    consent.scrollIntoView({block:'center'});
    consent.reportValidity();
    return;
  }
  const r=S.book(q);
  if(!r.ok)return fail(r.error||'This trip is unavailable. Please choose a different time.');
  receipt=r;
  go(5);
}
document.addEventListener('click',event=>{
  const el=event.target.closest('button');
  if(!el||el.disabled||receipt)return;
  const d=el.dataset;
  if(d.go)return go(Number(d.go));
  if(el.id==='advance')return advance();
  if(d.month){viewed=d.month;return refresh(el);}
  if(d.match){
    if(q.date!==d.match)q.licenseConsent=false;
    q.date=d.match; viewed=q.date.slice(0,7)+'-01';
    change('start',d.start,el);
    document.querySelector('.times [aria-pressed="true"]')?.scrollIntoView({block:'nearest'});
    return;
  }
  if(d.name&&el.getAttribute('aria-pressed')!=='true')change(d.name,d.value,el);
});
document.addEventListener('change',event=>{
  const el=event.target;
  if(!el.dataset.field||receipt||el.type==='time')return;
  change(el.dataset.field,el.type==='checkbox'?el.checked:el.value,el);
});
document.addEventListener('input',event=>{
  const el=event.target;
  if(receipt||el.type!=='time')return;
  q[el.dataset.field]=el.value;
  q.start=null;
  $('#summary').innerHTML=estimate();
  if(express){
    $('#stage-4').outerHTML=timeStep();
    $('#stage-5').outerHTML=checkout();
  }
});
window.addEventListener('storage',e=>{
  if(S&&e.key===S.KEY&&!receipt){
    if(deal) location.reload();
    else {q.licenseConsent=false;render();}
  }
});
if(location.protocol==='file:')document.querySelectorAll('a[href="./"]').forEach(el=>el.href='index.html');
if(!S || (offerID&&!deal)){
  $('#planner').innerHTML=`<section><h1>${!S?'The planner could not load':'This offer is unavailable'}</h1><p>${!S?'Reload this page to try again.':'The offer may have ended. You can still explore the regular charters.'}</p><a href="book.html">Open the trip planner</a></section>`;
  $('#switch').hidden=true;
}else render();
