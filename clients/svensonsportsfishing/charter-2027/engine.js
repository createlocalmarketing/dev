/* Svenson browser-only planning sandbox. Nothing here authorizes a real reservation. */
(function (root) {
  'use strict';
  const KEY = 'svenson.dispatch.preview.2027.v8';
  const today = '2027-06-14';
  // Use the actual booking date in Ketchikan, independent of the demo fleet's clock.
  const localDay=new Intl.DateTimeFormat('en-US',{timeZone:'America/Anchorage',year:'numeric',month:'2-digit',day:'2-digit'});
  function payerBirthDateLimit(now=new Date()){
    const {year,month,day}=Object.fromEntries(localDay.formatToParts(now).map(p=>[p.type,p.value]));
    // Eighteen years before Feb 29 is always a non-leap year.
    return `${Number(year)-18}-${month}-${month==='02'&&day==='29'?'28':day}`;
  }
  function validBirthDate(dob){
    return typeof dob==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(dob)&&dob>='1900-01-01'&&
      Number.isFinite(Date.parse(dob))&&new Date(dob).toISOString().slice(0,10)===dob;
  }
  const canPurchase=(dob,now)=>validBirthDate(dob)&&dob<=payerBirthDateLimit(now);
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
  // The crew allows one hour per transfer, including the return to the ship.
  // The published departure and the ship's earlier boarding cutoff are distinct.
  const transfer = Object.freeze({inbound:60,outbound:60,boarding:60});
  // Provisional inventory holds only. 2C recommendation, December 2, 2026,
  // Table 2C.7c, pending the 2027 allocation and final annual measures.
  // Never apply the old weekday mask from a saved 2026 preview to these dates.
  const halibutHold = date => date >= '2027-05-12' && date <= '2027-09-08' &&
    new Date(date).getUTCDay() === 3;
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
  function ensurePromotions(data){
    if(!data||!Array.isArray(data.offers)||data.promotionVersion>=1)return data;
    // Introduce this example once. Never revive a retired offer, overwrite a
    // staff edit, or take a code that has already been assigned.
    if(!data.offers.some(o=>o.id==='halibut250'||String(o.code||'').trim().toUpperCase()==='HALIBUT250')){
      data.offers.push({id:'halibut250',code:'HALIBUT250',title:'Full-day halibut special',species:'halibut',hours:8,
        base:250,extra:0,active:true,min:2,max:24,freeShuttle:true});
    }
    data.promotionVersion=1;
    return data;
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
      blocked:[],turnaround:60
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
    return ensurePromotions(data);
  };
  let memory;
  function state() {
    const usable=s=>s?.version===8&&s.rates&&s.offers&&Array.isArray(s.bookings);
    if(root.SvensonBridge){
      const data=root.SvensonBridge.read();
      return usable(data)?ensurePromotions(structuredClone(data)):seed();
    }
    try {
      const s=JSON.parse(root.localStorage.getItem(KEY));
      if(usable(s)) return ensurePromotions(s);
    } catch {}
    return memory?ensurePromotions(JSON.parse(JSON.stringify(memory))):seed();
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
  // A date list belongs to the request and receipt. Dispatch stores one
  // ordinary booking per boat per day, so each day's inventory stays independent.
  function validDates({date,dates}){
    if(dates===undefined)return true;
    if(!Array.isArray(dates)||dates.length>153||(dates.length&&date!==dates[0]))return false;
    let prev='';
    for(const day of dates){
      if(typeof day!=='string'||!/^2027-\d\d-\d\d$/.test(day)||day<'2027-05-01'||day>'2027-09-30'||
         day<=prev||!Number.isFinite(Date.parse(day))||new Date(day).toISOString().slice(0,10)!==day)return false;
      prev=day;
    }
    return true;
  }
  const multi=q=>Array.isArray(q.dates)&&q.dates.length>1;
  function creditDays(q){
    if(!multi(q))return q.hours>=8?[3]:[1,3];
    // A gap counts against coverage even if no charter takes place that day.
    return Date.parse(q.dates.at(-1))-Date.parse(q.date)<=2*86400000?[3]:[];
  }
  // Links and codes resolve to one offer ID. Verify it against the current
  // catalog and guest selections at pricing and again when reserving.
  function offerFor(q,data=state()){
    const n=Number(q.anglers),hours=Number(q.hours);
    if(!q.offer||multi(q)||!validDates(q)||q.privacy!=='private'||
       !Number.isInteger(n)||n<2||n>24||!durations(q.species).includes(hours))return;
    return data.offers.find(o=>o.id===q.offer&&o.active===true&&o.species===q.species&&o.hours===hours&&n>=o.min&&n<=(o.max??6));
  }
  function quote(q,data=state()){
    if(!multi(q))return dayQuote(q,data);
    // All dates in this season share a tax rate. Round by departure and
    // only include the angler's license and online booking fee once.
    const days=q.dates.length;
    const daily=dayQuote({...q,offer:undefined},data);
    const total={...daily,daily,days};
    for(const key of ['subtotal','net','tax','charterTotal','deposit','charterDue','balance']){
      total[key]=round(daily[key]*days);
    }
    total.due=round(total.charterDue+total.licenseCredit);
    total.total=round(total.charterTotal+total.licenseCredit);
    return total;
  }
  function dayQuote(q,data) {
    const n=Number(q.anglers), h=Number(q.hours);
    const row=data.rates[q.species]?.[h] || [0,0,0,0];
    const floor=q.privacy==='open' && q.hold===true;
    const lines=split(n).map(anglers=>{
      const rate=row[floor||q.privacy==='private'?tier(anglers):0];
      return {anglers,rate,subtotal:round(rate*(floor?Math.max(2,anglers):anglers))};
    });
    const subtotal=round(lines.reduce((v,line)=>v+line.subtotal,0));
    const rate=lines.length>1?round(subtotal/n):lines[0]?.rate||0;
    const deal=offerFor(q,data);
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
    if(q.species!=='salmon' && halibutHold(q.date)) return 'Halibut is on hold pending 2027 rules. Try salmon.';
    if(q.travel==='cruise') {
      const window=cruiseWindow(q);
      if(window.error)return window.error;
      if(q.start<window.earliest || q.start+q.hours*60>window.latest) return 'Outside your ship’s time in Ketchikan.';
    }
    if(q.shuttle&&q.travel!=='cruise'&&!offerFor(q,d)?.freeShuttle)return 'This local shuttle requires an eligible promotion.';
    if(q.shuttle && sum(d.bookings.filter(x=>active(x)&&x.date===q.date&&x.shuttle&&Math.abs(x.start-q.start)<60))+q.anglers>14) return 'Shuttle full for this pickup.';
    return '';
  }
  function slots(q,d=state()){
    let error='';
    if(!validDates(q))error='Choose distinct 2027 fishing dates in order between May 1 and September 30.';
    else if(!multi(q))return daySlots(q,d);
    else if(q.privacy!=='private'||q.travel==='cruise'||q.shuttle)error='Choose a private charter with a local arrival for multiple days.';
    else if(q.offer)error='This offer is available for a single day only.';
    if(error)return daySlots(q,d).map(slot=>({...slot,available:false,reason:error,assigned:[],boat:0}));
    // Departure times are the same on each date, but the available vessels
    // need not be. Keep each date's assignment and show the tightest capacity.
    const plans=q.dates.map(date=>daySlots({...q,date},d));
    return plans[0].map((slot,i)=>{
      const blocked=plans.findIndex(day=>!day[i].available);
      const boats=Math.min(...plans.map(day=>day[i].boats));
      if(blocked!==-1){
        const date=new Date(q.dates[blocked]).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
        return {...slot,boats,assigned:[],boat:0,available:false,reason:date+' · '+plans[blocked][i].reason};
      }
      return {...slot,boats,itinerary:plans.map((day,j)=>({date:q.dates[j],boats:day[i].assigned}))};
    });
  }
  function daySlots(q,d){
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
  // A preview assignment points directly to the angler covering that share.
  // Angler 1 makes the booking and covers every guest marked under 16.
  function validPayers({anglers,payers,invites}){
    if(payers===undefined)return true;
    if(!Number.isInteger(anglers)||anglers<1||anglers>24||
       !Array.isArray(payers)||payers.length!==anglers||payers[0]!==0)return false;
    for(let i=0;i<anglers;i++){
      const payer=payers[i];
      if(!Number.isInteger(payer)||payer<0||payer>=anglers||payers[payer]!==payer)return false;
      if(invites?.[i]==='minor'&&payer!==0)return false;
    }
    return true;
  }
  function book(q,publicOffer) {
    const d=state();
    // A live ad can override a stale local preview for this reservation only.
    // Keep the guest's sample promotions independent from the staff catalog.
    const localOffers=d.offers;
    if(publicOffer&&publicOffer.id===q.offer)d.offers=[publicOffer,...localOffers.filter(o=>o.id!==q.offer)];
    const slot=slots(q,d).find(x=>x.start===Number(q.start));
    if(!slot?.available) return {ok:false,error:slot?.reason||'Choose a departure.'};
    if(q.licenses!==undefined && (!Array.isArray(q.licenses) || q.licenses.some(k=>typeof k!=='string'||!Object.hasOwn(products,k))))return {ok:false,error:'Review the license choices for this party.'};
    const selected=choices(q);
    if(selected.some(k=>products[k].price>0) && q.licenseConsent!==true)return {ok:false,error:'Confirm the trip-day credit and online booking fee before continuing.'};
    const coverage=creditDays(q);
    if(selected.some(k=>products[k].days&&!coverage.includes(products[k].days))){
      return {ok:false,error:!coverage.length?'Arrange your own license and stamps for dates spanning more than three days.':
        multi(q)?'Multi-day trips offer three-day license and stamp credits only.':'Full-day trips offer three-day license and stamp credits only.'};
    }
    if(selected.some(k=>k.startsWith('both')||k.startsWith('stamp')) && (q.king!==true||q.species==='halibut'))return {ok:false,error:'King stamps are for guests targeting king salmon.'};
    if(q.offer&&!offerFor(q,d))return {ok:false,error:'This offer is unavailable for that trip.'};
    if(q.payer18Plus!==true)return {ok:false,error:'Angler 1 must be 18 or older when booking.'};
    if(!Array.isArray(q.detailsReady)||q.detailsReady[0]!==true)return {ok:false,error:'Complete the form for Angler 1 before checkout.'};
    if(q.invites!==undefined&&(!Array.isArray(q.invites)||q.invites.some((v,i)=>i===0?v!=='payer':!['minor','complete','email','phone','missing'].includes(v)))){
      return {ok:false,error:'Check the invitation method for each guest.'};
    }
    if(selected.some((code,i)=>q.invites?.[i]==='minor'&&(products[code].price||q.detailsReady[i]!==true)))return {ok:false,error:'Enter a name for each guest under 16 and remove their license items.'};
    if(!validPayers(q))return {ok:false,error:'Review who is paying. Angler 1 covers guests under 16. Each payer must cover their own share.'};
    const total=quote(q,d);
    // All dates and boats were checked against the same snapshot. Build
    // their records together before doing a single local or server write.
    const tripId=(d.sharing?'OP-':'SV-')+(d.seq+1);
    const itinerary=slot.itinerary||[{date:q.date,boats:slot.assigned}];
    const bookings=itinerary.flatMap((day,index)=>{
      const licenses=index?selected.map(k=>products[k].price?'covered':k):selected;
      const request={...q,date:day.date,dates:undefined,licenses,licenseConsent:index?false:q.licenseConsent};
      const dayTotal=multi(q)?dayQuote(request,d):total;
      const rows=allocateDay(request,d,day.boats,licenses,dayTotal);
      if(multi(q)){
        day.groupId=rows[0].id;
        for(const b of rows)b.tripId=tripId;
      }
      return rows;
    });
    d.bookings.push(...bookings);
    bookings.forEach(b=>refresh(d,b));
    const booking={...bookings[0],boats:slot.assigned,payers:q.payers?.slice()??Array(selected.length).fill(0)};
    if(bookings.length>1){
      const firstDay=bookings.slice(0,slot.assigned.length);
      Object.assign(booking,{anglers:Number(q.anglers),licenses:selected,credits:firstDay.flatMap(x=>x.credits),
        detailsReady:firstDay.flatMap(x=>x.detailsReady),invites:firstDay.flatMap(x=>x.invites),quote:total});
      if(multi(q))Object.assign(booking,{dates:q.dates.slice(),itinerary});
    }
    d.offers=localOffers;
    const persisted=save(d);
    if(root.SvensonBridge&&!persisted)return {ok:false,error:'Reservation was not saved. Refresh and try again.'};
    return {ok:true,booking,bookings,persisted};
  }
  function allocateDay(q,d,assigned,selected,total){
    const groupId=(d.sharing?'OP-':'SV-')+(d.seq+1);
    let offset=0;
    const bookings=total.lines.map((line,i)=>{
      const indexes=selected.slice(offset,offset+line.anglers);
      const detailsReady=indexes.map((_,j)=>q.detailsReady?.[offset+j]===true);
      const invites=indexes.map((_,j)=>offset+j===0?'payer':q.invites?.[offset+j]||(detailsReady[j]?'complete':'missing'));
      const b=makeBooking({...q,anglers:line.anglers,licenses:indexes,detailsReady,invites},d,assigned[i]);
      // Store this boat's slice. Payer numbers remain relative to the whole party.
      b.payers=indexes.map((_,j)=>q.payers?.[offset+j]??0);
      if(total.lines.length>1)Object.assign(b,{groupId,offset,partySize:Number(q.anglers)});
      offset+=line.anglers;
      return b;
    });
    if(bookings.length>1)splitFares(bookings,total);
    return bookings;
  }
  function splitFares(bookings,total){
    // Apply one promotion to the party. Use the cumulative fare to split it
    // proportionally, so rounding to cents never loses a penny across boats.
    let gross=0,discount=0,tax=0,deposit=0;
    for(const b of bookings){
      const v=b.quote;
      gross=round(gross+v.subtotal);
      const nextDiscount=total.subtotal?round(total.discount*gross/total.subtotal):0;
      const nextTax=round(total.taxRate*round(gross-nextDiscount));
      const nextDeposit=round(.3*round(gross-nextDiscount+nextTax));
      v.freeShuttle=total.freeShuttle;
      v.discount=round(nextDiscount-discount);
      v.net=round(v.subtotal-v.discount);
      v.tax=round(nextTax-tax);
      v.charterTotal=round(v.net+v.tax);
      v.deposit=round(nextDeposit-deposit);
      v.charterDue=b.payment==='full'?v.charterTotal:v.deposit;
      v.balance=round(v.charterTotal-v.charterDue);
      v.due=round(v.charterDue+v.licenseCredit);
      v.total=round(v.charterTotal+v.licenseCredit);
      discount=nextDiscount;
      tax=nextTax;
      deposit=nextDeposit;
    }
  }
  function itinerary(d,b) {
    if(b.tripId)return d.bookings.filter(x=>x.tripId===b.tripId&&x.webOrder===b.webOrder);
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
    let booking=d.bookings.find(b=>active(b)&&(b.groupId||b.id)===orderId&&
      number>(b.offset||0)&&number<=(b.offset||0)+b.anglers);
    if(!booking)return null;
    if(booking.tripId){
      const leg=itinerary(d,booking).filter(b=>active(b)&&b.offset===booking.offset);
      booking={...leg[0],dates:leg.map(b=>b.date)};
    }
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
    for(const row of itinerary(d,b)){
      if(row.offset===b.offset&&active(row))row.detailsReady[index]=ready;
    }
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
  // Public ad links must survive title/code changes and cannot be reused
  // by an unrelated promotion after resetting the demo or changing browsers.
  function newOfferId(){
    const bytes=root.crypto.getRandomValues(new Uint8Array(12));
    return 'deal-'+Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
  }
  function offer(value){
    if(!value||typeof value!=='object')return false;
    const d=state(),current=d.offers.find(o=>o.id===value.id);
    if(value.id&&!current)return false;
    const label=value.title===undefined?(current?.title||'Group special'):value.title;
    const raw=value.code===undefined?(current?.code||''):value.code;
    if(typeof label!=='string'||typeof raw!=='string')return false;
    const title=label.trim(),code=raw.trim().toUpperCase();
    if(!title||title.length>80||/[<>@\x00-\x1f\x7f]/.test(title)||!/^(?:[A-Za-z0-9_-]{3,30})?$/.test(raw.trim()))return false;
    if(code&&d.offers.some(o=>o!==current&&String(o.code||'').trim().toUpperCase()===code))return false;
    const max=value.max??current?.max??(current?6:24);
    if(!species.includes(value.species)||!durations(value.species).includes(value.hours)||
       !Number.isInteger(max)||max>24||!Number.isInteger(value.min)||value.min<2||value.min>max||
       [value.base,value.extra].some(n=>!Number.isInteger(n)||n<0||n>9999))return false;
    const o={id:current?.id||newOfferId(),title,code,active:!!value.active,species:value.species,hours:value.hours,min:value.min,max,base:value.base,extra:value.extra,freeShuttle:!!value.freeShuttle};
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
  const api={KEY,validPayers,payerBirthDateLimit,validBirthDate,canPurchase,ensurePromotions,offerFor,validDates,creditDays,marina,calls,sailing,cruiseWindow,transfer,halibutHold,minutes,seed,guest,completeGuest,reminder,sharing,split,durations,itinerary,reminders,formStatus,today,boats,starts,species,time,state,quote,slots,book,group,active,matches,merge,update,rates,offer,products,fee,fulfill,reset:()=>save(seed())};
  root.Svenson=api;
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
