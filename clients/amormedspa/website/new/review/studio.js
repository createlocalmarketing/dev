/* Create Local Review · an opt-in companion for same-origin client previews. */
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
const savedImages=new Map(),subjects=new Map();
$('client').textContent=project.name;document.title=project.name+' · Create Local Review';
let spot='',activeSpot=null;
const inventory=fetch(new URL('src/media-index.json',root)).then(r=>r.ok?r.json():[]).then(rows=>Array.isArray(rows)?rows:[]).catch(()=>[]);
let indexBySource=new Map();
inventory.then(rows=>{
 for(const entry of rows){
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
$('box').onclick=e=>{if(e.target===$('box')){const b=$('box').getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('box').close()}};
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
 const fail=()=>$('saveStatus').textContent='Session only. Export before leaving.';
 try{if(!db)return fail();let tx=db.transaction('items','readwrite');tx.onerror=tx.onabort=fail;
 const s=tx.objectStore('items');if(remove)s.delete(n.number);else s.put(n);
 }catch(e){fail()}
}
function save(n){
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
$('help').onclick=()=>popup('Review a site together','<ol class="boxHelp"><li><b>Browse</b> follows links. Use the page picker to jump anywhere. Pick a screen size to preview a layout.</li><li><b>Comment</b> on any item, or use <b>Circle</b> to drag around a group. Click <b>Start voice review</b> and point as you speak to mark several items in one recording.</li><li><b>Photos</b> lets you drop up to three options onto a selected image or placeholder. Choose one to preview it. Use only approved public content.</li><li><b>SEO</b> compares the search plan with actual headings and metadata. These checks do not verify Google rankings.</li><li><b>Finish review</b> to download and return the report. This browser keeps your notes until cleared. A copied link only opens the page.</li></ol><p class="small">Do not enter patient details or share identifying information. The recorder uses your microphone only while you choose to record. No client uploads or edits go live automatically.</p>');
function change(tool){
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
 if(session?.points){
  if(!session.handle||session.finished)return say('Allow microphone access before marking items.');
  n.offset=(Date.now()-session.start)/1000;n.mode='Voice';n.number=Math.max(0,...notes.map(o=>o.number))+1+session.points.length;
  session.points.push(n);$('pointCount').textContent=session.points.length+' marked';pins();
  session.captures.push(capture(n,el));return
 }
 editing=n;editEl=el;render();fold(false);pins();capture(n,el);if(n.isPhoto)loadOptions(n);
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
 doc.addEventListener('scroll',()=>{hide();pins()},true);
 doc.documentElement.addEventListener('mouseleave',hide);
 doc.addEventListener('keydown',e=>{if(e.key==='Escape')cancelOrStop()});
 win.addEventListener('resize',pins);
 new win.MutationObserver(pins).observe(doc.body,{attributes:true,subtree:true,attributeFilter:['hidden','open']});
 doc.addEventListener('load',pins,true);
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

const art='<svg class="demo" viewBox="0 0 270 135" aria-hidden="true"><rect width="270" height="135" rx="14" fill="#f3f1ff"/><defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1" fill="#dbd6f7"/></pattern></defs><rect width="270" height="135" rx="14" fill="url(#dots)"/><rect x="48" y="28" rx="9" width="164" height="92" fill="#e5e0f7"/><rect x="50" y="23" width="164" height="92" rx="9" fill="#fff" stroke="#d5cfee"/><path d="M50 41h164" stroke="#e9e6f8"/><path d="M61 32h1m6 0h1m6 0h1" stroke="#beb4de" stroke-width="4" stroke-linecap="round"/><rect x="62" y="54" width="57" height="47" rx="5" fill="#d6cdfd"/><path d="M68 93l15-15 8 7 9-12 14 20" fill="#aa98ef"/><circle cx="80" cy="66" r="6" fill="#fff"/><path d="M133 59h54m-54 10h66" stroke="#d8d2e9" stroke-width="5" stroke-linecap="round"/><rect x="131" y="81" width="53" height="17" rx="4" fill="#5b3de2"/><rect x="125" y="76" width="65" height="27" rx="6" fill="none" stroke="#6f53df" stroke-dasharray="4 2"/><path d="M168 90l26 10-11 3-4 11Z" fill="#231c39" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M186 70V48a20 20 0 1 1 20 21Z" fill="#5531da" stroke="white" stroke-width="3"/><path d="M203 43l4-3v14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
function render(){
 seo?.destroy();seo=null;hide();
 $$('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tool===mode)));
 if(doc){doc.documentElement.dataset.cltool=mode;pauseSlides()}
 $('hint').innerHTML=icon(mode)+'<span>'+hints[mode]+'</span>';
 $('railTitle').textContent=editing?(editing.isPhoto?'Photo feedback':'Your note'):mode==='seo'?'SEO inspector':session?'Voice review':mode==='photo'?'Photo review':'Feedback';
 $('count').hidden=!!editing||!!session||mode==='seo';$('count').textContent=notes.length;
 panel.scrollTop=0;pins();
 if(editing)return editor(editing);
 if(session)return;
 if(mode==='seo'&&doc){panel.innerHTML='<div id="seoPanel"></div>';seo=ReviewSEO.mount(doc,$('seoPanel'),page(),jump);return}
 const title={comment:'What would you change?',circle:'Circle an area',photo:'Choose a photo',browse:'Explore the site'};
 const copy={comment:'Click any image, button, or text on the page. Your feedback will stay pinned to that spot.',circle:'Drag around the area you mean, then describe what should change.',photo:'Click an image or a photo placeholder. Drop in up to three choices and compare them on the page.',browse:'Follow the links as a visitor would. Switch to Comment to mark a change.'};
 const welcome='<div class="welcome">'+art+'<h2>'+title[mode]+'</h2><p>'+copy[mode]+'</p></div><div class="divider"></div>';
 const start='<div class="voice">'+btn('talk','Start voice review','mic','soft wide')+(!notes.length?'<p>Talk while you click. Each point gets a timestamp in your recording.</p>':'')+'</div>';
 const shortcuts='<div class="shortcuts">'+[['circle','Circle an area'],['photo','Suggest a new photo'],['seo','Inspect page SEO']].filter(r=>r[0]!==mode).map(([k,t])=>'<button data-short="'+k+'"><i>'+icon(k)+'</i>'+t+'<i>'+icon('next')+'</i></button>').join('')+'</div>';
 const items=notes.slice().reverse().filter(n=>filter==='All'||n.status===filter);
 const tabs='<div class="tabs">'+['All','Open','Resolved'].map(k=>'<button data-filter="'+k+'" aria-pressed="'+(filter===k)+'">'+k+'</button>').join('')+'</div>';
 panel.innerHTML=notes.length?start+tabs+'<div id="notes">'+(items.map(tile).join('')||'<p class="pad">No notes in this view.</p>')+'</div>':welcome+start+shortcuts;
 $('talk').onclick=()=>begin(true);
 $$('[data-short]').forEach(b=>b.onclick=()=>change(b.dataset.short));$$('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render()});
 for(const n of items){
  $('focus'+n.number).onclick=()=>goto(n.route,n);
  $('edit'+n.number).onclick=()=>openEdit(n);
  $('resolve'+n.number).onclick=()=>{n.status=n.status==='Open'?'Resolved':'Open';persist(n);render()};
  $('del'+n.number).onclick=()=>{popup('Remove note '+n.number+'?','<div class="stack"><p>The note and its attached files will be removed from this browser.</p>'+btn('remove','Remove this note','trash','red')+'</div>');
  $('remove').onclick=()=>{persist(n,true);notes=notes.filter(o=>o!==n);$('box').close();reapply();render()}};
  if($('shot'+n.number))$('shot'+n.number).onclick=()=>showShot(n)
 }
}
function tile(n){
 const ph=n.photos[n.choice];
 return '<div class="entry '+(n.status==='Resolved'?'done':'')+'"><header><span class="tag">#'+n.number+'</span><span class="title">'+esc(n.label.slice(0,59))+'</span></header><button class="primaryText" title="Show on page" id="focus'+n.number+'">'+esc(n.text|| (n.audio?'Play voice note'+(n.offset!=null?' at '+stamp(n.offset):''):ph?'Use photo '+(n.choice+1):'Review photo choices'))+'</button><div class="small">'+esc(n.page)+' · '+esc(n.scope)+'</div>'+(n.audio?player(n):'')+(ph?'<div class="row"><img alt="" style="width:56px;height:45px;object-fit:cover;border-radius:6px" src="'+ph.data+'"><span class="small">Photo '+(n.choice+1)+' selected</span></div>':'')+
 '<div class="row"><button class="plain" id="resolve'+n.number+'">'+icon('check')+(n.status==='Open'?'Resolve':'Reopen')+'</button><div class="grow"></div>'+(n.image?'<button class="plain" title="View capture" aria-label="View capture" id="shot'+n.number+'">'+icon('eye')+'</button>':'')+'<button class="plain" aria-label="Edit note" title="Edit" id="edit'+n.number+'">'+icon('edit')+'</button><button class="plain" title="Remove note" aria-label="Remove note" id="del'+n.number+'">'+icon('trash')+'</button></div></div>'
}
function openEdit(n){
 if(blocked())return;
 if(n.route!==current){pending={...n,edit:true};$('loading').hidden=false;frame.src=srcFor(n.route);return}
 editing={...n,photos:n.photos.map(f=>({...f}))};editEl=locate(n);
 jump(editEl);render();fold(false)
}
function shot(n){
 const m=n.mark;
 const dot=m?'<b style="left:'+(m.x*100)+'%;top:'+(m.y*100)+'%;width:'+(m.w?m.w*100+'%':'17px')+';height:'+(m.h?m.h*100+'%':'17px')+';background:'+(m.w?'transparent':'#5c3dea')+'"></b>':'';
 return '<div class="shot"><img src="'+n.image+'" alt="Captured view of the selected element">'+dot+'</div>'
}
function showShot(n){popup('Review capture',shot(n),true)}
function showAttachment(n){
 const a=$('attachment');if(!a)return;
 a.hidden=!n.image;if(n.image){a.innerHTML=shot(n);a.firstElementChild.style.maxWidth=(146*n.width/n.height)+'px';a.onclick=()=>showShot(n)}
}
function editor(n){
 panel.innerHTML='<div class="pad stack"><div class="selected"><div class="tag">'+(n.number?'#'+n.number:'New')+'</div><div class="title">'+esc(n.label)+'</div></div>'+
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
  if(!n.photos.length&&!n.text.trim()&&!n.audio)return say('Add a comment, a voice note or a photo first.');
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
 const other=notes.find(n=>n.number!==editing.number&&n.choice>=0&&matches(n.photos[n.choice]));
 if(other)return 'Already selected in note '+other.number;
 return ''
}
function photoEditor(){
 const n=editing,chosen=n.photos[n.choice],dest=$('photoEditor');
 if(chosen){chosen.duplicate=duplicate(chosen);chosen.filename=photoName(n,chosen)}
 reapply();if(chosen)preview(editEl,chosen);
 dest.innerHTML=(n.slotId?'<button id="copySpot" class="soft wide">'+icon('link')+'Copy link · '+esc(n.slotId)+'</button>':'')+
 (n.photos.length?'<div class="candidates">'+n.photos.map((p,i)=>'<button data-pick="'+i+'" aria-pressed="'+(i===n.choice)+'"><img alt="Photo '+(i+1)+'" src="'+p.data+'">Option '+(i+1)+'</button>').join('')+'</div>':'')+
 (chosen?'<div class="row">'+btn('original','Original','eye')+btn('omit','Remove','trash','plain red')+'</div>'+
 '<div class="filename"><span id="proposalName">'+esc(chosen.filename)+'</span><br>'+chosen.width+' × '+chosen.height+' · '+Math.ceil(chosen.size/1024)+' KB</div>'+
 '<label class="field">Photo description (optional)<input type="text" id="alt" maxlength="240" value="'+esc(chosen.alt)+'" placeholder="Leave blank for the agency to write"></label>':n.photos.length?'<p class="fine">Original shown. Pick an option to preview it here.</p>':'')+
 (chosen?.duplicate?'<div class="warn">'+esc(chosen.duplicate)+'. Check the existing placement or choose another image.</div>':'')+
 (chosen&&editEl&&chosen.width<editEl.getBoundingClientRect().width?'<div class="warn">Smaller than this photo frame. A larger original would look sharper.</div>':'')+
 (n.photos.length<3?'<label class="drop" id="drop">'+icon('photo')+'<b>'+(n.photos.length?'Add another option':'Drop photos here or choose files')+'</b><span class="small">Up to 3 approved JPG, PNG or WebP files</span><input aria-label="Add replacement photos" type="file" multiple accept="image/jpeg,image/webp,image/png" id="files"></label>':'')+
 '<span class="small" id="working">Proposals stay local until you export. Only use photos approved for the website.</span>';
 if($('copySpot'))$('copySpot').onclick=()=>copy(spotLink(n.slotId),'Link copied. It opens this photo slot without your local edits.');
 $$('[data-pick]').forEach(b=>b.onclick=()=>{if(busy)return;n.choice=+b.dataset.pick;photoEditor()});
 if(chosen){
  $('original').onclick=()=>{if(busy)return;n.choice=-1;photoEditor()};
  $('omit').onclick=()=>{if(busy)return;n.photos.splice(n.choice,1);n.choice=-1;photoEditor()};
  $('alt').oninput=e=>{chosen.alt=e.target.value;chosen.filename=photoName(n,chosen);$('proposalName').textContent=chosen.filename;if(editEl?.matches('img'))editEl.alt=chosen.alt}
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

function player(n){return '<audio controls preload="metadata" src="'+n.audio+(n.offset?'#t='+Math.max(0,n.offset-1).toFixed(1):'')+'"></audio>'}
function audioEditor(){
 const n=editing;$('audioEditor').innerHTML=n.audio?'<div class="stack">'+player(n)+btn('removeVoice','Remove recording','trash','plain')+'</div>':btn('voice','Record a voice note','mic','soft wide');
 if(n.audio)$('removeVoice').onclick=()=>{delete n.audio;delete n.offset;audioEditor()};
 else $('voice').onclick=()=>begin(false)
}
function audioData(b){return new Promise((yes,no)=>{const r=new FileReader();r.onload=()=>yes(r.result);r.onerror=no;r.readAsDataURL(b)})}
async function begin(walk){
 if(session||busy)return;
 if(walk){mode='comment';render();setURL();fold(false)}
 const item=session={start:Date.now(),points:walk?[]:null,captures:[]};
 const place=walk?panel:$('audioEditor');
 place.innerHTML='<div class="'+(walk?'pad stack':'stack')+'"><div class="recording"><div class="live" id="time">Waiting for microphone…</div><div class="meter"><b id="level"></b></div><p class="fine">'+(walk?'Click each item as you describe it. The recording links your voice to those points.':'Describe the change you want for this item.')+'</p><div class="small"><span id="pointCount"></span> • 3 minute limit</div>'+btn('stop','Finish recording','stop','primary')+btn('cancelRecord','Discard recording','','plain')+'</div><p class="small">Audio stays on this device. Do not record personal or patient information.</p></div>';
 if(walk){$('railTitle').textContent='Voice review';$('count').hidden=true}
 $('stop').disabled=true;
 $('cancelRecord').onclick=()=>{item.handle?.cancel();clearInterval(item.timer);session=null;if(walk)render();else audioEditor()};
 try{
  const handle=await ReviewCapture.getMic(async(blob,err)=>{
   clearInterval(item.timer);item.finished=true;if(session!==item)return;
   if(err||!blob.size){session=null;say(err||'No audio captured.');walk?render():audioEditor();return}
   try{
    const data=await audioData(blob);
    if(session!==item)return;
    if(!walk){editing.audio=data;session=null;audioEditor();return}
    if(!item.points.length)item.points.push({route:current,url:srcFor(current),page:page().name,label:'Page overview',selector:'body',mode:'Voice',scope:'This page',status:'Open',text:'',created:new Date().toISOString(),width:frame.clientWidth,height:frame.clientHeight,revision:project.revision,choice:-1,photos:[]});
    await Promise.all(item.captures);await refreshNotes();if(session!==item)return;for(const n of item.points){n.number=0;n.audio=data;save(n)}
    session=null;filter='All';render();fold(false);say('Recording saved. Review the marked items below.')
   }catch(e){session=null;walk?render():audioEditor();say('Could not read the recording. Please try a shorter note.')}
  },level=>{if(session===item&&$('level'))$('level').style.width=100*level+'%'});
  if(session!==item){handle.cancel();return}
  item.handle=handle;item.start=Date.now();$('stop').disabled=false;
  $('stop').onclick=()=>{$('stop').disabled=true;handle.stop()};
  const tick=()=>{if(session===item&&$('time'))$('time').textContent='Recording · '+stamp((Date.now()-item.start)/1000)};
  tick();item.timer=setInterval(tick,500);
 }catch(e){if(session===item){session=null;walk?render():audioEditor();say(e.message)}}
}
$('finish').onclick=()=>{
 if(blocked())return;
 if(!notes.length){popup('Start a review','<div class="stack"><p>Click a page element to leave a comment. You can also send a clean link for someone else to review.</p>'+btn('invite','Copy this review link','link','primary')+'</div>');$('invite').onclick=()=>{$('box').close();$('copyLink').click()};return}
 const name=ReviewPhotos.slug(project.name)+'-review-'+new Date().toISOString().slice(0,10);
 const total=notes.length,photos=notes.reduce((a,n)=>a+n.photos.length,0);
 popup('Finish review','<div class="stack"><h3>'+total+' note'+(total===1?'':'s')+' · '+photos+' photo option'+(photos===1?'':'s')+'</h3><p>Nothing has been sent yet. Download the review and send the file to your project contact. Your notes stay in this browser.</p>'+
 btn('export','Download full review (.zip)','download','primary wide')+
 '<p class="small">Includes the marked-up report, voice clips, WebP files and change list. Send only through an approved channel.</p>'+
 '<div id="native"></div>'+btn('onlyReport','Download visual report (.html)','photo','wide')+
 btn('onlyText','Copy changes for ChatGPT','copy','wide')+
 '<div class="divider"></div><p class="small">The review link opens a clean copy for another reviewer. Your files and comments are excluded.</p>'+btn('invite','Copy clean review link','link','soft')+'</div>');
 $('export').onclick=()=>{try{download(reviewBundle(project,notes),name+'.zip');$('export').textContent='Download again'}catch(e){$('export').textContent='Try a smaller review or download HTML'}};
 $('onlyReport').onclick=()=>download(ReviewReport.html(project,notes),name+'.html');
 $('onlyText').onclick=()=>{$('box').close();copy(ReviewReport.text(project,notes),'Changes copied. Paste them in your project chat.')};
 $('invite').onclick=()=>{$('box').close();$('copyLink').click()};
 if(navigator.canShare&&navigator.share){
  try{
   const file=new File([ReviewReport.html(project,notes)],name+'.html',{type:'text/html'});
   if(navigator.canShare({files:[file]})){
    $('native').innerHTML=btn('send','Share report from this device','share','wide');
    $('send').onclick=async()=>{try{await navigator.share({files:[file],title:project.name+' review'})}catch(e){if(e.name!=='AbortError')$('send').textContent='Use Download instead'}}
   }
  }catch{}
 }
};
openDB().then(async ok=>{
 if(!ok)$('saveStatus').textContent='This session only. Export before leaving.';
 fold(media.matches&&mode!=='seo');render();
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
