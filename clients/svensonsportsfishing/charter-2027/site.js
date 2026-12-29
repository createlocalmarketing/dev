'use strict';
(() => {
 const $=(s,scope=document)=>scope.querySelector(s), all=(s,scope=document)=>Array.from(scope.querySelectorAll(s));
 const clock=()=>{$('#clock').textContent=new Intl.DateTimeFormat('en-US',{timeZone:'America/Sitka',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date())};
 clock();setInterval(clock,30000);
 async function weather(){
   try{
     let saved=JSON.parse(sessionStorage.getItem('ktn-station'));
     if(!saved || Date.now()-saved.time>900000){
       const r=await fetch('https://api.weather.gov/stations/PAKT/observations/latest',{signal:AbortSignal.timeout(5500)});
       if(!r.ok)return;
       const obs=(await r.json()).properties;
       if(!Number.isFinite(obs.temperature?.value)||Date.now()-Date.parse(obs.timestamp)>7200000)return;
       saved={time:Date.now(),f:Math.round(obs.temperature.value*9/5+32)};
       sessionStorage.setItem('ktn-station',JSON.stringify(saved));
     }
     $('#temp').textContent=saved.f+'°F · Forecast';
   }catch{}
 }
 if(location.protocol.startsWith('http'))weather();
 const nav=$('nav'), mobile=$('.mobile');
 function closeMenu(){
   all('.drop').forEach(b=>{b.setAttribute('aria-expanded','false');b.nextElementSibling.hidden=true})
 }
 function mobileToggle(on){nav.classList.toggle('opened',on);mobile.setAttribute('aria-expanded',String(on));closeMenu()}
 mobile.onclick=()=>mobileToggle(!nav.classList.contains('opened'));
 all('.drop').forEach(b=>{b.onclick=()=>{const open=b.nextElementSibling.hidden;closeMenu();b.nextElementSibling.hidden=!open;b.setAttribute('aria-expanded',String(open))}});
 document.addEventListener('click',e=>{if(!e.target.closest('.navigation'))mobileToggle(false)});
 document.addEventListener('focusin',e=>{if(!e.target.closest('.navigation'))mobileToggle(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const menu=$('.drop[aria-expanded=true]');if(menu){closeMenu();menu.focus()}else if(nav.classList.contains('opened')){mobileToggle(false);mobile.focus()}}});
 all('[data-open]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.open).showModal());
 all('dialog').forEach(d=>{d.onclick=e=>{if(e.target===d||e.target.closest('.close'))d.close()}});
 const shots=all('.photo img'),viewer=$('#viewer');
 let shot=0;
 function view(i){shot=(i+shots.length)%shots.length;const img=shots[shot];$('#viewer img').src=img.src;$('#viewer img').alt=img.alt;$('#viewer figcaption').textContent=img.alt+' · '+(shot+1)+' / '+shots.length;if(!viewer.open)viewer.showModal()}
 shots.forEach((img,i)=>img.parentElement.onclick=()=>view(i));
 all('[data-dir]',viewer).forEach(b=>b.onclick=()=>view(shot+Number(b.dataset.dir)));
 viewer.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')view(shot+(e.key==='ArrowRight'?1:-1))};
 const hero=$('.hero');
 if(hero){
   const slides=all('.slide'),v=$('video'),btn=$('.movie');
   let current=0;
   function show(i){current=(i+slides.length)%slides.length;slides.forEach((node,j)=>node.hidden=j!==current);all('[data-go]').forEach((b,j)=>b.setAttribute('aria-pressed',String(current===j)))}
   all('.controls button',hero).forEach(b=>b.onclick=()=>show(b.hasAttribute('data-go')?Number(b.dataset.go):current+Number(b.dataset.dir)));
   let x;
   hero.ontouchstart=e=>{x=e.touches[0].clientX};
   hero.ontouchend=e=>{const dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>70)show(current+Math.sign(dx))};
   function play(on){
     btn.setAttribute('aria-label',on?'Pause background video':'Play background video');
     btn.classList.toggle('paused',!on);
     if(on)v.play().catch(()=>{btn.hidden=true;v.hidden=true;hero.classList.add('still')});else v.pause();
   }
   btn.onclick=()=>play(v.paused);
   play(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData);
 }
 const d=$('#finder input');if(d){d.min='2027-05-01';d.max='2027-09-30';d.addEventListener('click',()=>{try{d.showPicker()}catch{}})}
 const search=$('#search'),filter=$('#category');
 if(search){
   const items=all('[data-cat]');
   function draw(){const q=search.value.trim().toLowerCase();let count=0;items.forEach(item=>{item.hidden=!!(filter.value&&item.dataset.cat!==filter.value)||!item.textContent.toLowerCase().includes(q);if(!item.hidden)count++});$('#results').textContent=count?count+' of '+items.length+' places':'No matches. Try a different category or spelling.'}
   search.oninput=draw;filter.onchange=draw;$('#clear').onclick=()=>{search.value='';filter.value='';draw();search.focus()};draw()
 }
 const S=window.Svenson;
 const fmt=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:Number.isInteger(n)?0:2});
 function pricing(){
  if(!S)return;
  const data=S.state();
  all('[data-assist]').forEach(x=>x.textContent=fmt(data.fee*(+x.dataset.assist||1)));
  all('[data-rate]').forEach(x=>{const [s,h,i]=x.dataset.rate.split('/');x.textContent=fmt(data.rates[s][h][i])});
  if($('#offers')){
   const list=$('#offers');list.replaceChildren();
   for(const o of data.offers.filter(o=>o.active)){
    const box=document.createElement('article'),head=document.createElement('h3'),p=document.createElement('p'),link=document.createElement('a');
    head.textContent=o.hours+'-hour '+({combo:'salmon & halibut',salmon:'salmon',halibut:'halibut'}[o.species])+' trip';
    p.textContent='Save '+fmt(o.base)+' per group at '+o.min+' anglers'+(o.min<6?', plus '+fmt(o.extra)+' for each extra angler up to six':'')+'.'+(o.freeShuttle?' Shuttle included in this offer.':'');
    link.href='../book.html?offer='+encodeURIComponent(o.id);link.className='btn teal';link.textContent='Try this offer →';
    box.append(head,p,link);list.append(box)
   }
   if(!list.children.length)list.textContent='There are no active offers for this preview.'
  }
 }
 pricing();addEventListener('storage',pricing);addEventListener('pageshow',pricing);
})();

(() => {
 const form=document.querySelector('#lic-form'),S=window.Svenson;
 if(!form||!S)return;
 const usd=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:Number.isInteger(n)?0:2});
 function render(){
   const n=+form.elements.anglers.value,k=form.elements.king.checked;
   const code=(k?'both':'sport')+form.elements.days.value;
   const q={anglers:n,king:k,species:'salmon',date:'2027-06-14',hours:4,privacy:n===1?'shared':'private',licenses:Array(n).fill(code)};
   const v=S.quote(q);
   const row=(name,amount)=>'<div><span>'+name+'</span><strong>'+usd(amount)+'</strong></div>';
   document.querySelector('#totals').innerHTML='<h3>License estimate</h3>'+row('State sport licenses × '+n,v.licenseTotal/(k?2:1))+(k?row('State king stamps × '+n,v.licenseTotal/2):'')+row('Svenson assistance · '+v.items+' × '+usd(v.serviceFee/v.items),v.serviceFee)+row('Per angler',v.licenseCredit/n)+row('Total for '+n,v.licenseCredit);
   document.querySelector('.estimate a').href='../book.html?mode=express&species=salmon&anglers='+n+'&coverage='+code;
 }
 form.addEventListener('change',render);
 form.onsubmit=e=>e.preventDefault();
 window.addEventListener('storage',render);window.addEventListener('pageshow',render);render()
})();
