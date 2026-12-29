'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const S=require('./engine.js');
let store;
global.SvensonBridge={read:()=>store,write:data=>{store=data;return true}};
const base={payer18Plus:true,date:'2027-07-01',start:360,hours:8,species:'halibut',travel:'land',privacy:'private',
  anglers:2,detailsReady:[true],offer:'halibut250'};
const newDeal={title:'Halibut from the dock',code:'dock-250',active:true,hours:8,species:'halibut',min:2,base:250,extra:0,freeShuttle:true};
const cents=value=>Math.round(value*100);
test.beforeEach(()=>{store=S.seed()});

test('current and legacy catalogs keep prior offers, edits and deactivations',()=>{
  const original=store.offers[0];
  const legacy={...store,offers:[original,{...newDeal,id:'deal-701'}]};
  delete legacy.promotionVersion;
  store=legacy;
  assert.equal(S.state().offers.length,3);
  assert.equal(S.ensurePromotions(legacy),legacy);
  assert.deepEqual(legacy.offers.slice(0,2),[original,{...newDeal,id:'deal-701'}]);
  assert.equal(S.ensurePromotions(legacy).offers.length,3);
  const added=legacy.offers[2];
  assert.equal(added.id,'halibut250');
  assert.equal(added.code,'HALIBUT250');
  assert.ok(S.offer({...added,active:false,code:'CHANGE_ME',title:'Revised'}));
  assert.deepEqual(S.state().offers[2],{...added,active:false,code:'CHANGE_ME',title:'Revised'});
  assert.equal(S.ensurePromotions({offers:[],promotionVersion:1}).offers.length,0);
  assert.equal(S.ensurePromotions({offers:[{...newDeal,code:'halibut250'}]}).offers.length,1);
  assert.equal(S.offerFor(base),undefined);
  assert.equal(S.quote(base).discount,0);
  assert.equal(S.book(base).ok,false);
});

test('ad IDs survive edits, codes stay optional and unique, and resetting cannot reuse a new link',()=>{
  assert.ok(S.offer({...newDeal,code:'  a1_x-02  '}));
  const saved=store.offers.at(-1);
  assert.equal(saved.code,'A1_X-02');
  assert.equal(saved.max,24);
  assert.match(saved.id,/^deal-[a-f0-9]{24}$/);
  assert.ok(S.offer({...saved,active:false,title:'A second title',code:' 123 '}));
  assert.equal(store.offers.at(-1).title,'A second title');
  assert.equal(store.offers.at(-1).id,saved.id);
  assert.equal(store.offers.at(-1).code,'123');
  for(const code of ['123','Halibut250','AD','a'.repeat(31),'ab cd','code!','ßET',3]){
    assert.equal(S.offer({...newDeal,code}),false);
  }
  for(const title of ['', '  ', 'a'.repeat(81),'<tag>','a@b','a\nb'])assert.equal(S.offer({...newDeal,title}),false);
  for(const max of [1,25,4.5])assert.equal(S.offer({...newDeal,max}),false);
  assert.ok(S.offer({...newDeal,code:''}));
  assert.ok(S.offer({...newDeal,code:'',title:'a'.repeat(80)}));
  assert.ok(S.offer({...newDeal,code:'b'.repeat(30)}));
  S.reset();
  assert.ok(S.offer(newDeal));
  assert.notEqual(store.offers.at(-1).id,saved.id);
  assert.equal(S.offer({...saved,code:'old'}),false);
});

test('offer eligibility matches on quotes and bookings',()=>{
  assert.equal(S.offerFor(base).id,base.offer);
  assert.equal(S.quote(base).discount,250);
  assert.equal(S.quote(base).total,1350);
  for(const change of [
    {dates:[base.date,'2027-07-02']},{privacy:'shared'},{species:'salmon'},
    {hours:4},{anglers:1},{anglers:25},{offer:'unknown'},{offer:'halibut',hours:4,anglers:7}
  ]){
    const q={...base,...change};
    assert.equal(S.offerFor(q),undefined);
    assert.equal(S.quote(q).discount,0);
    assert.equal(S.book(q).ok,false);
  }
  const old={...base,offer:'halibut',hours:4,anglers:6};
  assert.equal(S.quote(old).discount,300);
  assert.equal(S.book(old).ok,true);
});

test('one party-wide discount and exact per-vessel charges on each payment choice',()=>{
  for(const payment of ['deposit','full'])for(let anglers=2;anglers<=24;anglers++){
    store=S.seed();
    const q={...base,anglers,payment,licenses:Array(anglers).fill('sport3'),licenseConsent:true};
    const expected=S.quote(q);
    const r=S.book(q);
    assert.equal(r.ok,true);
    assert.deepEqual(r.booking.quote,expected);
    assert.equal(expected.discount,250);
    assert.equal(expected.licenseCredit,32.50*anglers);
    assert.equal(r.bookings.length,Math.ceil(anglers/6));
    if(anglers===7)assert.deepEqual(r.bookings.map(b=>b.quote.discount),[117.02,132.98]);
    for(const k of ['subtotal','discount','net','tax','charterTotal','deposit','charterDue','balance','total','due','licenseCredit']){
      assert.equal(r.bookings.reduce((n,b)=>n+cents(b.quote[k]),0),cents(expected[k]),k);
    }
    for(const b of r.bookings){
      assert.ok(b.quote.freeShuttle);
      assert.equal(cents(b.quote.net+b.quote.tax),cents(b.quote.charterTotal));
      assert.equal(cents(b.quote.due+b.quote.balance),cents(b.quote.total));
    }
  }
});

test('discount caps at the fare and never offsets a license credit',()=>{
  assert.ok(S.offer({...newDeal,base:9999,extra:500,min:7}));
  const q={...base,offer:store.offers.at(-1).id,anglers:7,licenses:['sport3'],licenseConsent:true};
  assert.equal(S.offerFor({...q,anglers:6}),undefined);
  const r=S.book(q);
  assert.equal(r.booking.quote.total,32.50);
  assert.ok(r.bookings.every(b=>b.quote.charterTotal===0&&b.quote.net===0));
});

test('the optional local shuttle requires an eligible offer and never exceeds 14 seats',()=>{
  const ride={...base,shuttle:true};
  assert.equal(S.book({...ride,offer:undefined}).ok,false);
  assert.equal(S.book({...ride,anglers:15}).ok,false);
  assert.ok(S.book({...ride,anglers:7}).ok);
  assert.match(S.book({...ride,anglers:8}).error,/Shuttle/);
  const r=S.book({...ride,anglers:7});
  assert.ok(r.ok);
  assert.ok(r.bookings.every(b=>b.shuttle&&b.quote.freeShuttle));
  assert.equal(store.bookings.filter(b=>b.date===ride.date&&b.shuttle).reduce((n,b)=>n+b.anglers,0),14);
  assert.ok(S.book({...base,date:'2027-07-02',anglers:15}).ok);
});
