/* Svenson browser-only planning sandbox. Nothing here authorizes a real reservation. */
(function (root) {
  'use strict';
  const KEY = 'svenson.dispatch.preview.2027.v6';
  const today = '2027-06-14';
  const boats = [1, 2, 3, 4];
  const starts = {2:[8,10,12,14,16],4:[6,11,16],6:[6,13],8:[6,11],10:[6,9]};
  const species = ['salmon','halibut','combo'];
  const ports = {downtown:[30,60],ward:[50,80],tender:[60,90]};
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
    return Array.from({length:Math.min(6,Math.max(0,Number(q.anglers)))},(_,i)=>{
      const code=q.licenses?.[i];
      return typeof code==='string' && Object.hasOwn(products,code)?code:'self';
    });
  }
  const round = n => Math.round((n + Number.EPSILON)*100)/100;
  const time = m => ((Math.floor(m/60) % 12)||12) + ':' + String(m%60).padStart(2,'0') + (m>=720?' PM':' AM');
  function minutes(s) {
    if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(s)) return NaN;
    return Number(s.slice(0,2))*60 + Number(s.slice(3));
  }
  const seed = () => {
    const data = {
      version:6, seq:1088, revision:0, bookings:[], log:[],fee:5,
      rates:{
        // Per person: shared/open, private for 2–3, private for 4–6.
        // 2, 6 and 10 hours are illustrative. Only 4 and 8 come from the brief.
        salmon:{2:[195,365,225],4:[275,450,295],6:[335,540,360],8:[395,625,425],10:[455,715,490]},
        halibut:{2:[265,415,280],4:[335,525,350],6:[405,640,425],8:[475,750,495],10:[545,865,570]},
        combo:{2:[300,450,320],4:[375,575,395],6:[450,700,475],8:[525,825,550],10:[600,950,630]}
      },
      offers:[{id:'halibut',title:'Halibut group special',species:'halibut',hours:4,active:true,min:4,base:200,extra:50,freeShuttle:true}],
      blocked:[2],turnaround:60
    };
    const add = (date,boat,start,fish,hours,privacy,anglers,travel='land',ship='Other') => {
      const q={date,boat,start:start*60,species:fish,hours,privacy,anglers,travel,ship,arrival:'08:00',departure:'18:00',port:'downtown',shuttle:travel==='cruise',payment:boat===1?'full':'deposit',processing:boat===1};
      if(date===today && boat===1 && start===6)Object.assign(q,{king:true,licenses:['both1','stamp1','covered','exempt'],licenseConsent:true});
      const b=makeBooking(q,data,boat);
      data.bookings.push(b);
      return b;
    };
    add(today,1,6,'salmon',4,'private',4);
    add(today,3,6,'halibut',4,'shared',3);
    add(today,2,11,'salmon',4,'open',2,'cruise','Aurora');
    add(today,3,11,'salmon',4,'shared',2,'cruise','Northern Star');
    add(today,1,12,'salmon',2,'private',2,'cruise','Pacific Sky');
    add(today,2,16,'combo',4,'private',5);
    add('2027-06-13',3,6,'combo',8,'private',4);
    add('2027-06-13',2,11,'halibut',4,'shared',3);
    add('2027-06-15',1,6,'salmon',8,'private',2);
    add('2027-06-15',2,11,'salmon',4,'shared',4,'cruise','Aurora');
    add('2027-06-16',2,6,'combo',4,'shared',2);
    add('2027-06-16',4,6,'halibut',6,'private',3);
    for(const b of data.bookings) refresh(data,b);
    return data;
  };
  let memory;
  function state() {
    try {
      const s=JSON.parse(root.localStorage.getItem(KEY));
      if(s?.version===6 && s.rates && s.offers && Array.isArray(s.bookings)) return s;
    } catch {}
    return memory?JSON.parse(JSON.stringify(memory)):seed();
  }
  function save(data) {
    data.revision++;
    try {root.localStorage.setItem(KEY,JSON.stringify(data));}
    catch {memory=JSON.parse(JSON.stringify(data));return false;}
    memory=undefined;
    return true;
  }
  function quote(q, data=state()) {
    const n=Number(q.anglers), h=Number(q.hours);
    const row=data.rates[q.species]?.[h] || [0,0,0];
    const floor=q.privacy==='open' && q.hold===true;
    const rate=row[floor?1:q.privacy==='private'?(n<4?1:2):0];
    const subtotal=round(rate*(floor?Math.max(2,n):n));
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
    return {rate,subtotal,discount,net,taxRate,tax,total,deposit,due,balance:round(charterTotal-charterDue),freeShuttle:!!deal?.freeShuttle,estimated:h!==4&&h!==8,floor,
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
    if(!starts[q.hours] || q.hours===2 && q.travel!=='cruise') return 'Two-hour trips are for cruise guests.';
    const range=({private:[2,6],shared:[1,5],open:[1,3]})[q.privacy];
    if(!range || !Number.isInteger(q.anglers) || q.anglers<range[0] || q.anglers>range[1]) return 'Check party size for this trip.';
    if(q.species!=='salmon' && d.blocked.includes(new Date(q.date).getUTCDay())) return 'Halibut closed in preview. Try salmon.';
    if(q.travel==='cruise') {
      const arr=minutes(q.arrival), dep=minutes(q.departure), guard=ports[q.port];
      if(!guard || !Number.isFinite(arr+dep) || arr>=dep) return 'Check your port times.';
      if(q.start<arr+guard[0] || q.start+q.hours*60>dep-guard[1]) return 'Outside your port window.';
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
      if(!reason && !candidates.length)reason='No boat available.';
      return {start,end,label:time(start)+' – '+time(end),available:!!candidates.length,reason,boats:candidates.length,join:candidates[0]?.join||0,boat:candidates[0]?.boat||0};
    });
  }
  function makeBooking(q,d,boat) {
    // Explicit allowlist. The sandbox never retains contact or payment details.
    const cruise=q.travel==='cruise',id='SV-'+(++d.seq);
    const b={id,date:q.date,species:q.species,hours:Number(q.hours),privacy:q.privacy,anglers:Number(q.anglers),start:Number(q.start),boat,
      travel:cruise?'cruise':'land',shuttle:!!q.shuttle,processing:!!q.processing,hold:q.privacy==='open'&&q.hold===true,
      payment:q.payment==='full'?'full':'deposit',status:'Matching',license:1};
    if(cruise) Object.assign(b,{ship:['Aurora','Northern Star','Pacific Sky'].includes(q.ship)?q.ship:'Other',arrival:q.arrival,departure:q.departure,port:q.port});
    if(q.offer&&d.offers.some(o=>o.id===q.offer))b.offer=q.offer;
    b.licenses=choices(q);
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
    if(choices(q).some(k=>products[k].price>0) && q.licenseConsent!==true)return {ok:false,error:'Please confirm the trip-day assistance terms before prepaying.'};
    if(q.offer && !d.offers.some(o=>o.active&&o.id===q.offer&&q.species===o.species&&Number(q.hours)===o.hours&&Number(q.anglers)>=o.min&&q.privacy==='private'))return {ok:false,error:'This offer is unavailable for that trip.'};
    const booking=makeBooking(q,d,slot.boat);
    d.bookings.push(booking);
    refresh(d,booking);
    return {ok:true,booking,persisted:save(d)};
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
      b.credits.forEach(c=>{if(['Pending','Arrived'].includes(c.status)){c.status='Cancelled';c.cancelled=true;}});
      b.status='Cancelled';refresh(d,b);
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
    for(const s of species) for(const h of Object.keys(starts)){
      const row=next[s]?.[h];
      if(!Array.isArray(row)||row.length!==3||row.some(x=>!Number.isInteger(x)||x<1||x>9999))return false;
      d.rates[s][h]=row;
    }
    return save(d);
  }
  function offer(value){
    const d=state(),current=d.offers.find(o=>o.id===value.id);
    if(!species.includes(value.species)||![2,4,6,8,10].includes(value.hours)||!Number.isInteger(value.min)||value.min<2||value.min>6||[value.base,value.extra].some(n=>!Number.isInteger(n)||n<0||n>9999))return false;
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
  const api={KEY,today,boats,starts,species,time,state,quote,slots,book,group,active,matches,merge,update,rates,offer,products,fee,fulfill,reset:()=>save(seed())};
  root.Svenson=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
