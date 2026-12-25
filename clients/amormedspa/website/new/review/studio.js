/* Create Local Marketing · Site Review · an opt-in companion for same-origin client previews. */
(()=>{
'use strict';
const $=id=>document.getElementById(id), $$=s=>Array.from(document.querySelectorAll(s));
const project=window.ReviewProject, routes=project.routes, root=new URL('./',location.href), frame=$('frame'), panel=$('panel'), layer=$('layer');
const icons={
 browse:'M4 3l16 9-8 1-4 7Z',comment:'M20.5 14.5a4 4 0 0 1-4 4H10L5 22v-4a4 4 0 0 1-3-4V7a4 4 0 0 1 4-4h10.5a4 4 0 0 1 4 4z M7 9h9M7 13h6',
 circle:'M12 3a9 9 0 1 1-.1 0',photo:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 5-6 4 5M8 7a1 1 0 1 0 .1 0',
 seo:'M11 3a8 8 0 1 1-.1 0M17 17l5 5M7 13v-2M11 13V7M15 13V9',
 link:'M9 14l6-5M9 8l4-4a5 5 0 0 1 7 7l-4 4M15 16l-4 4a5 5 0 0 1-7-7l4-4',
 share:'M4 12v7q0 2 2 2h12q2 0 2-2v-7M12 15V3M7 8l5-5 5 5',
 back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',
 reload:'M20 10a8 8 0 1 0 0 5M20 4v6h-6',
 globe:'M12 2a10 10 0 1 1-.1 0 M2 12h20M12 2q-8 10 0 20M12 2q8 10 0 20',
 desktop:'M4 3h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V5q0-2 2-2ZM12 17v4M7 21h10',
 phone:'M8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 2-2ZM11 19h2',
 tablet:'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM11 19h2',
 panel:'M4 3h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2V5q0-2 2-2ZM15 3v18',
 help:'M12 2a10 10 0 1 1-.1 0M9 9a3 3 0 1 1 4 3q-1 .4-1 2M12 17h.01',
 x:'M6 6l12 12M18 6 6 18',lock:'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2ZM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
 mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4M9 22h6',
 check:'M4 12l5 5L20 6',copy:'M9 8h12v13H9z M5 16H3V3h11v2',
 download:'M4 15v5h16v-5M12 3v12M7 10l5 5 5-5',plus:'M5 12h14M12 5v14',
 trash:'M3 6h18M9 5V3h6v2M6 6l1 15h10l1-15M10 10v7M14 10v7',
 eye:'M2 12Q12-4 22 12 12 28 2 12ZM12 9a3 3 0 1 1-.1 0',
 edit:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4',stop:'M5 5H19V19H5z'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" class="icon"><path d="'+icons[k]+'"/></svg>';
$$('i[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const btn=(id,title,k,cls='')=>'<button id="'+id+'" class="'+cls+'">'+(k?icon(k):'')+esc(title)+'</button>';
const params=new URLSearchParams(location.search);
const media=matchMedia('(max-width:800px)');
let device=['desktop','phone','tablet'].includes(params.get('view'))?params.get('view'):(media.matches?'phone':'desktop');
const hints={comment:'Click anything to leave feedback.',circle:'Drag around an area, then add a note.',photo:'Select a photo or an empty photo slot.',seo:'Hover over a section to see its heading. Click to inspect.',browse:'Use the website normally. Choose Comment to add a note.'};
let mode=Object.prototype.hasOwnProperty.call(hints,params.get('mode'))?params.get('mode'):'comment';
let doc,current='/',seo,scale=1,back=[],pending=null,drag=null,timer,session=null,editing=null,editEl=null,filter='All',notes=[],db,busy=false,painting=false,lastHover;
const pendingShots=new WeakMap();
const savedImages=new Map(),subjects=new Map(),dashboardPhotos=new Set();
$('client').textContent=project.name;document.title=project.name+' · Site Review | Create Local Marketing';
let spot='',activeSpot=null,storageFailed=false;
const inventory=fetch(new URL('src/media-index.json',root)).then(r=>r.ok?r.json():[]).then(rows=>Array.isArray(rows)?rows:[]).catch(()=>[]);
let indexBySource=new Map();
inventory.then(rows=>{
 for(const entry of rows){
  if(entry.type==='Photo')dashboardPhotos.add(entry.id);
  subjects.set(entry.id,entry.subject);if(!entry.src)continue;
  indexBySource.set(entry.src,entry.id);
  if(entry.area==='Shared')indexBySource.set(new URL(entry.href,root).searchParams.get('media'),entry.id)
 }
});
function slotOf(el){
 const src=(savedImages.get(el)?.src||el.getAttribute('src')||'').replace(/^([.]+\/)+/,'').split('?')[0];
 if(el.closest('.brand'))return indexBySource.get('header-logo')||'';
 if(el.closest('.ft-logo'))return indexBySource.get('footer-logo')||'';
 return el.getAttribute('data-shot')||indexBySource.get(src)||''
}
function spotLink(id,kind='photo'){
 const u=new URL(location.href);u.search='';u.hash='';
 u.searchParams.set('spot',id);u.searchParams.set('mode',kind);return u.href
}

function say(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,4400)}
function popup(title,html,big=false){$('boxTitle').textContent=title;$('boxBody').innerHTML=html;$('box').classList.toggle('large',big);$('box').showModal()}
$('closeBox').onclick=()=>$('box').close();
$('box').onclose=()=>{$('boxBody').innerHTML=''};
$('box').onclick=e=>{if(!sending&&e.target===$('box')){const b=$('box').getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('box').close()}};
const page=()=>routes[current]||{route:current,name:doc?.title?.split('|')[0].trim()||'Preview',primary:'',related:[]};
function srcFor(r){const u=new URL('.'+r,root);if(!u.href.startsWith(root.href))throw Error('Invalid preview');return u.href}
const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
const stamp=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
const compact=s=>String(s||'').trim().replace(/\s+/g,' ').slice(0,135);
function openDB(){
 return new Promise(resolve=>{
  try{
   const req=indexedDB.open('cl-review:'+root.pathname,1);
   req.onupgradeneeded=()=>req.result.createObjectStore('items',{keyPath:'number'});
   req.onerror=req.onblocked=()=>resolve(false);
   req.onsuccess=()=>{db=req.result;const r=db.transaction('items').objectStore('items').getAll();r.onsuccess=()=>{notes=r.result;resolve(true)};r.onerror=()=>resolve(false)};
  }catch(e){resolve(false)}
 })
}
// Include notes saved through another review tab on the same browser.
function refreshNotes(){
 return new Promise(resolve=>{
  if(!db)return resolve();
  try{
   const req=db.transaction('items').objectStore('items').getAll();
   req.onerror=()=>resolve();
   req.onsuccess=()=>{notes=req.result;resolve()}
  }catch{resolve()}
 })
}
window.addEventListener('focus',async()=>{
 if(!db||!doc||editing||session||busy||mode==='seo'||$('box').open)return;
 const prev=notes;await refreshNotes();
 if(editing||session||busy||mode==='seo'||$('box').open)return;
 if(prev.length!==notes.length||notes.some((n,i)=>n.modified!==prev[i]?.modified)){reapply();render()}
});
function persist(n,remove=false){
 n.modified=Date.now();
 const fail=()=>{storageFailed=true;showDelivery()};
 try{if(!db)return fail();let tx=db.transaction('items','readwrite');tx.onerror=tx.onabort=fail;
 const s=tx.objectStore('items');if(remove)s.delete(n.number);else s.put(n);
 }catch(e){fail()}
}
function save(n){
 delete n.receipt;
 if(!n.number)n.number=Math.max(0,...notes.map(x=>x.number))+1;
 notes=notes.filter(x=>x.number!==n.number).concat([n]).sort((a,b)=>a.number-b.number);
 persist(n);pins();
}
function blocked(){if(busy||session){say('Finish your recording or photo first.');return true}if(editing){say('Save or cancel your note first.');return true}return false}
function copy(text,feedback){navigator.clipboard?.writeText?navigator.clipboard.writeText(text).then(()=>say(feedback)).catch(()=>showCopy(text)):showCopy(text)}
function showCopy(t){if($('box').open)$('box').close();popup('Copy text','<textarea class="input" id="copyText" readonly>'+esc(t)+'</textarea>');$('copyText').select()}
function download(data,name,type='text/html;charset=utf-8'){
 const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type}));
 const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),90000)
}
function fold(y){$('workspace').classList.toggle('fold',y);$('collapse').setAttribute('aria-expanded',String(!y));requestAnimationFrame(layout)}
$('closeRail').onclick=()=>fold(true);
$('collapse').onclick=()=>fold(!$('workspace').classList.contains('fold'));
$('mobilePanel').onclick=()=>fold(false);
function layout(){
 const W=$('view').clientWidth,H=$('view').clientHeight;
 if(!W||!H)return;
 const w=device==='phone'?390:device==='tablet'?800:Math.max(1320,W);
 scale=Math.min(1,W/w);
 const h=Math.round(H/scale),x=Math.max(0,(W-w*scale)/2);
 frame.style.cssText='left:'+x+'px;width:'+w+'px;height:'+h+'px;transform:scale('+scale+')';
 layer.style.cssText='left:'+x+'px;width:'+w*scale+'px;height:'+H+'px;margin:0';
 $('dimension').textContent=w+' × '+h+'   ·   '+Math.round(scale*100)+'%';
 $$('[data-device]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.device===device));
 hide();pins()
}
new ResizeObserver(layout).observe($('view'));
$$('[data-device]').forEach(e=>e.onclick=()=>{device=e.dataset.device;layout();setURL()});
function setURL(){
 const u=new URL(location.href);u.search='';u.hash='';
 if(spot)u.searchParams.set('spot',spot);else if(current!=='/')u.searchParams.set('page',current);
 if(mode!=='comment')u.searchParams.set('mode',mode);
 if(device!=='desktop')u.searchParams.set('view',device);
 history.replaceState(null,'',u)
}
$('copyLink').onclick=()=>copy(location.href,'Review link copied. Your notes stay private.');
function goto(route,focus=null){
 if(blocked())return;pending=focus;
 if(route===current&&doc&&focus){focusMark(focus);pending=null;return}
 if(media.matches)fold(mode!=='seo');$('loading').hidden=false;frame.src=srcFor(route)
}
$('back').onclick=()=>{if(blocked())return;const prev=back.pop();if(prev){current=prev;goto(prev)}};
$('reload').onclick=()=>{if(!blocked())goto(current)};
$('where').onclick=()=>{
 if(blocked())return;
 popup('Choose a page','<input id="search" type="search" aria-label="Search pages" placeholder="Search treatments, providers or keywords…" autocomplete="off"><div id="results"></div>');
 const filterPages=()=>{
 const q=$('search').value.trim().toLowerCase();
 const items=Object.values(routes).filter(r=>[r.name,r.route,r.primary,...r.related].join(' ').toLowerCase().includes(q));
 $('results').innerHTML=items.map(r=>'<button data-route="'+esc(r.route)+'">'+esc(r.name)+'<small>'+esc(r.route)+'</small></button>').join('')||'<p>No matching pages.</p>';
 $$('[data-route]').forEach(e=>e.onclick=()=>{$('box').close();goto(e.dataset.route)})
 };
 $('search').oninput=filterPages;filterPages();$('search').focus()
};
$('help').onclick=()=>{
 popup('Review the website','<ol class="boxHelp"><li><b>Record walkthrough</b> captures this review tab and your voice for up to 3 minutes. Choose this tab in Chrome and allow your microphone. Hover over a menu or click a link. Circle an area to emphasize it.</li><li><b>Comment</b> pins one note to an item. <b>Photos</b> lets you compare up to three approved images. <b>SEO</b> shows the page structure.</li><li>Choose <b>Done</b> to review your draft and <b>Yes, send</b> to deliver the attachments to Create Local Marketing. Wait for the receipt. Watch the request status here. After owner approval, ChatGPT checks the queue automatically. Choose View updated preview when it’s ready.</li></ol><p class="small">Keep patient information and private content out of recordings. Removing a note here only removes its local copy.</p>'+(notes.length?btn('backup','Save a backup','download','plain'):''));
 if($('backup'))$('backup').onclick=backup
};
function change(tool){
 if(session?.points)return walkMode(tool);
 if(blocked())return;
 mode=tool;hide();drag=null;$('drag').style.display='none';render();
 fold(media.matches&&tool!=='seo');setURL()
}
$$('[data-tool]').forEach(b=>b.onclick=()=>change(b.dataset.tool));
function hide(){lastHover=null;$('highlight').style.display='none';$('tip').style.display='none'}
const imgSel='img,.photo-gap,[data-shot]:not(.video-gap),.brand,.ft-logo';
function pick(el){
 if(!el||el.nodeType!==1)return null;
 const photo=el.closest(imgSel);
 if(mode==='photo')return photo;
 if(photo||mode==='seo')return photo||el;
 return el.closest('button,summary,h1,h2,h3,h4,h5,h6,p,li,blockquote,.card-action,.cr-cta,small,a,input,label,textarea,select')||el.closest('svg')||el
}
function label(el){
 const text=el.getAttribute('aria-label')||el.getAttribute('alt')||el.innerText||el.textContent;
 return compact(text)||compact(el.closest('section,article')?.querySelector('h2,h3')?.textContent)||page().name
}
function selector(el){
 const bits=[];
 for(let e=el;e&&e!==doc.body&&e!==doc.documentElement;e=e.parentElement){
  if(e.id&&doc.getElementById(e.id)===e){bits.unshift('#'+CSS.escape(e.id));break}
  const tag=e.localName;
  const near=Array.from(e.parentElement.children).filter(o=>o.localName===tag);
  bits.unshift(tag+(near.length>1?':nth-of-type('+(near.indexOf(e)+1)+')':''));
 }
 return bits.join(' > ')||'body'
}
function locate(n){try{return current===n.route?doc?.querySelector(n.selector):null}catch{return null}}
function jump(el){
 if(!el)return;
 const s=el.closest('.slide'),m=el.closest('.mega'),p=el.closest('.profile'),tab=el.closest('.choices');
 if(tab?.hidden)doc.getElementById('tab-'+tab.id)?.click();
 if(s?.hidden)doc.querySelector('[aria-controls="'+CSS.escape(s.id)+'"][data-dot]')?.click();
 if(m?.hidden)doc.querySelector('[aria-controls="'+CSS.escape(m.id)+'"][data-panel]')?.click();
 if(p?.hidden){const i=Array.from(doc.querySelectorAll('.profile')).indexOf(p);doc.querySelector('[data-person="'+i+'"]')?.click()}
 for(let e=el;e;e=e.parentElement)if(e.localName==='details')e.open=true;
 el.scrollIntoView({block:'center',behavior:'instant'});
 if(media.matches)fold(true);pins()
}
function focusMark(n){const el=locate(n);if(!el){say('The page layout has changed. See the saved image.');return}
 jump(el);setTimeout(()=>{highlight(el);pins();setTimeout(hide,2300)},180)}
function highlight(el){
 const r=el.getBoundingClientRect();
 Object.assign($('highlight').style,{display:'block',left:scale*r.left+'px',top:scale*r.top+'px',width:r.width*scale+'px',height:r.height*scale+'px'})
}
function hover(e){
 if(session?.points)walkHover(e);
 if(!doc||mode==='browse'||drag||editing||mode==='circle')return;
 const el=pick(e.target);if(!el||el===doc.body||el===doc.documentElement){hide();return}
 if(el!==lastHover){
  lastHover=el;highlight(el);
  const txt=seo?seo.hover(el):el.matches(imgSel)?'Photo · '+label(el):(/H[1-6]/.test(el.tagName)?el.tagName+' · ':'')+label(el);
  $('tip').textContent=txt.slice(0,98);$('tip').style.display=txt?'block':'none'
 }
 const t=$('tip');
 t.style.left=clamp(e.clientX*scale+12,0,layer.clientWidth-t.offsetWidth-4)+'px';
 t.style.top=clamp(e.clientY*scale+18,0,layer.clientHeight-t.offsetHeight-5)+'px'
}
function pins(){
 if(painting)return;painting=true;requestAnimationFrame(()=>{
 painting=false;const host=$('pins');host.replaceChildren();if(!doc||mode==='browse'||mode==='seo')return;
 const shown=notes.filter(n=>n.route===current&&n.status==='Open'&&n.number!==editing?.number);
 if(session?.points)shown.push(...session.points);
 if(editing)shown.push(editing);
 for(const n of shown){if(!n.rel)continue;
  const el=locate(n);if(!el)continue;
  const r=el.getBoundingClientRect();
  if(!r.width||!r.height||doc.defaultView.getComputedStyle(el).visibility==='hidden'||el.closest('[hidden]'))continue;
  const x=(r.left+r.width*n.rel.x)*scale,y=(r.top+r.height*n.rel.y)*scale;
  if(x<0||y<0||x>layer.clientWidth||y>layer.clientHeight)continue;
  let dx=n.rel.w*r.width*scale,dy=n.rel.h*r.height*scale;
  if(dx&&dy){
   const c=document.createElement('span');c.className='ring';c.style.cssText='left:'+(x-dx/2)+'px;top:'+(y-dy/2)+'px;width:'+dx+'px;height:'+dy+'px';host.appendChild(c)
  }
  const b=document.createElement('button');b.className='pin'+(n===editing?' active':'');b.textContent=n.number||'＋';b.style.left=clamp(x+dx*.34,16,layer.clientWidth-16)+'px';b.style.top=Math.max(32,y-dy*.32)+'px';
  b.setAttribute('aria-label','Feedback '+(n.number||'draft'));b.onclick=()=>{if(n===editing||session){fold(false);return}openEdit(n)};host.appendChild(b)
 }
 })
}
function mark(el,x,y,w=0,h=0){
 if(!el)el=doc.body;
 const rect=el.getBoundingClientRect(),win=doc.defaultView,st=win.getComputedStyle(el);
 const W=win.innerWidth,H=win.innerHeight;
 const copy=label(el),t=selector(el);
 const n={created:new Date().toISOString(),route:current,revision:project.revision,mode:mode,page:page().name,url:srcFor(current),label:copy,selector:t,style:st.fontSize+' '+st.fontFamily+' · '+st.color+' · background '+st.backgroundColor,scope:'This element',status:'Open',text:'',width:W,height:H,mark:{x:x/W,y:y/H,w:w/W,h:h/H},rel:{x:(x-rect.left)/(rect.width||1),y:(y-rect.top)/(rect.height||1),w:w/(rect.width||1),h:h/(rect.height||1)},slotId:slotOf(el),slot:el.getAttribute('data-shot')||savedImages.get(el)?.src||el.getAttribute('src')||'',isPhoto:el.matches(imgSel),photos:[],choice:-1};
 if(n.slotId&&n.isPhoto)n.reviewLink=spotLink(n.slotId);
 hide();
 if(session?.points)return walkMark(n,el);
 editing=n;editEl=el;render();fold(false);pins();pendingShots.set(n,capture(n,el));if(n.isPhoto)loadOptions(n);
 if(!n.isPhoto&&!media.matches)$('noteText').focus({preventScroll:true})
}
async function capture(n,el){
 let img=null;try{img=await window.captureElementView(frame,el)}catch{}
 if(img)n.image=img;
 if(editing===n)showAttachment(n);
 if(n.number&&notes.includes(n))persist(n)
}
function attach(){
 const win=doc.defaultView;
 const style=doc.createElement('style');style.dataset.reviewUi='';
 style.textContent='[data-replacement]::before,[data-replacement]::after,[data-replacement]>*{visibility:hidden!important}html[data-cltool="circle"] body, html[data-cltool="circle"] body *{touch-action:none!important;user-select:none!important;cursor:crosshair!important}html[data-cltool="comment"] body *{cursor:crosshair!important}html[data-cltool="photo"] :is(img,[data-shot]){cursor:copy!important}';
 doc.head.appendChild(style);
 doc.addEventListener('pointermove',e=>{
  if(drag){
   const x=e.clientX,y=e.clientY;
   Object.assign($('drag').style,{display:'block',left:Math.min(x,drag.x)*scale+'px',top:Math.min(y,drag.y)*scale+'px',width:Math.abs(x-drag.x)*scale+'px',height:Math.abs(y-drag.y)*scale+'px'})
  }else hover(e)
 },true);
 doc.addEventListener('pointerdown',e=>{
  if(mode!=='circle'||e.button!==0||editing)return;
  drag={x:e.clientX,y:e.clientY};e.preventDefault();e.target.setPointerCapture?.(e.pointerId)
 },true);
 doc.addEventListener('pointerup',e=>{
  if(!drag)return;
  const x=(e.clientX+drag.x)/2,y=(e.clientY+drag.y)/2,w=Math.abs(e.clientX-drag.x),h=Math.abs(e.clientY-drag.y);
  drag=null;$('drag').style.display='none';if(w<8||h<8)return say('Drag across the area to draw a circle.');
  mark(pick(doc.elementFromPoint(x,y)),x,y,w,h)
 },true);
 doc.addEventListener('pointercancel',()=>{drag=null;$('drag').style.display='none'},true);
 win.addEventListener('click',e=>{
  if(!e.isTrusted)return;
  const a=e.target.closest('a[href]');
  if(session?.points&&mode!=='circle')return walkClick(e,a);
  if(mode==='browse'){
   if(a?.href?.startsWith(root.href+'review.html')){e.preventDefault();e.stopImmediatePropagation()}
   return
  }
  e.preventDefault();e.stopImmediatePropagation();
  if(mode==='circle')return;
  const el=pick(e.target);
  if(readySEO()){const s=seo.hover(el);if(s){fold(false);panel.querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest'});say(s)}return}
  if(!el){say('Choose a photo or a numbered photo placeholder.');return}
  if(editing){fold(false);say('Save or cancel this note before selecting another.');return}
  mark(el,e.clientX,e.clientY);
 },true);
 doc.addEventListener('scroll',()=>{hide();pins();if(session?.points)walkScroll()},true);
 doc.documentElement.addEventListener('mouseleave',hide);
 doc.addEventListener('keydown',e=>{if(e.key==='Escape')cancelOrStop()});
 win.addEventListener('resize',pins);
 new win.MutationObserver(pins).observe(doc.body,{attributes:true,subtree:true,attributeFilter:['hidden','open']});
 doc.addEventListener('load',pins,true);
 if(session?.points)walkPage();
}
function readySEO(){return mode==='seo'&&seo}
function pauseSlides(){
 if(!doc||mode==='browse')return;
 for(const e of doc.querySelectorAll('.showcase [data-rotation],#rotate'))if(!e.classList.contains('paused'))e.click()
}
frame.addEventListener('load',()=>{
 if(!frame.contentDocument||!frame.contentDocument.body){$('loading').textContent='Open a preview page from the page picker.';$('loading').hidden=false;return}
 const u=new URL(frame.contentWindow.location.href);if(!u.href.startsWith(root.href))return;
 const route='/'+u.pathname.slice(root.pathname.length).replace(/index\.html$/,'');
 if(current!==route&&doc)back.push(current);current=route;doc=frame.contentDocument;
 const spotInfo=activeSpot;activeSpot=null;spot=spotInfo?.id||'';
 if(spotInfo){
  const target=doc.querySelector('[data-review-target]');
  const el=target?.querySelector('img')||target;
  if(!el)say('This placement has moved. Select the new spot or return to the photo list.');
  else if(!editing&&mode==='photo'&&el.matches(imgSel))requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(doc!==el.ownerDocument||editing||session||busy||mode!=='photo')return;
   const r=el.getBoundingClientRect();
   if(r.width&&r.height)mark(el,r.x+r.width/2,r.y+r.height/2)
  }))
 }
 $('back').disabled=!back.length;$('loading').hidden=true;$('pageTitle').textContent=page().name;$('where').title=page().name+' · Choose a page';
 attach();layout();pauseSlides();render();setURL();reapply();if(pending){const requested=pending;pending=null;if(requested.edit)openEdit(requested);else focusMark(requested)}
});

const art='<svg class="demo" viewBox="0 0 270 135" aria-hidden="true"><rect width="270" height="135" rx="14" fill="#e5efe6"/><defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1" fill="#b5cbb9"/></pattern></defs><rect width="270" height="135" rx="14" fill="url(#dots)"/><rect x="48" y="28" rx="9" width="164" height="92" fill="#d3e4d6"/><rect x="50" y="23" width="164" height="92" rx="9" fill="#fff" stroke="#b5cbb9"/><path d="M50 41h164" stroke="#d3e4d6"/><path d="M61 32h1m6 0h1m6 0h1" stroke="#b5cbb9" stroke-width="4" stroke-linecap="round"/><rect x="62" y="54" width="57" height="47" rx="5" fill="#b5cbb9"/><path d="M68 93l15-15 8 7 9-12 14 20" fill="#7db784"/><circle cx="80" cy="66" r="6" fill="#fff"/><path d="M133 59h54m-54 10h66" stroke="#b5cbb9" stroke-width="5" stroke-linecap="round"/><rect x="131" y="81" width="53" height="17" rx="4" fill="#39734a"/><rect x="125" y="76" width="65" height="27" rx="6" fill="none" stroke="#39734a" stroke-dasharray="4 2"/><path d="M168 90l26 10-11 3-4 11Z" fill="#333333" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M186 70V48a20 20 0 1 1 20 21Z" fill="#39734a" stroke="white" stroke-width="3"/><path d="M203 43l4-3v14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
function render(){
 seo?.destroy();seo=null;hide();
 $$('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tool===mode)));
 if(doc){doc.documentElement.dataset.cltool=mode;pauseSlides()}
 $('hint').innerHTML=icon(mode)+'<span>'+hints[mode]+'</span>';
 $('railTitle').textContent=editing?(editing.isPhoto?'Photo feedback':'Your note'):mode==='seo'?'SEO inspector':session?'Voice review':mode==='photo'?'Photo review':'Feedback';
 $('count').hidden=!!editing||!!session||mode==='seo';$('count').textContent=notes.length;
 panel.scrollTop=0;pins();showDelivery();
 if(editing)return editor(editing);
 if(session)return;
 if(mode==='seo'&&doc){panel.innerHTML='<div id="seoPanel"></div>';seo=ReviewSEO.mount(doc,$('seoPanel'),page(),jump);return}
 const title={comment:'What would you change?',circle:'Circle an area',photo:'Choose a photo',browse:'Explore the site'};
 const copy={comment:'Click any image, button, or text on the page. Your feedback will stay pinned to that spot.',circle:'Drag around the area you mean, then describe what should change.',photo:'Click an image or a photo placeholder. Drop in up to three choices and compare them on the page.',browse:'Follow the links as a visitor would. Switch to Comment to mark a change.'};
 const welcome='<div class="welcome">'+art+'<h2>'+title[mode]+'</h2><p>'+copy[mode]+'</p></div><div class="divider"></div>';
 const start='<div class="voice">'+btn('talk','Record walkthrough','desktop','primary wide')+'<p>Share this tab and allow your microphone. Point and talk for up to 3 minutes.</p>'+btn('audioOnly','Voice only','mic','plain wide')+'</div>';
 const shortcuts='<div class="shortcuts">'+[['circle','Circle an area'],['photo','Suggest a new photo'],['seo','Inspect page SEO']].filter(r=>r[0]!==mode).map(([k,t])=>'<button data-short="'+k+'"><i>'+icon(k)+'</i>'+t+'<i>'+icon('next')+'</i></button>').join('')+'</div>';
 const items=notes.slice().reverse().filter(n=>filter==='All'||(filter==='Sent'?n.receipt:!n.receipt));
 const tabs='<div class="tabs">'+['All','Drafts','Sent'].map(k=>'<button data-filter="'+k+'" aria-pressed="'+(filter===k)+'">'+k+'</button>').join('')+'</div>';
 const latest=latestReceipt();
 panel.innerHTML=(latest?'<section id="latestReview" aria-label="Latest request"></section>':'')+(notes.length?start+tabs+'<div id="notes">'+(items.map(tile).join('')||'<p class="pad">No notes in this view.</p>')+'</div>':(latest?'':welcome)+start+shortcuts);
 tracker.clean();
 if(latest)tracker.mount($('latestReview'),latest);
 $('talk').onclick=()=>begin(true,true);$('audioOnly').onclick=()=>begin(true);
 $$('[data-short]').forEach(b=>b.onclick=()=>change(b.dataset.short));$$('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render()});
 for(const n of items){
  $('focus'+n.number).onclick=()=>goto(n.route,n);
  $('edit'+n.number).onclick=()=>openEdit(n);
  if(n.receipt){
   tracker.trackLabel($('track'+n.number).querySelector('[data-track-label]'),n.receipt);
   $('track'+n.number).onclick=()=>receipt(n.receipt)
  }else if($('resolve'+n.number))$('resolve'+n.number).onclick=()=>{n.status='Open';persist(n);render()};
  $('del'+n.number).onclick=()=>{popup('Remove note '+n.number+'?','<div class="stack"><p>The note and its attached files will be removed from this browser.'+(n.receipt?' The sent request will remain in the private inbox. You may lose this status shortcut.':'')+'</p>'+btn('remove','Remove this note','trash','red')+'</div>');
  $('remove').onclick=()=>{persist(n,true);notes=notes.filter(o=>o!==n);$('box').close();reapply();render()}};
  if($('shot'+n.number))$('shot'+n.number).onclick=()=>showShot(n)
 }
}
function tile(n){
 const ph=n.photos[n.choice];
 const status=n.receipt?'<button class="plain trackLabel" id="track'+n.number+'" title="View request status"><span data-track-label></span>'+icon('next')+'</button>':n.status==='Resolved'?btn('resolve'+n.number,'Reopen','check','plain'):'';
 const title=n.video?'Walkthrough · '+n.page:n.label.slice(0,59);
 const change=n.receipt?'Create a revised draft':'Edit note';
 return '<div class="entry '+(!n.receipt&&n.status==='Resolved'?'done':'')+'"><header><span class="tag">#'+n.number+'</span><span class="title">'+esc(title)+'</span></header><button class="primaryText" title="Show on page" id="focus'+n.number+'">'+esc(n.text|| (n.video?'Show recorded target':n.audio?'Show note on page'+(n.offset!=null?' at '+stamp(n.offset):''):ph?'Use photo '+(n.choice+1):'Review photo choices'))+'</button><div class="small">'+esc(n.page)+' · '+esc(n.scope)+(n.receipt?' · Sent '+esc(n.receipt.slice(0,8)):' · Draft')+'</div>'+((n.audio||n.video)?player(n):'')+(ph?'<div class="row"><img alt="" style="width:56px;height:45px;object-fit:cover;border-radius:6px" src="'+ph.data+'"><span class="small">Photo '+(n.choice+1)+' selected</span></div>':'')+
 '<div class="row">'+status+'<div class="grow"></div>'+(n.image?'<button class="plain" title="View capture" aria-label="View capture" id="shot'+n.number+'">'+icon('eye')+'</button>':'')+'<button class="plain" aria-label="'+change+'" title="'+change+'" id="edit'+n.number+'">'+icon('edit')+'</button><button class="plain" title="Remove note" aria-label="Remove note" id="del'+n.number+'">'+icon('trash')+'</button></div></div>'
}
function openEdit(n){
 if(blocked())return;
 if(n.route!==current){pending={...n,edit:true};$('loading').hidden=false;frame.src=srcFor(n.route);return}
 editing={...n,photos:n.photos.map(f=>({...f}))};editEl=locate(n);
 if(n.receipt){editing.amends=n.number;editing.number=0;editing.status='Open';delete editing.receipt}
 jump(editEl);render();fold(false)
}
function shot(n){
 const m=n.mark;
 const dot=m?'<b style="left:'+(m.x*100)+'%;top:'+(m.y*100)+'%;width:'+(m.w?m.w*100+'%':'17px')+';height:'+(m.h?m.h*100+'%':'17px')+';background:'+(m.w?'transparent':'#39734a')+'"></b>':'';
 return '<div class="shot"><img src="'+n.image+'" alt="Captured view of the selected element">'+dot+'</div>'
}
function showShot(n){popup('Review capture',shot(n),true)}
function showAttachment(n){
 const a=$('attachment');if(!a)return;
 a.hidden=!n.image;if(n.image){a.innerHTML=shot(n);a.firstElementChild.style.maxWidth=(146*n.width/n.height)+'px';a.onclick=()=>showShot(n)}
}
function editor(n){
 panel.innerHTML='<div class="pad stack"><div class="selected"><div class="tag">'+(n.number?'#'+n.number:n.amends?'Revision':'New')+'</div><div class="title">'+esc(n.label)+'</div></div>'+
 (n.amends?'<p class="small">This creates a new draft. Your earlier submission stays in the inbox.</p>':'')+
 '<button id="attachment" title="Expand captured preview" hidden></button>'+
 (n.isPhoto?'<div id="photoEditor" class="stack"></div>':'')+
 '<label class="field">What should change?<textarea id="noteText" placeholder="Describe the change or record a voice note…" maxlength="5000">'+esc(n.text)+'</textarea></label><div id="audioEditor"></div>'+
 '<label class="field">Apply to<select id="scope">'+['This element','Similar elements','This page','Entire website'].map(s=>'<option '+(s===n.scope?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'+
 '<div class="row editActions">'+btn('discard','Cancel')+btn('saveNote',n.number?'Save changes':n.isPhoto?'Save feedback':'Save note','check','primary grow')+'</div><p class="small">For design feedback only. Leave out names, medical details and private images.</p></div>';
 $('noteText').oninput=e=>n.text=e.target.value;
 $('scope').onchange=e=>n.scope=e.target.value;
 $('discard').onclick=discard;
 $('saveNote').onclick=async()=>{
  if(session||busy)return say('Finish recording or processing photos first.');
  busy=true;await refreshNotes();busy=false;if(editing!==n)return;
  if(!n.photos.length&&!n.text.trim()&&!n.audio&&!n.video)return say('Add a comment, a voice note or a photo first.');
  if(n.choice>=0)n.photos[n.choice].filename=photoName(n,n.photos[n.choice]);
  if(n.choice>=0&&duplicate(n.photos[n.choice]))return say('This photo is already used. Choose another or save the options without selecting one.');
  n.text=n.text.trim();
  if(n.choice>=0)for(const v of notes)if(v.number!==n.number&&v.route===n.route&&v.selector===n.selector&&v.choice>=0){v.choice=-1;persist(v)}
  save(n);editing=null;editEl=null;filter='All';render();reapply();if(media.matches)fold(true);say('Saved to this review.')
 };
 showAttachment(n);if(n.isPhoto)photoEditor();audioEditor()
}
function discard(){
 if(busy)return say('Wait for the current file to finish.');
 if(session){session.handle?.cancel();clearInterval(session.timer);session=null}
 editing=null;editEl=null;reapply();render();if(media.matches)fold(true)
}
function cancelOrStop(){if(session)session.handle?.stop();else if(editing)discard();else hide()}
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('box').open)cancelOrStop()});
window.addEventListener('beforeunload',e=>{if((editing&&(editing.text||editing.photos.length||editing.audio))||session||busy){e.preventDefault();e.returnValue=''}});
function preview(el,p){
 if(!el||!p)return;
 if(!savedImages.has(el))savedImages.set(el,{src:el.getAttribute('src'),srcset:el.getAttribute('srcset'),alt:el.getAttribute('alt'),style:el.getAttribute('style'),class:el.getAttribute('class'),role:el.getAttribute('role')});
 if(el.matches('img')){el.removeAttribute('srcset');el.alt=p.alt;el.src=p.data;if(!el.closest('.comparison,.gallery,.before-after,.pair,.results,.portrait,.brand'))el.style.setProperty('object-fit','cover','important')}
 else{
  const r=el.getBoundingClientRect();
  el.style.setProperty('background','center/cover no-repeat url("'+p.data+'")','important');
  el.style.setProperty('color','transparent','important');el.style.setProperty('outline','none','important');
  el.dataset.replacement='1';if(r.height>0)el.style.minHeight=r.height+'px'
 }
}
function reapply(){
 for(const [el,atts] of savedImages){
  if(el.ownerDocument!==doc)continue;
  for(const [k,v]of Object.entries(atts))v===null?el.removeAttribute(k):el.setAttribute(k,v);
  delete el.dataset.replacement
 }
 savedImages.clear();
 for(const n of notes)if(n.choice>=0&&n.number!==editing?.number)preview(locate(n),n.photos[n.choice])
}
function duplicate(p){
 const matches=x=>x.hash===p.hash||ReviewPhotos.similar(x.phash,p.phash);
 const found=Object.entries(window.photoSignatures||{}).find(([k,[phash,hash]])=>matches({phash,hash}));
 if(found)return 'Possible duplicate of '+found[0].split('/').pop();
 const other=notes.find(n=>n.number!==editing.number&&n.number!==editing.amends&&n.choice>=0&&matches(n.photos[n.choice]));
 if(other)return 'Already selected in note '+other.number;
 return ''
}
function dashboardReview(id,chosen){
 if(!dashboardPhotos.has(id))return '';
 const url='https://dashboard.amormedspa.com/#photos/'+encodeURIComponent(id);
 const canDownload=chosen&&!chosen.duplicate&&chosen.data?.startsWith('data:image/webp;base64,');
 return '<div class="privateReview"><a target="_blank" rel="nofollow noopener noreferrer" href="'+url+'">'+icon('lock')+'Photo Approvals'+icon('next')+'</a>'+
 '<p class="small">Choose a photo for this spot in the dashboard. Your design notes stay here.</p>'+
 (canDownload?'<a id="selectedDownload" download>'+icon('download')+'Download selected for dashboard</a>':'')+'</div>'
}
function photoEditor(){
 const n=editing,chosen=n.photos[n.choice],dest=$('photoEditor');
 if(chosen){chosen.duplicate=duplicate(chosen);chosen.filename=photoName(n,chosen)}
 reapply();if(chosen)preview(editEl,chosen);
 dest.innerHTML=dashboardReview(n.slotId,chosen)+(n.slotId?'<button id="copySpot" class="soft wide">'+icon('link')+'Copy link · '+esc(n.slotId)+'</button>':'')+
 (n.photos.length?'<div class="candidates">'+n.photos.map((p,i)=>'<button data-pick="'+i+'" aria-pressed="'+(i===n.choice)+'"><img alt="Photo '+(i+1)+'" src="'+p.data+'">Option '+(i+1)+'</button>').join('')+'</div>':'')+
 (chosen?'<div class="row">'+btn('original','Original','eye')+btn('omit','Remove','trash','plain red')+'</div>'+
 '<div class="filename"><span id="proposalName">'+esc(chosen.filename)+'</span><br>'+chosen.width+' × '+chosen.height+' · '+Math.ceil(chosen.size/1024)+' KB</div>'+
 '<label class="field">Photo description (optional)<input type="text" id="alt" maxlength="240" value="'+esc(chosen.alt)+'" placeholder="Leave blank for the agency to write"></label>':n.photos.length?'<p class="fine">Original shown. Pick an option to preview it here.</p>':'')+
 (chosen?.duplicate?'<div class="warn">'+esc(chosen.duplicate)+'. Check the existing placement or choose another image.</div>':'')+
 (chosen&&editEl&&chosen.width<editEl.getBoundingClientRect().width?'<div class="warn">Smaller than this photo frame. A larger original would look sharper.</div>':'')+
 (n.photos.length<3?'<label class="drop" id="drop">'+icon('photo')+'<b>'+(n.photos.length?'Add another option':'Drop photos here or choose files')+'</b><span class="small">Up to 3 approved JPG, PNG or WebP files</span><input aria-label="Add replacement photos" type="file" multiple accept="image/jpeg,image/webp,image/png" id="files"></label>':'')+
 '<span class="small" id="working">Proposals stay here until you send. Only use photos approved for the website.</span>';
 const localCopy=$('selectedDownload');
 if(localCopy){localCopy.href=chosen.data;localCopy.download=chosen.filename}
 if($('copySpot'))$('copySpot').onclick=()=>copy(spotLink(n.slotId),'Link copied. It opens this photo slot without your local edits.');
 $$('[data-pick]').forEach(b=>b.onclick=()=>{if(busy)return;n.choice=+b.dataset.pick;photoEditor()});
 if(chosen){
  $('original').onclick=()=>{if(busy)return;n.choice=-1;photoEditor()};
  $('omit').onclick=()=>{if(busy)return;n.photos.splice(n.choice,1);n.choice=-1;photoEditor()};
  $('alt').oninput=e=>{chosen.alt=e.target.value;chosen.filename=photoName(n,chosen);$('proposalName').textContent=chosen.filename;if(localCopy)localCopy.download=chosen.filename;if(editEl?.matches('img'))editEl.alt=chosen.alt}
 }
 if($('files')){
  $('files').onchange=e=>addPhotos(e.target.files);
  const d=$('drop');d.ondragover=e=>{e.preventDefault();d.classList.add('over')};d.ondragleave=()=>d.classList.remove('over');
  d.ondrop=e=>{e.preventDefault();d.classList.remove('over');addPhotos(e.dataTransfer.files)}
 }
}
async function loadOptions(n){
 // Suggestions come solely from the agency's curated list. Never upload local proposals.
 const set=window.ReviewChoices?.[n.slotId];
 if(!Array.isArray(set)||!set.length||busy||n.photos.length)return;
 busy=true;$('working').textContent='Preparing photo options…';
 try{
  for(const option of set.slice(0,3)){
   if(!/^[a-z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(option.file))continue;
   const res=await fetch(new URL('review/choices/'+option.file,root));
   if(res.ok&&editing===n)await prepare(n,await res.blob(),option.alt||'')
  }
  if(!n.photos.length)throw Error();
  n.choice=-1
 }catch(e){say('Some photo options were unavailable. You can still add your own.')}
 finally{busy=false;if(editing===n)photoEditor()}
}
function photoName(n,p){
 const topic=ReviewPhotos.slug(page().primary||n.page).slice(0,43);
 const subject=ReviewPhotos.slug(p.alt.trim()||subjects.get(n.slotId)||n.label.replace(/^Photo needed for /i,'').replace(/ · AM-\d+$/,'')).slice(0,46);
 const core=subject.startsWith(topic)?subject:topic.startsWith(subject)?topic:topic+'-'+subject;
 const place=project.photoLocation||'';
 const suffix=place&&!core.includes(place.replace(/-ut$/,''))?'-'+place:'';
 return ReviewPhotos.slug(core+suffix)+'-'+p.hash.slice(0,9)+'.webp'
}
async function prepare(n,f,alt=''){
 const p=await ReviewPhotos.process(f,'photo');
 if(n.photos.some(q=>q.hash===p.hash||ReviewPhotos.similar(q.phash,p.phash))){say('That option already appears here.');return}
 p.alt=String(alt);p.filename=photoName(n,p);p.duplicate=duplicate(p);
 n.photos.push(p);n.choice=n.photos.length-1
}
async function addPhotos(files){
 if(!editing?.isPhoto||busy||!files.length)return;
 const n=editing;busy=true;
 try{
  if(files.length+n.photos.length>3)say('Up to three photos per slot. Additional files were skipped.');
  for(const f of Array.from(files).slice(0,3-n.photos.length)){
   $('working').textContent='Preparing WebP and comparing with site photos…';
   await prepare(n,f)
  }
 }catch(err){say(err.message)}
 finally{busy=false;photoEditor()}
}

function player(n){if(n.video)return '<video class="walkPlayer" playsinline controls preload="metadata" src="'+n.video+'"></video>';return '<audio controls preload="metadata" src="'+n.audio+(n.offset?'#t='+Math.max(0,n.offset-1).toFixed(1):'')+'"></audio>'}
function audioEditor(){
 const n=editing;$('audioEditor').innerHTML=n.audio||n.video?'<div class="stack">'+player(n)+btn('removeVoice','Remove recording','trash','plain')+'</div>':btn('voice','Record a voice note','mic','soft wide');
 if(n.audio||n.video)$('removeVoice').onclick=()=>{delete n.video;delete n.trail;delete n.audio;delete n.offset;audioEditor()};
 else $('voice').onclick=()=>begin(false)
}
function audioData(b){return new Promise((yes,no)=>{const r=new FileReader();r.onload=()=>yes(r.result);r.onerror=no;r.readAsDataURL(b)})}
// Each walkthrough has one media file, a bounded timeline, and a marked still.
// Prefer an explicit circle or click, then a menu hover, then a general view.
function walking(s=session){return s&&s===session&&s.points&&s.handle&&!s.finished}
function clearDwell(s){
 clearTimeout(s.dwell);s.over=null;
}
function walkTarget(e){
 if(!e.target.closest||e.target.closest('[data-review-private],input,textarea,select,[contenteditable]'))return null;
 return e.target.closest('[data-panel],.mega a,nav a,button,summary')||pick(e.target)
}
function walkPoint(s,kind,el,x,y){
 if(!walking(s)||!el?.isConnected||el.ownerDocument!==doc||!doc.defaultView)return;
 s.kind=kind;try{mark(el,x,y)}finally{s.kind=null}
}
function walkHover(e){
 const s=session;if(!walking(s)||drag||mode==='circle')return;
 const el=walkTarget(e);
 s.x=e.clientX;s.y=e.clientY;
 if(el===s.over)return;
 clearDwell(s);
 if(!el||el===doc.body||el===doc.documentElement||el.matches('header,main,section,nav,footer'))return;
 s.over=el;
 s.dwell=setTimeout(()=>{
  if(walking(s)&&s.over===el&&el.matches(':hover'))walkPoint(s,'hover',el,s.x,s.y)
 },el.closest('nav,.mega')?360:650)
}
function walkScroll(){
 const s=session;if(!walking(s))return;
 clearDwell(s);
 s.dwell=setTimeout(()=>{
  if(!walking(s)||!doc.defaultView)return;
  const x=doc.defaultView.innerWidth/2,y=doc.defaultView.innerHeight/2;
  const el=doc.elementFromPoint(x,y);
  if(el)walkPoint(s,'scroll',walkTarget({target:el}),x,y)
 },700)
}
function walkClick(e,a){
 const s=session;clearDwell(s);
 // Keep normal menu actions and same-site navigation. Never submit a form,
 // launch a phone call, or open another site from a recorded click.
 const outside=a&&(!a.href?.startsWith(root.href)||a.href.startsWith(root.href+'review.html')||a.target==='_blank'||a.hasAttribute('download'));
 if(!walking(s)||outside||e.target.closest('form [type="submit"],form button:not([type])')){
  e.preventDefault();e.stopImmediatePropagation()
 }
 const el=walkTarget(e);
 if(!walking(s)||!el)return;
 let x=e.clientX,y=e.clientY;
 if(!x&&!y){const r=el.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height/2}
 walkPoint(s,'click',el,x,y)
}
function walkPage(){
 const s=session;if(!walking(s)||!doc?.body)return;
 clearDwell(s);walkPoint(s,'page',doc.body,0,0)
}
function walkMark(n,el){
 const s=session;if(!walking(s))return;
 const kind=s.kind||'circle',offset=Math.max(0,Math.round((Date.now()-s.start)/10)/100);
 const inMenu=!!el.closest('nav,.mega,[data-panel]');
 const priority=kind==='circle'?6:kind==='click'?5:kind==='hover'?inMenu?4:3:kind==='scroll'?2:1;
 if(kind==='page'||kind==='scroll'){delete n.mark;delete n.rel;n.scope='This page'}
 if(kind==='page')n.label=n.page;
 if(kind==='circle')clearDwell(s);
 n.mode=s.video?'Walkthrough':'Voice';
 const cue={kind,label:n.label,selector:n.selector,offset,route:n.route};
 const prev=s.trail[s.trail.length-1];
 if(prev&&prev.kind===kind&&prev.route===n.route&&prev.selector===n.selector&&offset-prev.offset<1&&priority<5)return;
 if(s.trail.length===100)s.trail.splice(1,1);
 s.trail.push(cue);
 if($('pointCount'))$('pointCount').textContent=stamp(offset)+' · '+n.label;
 if(priority>=5){s.points=[n];pins()}
 if(priority>=s.priority)s.target=n;
 if(priority<s.priority&&s.best||priority<5&&priority===s.priority&&offset-s.last<1.2)return;
 s.priority=Math.max(priority,s.priority);s.last=offset;
 const seq=++s.seq;
 // Retain only the most useful still even if callbacks arrive out of order.
 s.captures.push(capture(n,el).then(()=>{
  if(n.image&&(priority>s.bestRank||priority===s.bestRank&&seq>s.bestSeq)){
   s.best=n;s.bestRank=priority;s.bestSeq=seq
  }
 }).catch(()=>{}))
}
function walkMode(tool){
 const s=session;
 if(!walking(s))return;
 if(!['browse','circle','comment'].includes(tool))return say('Finish recording before switching to photos or SEO.');
 clearDwell(s);drag=null;$('drag').style.display='none';mode=tool;
 render();setURL();
 if($('walkCircle'))$('walkCircle').textContent=mode==='circle'?'Return to browsing':'Circle an area';
 if(media.matches)fold(true)
}
async function begin(walk,video=false){
 if(session||busy)return;
 if(walk&&!doc?.body)return say('Wait for the website to open before recording.');
 if(walk){mode='comment';render();setURL();fold(false)}
 const item=session={start:Date.now(),points:walk?[]:null,video,captures:[],trail:[],priority:0,bestRank:0,bestSeq:0,seq:0,abort:new AbortController()};
 showDelivery();
 const place=walk?panel:$('audioEditor');
 place.innerHTML='<div class="'+(walk?'pad stack':'stack')+'"><div class="recording"><div class="live" id="time">'+(video?'Choose this tab and allow the microphone…':'Waiting for microphone…')+'</div><div class="meter"><b id="level"></b></div><p class="fine">'+(walk?'Talk while you hover, scroll or click. Use Circle to mark an area.':'Describe the change you want for this item.')+'</p><div class="small">Up to 3 minutes</div><div class="small" style="overflow-wrap:anywhere" id="pointCount"></div>'+btn('stop','Done','stop','primary')+(walk?btn('walkCircle','Circle an area','circle'):'')+btn('cancelRecord','Discard recording','','plain')+'</div><p class="small">Keep patient information and private content out of the recording.</p></div>';
 if(walk){$('railTitle').textContent=video?'Walkthrough':'Voice review';$('count').hidden=true;$('walkCircle').onclick=()=>walkMode(mode==='circle'?'comment':'circle')}
 $('stop').disabled=true;
 function reset(){
  clearInterval(item.timer);clearDwell(item);session=null;drag=null;$('drag').style.display='none';
  if(walk){mode='comment';render();setURL();fold(false)}else if(editing)audioEditor()
 }
 $('cancelRecord').onclick=()=>{item.abort.abort();item.handle?.cancel();reset()};
 try{
  const record=video?ReviewCapture.getWalk:ReviewCapture.getMic;
  const handle=await record(async(blob,err)=>{
   clearInterval(item.timer);clearDwell(item);item.finished=true;if(session!==item)return;
   if(err||!blob.size){reset();say(err||'No recording captured.');return}
   $('stop').disabled=true;$('time').textContent='Saving recording…';
   try{
    const data=await audioData(blob);
    if(session!==item)return;
    if(!walk){editing.audio=data;reset();return}
    await Promise.all(item.captures);await refreshNotes();if(session!==item)return;
    const n=item.best||item.target||{route:current,page:page().name,revision:project.revision,mode:video?'Walkthrough':'Voice',label:page().name,selector:'body',scope:'This page',text:'',status:'Open',photos:[],choice:-1,width:frame.clientWidth,height:frame.clientHeight};
    n.trail=item.trail;n[video?'video':'audio']=data;n.number=0;
    save(n);filter='All';reset();$('finish').click()
   }catch(e){if(session===item){reset();say('The recording could not be saved. Please try a shorter clip.')}}
  },level=>{if(session===item&&$('level'))$('level').style.width=100*level+'%'},item.abort.signal);
  if(session!==item){handle.cancel();return}
  item.handle=handle;item.start=Date.now();$('stop').disabled=false;
  $('stop').onclick=()=>{$('stop').disabled=true;handle.stop()};
  const tick=()=>{if(session===item&&$('time'))$('time').textContent='Recording · '+stamp((Date.now()-item.start)/1000)};
  tick();item.timer=setInterval(tick,500);
  if(walk)walkPage()
 }catch(e){if(session===item){item.handle?.cancel();reset();say(e.message)}}
}

const inbox='https://create-local-review-studio.amor-7467.chatgpt.site';
let sending=false;
$('box').oncancel=e=>{if(sending)e.preventDefault()};
window.addEventListener('beforeunload',e=>{
 if(!sending&&!session)return;
 e.preventDefault();e.returnValue=''
});
function backup(){
 try{download(reviewBundle(project,notes),ReviewPhotos.slug(project.name)+'-review-'+new Date().toISOString().slice(0,10)+'.zip')}
 catch{say('Backup unavailable. Your notes are still here.')}
}
const tracker=createReviewTracker({inbox,root,esc,icon,openPreview(url){
 if(blocked())return;
 if($('box').open)$('box').close();
 pending=null;mode='browse';spot='';activeSpot=null;
 $('loading').hidden=false;frame.src=url;
 if(media.matches)fold(true)
}});
function latestReceipt(){
 return notes.filter(n=>tracker.valid(n.receipt)).sort((a,b)=>(b.sentAt||b.modified||0)-(a.sentAt||a.modified||0))[0]?.receipt||tracker.initial
}
function showDelivery(){
 const draft=notes.filter(n=>!n.receipt).length,sent=notes.length-draft;
 const statusOnly=!session&&!editing&&!draft&&(sent||tracker.initial);
 $('finish').innerHTML=statusOnly?icon('eye')+'Check status':icon('check')+'Done';
 $('saveStatus').textContent=storageFailed?'This browser can’t save your drafts.':editing?'Save your note, then choose Done.':session?'Recording stays here until you send':draft?draft+' unsent draft'+(draft===1?'':'s')+' · Choose Done to send':sent?'All notes sent · Status updates automatically':tracker.initial?'Private request status':'Drafts stay here until you send';
}
function receipt(id,sent=false){
 const title=sent?'Review received':'Request status';
 if(!$('box').open)popup(title,'');
 $('boxTitle').textContent=title;
 const group=notes.filter(n=>n.receipt===id);
 $('boxBody').innerHTML='<div class="stack">'+(sent?'<div class="receipt">'+icon('check')+'Your feedback and files are in the private inbox.</div>':'')+
  '<div id="reviewProgress"></div>'+
  (group.length?'<p class="small">Return to this review in the same browser and choose Check status. You can safely close this tab.</p>':'')+
  btn('finished','Close','','wide')+'</div>';
 tracker.mount($('reviewProgress'),id);
 $('finished').onclick=()=>$('box').close();$('finished').focus()
}
function confirmReview(group,error=''){
 $('boxTitle').textContent='Send this review?';
 const voiceOnly=group.some(n=>n.audio&&!n.video&&!n.image);
 const count=(n,t)=>n?n+' '+t+(n===1?'':'s'):'';
 const summary=[count(group.length,'note'),count(group.filter(n=>n.video||n.audio).length,'recording'),count(group.filter(n=>n.image).length,'capture'),count(group.reduce((a,n)=>a+n.photos.length,0),'photo')].filter(Boolean).join(' · ');
 const preview=group.length===1?group[0]:null;
 $('boxBody').innerHTML='<div class="stack">'+(error?'<p role="alert" class="sendError">'+esc(error)+'</p>':'')+
 '<h3>'+summary+'</h3>'+
 (preview?'<div class="confirmView"><b>'+esc(preview.label)+'</b>'+(preview.text?'<p>'+esc(compact(preview.text))+'</p>':'')+(preview.video||preview.audio?player(preview):'')+(!preview.video&&preview.image?shot(preview):'')+'</div>':'')+
 (voiceOnly?'<p class="small">A voice note has no screen capture. Its original audio will still be sent.</p>':'')+
 '<p>Send to Create Local Marketing’s private inbox for review in ChatGPT. Include only website feedback. Leave out patient details and private images.</p>'+
 '<div class="confirmActions">'+btn('keepDraft','No')+btn('editDraft','Edit','edit')+btn('sendReview',error?'Retry':'Yes, send','check','primary')+'</div></div>';
 $('keepDraft').onclick=()=>{$('box').close();say('Draft kept. Nothing else sent.')};
 $('editDraft').onclick=()=>{
  $('box').close();filter='All';
  if(group.length===1)openEdit(group[0]);else{if(mode==='seo')mode='comment';render();fold(false);$('edit'+group[group.length-1].number)?.focus();say('Use the pencil to edit a note.')}
 };
 $('sendReview').onclick=async()=>{
  if(sending)return;
  sending=busy=true;$('closeBox').disabled=true;
  $('boxTitle').textContent='Sending your review';
  $('boxBody').innerHTML='<div class="stack"><div role="status" id="sendProgress">Preparing files…</div><progress></progress><p class="small">Keep this tab open until you see your receipt.</p></div>';
  try{
   const result=await ReviewDelivery.send(inbox,group,msg=>{$('sendProgress').textContent=msg});
   if(!result.received||!result.id)throw Error('Delivery could not be confirmed. Your draft is still here.');
   for(const n of group){n.receipt=result.id;n.sentAt=Date.now();persist(n)}
   receipt(result.id,true);render()
  }catch(e){confirmReview(group,e.message||'No receipt yet. Your draft is still here.')}
  finally{sending=busy=false;$('closeBox').disabled=false}
 }
}
$('finish').onclick=async()=>{
 if(session?.points){$('stop')?.click();return}
 if(blocked()||$('box').open)return;
 if(!notes.some(n=>!n.receipt)&&latestReceipt())return receipt(latestReceipt());
 if(!notes.length){say('Record a walkthrough or save a comment first.');fold(false);return}
 const group=notes.filter(n=>!n.receipt);
 popup('Preparing review','<p>Saving your captures…</p>');
 await Promise.all(group.map(n=>pendingShots.get(n)));
 if($('box').open)confirmReview(group)
};
openDB().then(async ok=>{
 storageFailed=!ok;
 fold(media.matches&&mode!=='seo');render();
 if(tracker.initial)receipt(tracker.initial);
 const requested=params.get('page')||'/';
 const route=Object.prototype.hasOwnProperty.call(routes,requested)||Object.prototype.hasOwnProperty.call(routes,requested.replace(/consultation-confirmation\.html$/,''))?requested:'/';
 current=route;
 const spotId=params.get('spot');
 if(spotId){
  const item=(await inventory).find(i=>i.id===spotId);
  if(item){
   const uri=new URL(item.href,root);
   if(uri.href.startsWith(root.href)&&Object.prototype.hasOwnProperty.call(routes,'/'+uri.pathname.slice(root.pathname.length))){
    activeSpot=item;frame.src=uri.href;return
   }
  }
  say('This spot has changed. Choose its page or check the latest photo list.')
 }
 frame.src=srcFor(route)
});
})();
