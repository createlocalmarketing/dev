'use strict';
/* Only a confirmed inbox receipt can be tracked. Keep the full key out of
   public preview URLs, headings, copied links and referrers. */
window.createReviewTracker = function({inbox,root,esc,icon,openPreview}) {
 const valid=id=>typeof id==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(id);
 const fragment=location.hash.match(/^#status=(.*)$/);
 const initial=fragment&&valid(fragment[1])?fragment[1]:null;
 if(fragment)history.replaceState(null,'',location.pathname+location.search);
 const steps=['Received','Review','Edits','Checks','Ready'];
 const stages={
  queued:['Awaiting owner review',0,'The project owner will review your request before edits begin. You don’t need to send it again.'],
  approval:['Awaiting approval',0,'The project owner needs to approve this request. No action is needed from you.'],
  approved:['Approved and queued',0,'The project owner has approved your request. Check here for progress on the edits.'],
  reviewing:['Review in progress',1,'Your feedback is being reviewed. The next update will cover the work or any questions.'],
  working:['Edits in progress',2,'The preview is being updated. You’ll see a link here after the changes pass checks.'],
  checking:['Checking the preview',3,'The changes are being checked. Return here to see the verified preview.'],
  ready:['Ready to review',4,'Open the updated preview to check the changes. You can comment again if you need adjustments.'],
  question:['Clarification needed',null,'Add a note with the missing details and include your request number.'],
  paused:['Work paused',null,'The request is saved. Check the update here before taking any action.']
 };
 const records=new Map(), panels=new Map();
 const date=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'});
 const timestamp=x=>Number.isSafeInteger(x)&&x>0&&x<8640000000000000;
 const when=x=>timestamp(x)?esc(date.format(x)):'';
 function preview(r){
  if(r.stage!=='ready'||typeof r.revision!=='string'||!/^[a-f0-9]{7,40}$/i.test(r.revision))return null;
  const path=r.route;
  if(typeof path!=='string'||!/^\/[a-z\d_./-]*(?:\?menu=[a-z\d_-]+(?:&group=[1-9]\d?)?)?(?:#[a-z\d_-]+)?$/i.test(path)||path.includes('..')||path.includes('//')||/^\/review(?:\.html|\/)/i.test(path))return null;
  const u=new URL('.'+path,root);
  if(u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return null;
  const route='/'+u.pathname.slice(root.pathname.length).replace(/index\.html$/i,'');
  if(!Object.prototype.hasOwnProperty.call(window.ReviewProject.routes,route))return null;
  u.pathname=root.pathname+route.slice(1)+'index.html';
  u.searchParams.set('rev',r.revision);return u.href
 }
 function info(key){
  if(!records.has(key))records.set(key,{data:null,checked:0,error:false,loading:false});
  return records.get(key)
 }
 function timeline(index){
  if(index===null)return '';
  return '<ol aria-label="Change progress" class="trackSteps">'+steps.map((label,i)=>
   '<li '+(index===4||i<index?'class="passed"':i===index?'aria-current="step"':'')+'><span>'+
   (index===4||i<index?icon('check'):'')+'</span>'+label+'</li>').join('')+'</ol>'
 }
 function paint(el,key){
  const {data:r,checked,error,loading}=info(key);
  const [title,index,next]=r?stages[r.stage]:[error?'Status unavailable':'Checking status…',null,''];
  if(el.matches('[data-track-label]')){
   el.textContent=title;el.classList.toggle('trackDone',r?.stage==='ready');return
  }
  const link=r&&preview(r);
  const summary=typeof r?.summary==='string'?r.summary.trim().slice(0,600):'';
  const overdue=timestamp(r?.eta)&&r.eta<Date.now();
  const lines=[];
  if(r?.stage==='approved'&&timestamp(r.nextCheck)){
   lines.push(r.nextCheck>Date.now()?['Next queue check',when(r.nextCheck)]:['Queue check','Awaiting an update'])
  }
  if(r&&r.stage!=='ready'){
   lines.push(['Estimated finish',timestamp(r.eta)?overdue?'Awaiting a new estimate':when(r.eta):'Not set yet'])
  }
  if(r?.stage==='ready'&&link)lines.push(['Preview version',esc(r.revision.slice(0,8))]);
  if(r)lines.push(['Last update',when(r.updated)]);
  const variant=error||r?.stage==='question'||r?.stage==='paused'?'hold':r?.stage==='ready'?'done':'active';
  const panel=el.querySelector('.trackBody');
  const html='<h3>'+esc(title)+'</h3>'+timeline(index)+
   (summary?'<p class="trackSummary">'+esc(summary)+'</p>':'')+
   (next&&summary!==next&&!(r.stage==='ready'&&!link)?'<p>'+esc(next)+'</p>':'')+
   (lines.length?'<dl>'+lines.map(([name,value])=>'<div><dt>'+name+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>':'')+
   (error?'<p class="trackAlert">'+(r?'Showing the last known status. ':'')+'Couldn’t refresh. Check your connection and try again.</p>':'');
  el.dataset.state=variant;
  if(panel.innerHTML!==html)panel.innerHTML=html;
  const btn=el.querySelector('.trackPreview');
  btn.hidden=!link;
  btn.onclick=()=>{if(link)openPreview(link)};
  const refresh=el.querySelector('.trackRefresh');
  refresh.setAttribute('aria-busy',String(loading));
  el.querySelector('.trackRefresh span').textContent=loading?'Checking…':'Refresh';
  el.querySelector('.trackDate').textContent=r?'Received '+date.format(r.received):'Request';
  el.querySelector('.trackNotice').textContent=checked&&!error?'Checked '+new Date(checked).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}):'Updates here'
 }
 function repaint(key){
  for(const [el,id] of panels){
   if(!el.isConnected){visible?.unobserve(el);panels.delete(el)}
   else if(id===key)paint(el,key)
  }
 }
 async function refresh(key,force=false){
  if(!valid(key))return;
  const s=info(key);
  if(s.loading||(!force&&Date.now()-s.checked<(s.data?.stage==='ready'?300000:30000)))return;
  s.loading=true;repaint(key);
  const c=new AbortController(),timer=setTimeout(()=>c.abort(),12000);
  try{
   const response=await fetch(inbox+'/v1/status',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({id:key}),credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',redirect:'error',signal:c.signal});
   if(!response.ok)throw Error();
   const r=await response.json();
   if(r.id!==key||typeof r.stage!=='string'||!Object.prototype.hasOwnProperty.call(stages,r.stage)||!timestamp(r.received)||!timestamp(r.updated))throw Error();
   s.data=r;s.error=false
  }catch{s.error=true}
  finally{clearTimeout(timer);s.checked=Date.now();s.loading=false;repaint(key)}
 }
 function mount(el,key){
  if(!valid(key)){el.textContent='Receipt unavailable';return}
  panels.set(el,key);
  if(!el.matches('[data-track-label]')){
   el.classList.add('trackCard');
   el.innerHTML='<div class="trackTop"><span class="trackDate"></span><span>#'+esc(key.slice(0,8))+'</span></div>'+
    '<div class="trackBody" aria-live="polite"></div><button class="primary wide trackPreview" hidden>'+icon('eye')+'View updated preview</button>'+
    '<div class="trackBottom"><span class="trackNotice"></span><button class="plain trackRefresh">'+icon('reload')+'<span>Refresh</span></button></div>';
   el.querySelector('.trackRefresh').onclick=()=>refresh(key,true)
  }
  paint(el,key);
  if(!el.matches('[data-track-label]'))refresh(key)
 }
 function update(){
  if(document.hidden)return;
  const seen=new Set();
  for(const [el,key] of panels){
   if(!el.isConnected){visible?.unobserve(el);panels.delete(el)}
   else if(el.getClientRects().length&&!seen.has(key)){
    seen.add(key);refresh(key)
   }
  }
 }
 function trackLabel(el,key){
  mount(el,key);
  if(visible)visible.observe(el);else refresh(key)
 }
 const visible=typeof IntersectionObserver==='function'?new IntersectionObserver(items=>{
  for(const e of items)if(e.isIntersecting)refresh(panels.get(e.target))
 }):null;
 function clean(){
  for(const el of panels.keys())if(!el.isConnected){visible?.unobserve(el);panels.delete(el)}
 }
 setInterval(()=>{clean();update()},15000);
 document.addEventListener('visibilitychange',update);
 window.addEventListener('online',update);
 return {initial,mount,trackLabel,clean,valid}
};
