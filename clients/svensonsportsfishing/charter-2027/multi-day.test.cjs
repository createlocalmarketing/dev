'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const S=require('./engine.js');
let store, writes;
global.SvensonBridge={
  read:()=>store,
  write:data=>{store=data;writes++;return true}
};
const first='2027-07-01', second='2027-07-02', third='2027-07-03', fourth='2027-07-04';
const base={payer18Plus:true,date:first,start:360,species:'salmon',hours:4,travel:'land',privacy:'private',anglers:2,detailsReady:[true,false],invites:['payer','email']};
const trip={...base,dates:[first,second]};
const cents=n=>Math.round(n*100);
test.beforeEach(()=>{store=S.seed();writes=0});

test('purchaser must have turned 18 by the booking date in Ketchikan',()=>{
  const evening=new Date('2026-12-30T08:59:59Z');
  assert.equal(S.payerBirthDateLimit(evening),'2008-12-29');
  assert.equal(S.canPurchase('2008-12-29',evening),true);
  assert.equal(S.canPurchase('2008-12-30',evening),false);
  assert.equal(S.canPurchase('2008-12-30',new Date('2026-12-30T09:00:00Z')),true);
  assert.equal(S.payerBirthDateLimit(new Date('2028-02-29T12:00Z')),'2010-02-28');
  for(const value of [undefined,'','1999-02-29','2009-01-01','2013-05-01']){
    assert.equal(S.canPurchase(value,evening),false);
  }
});

test('only additional anglers may use the name-only option',()=>{
  const party={...trip,invites:['payer','minor'],detailsReady:[true,true],licenses:['self','exempt']};
  for(const payer18Plus of [undefined,false,'true',1]){
    assert.match(S.book({...party,payer18Plus}).error,/18 or older/);
  }
  assert.equal(S.book({...party,invites:['minor','minor']}).ok,false);
  assert.equal(writes,0);
  const result=S.book(party);
  assert.ok(result.ok);
  assert.equal(writes,1);
  for(const b of result.bookings){
    assert.deepEqual(b.invites,['payer','minor']);
    assert.deepEqual(S.reminders(b).missing,[]);
    assert.equal(b.quote.licenseCredit,0);
    assert.equal('payer18Plus' in b,false);
  }
});

test('one date keeps the original pricing, boat and departure choices',()=>{
  const quote=S.quote(base);
  assert.equal(quote.total,972);
  assert.equal(quote.deposit,291.60);
  for(const dates of [[],[first]]){
    assert.deepEqual(S.quote({...base,dates}),quote);
    assert.deepEqual(S.slots({...base,dates}),S.slots(base));
  }
  const result=S.book(base);
  assert.equal(result.ok,true);
  assert.equal(result.bookings.length,1);
  assert.equal(result.booking.tripId,undefined);
  assert.equal(writes,1);
});

test('multi-day estimates charge for each charter and one license order',()=>{
  const q={...trip,king:true,licenses:['both3','sport3'],licenseConsent:true};
  const v=S.quote(q);
  assert.equal(v.days,2);
  assert.equal(v.daily.subtotal,900);
  assert.deepEqual(v.lines,v.daily.lines);
  assert.equal(v.subtotal,1800);
  assert.equal(v.tax,144);
  assert.equal(v.licenseTotal,90);
  assert.equal(v.serviceFee,7.50);
  assert.equal(v.deposit,583.20);
  assert.equal(v.total,2041.50);
  assert.equal(v.due,680.70);
  assert.equal(v.balance,1360.80);
  assert.equal(S.quote({...q,payment:'full'}).due,v.total);
  const r=S.book(q);
  assert.equal(r.ok,true);
  assert.equal(writes,1);
  assert.deepEqual(r.booking.dates,q.dates);
  assert.deepEqual(r.booking.quote,v);
  assert.equal(r.booking.credits.length,2);
  assert.equal(r.bookings[0].quote.licenseCredit,97.50);
  assert.equal(r.bookings[1].quote.licenseCredit,0);
  assert.deepEqual(r.bookings[1].licenses,['covered','covered']);
  assert.equal(S.completeGuest(r.booking.id,2).ok,true);
  assert.ok(S.itinerary(store,r.booking).every(b=>b.detailsReady[1]));
  assert.ok(S.update(r.bookings[1].id,'cancel').ok);
  assert.ok(S.itinerary(store,r.booking).every(b=>!S.active(b)));
});

test('invalid schedules, closures and one-day offers cannot partially reserve dates',()=>{
  const before=structuredClone(store);
  for(const dates of ['wrong',null,[first,first],[second,first],[first,third,second],
    [first,'2027-09-31'],[first,'2027-10-01'],[first,42],[first,'2027-07-32']]){
    assert.equal(S.validDates({...trip,dates}),false);
    assert.equal(S.book({...trip,dates}).ok,false);
  }
  for(const changes of [{offer:'halibut',species:'halibut',anglers:4},{privacy:'shared'},{travel:'cruise'},{shuttle:true}]){
    assert.equal(S.book({...trip,...changes}).ok,false);
  }
  const closed={...trip,dates:[first,'2027-07-07'],species:'combo',hours:6};
  assert.equal(S.slots(closed).some(s=>s.available),false);
  assert.match(S.book(closed).error,/Jul 7.*Halibut/);
  assert.equal(writes,0);
  assert.deepEqual(store,before);
});

test('the license window includes intervening non-fishing days',()=>{
  assert.deepEqual(S.creditDays(base),[1,3]);
  assert.deepEqual(S.creditDays({...base,hours:8}),[3]);
  assert.deepEqual(S.creditDays({...trip,dates:[first,third]}),[3]);
  assert.deepEqual(S.creditDays({...trip,dates:[first,fourth]}),[]);
  const q={...trip,licenseConsent:true,king:true};
  for(const code of ['sport1','stamp1','both1'])assert.equal(S.book({...q,licenses:[code]}).ok,false);
  for(const code of ['sport3','stamp3','both3'])assert.equal(S.book({...q,dates:[first,fourth],licenses:[code]}).ok,false);
  assert.equal(writes,0);
  assert.ok(S.book({...q,dates:[first,third],licenses:['both3']}).ok);
  assert.ok(S.book({...q,dates:[first,second,third,fourth],licenses:['self','exempt']}).ok);
});

test('seven guests split four and three, with boat assignments for each day',()=>{
  assert.ok(S.book({...base,date:second}).ok);
  const q={...trip,dates:[first,second,third],anglers:7,licenses:Array(7).fill('both3'),licenseConsent:true,king:true};
  const slot=S.slots(q)[0];
  assert.equal(slot.boats,3);
  assert.deepEqual(slot.itinerary.map(d=>d.boats),[[1,2],[2,3],[1,2]]);
  const result=S.book(q);
  assert.equal(result.ok,true);
  assert.equal(writes,2);
  const {booking,bookings}=result;
  assert.deepEqual(booking.itinerary.map(d=>d.boats),slot.itinerary.map(d=>d.boats));
  assert.deepEqual(bookings.map(b=>b.anglers),[4,3,4,3,4,3]);
  assert.equal(new Set(bookings.map(b=>b.groupId)).size,3);
  assert.equal(new Set(bookings.map(b=>b.id)).size,6);
  assert.ok(bookings.every(b=>b.tripId===booking.id));
  assert.equal(booking.quote.subtotal,3*(4*295+3*450));
  assert.equal(booking.quote.licenseCredit,7*65);
  assert.equal(booking.detailsReady.length,7);
  for(const k of ['subtotal','tax','charterTotal','deposit','due','balance','licenseCredit','serviceFee','total']){
    assert.equal(bookings.reduce((sum,b)=>sum+cents(b.quote[k]),0),cents(booking.quote[k]),k);
  }
  const guest=S.guest(bookings[5].groupId,6);
  assert.deepEqual(guest.booking.dates,q.dates);
  assert.equal(guest.code,'both3');
  assert.ok(S.completeGuest(booking.id,6).ok);
  assert.ok(S.itinerary(store,booking).every(b=>b.detailsReady[1]===(b.offset===4)));
  assert.ok(S.formStatus(bookings[5].id,1,false).ok);
  assert.ok(S.itinerary(store,booking).every(b=>!b.detailsReady[1]));
  assert.ok(S.update(bookings[3].id,'cancel').ok);
  assert.ok(S.itinerary(store,booking).every(b=>!S.active(b)));
  assert.equal(S.slots(q)[0].boats,3);
});

test('a later sold-out morning rejects the entire booking at submission',()=>{
  const q={...trip,anglers:7};
  assert.equal(S.slots(q)[0].available,true);
  assert.ok(S.book({...base,date:second,anglers:18}).ok);
  const before=structuredClone(store);
  const slots=S.slots(q);
  assert.equal(slots[0].available,false);
  assert.equal(slots[1].available,true);
  assert.match(S.book(q).error,/Jul 2.*Need 2 boats/);
  assert.equal(writes,1);
  assert.deepEqual(store,before);
  assert.ok(S.book({...q,start:slots[1].start}).ok);
});

test('a scheduled cruise can still use one day and the shuttle guard',()=>{
  const sailing=S.calls(first).find(call=>call.arrival<='09:00'&&call.departure>='14:30');
  assert.ok(sailing);
  const q={...base,...sailing,travel:'cruise',hours:3,start:600,shuttle:true};
  assert.equal(S.book({...q,dates:[first,second]}).ok,false);
  assert.equal(S.book({...q,start:360}).ok,false);
  assert.equal(S.book({...q,allAboard:'13:15'}).ok,false);
  for(const anglers of [6,6,2])assert.ok(S.book({...q,anglers}).ok);
  assert.match(S.book(q).error,/Shuttle/);
  assert.ok(S.book({...q,shuttle:false}).ok);
});
