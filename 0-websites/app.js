'use strict';
const LIVE='https://createlocalmarketing.github.io/dev/0-websites/';
const GIT='https://github.com/createlocalmarketing/dev/';
const SOURCE=GIT+'tree/main/0-websites/';
const BLOB=GIT+'blob/main/0-websites/';
const ENTRY=BLOB+'README.md';
async function get(path,format='json'){
 const res=await fetch(path,{cache:'no-cache'});
 if(!res.ok)throw Error(path+' ('+res.status+')');
 return format==='text'?res.text():res.json();
}
async function load(){
 const data=await get('workflow.json?v=12');
 init(data);
}
function init(D){
const $=id=>document.getElementById(id),S=Object.fromEntries(D.stages.map(s=>[s.id,s])),esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),pad=n=>String(n).padStart(2,'0');
const paths={
brief:'M3 7H21V20H3Z M8 7V4H16V7 M3 12H21 M10 12V14H14V12',
plus:'M12 5V19 M5 12H19',scan:'M3 8V4H8 M16 4H21V8 M21 16V20H16 M8 20H3V16 M7 9H17 M7 12H17 M7 15H13',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15L21 21',tree:'M9 3H15V8H9Z M12 8V12 M5 16V12H19V16 M2 16H8V21H2Z M16 16H22V21H16Z',
layers:'M2 7L12 2L22 7L12 12Z M2 12L12 17L22 12 M2 17L12 22L22 17',page:'M5 2H14L19 7V22H5Z M14 2V8H19 M9 12H15 M9 16H14',
image:'M3 4H21V20H3Z M3 17L8 12L12 16L17 11L21 15 M10 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',check:'M21 12A9 9 0 1 1 12 3Q14 3 16 4 M8 11L12 15L21 5',
globe:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12H21M12 3C7 8 7 16 12 21C17 16 17 8 12 3',
target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M12 12L22 2',
send:'M2 10L22 2L14 22L11 13Z M11 13L22 2',box:'M3 4H21V9H3Z M5 9V20H19V9 M10 13H14',fork:'M12 2L22 12L12 22L2 12Z M10 9Q12 6 14 9Q15 11 12 12V13 M12 16H12.1',
user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21Q4 14 12 14T20 21',
pause:'M7 5H10V19H7Z M14 5H17V19H14Z',stack:'M3 5H21V10H3Z M3 14H21V19H3Z',code:'M7 6L1 12L7 18 M17 6L23 12L17 18 M14 4L10 20',lock:'M5 10H19V21H5Z M8 10V7a4 4 0 0 1 8 0V10 M12 14V17',
chart:'M3 3V21H21 M7 16L11 11L14 14L21 6',minus:'M5 12H19',fit:'M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15',chev:'M6 9L12 15L18 9',close:'M5 5L19 19 M5 19L19 5',download:'M12 3V15 M7 10L12 15L17 10 M4 16V20H20V16',copy:'M9 9H20V21H9Z M15 6V3H4V15H6',link:'M9 15L15 9 M10 7L13 4A5 5 0 0 1 20 11L17 14 M14 17L11 20A5 5 0 0 1 4 13L7 10',list:'M4 6H5M9 6H21 M4 12H5 M9 12H21 M4 18H5M9 18H21'
};
const icon=(key,size=19)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
for(let [k,v] of Object.entries({search:'search',more:'plus',less:'minus',whole:'fit',x:'close'}))$(k).innerHTML=icon(v);
$('shareLink').onclick=()=>copy(LIVE+location.hash);
$('intro').hidden=true;
let active='start',review=false,zoom=1,view='home',height=0,timer,was='',focusStep=1;
const isMobile=()=>innerWidth<=900,flash=s=>{clearTimeout(timer);$('toast').textContent=s;timer=setTimeout(()=>$('toast').textContent='',2500)};
function modal(title,body){$('dlgTitle').textContent=title;$('inside').innerHTML=body;if(!$('pop').open)$('pop').showModal();$('pop').scrollTop=0}
$('x').onclick=()=>$('pop').close();
$('pop').addEventListener('click',e=>{if(e.target===$('pop') && (e.clientX<$('pop').getBoundingClientRect().left||e.clientX>$('pop').getBoundingClientRect().right))$('pop').close()});
async function copy(str){try{await navigator.clipboard.writeText(str);flash('Copied to clipboard')}catch{modal('Select and copy',`<textarea style="width:100%;height:220px" readonly>${esc(str)}</textarea>`);$('inside').querySelector('textarea').select()}}
function fileLink(name,label=name){
 return `<a class="plain" target="_blank" rel="noopener noreferrer" href="${BLOB+name.split('/').map(encodeURIComponent).join('/')}">${icon('code',16)} ${esc(label)}</a>`;
}
function styleOf(s){return ['Decisions','Release'].includes(s.phase)?(s.phase==='Release'?'green':'orange'):['Blueprint','WordPress','Extensions'].includes(s.phase)?'violet':['Live review','Build'].includes(s.phase)?'cyan':''}


let coords={};
function draw(){
 const sc=$('scroller'),w=Math.max(310,sc.clientWidth),narrow=w<580,tiny=w<455,
 bw=review?Math.min(238,Math.floor(w*(tiny?.426:w<755?.395:.335))):Math.min(247,Math.floor(w*.45)),bh=tiny?77:70,
 mid=review?Math.round(w*(tiny?.285:w<755?.306:.355)):w/2,offset=Math.min(169,w*.246),l=mid-offset,r=mid+offset,
 side=review?Math.min(w-bw/2-13,mid+bw+Math.min(98,Math.max(14,w*.10))):r,
 pitch=review?132:116,top=64,Y=k=>top+pitch*k;
 const seq=review?
 [['capture',mid,0],['portal',side,0],['send',mid,1],['backup',side,1],['triage',mid,2],['policy',mid,3],['human',mid,4],['hold',side,4],['queue',mid,5],['events',side,5],['edit',mid,6],['verify',mid,7],['client',mid,8],['freeze',mid,9]]:
 [['start',mid,0],['new',l,1],['audit',r,1],['marketing',mid,2],['search',mid,3],['plan',mid,4],['design',mid,5],['pages',l,6],['media',r,6],['qa',mid,7],['preview',mid,8],['client',l,9],['capture',r,9],['freeze',mid,10],['wp',mid,11],['stage',mid,12],['launch',mid,13],['care',mid,14],['editorial',mid,15]];
 height=Y(seq.at(-1)[2])+78;coords={};let nodes='',lines='',flags='';
 for(let [id,x,k] of seq){
   const s=S[id]||{title:'Marketing audit',icon:'scan',phase:'Discovery'}, y=Y(k);
   coords[id]={x,y};
   const linked=(id==='marketing'&&active!==id)||(!review&&id==='capture')||(review&&id==='freeze'),isFuture=['portal','events'].includes(id);
   const note=({marketing:'10 steps · Audit lead',capture:review?'6 steps · Reviewer':'Open live review',policy:'Human approval today',human:'Approve, modify or hold',queue:'Assigned reviewer',verify:'Recorded + mobile widths',client:'Accept or request changes',freeze:review?'Return to build map':'3 steps · Project lead',portal:'Proposed',events:'Proposed',hold:'Return to owner',editorial:'Separate decision'})[id]||s.steps.length+' steps';
   const short=tiny?({marketing:'10 steps',human:'Human decision',policy:'Human today',verify:'Check both widths',queue:'Review team',client:'Review design',freeze:review?'Build map':'3 steps',capture:review?'6 steps':'Review loop'})[id]||note:note;
   nodes+=`<button data-node="${id}" aria-pressed="${id===active}" class="node ${styleOf(s)} ${active===id?'current':''} ${isFuture?'extra':''} ${linked?'linked':''}" style="left:${x}px;top:${y}px;width:${bw}px;height:${bh}px"><span class="chip">${icon(s.icon,22)}</span><span><span class="title">${esc(s.title)}</span><small>${esc(short)}</small></span></button>`;
 }
 const mark=(x,y,t,c='')=>flags+=`<span class="flag ${c}" style="left:${x}px;top:${y}px">${t}</span>`;
 const wire=(pts,type='')=>{
    let d='M'+pts[0].join(' ');for(let i=1;i<pts.length-1;i++){
     const prev=pts[i-1],cur=pts[i],next=pts[i+1],rad=Math.min(11,Math.hypot(prev[0]-cur[0],prev[1]-cur[1])/2,Math.hypot(next[0]-cur[0],next[1]-cur[1])/2),toward=p=>[0,1].map(j=>cur[j]+Math.sign(p[j]-cur[j])*rad).join(' ');
     d+=' L'+toward(prev)+' Q'+cur.join(' ')+' '+toward(next);
    }
    d+=' L'+pts.at(-1).join(' ');lines+=`<path d="${d}" stroke="${type?'#8f78be':'#8197b3'}" stroke-width="1.6" fill="none" ${type?'stroke-dasharray="5 5"':''} marker-end="url(#end${type})"/>`
 };
 function down(a,b,txt,clr){let u=coords[a],v=coords[b],y=(u.y+v.y)/2;wire([[u.x,u.y+bh/2],...(u.x===v.x?[]:[[u.x,y],[v.x,y]]),[v.x,v.y-bh/2-4]]);if(txt)mark((u.x+v.x)/2,y,txt,clr)}
 function across(a,b,dash=''){let u=coords[a],v=coords[b];wire([[u.x+bw/2,u.y],[v.x-bw/2-4,v.y]],dash)}
 function cycle(a,b,x,sign=1,dash=''){let u=coords[a],v=coords[b];wire([[u.x+sign*bw/2,u.y],[x,u.y],[x,v.y],[v.x+sign*(bw/2+5),v.y]],dash)}
 if(!review){
   down('start','new');down('start','audit');down('new','marketing');down('audit','marketing');down('marketing','search');down('search','plan');down('plan','design');
   down('design','pages');down('design','media');down('pages','qa');down('media','qa');down('qa','preview','Passed','yes');
   down('preview','client');down('preview','capture');across('client','capture');
   down('client','freeze','Accepted','yes');down('freeze','wp','Staging approved');down('wp','stage');down('stage','launch','Release approved','yes');down('launch','care');down('care','editorial','Content updates');
   if(!narrow){cycle('stage','wp',mid+offset+55);mark(mid+offset+55,Y(11.5),'Retest');}
   if(w>710) for(let [k,t,c] of [[0,'Discovery',''],[2,'Research',''],[4,'Blueprint','violet'],[7,'Build & test','cyan'],[10,'Handoff','violet'],[13,'Release','green']])flags+=`<span class="section ${c}" style="top:${Y(k)}px">${t}</span>`;
 }else{
   across('capture','portal','d');down('capture','send');down('send','triage','Confirmed','yes');across('send','backup');
   down('triage','policy');down('policy','human',w<620?'':'No · current');if(w<620)mark(mid+16,Y(3.5)+10,'No · current');across('human','hold');
   down('human','queue','Approve or modify','yes');across('queue','events','d');down('queue','edit','Active claim');down('edit','verify','Commit');down('verify','client','Ready','yes');down('client','freeze','Final approval','yes');
   const left=Math.max(7,(mid-bw/2)*.3);
   cycle('policy','queue',left,-1,'d');mark(w<620?Math.max(40,left):Math.max(55,left),Y(3.5)-(w<620?15:0),w<620?'Planned':'Yes · planned','special');
   let back=Math.min(w-5,side+bw/2+Math.max(4,(w-side-bw/2)*.7));
   wire([[mid+bw/2,Y(8)],[back,Y(8)],[back,Y(0)-bh/2-16],[mid,Y(0)-bh/2-16],[mid,Y(0)-bh/2-4]]);
   mark(side,Y(8),'More changes');
   if(!tiny)mark(side,Y(4)-bh/2-19,'Await clarification');
 }
 $('graph').innerHTML=`<svg class="wires" width="${w}" height="${height}" aria-hidden="true"><defs>${['','d'].map(d=>`<marker id="end${d}" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" stroke="${d?'#8f78be':'#8197b3'}" fill="none"/></marker>`).join('')}</defs>${lines}</svg>${nodes}${flags}`;
 $('graph').style.cssText=`width:${w}px;height:${height}px;transform:scale(${zoom})`;
 $('paper').style.cssText=`width:${w*zoom}px;height:${height*zoom}px`;$('zoomLvl').textContent=Math.round(zoom*100)+'%';
}
function reveal(force=false){const c=coords[active],sc=$('scroller');if(!c)return;
 if(force||c.y*zoom<sc.scrollTop+50||c.y*zoom>sc.scrollTop+sc.clientHeight-55)sc.scrollTop=Math.max(0,c.y*zoom-sc.clientHeight*.38);
 if(force||c.x*zoom<sc.scrollLeft+80||c.x*zoom>sc.scrollLeft+sc.clientWidth-80)sc.scrollLeft=Math.max(0,c.x*zoom-sc.clientWidth/2)
}
function setZoom(z){zoom=Math.max(.13,Math.min(1.8,z));draw();reveal(true)}
$('more').onclick=()=>setZoom(zoom+.15);$('less').onclick=()=>setZoom(zoom-.15);$('whole').onclick=()=>setZoom(Math.min(1,($('scroller').clientHeight-5)/height));$('zoomLvl').onclick=()=>setZoom(1);
const instruction=t=>`<div class="stepbody">${esc(t.body)}<p class="guide"><b>How to do it</b>${esc(t.how)}</p><p class="proof"><b>How to verify</b>${esc(t.proof)}</p></div>`;
function details(id,n){
 let s=S[id],nexts=s.next,main=nexts.filter(r=>r.kind!=='planned'&&(['client','care'].includes(id)||r.kind!=='retry'||id==='hold')),other=nexts.filter(r=>!main.includes(r));
 const section=$('sheet');
 section.innerHTML=`<div class="topline"><button class="mobile plain" id="back">Back to map</button><span class="over">${pad(s.index)} · ${s.phase}</span><button class="sq" title="Copy step link" aria-label="Copy step link" id="permalink">${icon('link')}</button></div>
 <h2>${esc(s.title)}</h2><p class="blurb">${esc(s.summary)}</p><div class="role"><span class="chip">${icon('user',16)}</span>${esc(s.owner)}</div>
 ${s.basis==='proposed'||s.id==='policy'?'<div class="note">This path requires separate implementation. Website edits currently require human approval.</div>':''}
 ${['capture','send','human','verify'].includes(id)?'<div class="flex" style="margin-top:13px"><button class="btn primary" data-to="demo">Try feedback</button>'+fileLink('review-demo.js','Example code')+'</div>':''}
 <div class="row subhead"><h3>${s.steps.length} steps</h3><button class="plain" id="expand">Expand all</button></div>
 <div class="steps">${s.steps.map((t,i)=>`<details data-step="${i+1}" ${i===n-1?'open':''}><summary><span class="num">${pad(i+1)}</span>${esc(t.title)}${icon('chev',16)}</summary>${instruction(t)}</details>`).join('')}</div>
 <div class="result"><div class="line">${icon('check')}Stage deliverable</div>${esc(s.result)}</div>
 ${id==='start'||id==='preview'||id==='verify'?'<button class="btn" data-to="handoff">Share this workflow</button>':''}
 ${other.length?`<div class="moreLinks"><div class="tag">Other paths</div>${other.map(x=>`<button class="plain" data-to="${x.id}">${esc(x.label)} · ${x.kind==='planned'?'Proposed':esc(S[x.id].title)}</button>`).join('')}</div>`:''}`;
 $('next').innerHTML=`<div class="tag">${id==='start'?'Choose a path':id==='design'?'Complete both branches':'Continue to'}</div><div class="choices">${main.map((r,i)=>`<button class="btn ${main.length===1||r.id==='freeze'?'primary':''}" data-to="${r.id}">${esc((['start','design'].includes(id)||main.length===1&&r.kind!=='retry'&&['normal','reference'].includes(r.kind)&&!['freeze','stage','launch','new','audit','pages','media'].includes(id))?S[r.id].title:r.label)}</button>`).join('')}</div>`;
 $('back').onclick=()=>{$('panel').classList.remove('open');$('scroller').focus()};
 $('permalink').onclick=()=>copy(LIVE+'#'+id+'/'+focusStep);
 const items=[...section.querySelectorAll('.steps details')];
 $('expand').onclick=()=>{let open=items.some(d=>!d.open);items.forEach(d=>d.open=open);$('expand').textContent=open?'Collapse all':'Expand all'};
 items.forEach(d=>d.querySelector('summary').addEventListener('click',()=>{
 if(!d.open){focusStep=+d.dataset.step;history.replaceState(null,'','#'+id+'/'+focusStep)}
 requestAnimationFrame(()=>{$('expand').textContent=items.every(x=>x.open)?'Collapse all':'Expand all'})}));
 section.scrollTop=0;if(n>1)requestAnimationFrame(()=>{section.scrollTop=items[n-1].offsetTop-48});
}
const kinds={steps:'All steps'};
const button=(id,label)=>`<button class="btn" data-to="${id}">${esc(label)}</button>`;
function audit(){
 const root=$('other');
 root.innerHTML=`<div class="doc"><div class="over">Create Local Marketing · Website workflow</div>
 <div class="row"><h1>All steps</h1>${button('start','View map')}</div>
 <p style="margin:12px 0">Expand a step for instructions and a completion check, or jump to its place on the chart.</p>
 <label>Search all 169 steps<input id="filter" type="search" placeholder="Try preview, approval or launch"></label>
 <div class="row" style="margin:14px 0"><p id="found" class="mini" aria-live="polite"></p><button class="btn" id="openSteps">Expand all</button></div>
 <div id="stepList"></div></div>`;
 function filter(){
  const q=$('filter').value.trim().toLowerCase();let count=0;
  $('stepList').innerHTML=D.stages.map(stage=>{
   const rows=stage.steps.filter(t=>[stage.title,t.id,t.title,t.body,t.how,t.proof].join(' ').toLowerCase().includes(q));
   count+=rows.length;
   return rows.length?`<section class="card"><h2>${pad(stage.index)} · ${esc(stage.title)}</h2>${rows.map(t=>`<details><summary><span class="num">${pad(t.id.split('/')[1])}</span>${esc(t.title)}${icon('chev',16)}</summary>${instruction(t)}<div class="flex" style="margin:0 0 12px">${button(t.id,'Open in chart')}<button class="plain" data-ref="${esc(t.id)}">Copy step link</button></div></details>`).join('')}</section>`:'';
  }).join('');
  $('openSteps').textContent='Expand all';$('openSteps').hidden=count===0;
   $('found').textContent=count===1?'1 step':count+' steps';
 }
 $('openSteps').onclick=()=>{
  const steps=[...root.querySelectorAll('#stepList details')],expand=steps.some(el=>!el.open);
  for(const el of steps)el.open=expand;
  $('openSteps').textContent=expand?'Collapse all':'Expand all';
 };
 $('filter').oninput=filter;filter();
}
function handoff(code){
 $('other').innerHTML=`<div class="doc"><div class="over">Create Local Marketing · Shared workflow</div>
 <h1>Share the website build map</h1>
 <p style="margin:10px 0 22px">The chart and its editable source stay at the same addresses as the project changes.</p>
 <div class="twocol">
 <section class="card"><h2>For another ChatGPT chat</h2>
 <p>This link opens the current workflow and editing instructions. The chat needs GitHub write access to save changes.</p>
 <a class="urlbox" href="${ENTRY}" target="_blank" rel="noopener noreferrer">${ENTRY}</a>
 <div class="flex"><button class="btn primary" id="copyEntry">${icon('copy',16)}Copy GitHub link</button><a class="btn" href="${SOURCE}" target="_blank" rel="noopener noreferrer">Open source</a></div></section>
 <section class="card"><h2>For anyone viewing the map</h2>
 <p>Share the interactive chart with your team. Anyone with this link can open it without signing in.</p>
 <a class="urlbox" href="${LIVE}" target="_blank" rel="noopener noreferrer">${LIVE}</a>
 <div class="flex"><button class="btn primary" id="copyPublic">${icon('link',16)}Copy public link</button>${button('start','View map')}</div></section>
 </div>
 <section class="card" style="margin-top:20px"><div class="row"><h2>Update the shared workflow</h2><button id="copy" class="btn">${icon('copy',16)}Copy instructions</button></div>
 <p>${esc(D.prompt)}</p>
 <div class="flex" style="margin-top:15px">${fileLink('workflow.json','Workflow data')}${fileLink('AGENTS.md','Delivery rules')}${fileLink('app.js','Chart code')}</div></section>
 <section class="card" id="sourceCard"><h2>Review an update</h2><p>Open the preview, mark what needs attention and check the proposed change. After approval, the team updates the preview and verifies the result at the same link.</p><div class="flex" style="margin-top:15px">${button('demo','Try interactive feedback')}${fileLink('review-demo.js','Example code')}${button('capture','View review process')}${button('verify/5','Verify a change')}</div></section></div>`;
 $('copyEntry').onclick=()=>copy(ENTRY);$('copyPublic').onclick=()=>copy(LIVE);$('copy').onclick=()=>copy(D.prompt);
 if(code)requestAnimationFrame(()=>$('sourceCard').scrollIntoView());
}
function find(){
 modal('Find a stage or step','<input type="search" id="q" aria-label="Search workflow" placeholder="Try approval, feedback or launch"><div id="finds"></div>');
 const run=()=>{let q=$('q').value.trim().toLowerCase(),hits=[];
 for(let s of D.stages){
    if(!q||[s.id,s.title,s.phase,s.owner].join(' ').toLowerCase().includes(q))hits.push([s.id,s.title,s.phase+' · '+s.steps.length+' steps']);
    else for(let t of s.steps)if((t.id+' '+t.title+' '+t.body+' '+t.how+' '+t.proof).toLowerCase().includes(q))hits.push([t.id,t.title,s.title])
 }
 $('finds').innerHTML=`<p class="mini" style="margin:12px 0">${hits.length?hits.length>60?'First 60 matches. Refine your search to narrow the list.':hits.length+' results':'No matches. Try another search.'}</p>`+hits.slice(0,60).map(([id,t,s])=>`<button data-to="${esc(id)}">${esc(t)}<span class="mini">${esc(s)}</span></button>`).join('')
 };$('q').oninput=run;$('q').focus();run()
}
function navigate(to,panel=true){
 if($('pop').open)$('pop').close();
 if(location.hash!=='#'+to)history.pushState(null,'','#'+to);
 render(panel);
}
function render(open=false){
 let [id,ref]=location.hash.slice(1).split('/');if(!Object.hasOwn(S,id)&&!Object.hasOwn(kinds,id)&&!['handoff','code','review','demo'].includes(id))id='start';
 const inReview=id==='review';if(inReview)id='capture';
 const prior=view;
 if(id==='demo')view='demo';else if(Object.hasOwn(kinds,id))view='aud';
 else if(id==='handoff'||id==='code')view='pass';
 else view=(id==='client'?prior==='loop':(S[id].index>=12&&S[id].index<=21)||['portal','events'].includes(id))?'loop':'home';
 $('panel').classList.remove('open');for(let el of document.querySelectorAll('nav button')){el.classList.toggle('active',el.id===view);el.setAttribute('aria-current',el.id===view?'page':'false')}
 let chart=view==='home'||view==='loop';$('map').hidden=!chart;$('other').hidden=chart;
 if(!chart){$('other').scrollTop=0;view==='demo'?showReviewDemo($('other')):view==='aud'?audit(id,ref):handoff(id==='code');return}
 review=view==='loop';active=id;focusStep=(+ref>=1&&+ref<=S[id].steps.length&&Number.isInteger(+ref))?+ref:1;
 $('maptitle').textContent=review?'Live website review':'Website build map';
 $('metrics').innerHTML=review?'Human approval <span class="wide">· Dashed paths are proposed</span>':'30 stages · 169 steps <span class="wide">· Instructions and checks</span>';
 if(prior!==view||zoom<.58)zoom=1;
 draw();details(id,focusStep);reveal(prior!==view||id==='start');
 if(isMobile()&&open)$('panel').classList.add('open');
}
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.node)navigate(d.node,!(d.node==='capture'&&!review||d.node==='freeze'&&review));
 if(d.to)navigate(d.to,!t.closest('header')&&!(d.to==='capture'&&!review||d.to==='freeze'&&review));

 if(d.ref)copy(LIVE+'#'+d.ref);
});
window.onpopstate=()=>render(location.hash.includes('/'));
window.onresize=()=>{if(!$('map').hidden){draw();reveal()}};
$('search').onclick=find;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('pop').open)$('panel').classList.remove('open');if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();find()}});
render(location.hash.includes('/'));
}
load().catch(error=>{
 document.getElementById('intro').hidden=false;
 document.getElementById('map').hidden=true;
 document.getElementById('progress').textContent='The map could not load. Refresh this page or open the GitHub source above.';
 console.error(error);
});
