/* Svenson browser-only planning sandbox. Nothing here authorizes a real reservation. */
(function (root) {
  'use strict';
  const KEY = 'svenson.dispatch.preview.2027.v8';
  const today = '2027-06-14';
  const boats = [1, 2, 3, 4];
  const starts = {3:[6,10,14,17],4:[6,11,16],6:[6,13],8:[6,11],10:[6,9]};
  const species = ['salmon','halibut','combo'];
  const durations = s=>s==='salmon'?[3,4,6,8,10]:s==='halibut'?[4,6,8,10]:s==='combo'?[6,8,10]:[];
  const tier = n=>n<=2?1:n===3?2:3;
  function split(n) {
    if(!Number.isInteger(n)||n<1||n>boats.length*6)return [];
    const count=Math.ceil(n/6);
    return Array.from({length:count},(_,i)=>Math.floor(n/count)+Number(i<n%count));
  }
  const marina = 'Clover Pass Marina';
  const schedule = typeof module!=='undefined' && module.exports ? require('./cruise-schedule.js') : root.SvensonCruises;
  const calls = date => schedule && Object.hasOwn(schedule,date) ? schedule[date] : [];
  const sailing = (date,ship) => calls(date).find(call=>call.ship===ship);
  // With no confirmed berth, use the existing longest transfer allowances.
  // The published departure and the ship's earlier boarding cutoff are distinct.
  const transfer = Object.freeze({inbound:60,outbound:90,boarding:60});
  function cruiseWindow(q) {
    const call=sailing(q.date,q.ship);
    if(!call) return {error:'Choose your cruise ship for this date.'};
    const arrival=minutes(call.arrival),departure=minutes(call.departure);
    const aboard=q.allAboard?minutes(q.allAboard):departure;
    if(!Number.isFinite(aboard)||aboard<=arrival||aboard>departure)
      return {error:'All-aboard must be after ship arrival and no later than ship departure.'};
    return {call,earliest:arrival+transfer.inbound,latest:Math.min(departure-transfer.outbound,aboard-transfer.boarding)};
  }
  // Preview of the published ADF&G nonresident price schedule. These are
  // separate credits for later assistance, never an issued state credential.
  const products = {
    self:{label:'I’ll handle this myself',price:0,days:0},
    covered:{label:'Already covered',price:0,days:0},
    exempt:{label:'Exempt',price:0,days:0},
    sport1:{label:'1-day sport fishing license',price:15,days:1},
    sport3:{label:'3-day sport fishing license',price:30,days:3},
    stamp1:{label:'1-day king stamp only',price:15,days:1},
    stamp3:{label:'3-day king stamp only',price:30,days:3},
    both1:{label:'1-day sport license + king stamp',price:30,days:1},
    both3:{label:'3-day sport license + king stamp',price:60,days:3}
  };
  // A license and a king stamp each count as one dockside item.
  for(const [code,p] of Object.entries(products))p.items=code.startsWith('both')?2:p.price?1:0;
  Object.values(products).forEach(Object.freeze);Object.freeze(products);
  function choices(q) {
    return Array.from({length:Math.min(24,Math.max(0,Number(q.anglers)))},(_,i)=>{
      const code=q.licenses?.[i];
      return typeof code==='string' && Object.hasOwn(products,code)?code:'self';
    });
  }
  const round = n => Math.round((n + Number.EPSILON)*100)/100;
  const time = m => ((Math.floor(m/60) % 12)||12) + ':' + String(m%60).padStart(2,'0') + (m>=720?' PM':' AM');
  function minutes(s) {
    if(typeof s!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(s)) return NaN;
    return Number(s.slice(0,2))*60 + Number(s.slice(3));
  }
  const seed = (sharing=false) => {
    const data = {
      version:8, sharing, seq:1088, revision:0, bookings:[], log:[],fee:5,
      rates:{
        // Per angler, in order: shared/open, private 2, private 3, private 4–6.
        // The 6- and 10-hour price points are illustrations.
        salmon:{3:[250,250,250,250],4:[275,450,450,295],6:[335,540,540,360],8:[395,625,625,425],10:[455,715,715,490]},
        halibut:{4:[335,525,525,350],6:[405,640,640,425],8:[475,750,750,495],10:[545,865,865,570]},
        combo:{6:[450,700,700,475],8:[525,825,825,550],10:[600,950,950,630]}
      },
      offers:[{id:'halibut',title:'Halibut group special',species:'halibut',hours:4,active:true,min:4,base:200,extra:50,freeShuttle:true}],
      blocked:[2],turnaround:60
    };
    const add = (date,boat,start,fish,hours,privacy,anglers,ship) => {
      const call=sailing(date,ship);
      const q={date,boat,start:start*60,species:fish,hours,privacy,anglers,travel:call?'cruise':'land',...call,shuttle:!!call,payment:boat===1?'full':'deposit',processing:boat===1};
      q.detailsReady=Array.from({length:anglers},(_,i)=>i===0||i===2);
      q.invites=q.detailsReady.map((ready,i)=>!i?'payer':ready?'complete':i===1?'email':i===3?'phone':'missing');
      if(date===today && boat===1 && start===6)Object.assign(q,{king:true,licenses:['both1','stamp1','covered','exempt'],detailsReady:[true,false,true,true],invites:['payer','email','complete','minor'],licenseConsent:true});
      const b=makeBooking(q,data,boat);
      data.bookings.push(b);
      return b;
    };
    add(today,1,6,'salmon',4,'private',4);
    if(sharing){
      add(today,3,6,'halibut',4,'shared',3);
      add(today,2,11,'salmon',4,'open',2,'Coral Princess');
      add(today,3,11,'salmon',4,'shared',2,'Coral Princess');
      add(today,1,11,'salmon',4,'private',2,'Coral Princess');
    }else{
      add(today,2,6,'combo',8,'private',5);
      add(today,1,11,'salmon',4,'private',3,'Coral Princess');
      add(today,3,17,'salmon',3,'private',2);
    }
    add(today,2,16,'halibut',4,'private',5);
    add('2027-06-13',3,6,'combo',8,'private',4);
    add('2027-06-13',2,11,'halibut',4,'private',3);
    add('2027-06-15',1,6,'salmon',8,'private',2);
    add('2027-06-15',2,11,'salmon',4,'private',4,'Disney Magic');
    add('2027-06-16',2,6,'combo',6,'private',2);
    add('2027-06-16',4,6,'halibut',6,'private',3);
    for(const b of data.bookings) refresh(data,b);
    return data;
  };
  let memory;
  function state() {
    const usable=s=>s?.version===8&&s.rates&&s.offers&&Array.isArray(s.bookings);
    if(root.SvensonBridge){
      const data=root.SvensonBridge.read();
      return usable(data)?structuredClone(data):seed();
    }
    try {
      const s=JSON.parse(root.localStorage.getItem(KEY));
      if(usable(s)) return s;
    } catch {}
    return memory?JSON.parse(JSON.stringify(memory)):seed();
  }
  function save(data) {
    data.revision++;
    if(root.SvensonBridge){
      try {return root.SvensonBridge.write(structuredClone(data))!==false;}
      catch {return false;}
    }
    try {root.localStorage.setItem(KEY,JSON.stringify(data));}
    catch {memory=JSON.parse(JSON.stringify(data));return false;}
    memory=undefined;
    return true;
  }
  function quote(q, data=state()) {
    const n=Number(q.anglers), h=Number(q.hours);
    const row=data.rates[q.species]?.[h] || [0,0,0,0];
    const floor=q.privacy==='open' && q.hold===true;
    const lines=split(n).map(anglers=>{
      const rate=row[floor||q.privacy==='private'?tier(anglers):0];
      return {anglers,rate,subtotal:round(rate*(floor?Math.max(2,anglers):anglers))};
    });
    const subtotal=round(lines.reduce((v,line)=>v+line.subtotal,0));
    const rate=lines.length>1?round(subtotal/n):lines[0]?.rate||0;
    const deal=data.offers.find(x=>x.id===q.offer && x.active && x.species===q.species && x.hours===h && q.privacy==='private' && n>=x.min && n<=6);
    const discount=deal?Math.min(subtotal,round(deal.base+deal.extra*(n-deal.min))):0;
    const net=round(subtotal-discount);
    const month=Number((q.date||today).slice(5,7));
    const taxRate=month>=4&&month<=9?0.08:0.065;
    const tax=round(taxRate*net),charterTotal=round(net+tax),deposit=round(charterTotal*.3);
    const charterDue=q.payment==='full'?charterTotal:deposit;
    const selected=choices(q).map(k=>products[k]).filter(p=>p.price>0);
    const licenseTotal=selected.reduce((t,p)=>t+p.price,0),assisted=selected.length;
    const items=selected.reduce((t,p)=>t+p.items,0);
    // Freeze the original booking size. Combining two solo reservations never
    // retroactively changes consented fees. Round each item before summing.
    const itemFee=round(data.fee*(n>=2 ? .5 : 1));
    const serviceFee=round(items*itemFee),licenseCredit=round(licenseTotal+serviceFee);
    const due=round(charterDue+licenseCredit),total=round(charterTotal+licenseCredit);
    return {lines,rate,subtotal,discount,net,taxRate,tax,total,deposit,due,balance:round(charterTotal-charterDue),freeShuttle:!!deal?.freeShuttle,estimated:h===6||h===10,floor,
      licenseTotal,serviceFee,licenseCredit,assisted,items,itemFee,charterTotal,charterDue};
  }
  const active = b=>b.status!=='Cancelled';
  const same = (a,b)=>a.date===b.date && a.species===b.species && a.hours===b.hours && a.start===b.start;
  const sum = bookings=>bookings.reduce((n,b)=>n+b.anglers,0);
  const group = (s,b)=>s.bookings.filter(x=>active(x)&&x.boat===b.boat&&same(x,b));
  const overlaps=(a,b,gap)=>a.start<b.start+b.hours*60+gap && b.start<a.start+a.hours*60+gap;
  function reasonFor(q,d) {
    if(!/^2027-\d\d-\d\d$/.test(q.date) || isNaN(Date.parse(q.date)) || new Date(q.date).toISOString().slice(0,10)!==q.date) return 'Select a date in 2027.';
    if(!species.includes(q.species)) return 'Choose a trip.';
    if(!durations(q.species).includes(q.hours))return q.species==='combo'?'Choose at least six hours to target both species.':'Choose a valid trip length for this species.';
    if(q.privacy!=='private'&&!d.sharing)return 'Svenson offers private charters only.';
    const range=({private:[2,24],shared:[1,5],open:[1,3]})[q.privacy];
    if(!range || !Number.isInteger(q.anglers) || q.anglers<range[0] || q.anglers>range[1]) return 'Check party size for this trip.';
    if(q.species!=='salmon' && d.blocked.includes(new Date(q.date).getUTCDay())) return 'Halibut closed in preview. Try salmon.';
    if(q.travel==='cruise') {
      const window=cruiseWindow(q);
      if(window.error)return window.error;
      if(q.start<window.earliest || q.start+q.hours*60>window.latest) return 'Outside your ship’s time in Ketchikan.';
    }
    if(q.shuttle && sum(d.bookings.filter(x=>active(x)&&x.date===q.date&&x.shuttle&&Math.abs(x.start-q.start)<60))+q.anglers>14) return 'Shuttle full for this pickup.';
    return '';
  }
  function slots(q,d=state()){
    const h=Number(q.hours), day=d.bookings.filter(b=>b.date===q.date&&active(b));
    return (starts[h]||[]).map(hour=>{
      const start=hour*60,end=start+60*h;
      const guest={...q,start,hours:h,anglers:Number(q.anglers)};
      let reason=reasonFor(guest,d);
      const candidates=[];
      if(!reason) for(const boat of boats) {
        const assigned=day.filter(b=>b.boat===boat);
        const hits=assigned.filter(b=>overlaps(b,guest,d.turnaround));
        if(!hits.length) candidates.push({boat,join:0,load:assigned.length});
        else if(guest.privacy!=='private' && hits.every(b=>b.privacy!=='private'&&same(b,guest)) && sum(hits)+guest.anglers<=6){
          candidates.push({boat,join:sum(hits),load:assigned.length});
        }
      }
      candidates.sort((a,b)=>b.join-a.join||b.load-a.load||a.boat-b.boat);
      const required=split(guest.anglers).length;
      if(!reason && candidates.length<required)reason=required>1?'Need '+required+' boats at the same time. '+candidates.length+' available.':'No boat available.';
      const assigned=reason?[]:candidates.slice(0,required).map(c=>c.boat);
      return {start,end,label:time(start)+' – '+time(end),assigned,required,available:!reason,reason,boats:candidates.length,join:candidates[0]?.join||0,boat:assigned[0]||0};
    });
  }
  function makeBooking(q,d,boat) {
    // Explicit allowlist. The sandbox never retains contact or payment details.
    const cruise=q.travel==='cruise',id=(d.sharing?'OP-':'SV-')+(++d.seq);
    const b={id,date:q.date,species:q.species,hours:Number(q.hours),privacy:q.privacy,anglers:Number(q.anglers),start:Number(q.start),boat,
      travel:cruise?'cruise':'land',shuttle:!!q.shuttle,processing:!!q.processing,hold:q.privacy==='open'&&q.hold===true,
      payment:q.payment==='full'?'full':'deposit',status:'Matching',license:1};
    b.marina=marina;
    if(cruise) Object.assign(b,sailing(q.date,q.ship),{allAboard:q.allAboard||''});
    if(q.offer&&d.offers.some(o=>o.id===q.offer))b.offer=q.offer;
    b.licenses=choices(q);
    b.detailsReady=b.licenses.map((_,i)=>q.detailsReady?.[i]===true);
    b.invites=b.detailsReady.map((ready,i)=>{
      const mode=q.invites?.[i];
      return ['payer','minor','complete','email','phone','missing'].includes(mode)?mode:ready?'complete':'missing';
    });
    b.king=q.king===true;
    b.licenseConsent=q.licenseConsent===true;
    b.quote=quote(b,d);
    b.credits=b.licenses.map(code=>({
      code,price:products[code].price,items:products[code].items,service:round(products[code].items*b.quote.itemFee),
      status:products[code].price?'Pending':'Self-managed',retained:false
    }));
    if(b.hold)b.sharedQuote=quote({...b,hold:false},d);
    return b;
  }
  function refresh(d,b) {
    const g=group(d,b);
    for(const x of g){
      const matched=sum(g)>=4;
      if(matched && x.hold && x.sharedQuote){
        x.adjustment=round(x.quote.due-x.sharedQuote.due);
        x.quote=x.sharedQuote; x.hold=false;
      }
      x.status=x.privacy==='private'||matched||x.hold?'Confirmed':'Matching';
    }
  }
  function book(q) {
    const d=state();
    const slot=slots(q,d).find(x=>x.start===Number(q.start));
    if(!slot?.available) return {ok:false,error:slot?.reason||'Choose a departure.'};
    if(q.licenses!==undefined && (!Array.isArray(q.licenses) || q.licenses.some(k=>typeof k!=='string'||!Object.hasOwn(products,k))))return {ok:false,error:'Review the license choices for this party.'};
    const selected=choices(q);
    if(selected.some(k=>products[k].price>0) && q.licenseConsent!==true)return {ok:false,error:'Confirm the trip-day credit and online booking fee before continuing.'};
    if(q.hours>=8&&selected.some(k=>products[k].days===1))return {ok:false,error:'Full-day trips offer three-day license and stamp credits only.'};
    if(selected.some(k=>k.startsWith('both')||k.startsWith('stamp')) && (q.king!==true||q.species==='halibut'))return {ok:false,error:'King stamps are for guests targeting king salmon.'};
    if(q.offer && !d.offers.some(o=>o.active&&o.id===q.offer&&q.species===o.species&&Number(q.hours)===o.hours&&Number(q.anglers)>=o.min&&Number(q.anglers)<=6&&q.privacy==='private'))return {ok:false,error:'This offer is unavailable for that trip.'};
    if(!Array.isArray(q.detailsReady)||q.detailsReady[0]!==true)return {ok:false,error:'Complete the form for Angler 1 before checkout.'};
    if(q.invites!==undefined&&(!Array.isArray(q.invites)||q.invites.some((v,i)=>i===0?v!=='payer':!['minor','complete','email','phone','missing'].includes(v)))){
      return {ok:false,error:'Check the invitation method for each guest.'};
    }
    if(selected.some((code,i)=>q.invites?.[i]==='minor'&&(products[code].price||q.detailsReady[i]!==true)))return {ok:false,error:'Enter a name for each guest under 16 and remove their license items.'};
    const total=quote(q,d);
    const groupId=(d.sharing?'OP-':'SV-')+(d.seq+1);
    let offset=0;
    const bookings=total.lines.map((line,i)=>{
      // Separate boat records share one itinerary. Persist the whole party once,
      // only after verifying capacity on every boat at this departure.
      const indexes=selected.slice(offset,offset+line.anglers);
      const detailsReady=indexes.map((_,j)=>q.detailsReady?.[offset+j]===true);
      const invites=indexes.map((_,j)=>offset+j===0?'payer':q.invites?.[offset+j]||(detailsReady[j]?'complete':'missing'));
      const b=makeBooking({...q,anglers:line.anglers,licenses:indexes,detailsReady,invites},d,slot.assigned[i]);
      if(total.lines.length>1)Object.assign(b,{groupId,offset,partySize:Number(q.anglers)});
      offset+=line.anglers;
      return b;
    });
    if(bookings.length>1){
      // Keep charter totals exact when taxes and deposits round by a cent.
      const tail=bookings.at(-1).quote;
      for(const k of ['tax','charterTotal','deposit','charterDue','balance','due','total']){
        tail[k]=round(total[k]-bookings.slice(0,-1).reduce((s,b)=>s+b.quote[k],0));
      }
    }
    d.bookings.push(...bookings);
    bookings.forEach(b=>refresh(d,b));
    const booking={...bookings[0],boats:slot.assigned};
    if(bookings.length>1)Object.assign(booking,{anglers:Number(q.anglers),licenses:selected,credits:bookings.flatMap(x=>x.credits),
      detailsReady:bookings.flatMap(x=>x.detailsReady),invites:bookings.flatMap(x=>x.invites),quote:total});
    const persisted=save(d);
    if(root.SvensonBridge&&!persisted)return {ok:false,error:'Reservation was not saved. Refresh and try again.'};
    return {ok:true,booking,bookings,persisted};
  }
  function itinerary(d,b) {
    return b.groupId?d.bookings.filter(x=>x.groupId===b.groupId):[b];
  }
  function reminders(b) {
    const missing=(b.detailsReady||[]).flatMap((ready,i)=>!ready?[(b.offset||0)+i+1]:[]);
    const daysBefore=days=>new Date(Date.parse(b.date)-days*86400000).toISOString().slice(0,10);
    return {missing,first:daysBefore(14),last:daysBefore(1)};
  }
  // Guest numbers are 1-based for an entire order. A vessel record has its
  // own ID and 0-based local indexes, including the second and later boats.
  function guest(orderId,number,d=state()){
    number=Number(number);
    if(!Number.isInteger(number)||number<2||number>24)return null;
    const booking=d.bookings.find(b=>active(b)&&(b.groupId||b.id)===orderId&&
      number>(b.offset||0)&&number<=(b.offset||0)+b.anglers);
    if(!booking)return null;
    const index=number-(booking.offset||0)-1;
    const invite=booking.invites[index];
    if(invite==='payer'||invite==='minor')return null;
    return {orderId,guest:number,booking,ready:booking.detailsReady[index],invite,code:booking.licenses[index],boat:booking.boat,index};
  }
  function completeGuest(orderId,number){
    const info=guest(orderId,number);
    if(!info||info.ready)return {ok:false,error:'This guest form is unavailable or already complete.'};
    return formStatus(info.booking.id,info.index,true);
  }
  function reminder(id,index){
    const d=state(),b=d.bookings.find(x=>x.id===id&&active(x));
    if(!b||!Number.isInteger(index)||b.detailsReady[index]!==false||!['email','phone'].includes(b.invites[index])){
      return {ok:false,error:'Only invited guests with pending forms can receive a reminder.'};
    }
    d.log.unshift({id,index,channel:b.invites[index],time:new Date().toISOString()});
    return {ok:true,persisted:save(d)};
  }
  function formStatus(id,index,ready){
    const d=state(), b=d.bookings.find(x=>x.id===id&&active(x));
    if(!b||!Number.isInteger(index)||index<0||index>=b.anglers||['payer','minor'].includes(b.invites[index])||typeof ready!=='boolean'){
      return {ok:false,error:'This form is no longer available.'};
    }
    b.detailsReady[index]=ready;
    const persisted=save(d);
    if(root.SvensonBridge&&!persisted)return {ok:false,error:'Cannot update this form. Refresh and try again.'};
    return {ok:true,persisted};
  }
  function matches(date,d=state()){
    const rows=d.bookings.filter(x=>x.date===date&&active(x)&&x.privacy!=='private');
    const groups=rows.filter(b=>group(d,b)[0]===b);
    const results=[];
    for(const a of groups) for(const b of groups){
      if(a.boat>=b.boat || !same(a,b))continue;
      const count=sum(group(d,a))+sum(group(d,b));
      if(count>=4 && count<=6)results.push({a,b,count});
    }
    return results;
  }
  function merge(a,b){
    const d=state();
    const first=d.bookings.find(x=>x.id===a);
    const m=first && matches(first.date,d).find(x=>x.a.id===a&&x.b.id===b);
    if(!m)return {ok:false,error:'The groups no longer match.'};
    for(const x of group(d,m.b)) x.boat=m.a.boat;
    refresh(d,m.a);
    return {ok:true,persisted:save(d)};
  }
  function update(id,action,boat) {
    const d=state(), b=d.bookings.find(x=>x.id===id&&active(x));
    if(!b)return {ok:false,error:'Reservation no longer active.'};
    if(action==='cancel'){
      for(const item of itinerary(d,b)){
        item.credits.forEach(c=>{if(['Pending','Arrived'].includes(c.status)){c.status='Cancelled';c.cancelled=true;}});
        item.status='Cancelled';refresh(d,item);
      }
    }else if(action==='move'){
      if(!boats.includes(boat) || d.bookings.some(x=>active(x)&&x.date===b.date&&x.boat===boat&&overlaps(x,b,d.turnaround)))return {ok:false,error:'This boat has a scheduling conflict.'};
      for(const x of group(d,b))x.boat=boat;
    }else if(action==='license'){
      b.license++;d.log.unshift({id,time:new Date().toISOString()});
    }else return {ok:false,error:'Unknown action.'};
    return {ok:true,persisted:save(d)};
  }
  function rates(next) {
    const d=state();
    for(const s of species) for(const h of durations(s)){
      const row=next[s]?.[h];
      if(!Array.isArray(row)||row.length!==4||row.some(x=>!Number.isInteger(x)||x<1||x>9999))return false;
      d.rates[s][h]=row;
    }
    return save(d);
  }
  function offer(value){
    const d=state(),current=d.offers.find(o=>o.id===value.id);
    if(!species.includes(value.species)||!durations(value.species).includes(value.hours)||!Number.isInteger(value.min)||value.min<2||value.min>6||[value.base,value.extra].some(n=>!Number.isInteger(n)||n<0||n>9999))return false;
    const o={id:current?.id||('deal-'+(++d.seq)),title:current?.title||'Group special',active:!!value.active,species:value.species,hours:value.hours,min:value.min,base:value.base,extra:value.extra,freeShuttle:!!value.freeShuttle};
    if(current)Object.assign(current,o);else d.offers.push(o);
    return save(d);
  }
  function fee(value){
    if(!Number.isFinite(value)||value<0||value>9999||round(value)!==value)return false;
    const d=state();d.fee=value;return save(d);
  }
  function fulfill(id,index,action){
    const d=state(),b=d.bookings.find(x=>x.id===id),c=b?.credits[index];
    const invalid={ok:false,error:'This action is unavailable for the current credit status.'};
    if(!c?.price || !b.licenseConsent || !Number.isInteger(index))return invalid;
    if(action==='arrive' && c.status==='Pending')c.status='Arrived';
    else if(action==='issue' && c.status==='Arrived'){c.status='Issued externally';c.applied=true;}
    else if(action==='cancel' && ['Pending','Arrived'].includes(c.status)){c.status='Cancelled';c.cancelled=true;}
    else if(action==='refundFee' && c.cancelled && c.service>0 && !c.feeReturned)c.feeReturned=true;
    else if(action==='miss' && c.status==='Pending'){c.status='No-show';c.noShow=true;}
    else if(action==='return' && ['No-show','Cancelled'].includes(c.status))c.status='Returned';
    else if(action==='retain' && c.noShow && c.service>0 && !c.retained)c.retained=true;
    else return invalid;
    c.updated=new Date().toISOString();
    return {ok:true,persisted:save(d)};
  }
  // Each operator configuration keeps an independent sample fleet and pricing.
  function sharing(enabled) {
    const current=state();
    if(current.sharing===!!enabled)return true;
    const {other,...previous}=current;
    return save({...(other||seed(!!enabled)),other:previous});
  }
  const api={KEY,marina,calls,sailing,cruiseWindow,transfer,minutes,seed,guest,completeGuest,reminder,sharing,split,durations,itinerary,reminders,formStatus,today,boats,starts,species,time,state,quote,slots,book,group,active,matches,merge,update,rates,offer,products,fee,fulfill,reset:()=>save(seed())};
  root.Svenson=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
