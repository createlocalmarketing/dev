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
 if(a&&!['form','complete','register','login','promotion','providers','identity'].includes(op))headers.Authorization='Bearer '+a.token;
 let r;
 try{r=await fetch(base+op,{method:'POST',credentials:'omit',headers,redirect:'error',referrerPolicy:'no-referrer',cache:'no-store',body:JSON.stringify(body),signal:AbortSignal.timeout(14000)})}
 catch{throw Error('Connection unavailable. Check My trips before trying again.')}
 const result=await r.json().catch(()=>({}));
 if(r.ok)return result;
 if(r.status===401&&op!=='login'&&op!=='promotion')clear();
 const m={400:'Check your details and try again.',401:op==='login'?'Check your email or username and password.':'Your session ended. Log in again.',409:op==='register'?'That email is already registered. Try signing in.':'The trip has changed. Refresh and try again.',410:'This invitation is no longer available.',429:'The preview limit was reached. Try again later.'};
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
const staff='<a class="ga-staff" href="/dashboard/?staff">Crew sign-in</a>';
const dateText=date=>new Date(date+'T12:00:00Z').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
const scripts=new Map();
function sdk(url){
 if(!scripts.has(url))scripts.set(url,new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.async=true;script.src=url;script.onload=resolve;
   script.onerror=()=>{scripts.delete(url);script.remove();reject(Error('Sign-in could not load.'))};
   document.head.append(script);
 }));
 return scripts.get(url);
}
function storage(){
 try{sessionStorage.setItem(key,'');sessionStorage.removeItem(key)}
 catch{throw Error('Allow tab storage to log in.')}
}
async function enter(data){
 sessionStorage.setItem(key,JSON.stringify(data));update();await trips();
}
async function social(form,join){
 const google=$('#ga-google'),apple=$('#ga-apple'),info=$('#ga-options');
 const alive=()=>form.isConnected&&!session();
 const providers=await call('providers').catch(()=>null);
 if(!alive())return;
 const unavailable=[];
 const ready=kind=>providers?.[kind]?.clientId;
 let busy=false;
 async function accept(body){
  if(!alive()||busy||form.querySelector('.ga-main').disabled)return;
  busy=true;
  form.querySelector('.ga-main').disabled=true;
  try{
   storage();
   const data=await call('identity',body);
   if(alive())await enter(data);
  }catch{if(alive())login(join,'Sign-in didn’t finish. Try again or use email.')}
 }
 async function googleButton(){
  if(!ready('google'))return unavailable.push('Google');
  const {clientId,nonce,state}=providers.google;
  try{
   await sdk('https://accounts.google.com/gsi/client');
   if(!alive())return;
   const api=window.google.accounts.id;
   api.initialize({client_id:clientId,nonce,auto_select:false,ux_mode:'popup',
    callback:res=>accept({provider:'google',idToken:res.credential,nonce,state})});
   const target=document.createElement('div');
   google.replaceChildren(target);
   api.renderButton(target,{type:'standard',theme:'outline',size:'large',text:'signin_with',shape:'rectangular',width:Math.min(400,google.clientWidth)});
  }catch{unavailable.push('Google')}
 }
 async function appleButton(){
  if(!ready('apple'))return unavailable.push('Apple');
  const {clientId,redirectURI,nonce,state}=providers.apple;
  try{
   await sdk('https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js');
   if(!alive())return;
   const api=window.AppleID.auth;
   api.init({clientId,redirectURI,nonce,state,usePopup:true});
   apple.disabled=false;
   apple.onclick=async()=>{
     if(busy||!alive())return;
     try{
      const {authorization}=await api.signIn();
      if(authorization?.state!==state||!authorization.code)throw Error();
      await accept({provider:'apple',code:authorization.code,nonce,state});
     }catch(e){if(alive()&&e?.error!=='popup_closed_by_user')login(join,'Apple sign-in didn’t finish. Please try again.')}
   };
  }catch{unavailable.push('Apple')}
 }
 await Promise.all([googleButton(),appleButton()]);
 if(!alive())return;
 info.textContent=unavailable.length===2?'Google and Apple sign-in are unavailable in this preview. Use email below.':
  unavailable.length?unavailable[0]+' sign-in is unavailable in this preview.':'';
 if(ready('google')||ready('apple')){
   setTimeout(()=>{if(alive()&&!busy)social(form,join)},270000);
 }
}
function login(join=false,error=''){
 picture.hidden=false;
 panel.parentElement.classList.remove('ga-expanded');
 panel.innerHTML=`<div class="ga-label">Angler account</div><h1>${join?'Create an account':'Sign in to My trips'}</h1>
 <p>${join?'Use a test email and a unique password. Preview accounts expire after 30 days of inactivity.':'Check your charter dates, boat assignments and outstanding angler forms.'}</p>
 <div class="ga-providers">
  <div id="ga-google"><button type="button" disabled aria-describedby="ga-options">
   <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.99.66-2.25 1.05-3.72 1.05-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.16a11.02 11.02 0 0 0 0 9.88Z"/><path fill="#EA4335" d="M12 5.37c1.62 0 3.07.56 4.21 1.65l3.15-3.15A10.54 10.54 0 0 0 12 1a11 11 0 0 0-9.84 6.06L5.84 9.9C6.71 7.3 9.14 5.37 12 5.37Z"/></svg>Sign in with Google</button></div>
  <button id="ga-apple" type="button" disabled aria-describedby="ga-options"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M17.46 12.78c-.04-3.05 2.5-4.52 2.61-4.59-1.43-2.08-3.64-2.36-4.43-2.39-1.88-.19-3.65 1.11-4.61 1.11-.97 0-2.44-1.08-4.02-1.05-2.06.03-3.96 1.2-5.02 3.04-2.14 3.71-.55 9.22 1.54 12.23 1.02 1.48 2.24 3.14 3.84 3.08 1.55-.06 2.14-.99 4.03-.99 1.87 0 2.4.99 4.05.96 1.68-.03 2.74-1.51 3.76-2.99 1.17-1.71 1.66-3.37 1.68-3.46-.04-.02-3.4-1.31-3.43-4.95ZM14.38 3.82C15.23 2.8 15.8 1.4 15.64 0c-1.21.05-2.68.81-3.55 1.84-.78.91-1.47 2.33-1.28 3.7 1.35.11 2.72-.69 3.57-1.72Z" transform="translate(1 .2) scale(.96)"/></svg>Sign in with Apple</button>
  <small id="ga-options" role="status"></small>
 </div>
 <div class="ga-separator">or use email</div>
 <form id="ga-form" action="/account/" method="post">
 <label for="ga-user">Email address</label><input id="ga-user" type="${join?'email':'text'}" inputmode="email" autocomplete="username" maxlength="254" spellcheck="false" autocapitalize="none" required placeholder="you@example.com">
 ${join?'':'<small>Have a preview username? It still works here.</small>'}
 <label for="ga-pw">Password</label><div class="ga-pw"><input id="ga-pw" autocomplete="${join?'new':'current'}-password" type="password" maxlength="128" required minlength="12"><button type="button" aria-label="Show password" aria-pressed="false">Show</button></div>
 ${join?'<small>Use at least 12 characters.</small>':''}
 <p role="alert" class="ga-error"></p>
 <button class="ga-main" type="submit">${join?'Create account':'Sign in with email'}</button></form>
 <p class="ga-alt">${join?'Already registered?':'First time here?'} <button type="button">${join?'Sign in':'Create account'}</button></p>${staff}`;
 const pw=$('#ga-pw'),alert=$('.ga-error'),form=$('#ga-form');
 alert.textContent=error;
 social(form,join);
 $('.ga-pw button').onclick=e=>{
  const show=pw.type==='password';
  pw.type=show?'text':'password';e.target.textContent=show?'Hide':'Show';
  e.target.setAttribute('aria-pressed',String(show));e.target.setAttribute('aria-label',e.target.textContent+' password');
 };
 $('.ga-alt button').onclick=()=>{login(!join);$('#ga-user').focus()};
 form.onsubmit=async e=>{
  e.preventDefault();
  const go=form.querySelector('.ga-main'),user=$('#ga-user').value.trim();
  if(go.disabled)return;
  go.disabled=true;alert.textContent='';
  try{
   storage();
   const field=join||user.includes('@')?'email':'username';
   const data=await call(join?'register':'login',{[field]:user,password:pw.value});
   pw.value='';
   if(form.isConnected)await enter(data);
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
