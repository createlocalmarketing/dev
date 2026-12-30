'use strict';
const fs=require('node:fs'), path=require('node:path');
function comparison(){
  const table=document.querySelector('.prices tbody');
  if(!table)return;
  // An entire row, including the trip name, tracks the guest's finger or mouse.
  function mark(row){
    table.querySelector('.sv-trace')?.classList.remove('sv-trace');
    row?.classList.add('sv-trace');
  }
  table.addEventListener('click',e=>{
    const row=e.target.closest('tr');
    if(row&&!e.target.closest('a'))mark(row.classList.contains('sv-trace')?null:row);
  });
  table.addEventListener('focusin',()=>mark(null));
  table.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'&&!e.target.closest('.sv-trace'))mark(null)});
  document.addEventListener('pointerdown',e=>{if(!table.contains(e.target))mark(null)});
  const bar=document.querySelector('#sv-price-tabs');
  if(!bar)return;
  const tabs=Array.from(bar.querySelectorAll('[role=tab]'));
  const panels=tabs.map(b=>document.getElementById(b.getAttribute('aria-controls')));
  function select(i,focus=false){
    tabs.forEach((b,j)=>{
      b.setAttribute('aria-selected',String(i===j));
      b.tabIndex=i===j?0:-1;
      panels[j].hidden=i!==j;
    });
    if(focus)tabs[i].focus({preventScroll:true});
  }
  function activate(i){
    select(i,true);
    if(location.hash==='#private-rates'||location.hash==='#booking-easy'){
      history.replaceState(history.state,'',i?'#private-rates':'#booking-easy');
    }
  }
  tabs.forEach((b,i)=>{
    b.addEventListener('click',()=>activate(i));
    b.addEventListener('keydown',e=>{
      const next={Home:0,End:1,ArrowLeft:1-i,ArrowRight:1-i}[e.key];
      if(Number.isInteger(next)){e.preventDefault();activate(next)}
    });
  });
  function reveal(hash){
    if(hash==='#private-rates')select(1);
    if(['#booking-easy','#charter-details','#sv-planner'].includes(hash))select(0);
  }
  window.addEventListener('hashchange',()=>reveal(location.hash));
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if(a&&a.origin===location.origin&&a.pathname===location.pathname)reveal(a.hash);
  });
  bar.hidden=false;
  reveal(location.hash);
  if(location.hash==='#private-rates')bar.scrollIntoView({block:'start'});
}
const css=`
.sv-book [hidden]{display:none!important}
#sv-price-tabs{display:flex;align-items:stretch;gap:6px;background:#ecf5f2;padding:6px;border:1px solid #c2d8d2;border-radius:14px;width:fit-content;max-width:100%;margin:0 auto clamp(22px,2.3vw,38px);scroll-margin-top:116px}
#sv-price-tabs button{display:inline-flex;gap:.54em;align-items:center;justify-content:center;min-width:0;color:#075b56;background:transparent;cursor:pointer;border:0;border-radius:9px;padding:15px clamp(18px,2.4vw,42px);font:inherit;font-weight:800;line-height:1.35;min-height:50px}
#sv-price-tabs button:hover{background:#fff}
#sv-price-tabs [aria-selected=true],#sv-price-tabs [aria-selected=true]:hover{color:#fff;background:var(--sv-orange,#ff9357);text-shadow:var(--sv-label-shadow,0 1px 2px #522300b3)}
#sv-price-tabs svg{flex:none;width:1.19em;height:1.19em;pointer-events:none;color:inherit}
#sv-price-tabs [aria-selected=true] svg{filter:drop-shadow(0 1px 1px #722c0070)}
#sv-price-tabs button:focus-visible,.prices a:focus-visible{outline:3px solid #095759;outline-offset:2px}
#private-rates{scroll-margin-top:194px}
#private-rates p{max-width:76ch}
.prices tbody tr:is(:hover,:focus-within,.sv-trace)>:is(th,td){background:#ffe2c7!important;color:#082f3b;box-shadow:inset 0 1px #ed8a45,inset 0 -1px #ed8a45}
.prices tbody tr:is(:hover,:focus-within,.sv-trace)>th{box-shadow:inset 5px 0 #e86823,inset 0 1px #ed8a45,inset 0 -1px #ed8a45}
.prices tbody tr:is(:hover,:focus-within,.sv-trace) a{color:#064e49}
@media(max-width:560px){#sv-price-tabs{width:100%;display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr)}#sv-price-tabs button{padding:10px 5px;gap:.37em;font-size:clamp(14px,3.7vw,16px)}}
`;
exports.prepare=out=>{
  const read=f=>fs.readFileSync(path.join(out,f),'utf8'),write=(f,s)=>fs.writeFileSync(path.join(out,f),s);
  const table=read('rates/index.html').match(/<div class="prices"><table>[\s\S]*?<\/table><\/div>/)?.[0];
  if(!table||table.split('data-rate=').length!==37)throw Error('Expected 12 private charter tiers');
  const assets='<link rel="stylesheet" href="/compare-rates.css?v=2"><script defer src="/compare-rates.js?v=1"></script>';
  write('compare-rates.css',css);
  write('compare-rates.js','('+comparison.toString()+')();');
  const mark=pathData=>'<svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+pathData+'"/></svg>';
  const calendar=mark('M5 5h14a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M8.5 15.5l2.5 2.4 4.8-5');
  const tag=mark('M3 12.5 12.5 3H21v8.5L11.5 21 3 12.5ZM16.9 7.1h.2v.2h-.2Z');
  const chevron=mark('m9 5 7 7-7 7').replace('<svg ','<svg class="sv-forward" ');
  const bar=`<div id="sv-price-tabs" role="tablist" aria-label="Plan a charter" hidden>
    <button type="button" role="tab" id="sv-plan-tab" aria-selected="true" aria-controls="sv-planner">${calendar}<span>Book a trip</span></button>
    <button type="button" role="tab" id="sv-rates-tab" tabindex="-1" aria-selected="false" aria-controls="private-rates">${tag}<span>Private charter rates</span></button>
  </div>`;
  const prices=`<div id="private-rates" class="rateblock" role="tabpanel" aria-labelledby="sv-rates-tab" tabindex="0" hidden>
    <span class="kicker">2027 preview · USD per angler</span><h2>What will each angler pay?</h2>
    <p>Find your trip, then read across to the number fishing on your boat. For seven guests, use the four-person price for one boat and the three-person price for the other.</p>
    ${table.replaceAll('href="../book.html','href="/book.html').replace('<table>','<table aria-label="Private trip prices per angler in US dollars">')}
    <p class="small">Six- and ten-hour prices are estimates. Tax, licenses and extras are separate. Confirm the final rate with the crew. <a href="/rates/#boats">Calculate a group total</a></p>
  </div>`;
  const gates={'directory-ui':/id="(?:directory-filters|dr-submit)"/,'places':/id="kp-day"/,'offers-ui':/id="(?:local-offers|sv-draft|sv-styles)"/,'editorial':/class="[^"]*ed-check|class="[^"]*ed-shelf[\s\S]*?<input[^>]+type=["']?search/};
  for(const file of fs.readdirSync(out,{recursive:true}).filter(f=>f.endsWith('.html'))){
    const orig=read(file);
    let s=orig.replace(/(src="(?:\.{0,2}\/)*(?:book|engine|dashboard)\.js)(?:\?v=[^"]*)?"/g,'$1?v=2026123017"');
    s=s.replace(/<script [^>]*src="(?:\.{0,2}\/)*(directory-ui|places|offers-ui|editorial)\.js[^"]*"><\/script>/g,(tag,name)=>gates[name].test(orig)?tag:'');
    if(file==='events/index.html')s=s.replace(/<script [^>]*src="[^"]*editorial\.js[^"]*"><\/script>/g,'');
    s=s.replace(/((?:coast|charter-brand|booking-inline|book|dashboard|weather)\.css|booking-inline\.js)\?v=[\w.-]+/g,'$1?v=2026123017');
    s=s.replace(/(\b(?:engine\.js|book\.js|book\.css|booking-inline\.js))\?v=2026123017/g,'$1?v=2026123022');
    s=s.replace(/(\bangler\.(?:js|css))\?v=[\w.-]+/g,'$1?v=2026123021');
    s=s.replaceAll("coast.css?v=2026123017","coast.css?v=2026123018");
    s=s.replace(/(<span class="sv-short-action">[^<]+|<a class="sv-book-open"[^>]*>[^<]+)(?=<\/)/g,label=>label+chevron);
    if(file==='index.html'){
      const segment=s.match(/<section [^>]*id="booking-easy"[^>]*>[\s\S]*?<\/section>/)?.[0];
      if(!segment||!segment.includes('data-inline-planner'))throw Error('Missing homepage booking section');
      const planner=segment.slice(segment.indexOf('>')+1,-10);
      s=s.replace(segment,()=>`<section class="max sv-book" id="booking-easy" aria-label="Charter booking and rates">${bar}<div id="sv-planner" role="tabpanel" aria-labelledby="sv-plan-tab">${planner}</div>${prices}</section>`);
    }
    if(s.includes('data-rate="'))s=s.replace('</head>',assets+'</head>');
    if(s!==orig)write(file,s);
  }
};
