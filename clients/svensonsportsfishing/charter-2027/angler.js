/* Guest sessions grant access only to the signed-in guest's practice trips. */
;(() => {
'use strict';
const base='__PUBLIC_VISITOR_ENDPOINT__';
const key='sv-guest-v1';
const $=s=>document.querySelector(s);
function session(){
 try{const a=JSON.parse(sessionStorage.getItem(key));return a?.until>Date.now()&&a.token?a:null}catch{return null}
}
function update(){
 document.body.dataset.guest=session()?'signed':'';
 window.dispatchEvent(new Event('svenson:account'));
}
function clear(){try{sessionStorage.removeItem(key)}catch{}update()}
async function call(op,body={}){
 const a=session(),headers={'Content-Type':'application/json'};
 if(a&&!['form','complete','register','login','promotion'].includes(op))headers.Authorization='Bearer '+a.token;
 let r;
 try{r=await fetch(base+op,{method:'POST',credentials:'omit',headers,redirect:'error',referrerPolicy:'no-referrer',cache:'no-store',body:JSON.stringify(body),signal:AbortSignal.timeout(14000)})}
 catch{throw Error('Connection unavailable. Check My trips before trying again.')}
 const result=await r.json().catch(()=>({}));
 if(r.ok)return result;
 if(r.status===401&&op!=='login'&&op!=='promotion')clear();
 const m={400:'Check your details and try again.',401:op==='login'?'Check your username and password.':'Your session ended. Log in again.',409:op==='register'?'That username is taken. Choose another.':'The trip has changed. Refresh and try again.',410:'This invitation is no longer available.',429:'The preview limit was reached. Try again later.'};
 const e=Error(result.error||m[r.status]||'Unable to load this request.');
 e.inventory=result.inventory;
 throw e;
}
update();window.addEventListener('pageshow',update);
let inventory;
window.findCharterOffer=async lookup=>{
 const {offer}=await call('promotion',lookup);
 if(offer===undefined)throw Error('The offer could not be checked. Try again.');
 // A staff change can occur after a signed-in guest first loaded the calendar.
 if(inventory&&offer){
  inventory.offers=inventory.offers.filter(o=>o.id!==offer.id);
  inventory.offers.push(offer);
 }
 return offer;
};
const pane=$('#guest-panel'),booking=$('#planner');
if(booking){
 window.prepareCharter=async()=>{
  if(location.hash.startsWith('#invite=')){
   const token=location.hash.slice(8);
   try{
    const info=await call('form',{token});
    window.SvensonInvite=Object.freeze({...info,complete:async()=>{try{return (await call('complete',{token})).ok===true}catch{return false}}});
   }catch{}
   return;
  }
  if(!session()||new URLSearchParams(location.search).has('invite'))return;
  inventory=await call('inventory');
  const requestId=crypto.randomUUID();
  window.SvensonBridge=Object.freeze({read:()=>inventory,write:()=>false});
  window.submitCharter=async trip=>{
   const {total,due}=window.Svenson.quote(trip);
   try{return await call('reserve',{trip,total,due,requestId})}
   catch(e){if(e.inventory)inventory=e.inventory;return {ok:false,error:e.message}}
  };
 };
}
if(!pane)return;
const panel=$('#guest-panel'),picture=$('#guest-photo');
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
const tripName={salmon:'Salmon',halibut:'Halibut',combo:'Salmon & halibut'};
const staff='<a class="ga-staff" href="/dashboard/">Crew member? Staff sign-in →</a>';
const dateText=date=>new Date(date+'T12:00:00Z').toLocaleDateString('en-US',{weekday:'short',month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
function login(join=false,error=''){
 picture.hidden=false;
 panel.parentElement.classList.remove('ga-expanded');
 panel.innerHTML=`<div class="ga-label">Angler account</div><h1>${join?'Create an account':'Welcome back'}</h1>
 <p>${join?'Use a made-up username and a unique test password. Your preview account expires after 30 days of inactivity.':'Log in to see your sample trips, boat assignments and outstanding angler forms.'}</p>
 <form id="ga-form" action="/account/" method="post">
 <label for="ga-user">Username</label><input id="ga-user" autocomplete="username" minlength="4" maxlength="30" spellcheck="false" autocapitalize="none" required pattern="[A-Za-z][A-Za-z0-9_\\-]{3,29}" title="4–30 letters, numbers, hyphens or underscores. Start with a letter.">
 ${join?'<small>4–30 characters, starting with a letter. No email needed.</small>':''}
 <label for="ga-pw">Password</label><div class="ga-pw"><input id="ga-pw" autocomplete="${join?'new':'current'}-password" type="password" maxlength="128" required minlength="12"><button type="button" aria-label="Show password" aria-pressed="false">Show</button></div>
 ${join?'<small>At least 12 characters. Keep your test login handy.</small>':''}
 <p role="alert" class="ga-error"></p>
 <button class="ga-main" type="submit">${join?'Create account':'Log in'} <span aria-hidden="true">→</span></button></form>
 <p class="ga-alt">${join?'Already registered?':'First time here?'} <button type="button">${join?'Log in':'Create account'}</button></p>${staff}`;
 const pw=$('#ga-pw'),alert=$('.ga-error');
 alert.textContent=error;
 $('.ga-pw button').onclick=e=>{
  const show=pw.type==='password';
  pw.type=show?'text':'password';e.target.textContent=show?'Hide':'Show';
  e.target.setAttribute('aria-pressed',String(show));e.target.setAttribute('aria-label',e.target.textContent+' password');
 };
 $('.ga-alt button').onclick=()=>{login(!join);$('#ga-user').focus()};
 $('#ga-form').onsubmit=async e=>{
  e.preventDefault();
  const go=$('.ga-main'),user=$('#ga-user').value;
  if(go.disabled)return;
  go.disabled=true;alert.textContent='';
  try{
   try{sessionStorage.setItem(key,'');sessionStorage.removeItem(key)}catch{throw Error('Allow tab storage to log in.')}
   const data=await call(join?'register':'login',{username:user,password:pw.value});
   pw.value='';
   sessionStorage.setItem(key,JSON.stringify(data));update();await trips();
  }catch(err){alert.textContent=err.message;go.disabled=false}
 };
}
function trip(t){
 const title=t.hours===3?'Gilligan’s salmon tour':tripName[t.species];
 const n=t.boats.reduce((s,b)=>s+b.anglers,0);
 const days=t.otherDays?.length+1||1;
 const later=days>1?t.otherDays.map(({date,boats})=>`<div class="ga-boat">
  <strong>${dateText(date)}</strong>
  ${boats.map(b=>`<span>Boat ${b.boat} · ${b.anglers} anglers · ${b.status} · ${b.id}</span>`).join('')}
 </div>`).join(''):'';
 const rows=t.boats.map(b=>`<div class="ga-boat"><strong>Boat ${b.boat} · ${b.anglers} anglers</strong><span>${b.status} · ${b.id}</span>
 ${b.status==='Cancelled'?'':b.pending.length?b.pending.map(i=>`<div class="ga-invite"><span>Angler ${i} · Form pending</span><button type="button" data-id="${b.id}" data-index="${i-(b.offset??t.boats.slice(0,t.boats.indexOf(b)).reduce((s,x)=>s+x.anglers,0))-1}">Create invite link</button></div>`).join(''):'<span>Forms complete</span>'}</div>`).join('');
 return `<article class="ga-trip"><div><img src="/assets/${{salmon:'salmon-trip',halibut:'catch-halibut',combo:'combo-trip'}[t.species]}.webp" alt=""><div class="ga-label">${days>1?days+' fishing days · Starts ':''}${dateText(t.date)}</div>
 <h2>${title}</h2><p>${window.Svenson.time(t.start)} Alaska time · ${t.hours} hours${days>1?' per day':''} · ${n} anglers</p></div>
 <div>${days>1?`<p>Complete each angler’s form once for all ${days} days.</p><h3>${dateText(t.date)}</h3>`:''}${rows}
 ${days>7?`<details><summary>See all ${days-1} remaining fishing days</summary>${later}</details>`:later}
 <p>Sample total <b>${money(t.total)}</b> · Balance <b>${money(t.balance)}</b></p></div></article>`;
}
async function trips(){
 if(!session())return login();
 picture.hidden=true;panel.parentElement.classList.add('ga-expanded');
 panel.innerHTML='<p role="status">Loading your trips…</p>';
 try{
  const r=await call('trips');
  panel.innerHTML=`<div class="ga-top"><div><div class="ga-label">Angler account</div><h1>My trips</h1></div><button id="ga-out">Log out</button></div>
  <p>Preview only. No charter, license or payment has been issued. Trips booked while logged in appear here and in staff dispatch.</p>
  ${r.trips.length?r.trips.map(trip).join(''):'<div class="ga-empty"><h2>Your first trip starts here.</h2><p>Choose a fishing date, compare boat options and plan your time on the water.</p></div>'}
  <a class="ga-main" href="/book.html">Plan a charter <span aria-hidden="true">→</span></a> ${staff}`;
  $('#ga-out').onclick=async()=>{try{await call('logout')}finally{clear();login()}};
  for(const b of panel.querySelectorAll('[data-index]'))b.onclick=async()=>{
   b.disabled=true;
   try{
    const {token}=await call('invite',{id:b.dataset.id,index:Number(b.dataset.index)});
    const input=document.createElement('input');input.readOnly=true;input.setAttribute('aria-label','Guest form link');
    input.value=location.origin+'/book.html#invite='+token;
    const wrap=b.parentElement;wrap.append(input);
    const note=document.createElement('small');note.textContent='Valid once for seven days. This replaces any earlier link. No message was sent.';wrap.append(note);
    b.disabled=false;b.textContent='Copy invite link';
    b.onclick=async()=>{input.select();try{await navigator.clipboard.writeText(input.value);b.textContent='Copied'}catch{b.textContent='Select and copy'}};
   }catch(e){b.textContent=e.message;b.disabled=false}
  };
 }catch(e){
  if(!session())return login(false,e.message);
  panel.innerHTML='<h1>My trips</h1><p role="alert"></p><button class="ga-main">Try again</button><button id="ga-out">Log out</button>';
  panel.querySelector('[role=alert]').textContent=e.message;$('.ga-main').onclick=trips;$('#ga-out').onclick=()=>{clear();login()};
 }
}
trips();
window.addEventListener('pageshow',e=>{if(e.persisted)trips()});
window.addEventListener('pagehide',()=>{panel.replaceChildren()});
})();
