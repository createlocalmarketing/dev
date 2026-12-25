window.PRIVATE_SERVER=false; window.LOCAL_AMOR=false;
'use strict';
const group = [
 ['Workspace','home schedule tickets deliverables reports queue approvals'],
 ['Intelligence','services templates research campaigns pages analytics local'],
 ['Operations','compliance alerts inventory equipment brands team bookings'],
 ['Performance','finance roi results'],
 ['Knowledge','projects library history roadmap integrations runs errors audit']
];
const views={
 tickets:['Requests & notes','chat','kind status priority owner date due service deliverable link notes result','Open|In progress|Needs review|Done|Blocked','Submit a request, save a day note or share an article idea. Open an item to continue its conversation.'],
 home:['Overview','grid','','',''],
 deliverables:['Deliverables','box','status owner cat date due result link report service notes','Delivered|In progress|Needs review|Planned|Partial|Blocked','Open a deliverable for the result, source file and related reports.'],
 reports:['Report log','file','status date owner cat deliverable service result link notes','Verified|In review|Partial|Blocked|Failed','Record a result and its evidence. Link it to a deliverable or a service.'],
 queue:['Action queue','check','status priority owner date due cat service deliverable template link notes result','Open|In progress|Needs review|Done|Blocked','Track open work, deadlines and decisions.'],
 approvals:['Approvals','stamp','status owner date due cat deliverable service link notes result','Pending|Approved|Declined','Decisions are recorded here. Publishing and external changes stay manual.'],
 schedule:['Day planner','calendar','frequency day time owner status date service notes','Proposed|Scheduled|Reviewed|On hold','Mountain Time · Dated tasks, reviews and saved outcomes.'],
 services:['Services & products','heart','kind cat owner status block watch action supply metric video page link notes','Proposed|In review|Hold|Active|Retired','Open a profile for its operating checks, research, cost reviews and linked work.'],
 templates:['Task templates','layers','cat frequency owner source destination status notes link','Proposed|Reviewed|On hold','Assign a template to a service to create a tracked action. Templates describe work. The run log records results.'],
 research:['Research','book','cat service owner date status source published link notes result','New|Reviewing|Accepted|Archived','Capture a dated source, finding and recommended action.'],
 campaigns:['Content calendar','spark','date owner service cat channel status link notes result','Idea|Draft|Needs review|Approved for planning|Published|On hold','Plan posts, videos and campaigns. Nothing is published from here.'],
 pages:['SEO & website','window','cat link service owner status date notes result','Review|In progress|Verified|Blocked','Record website feedback, SEO and AEO checks. Count each shared URL once.'],
 analytics:['Web analytics','chart','date link service channel visits leads bookings notes','','Use one entry per page, channel and reporting date.'],
 local:['Google Business','pin','date owner service status link notes result','New|Draft|Needs review|Completed','Track local listing changes, review responses and local campaigns.'],
 compliance:['Compliance logs','shield','status date due owner frequency service source link notes result','Due|Needs review|Exception|Verified','Reference the approved log. Keep signatures and clinical records in the authorized system.'],
 alerts:['Safety alerts','bell','priority status owner date due service source published link notes result','New|Escalated|In review|Resolved','Escalate urgent concerns through the approved safety process. No patient data.'],
 inventory:['Stock & pricing','box','kind service vendor stock minimum expiry price target date link notes','','Enter comparable unit costs. Review price targets, expiry dates and stock levels.'],
 equipment:['Equipment','tool','owner status vendor date due frequency link notes result','Review|Ready|Maintenance|On hold','Use maintenance intervals from the device manufacturer and approved procedures.'],
 brands:['Brands','tag','vendor owner link notes','','Product lines, purchasing references and brand contacts.'],
 team:['Staff & briefings','users','role owner notes body link','','Open a role to prepare a draft with relevant open tasks. Review before sending.'],
 bookings:['Zenoti activity','calendar','date service owner capacity bookings visits rebook cancel sales notes','','Log de-identified daily totals by service. No client or appointment identifiers.'],
 finance:['Profit & loss','dollar','service month price units cost labor other fixed link notes','','Model monthly contribution per service or product using net price and actual costs.'],
 roi:['Equipment ROI','chart','equipment month capital income expense notes','','Compare attributable earnings and operating expense to equipment investment.'],
 results:['Business results','pulse','date service owner cat metric actual goal unit link report notes','','Compare a measured value with its target and open the underlying report.'],
 projects:['Project folders','folder','owner cat link notes','','Open the source folder for a workstream.'],
 library:['Document library','book','cat link owner date notes','','Reference files and source documents. Access follows the original sharing settings.'],
 history:['Chat history','chat','date cat link notes','','Search recovered messages and decisions. Gaps remain where no transcript was available.'],
 roadmap:['Implementation','layers','status owner due notes link','Planned|In progress|Complete|Blocked','Follow the implementation stages and record supporting evidence.'],
 integrations:['Connections','plug','status owner date link notes','Not connected|Offline|Linked|Tested|Failed','A saved link opens the source. Live connections require separate configuration.'],
 runs:['Run log','pulse','status date time template owner report link notes result','Manual review|Completed|Failed|Skipped','Log completed work, errors and skipped checks. A log entry does not launch a job.'],
 errors:['Exceptions','bell','status priority owner date due cat link notes result','Open|Investigating|Resolved','Record missing data, failed runs and follow-up work.'],
 audit:['Activity log','history','','','Changes recorded by this workspace.']
};
const labels={title:'Title',cat:'Category',status:'Status',owner:'Responsible',date:'Date',due:'Due date',link:'Source or file URL',page:'Website URL',notes:'Notes',result:'Result',report:'Related report',deliverable:'Deliverable',service:'Service or product',template:'Task template',frequency:'Frequency',day:'Review day',time:'Time (Mountain)',kind:'Type',block:'Booking time',watch:'Research focus',action:'Operating check',supply:'Supplies & equipment',metric:'Key measure',video:'Content idea',source:'Source',destination:'Report destination',published:'Publication date',channel:'Channel',visits:'Visits',leads:'Leads',bookings:'Bookings',priority:'Priority',vendor:'Vendor',stock:'On hand',minimum:'Reorder level',expiry:'Expiration',price:'Unit price ($)',target:'Target price ($)',role:'Role',body:'Briefing draft',capacity:'Available slots',rebook:'Rebooked',cancel:'Cancellations',sales:'Net sales ($)',month:'Month',units:'Units or treatments',cost:'Supplies per unit ($)',labor:'Direct labor per unit ($)',other:'Other variable cost per unit ($)',fixed:'Allocated fixed costs ($)',equipment:'Equipment',capital:'Investment ($)',income:'Attributable revenue ($)',expense:'Operating costs ($)',actual:'Actual value',goal:'Goal',unit:'Unit'};
const ref={service:'services',template:'templates',report:'reports',deliverable:'deliverables',equipment:'equipment'};
const numeric='price visits leads bookings stock minimum target capacity rebook cancel sales units cost labor other fixed capital income expense actual goal'.split(' ');
const dates='date due published expiry'.split(' ');
const fields=k=>views[k][2].split(' ').filter(Boolean);
const opts={frequency:'Daily|Weekdays|Weekly|Monthly|Quarterly|Semiannually|Annually|Per SOP|Once',priority:'Normal|High|Urgent|Low'};
const icons={
grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z', box:'M3 7 12 2 21 7v10l-9 5-9-5z M3 7l9 5 9-5M12 12v10M7.5 4.5l9 5', file:'M14 2H5v20h14V7z M14 2v6h5 M8 13h8M8 17h5', check:'M9 11l3 3 9-10M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9', stamp:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M7.5 12l3 3 6-6',calendar:'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM7 2v4M17 2v4M3 9h18M7 13h1M12 13h1M17 13h.1M7 17h1M12 17h1',
heart:'M12 21 3 12C-2 5 7-2 12 6 17-2 26 5 21 12Z',layers:'M12 2 2 7l10 5 10-5z M2 12l10 5 10-5M2 17l10 5 10-5',book:'M12 6Q6 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',spark:'M10 3Q10 12 2 13Q10 14 10 22Q11 14 19 13Q11 12 10 3ZM19 2v6M16 5h6',window:'M2 4h20v16H2zM2 9h20M6 6.5h.1M9 6.5h.1', chart:'M4 20V10M10 20V4M16 20v-7M22 20V7',pin:'M20 10q0 4-8 12Q4 14 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',shield:'M12 2 3 6q0 13 9 16Q21 19 21 6zM8 12l3 3 5-6',bell:'M3 17h18q-2-2-2-7a7 7 0 0 0-14 0q0 5-2 7M10 21h4',tool:'M20 5l-4 4-3-3 4-4a6 6 0 0 0-8 8L2 18l4 4 8-8a6 6 0 0 0 6-9',tag:'M3 3h9l10 10-9 9L3 12zM8 8h.1', users:'M15 21a7 7 0 0 0-14 0M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M16 3a4 4 0 0 1 0 8M17 15q5 0 5 6',dollar:'M12 2v20M18 6c-11-5-17 5-6 6s5 11-6 6',pulse:'M2 12h5l3-9 4 18 3-9h5', folder:'M2 19V4h7l3 3h10v13H2z',chat:'M4 18Q2 16 2 12C2-1 22-1 22 12Q22 23 9 21L3 22zM8 10h8M8 14h5',plug:'M7 8h10v4a5 5 0 0 1-10 0zM9 3v5M15 3v5M12 17v5',history:'M3 4v6h6M4 9a9 9 0 1 1 0 7M12 7v6l4 2',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6',plus:'M5 12h14M12 5v14',close:'M5 5l14 14M5 19 19 5',right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',arrow:'M4 12h16M14 6l6 6-6 6',out:'M6 18 18 6M6 6h12v12', menu:'M3 6h18M3 12h18M3 18h18',down:'M12 3v12M7 10l5 5 5-5M3 16v5h18v-5',pen:'M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4',more:'M5 12h.1M12 12h.1M19 12h.1',panel:'M3 4h18v16H3zM9 4v16',lock:'M4 10h16v11H4zM7 10V7a5 5 0 0 1 10 0v3',list:'M4 5h.2M9 5h12M4 12h.2M9 12h12M4 19h.2M9 19h12',gear:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8'
};


'use strict';

const ticketType='Change request|Article idea|Content feedback|Day note|Equipment issue|Website update|Question|Other';
let returnDay=null;
const taskKey=k=>['queue','tickets'].includes(k);
const whenMT=iso=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Denver'}).format(new Date(iso));
const timeMT=iso=>new Date(iso).toLocaleTimeString('en-US',{timeZone:'America/Denver',hour:'numeric',minute:'2-digit'});
const who=()=>server?session.user:(localStorageName()||(demo?'Local reviewer':'Local owner'));
function localStorageName(){try{return sessionStorage.getItem('amor-display')||''}catch{return ''}}
const remarks=(k,id)=>(state.comments||[]).filter(c=>c.key===k&&c.record===id);
const fixedID=()=>crypto.randomUUID?.()||'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,m=>(crypto.getRandomValues(new Uint8Array(1))[0]&(m==='x'?15:3)|(m==='x'?0:8)).toString(16));
function historyOfChanges(n){
 const log=[...(state.journal||[])],at=new Date().toISOString(),date=whenMT(at);
 if(n.records!==state.records)for(let k of Object.keys(views)){
 const existing=new Map(rows(k).map(r=>[r.id,r]));
 for(let r of n.records[k]||[]){
 let old=existing.get(r.id);existing.delete(r.id);
 if(old&&JSON.stringify(old)===JSON.stringify(r))continue;
 const kind=!old?'Added':r.status!==old.status?'Status changed':'Updated';
 if(!old&&!r.created)r.created=date;
 if(taskKey(k)&&r.status==='Done'&&old?.status!=='Done')r.closed=r.kind==='Day note'?(r.date||date):date;
 else if(taskKey(k)&&r.status!=='Done')delete r.closed;
 log.push({date,at,key:k,record:r.id,author:who(),before:old?.status||'',status:r.status||'',title:r.title,kind,prior:taskKey(k)?old:undefined,after:taskKey(k)?structuredClone(r):undefined})
 }
 for(let old of existing.values())log.push({date,at,key:k,record:old.id,author:who(),title:old.title,kind:'Removed',prior:taskKey(k)?old:undefined});
 }
 n.journal=log
}
function discussion(k,r){
 const a=remarks(k,r.id);
 return `<section class="thread"><h3 id="conversation">Discussion · ${a.length}</h3>${a.map(c=>{
 const parent=c.reply&&a.find(v=>v.id===c.reply);return `<article class="${parent?'reply':''}"><div class="avatar">${E(c.author.slice(0,2).toUpperCase())}</div><div><strong>${E(c.author)}</strong><small>${fmt(c.date)} · ${timeMT(c.at)} MT</small>${parent?`<blockquote>${E(parent.author)} · ${E(parent.text.slice(0,130))}</blockquote>`:''}<p>${E(c.text)}</p>${can()?btn('reply:'+c.id,'Reply','ref'):''}</div></article>`}).join('')}
 ${can()?`<form id="message"><div id="respond"></div><label>Comment as ${E(who())}${server?'':' · local only'}<textarea name="text" required maxlength="5000" placeholder="Leave feedback, share an idea or ask for a change…" rows="3"></textarea></label><div class="detailtop"><small>Keep client details out.</small><button class="btn dark">Post comment ${I('arrow',15)}</button></div></form>`:''}</section>`
}
function bindMessage(k,id){
 const form=$('#message');if(!form)return;
 form.onsubmit=async e=>{e.preventDefault();const text=form.elements.text.value.trim();if(!text)return;let at=new Date().toISOString();
 let c={key:k,record:id,id:fixedID(),at,date:whenMT(at),author:who(),text,reply:form.dataset.reply||''};
 try{
 if(server){const latest=await api('state');if(latest.version!==version){if(!latest.state.records[k]?.some(r=>r.id===id))throw Error('Record no longer exists. Copy your comment before reloading.');state=latest.state;version=latest.version;stale=false;events=(await api('audit')).events}}
 const n=structuredClone(state);n.comments=[...(n.comments||[]),c];await save(n,'Comment on '+title(k)+' · '+find(k,id).title.slice(0,90));detail(k,id);$('#message').scrollIntoView({block:'nearest'})
 }catch(err){fail(err)}}
}
function daily(d){
 const journal=state.journal||[],timeline=journal.filter(e=>e.date===d).reverse(),comments=(state.comments||[]).filter(c=>c.date===d).reverse();
 let tasks=[];
 for(let k of ['queue','tickets']){
 let items=new Map(rows(k).map(r=>[r.id,r]));
 for(let e of [...journal].reverse())if(e.key===k&&e.date>d){if(e.prior)items.set(e.record,e.prior);else items.delete(e.record)}
 for(let r of items.values()){
 let start=r.date||r.created||r.due;
 if(!start||start>d)continue;
 if(k==='tickets'&&r.kind==='Day note'&&start!==d)continue;
 if(r.status==='Done'&&(r.closed||start)!==d)continue;
 if(!match(r,query))continue;
 tasks.push([k,r])
 }}
 const finished=tasks.filter(([,r])=>!openTask(r)),pending=tasks.filter(([,r])=>openTask(r));
 const work=(list,emptyText)=>list.length?list.map(([k,r],i)=>find(k,r.id)?row(k,r,i):`<div class="event">${E(r.title)} · archived</div>`).join(''):`<div class="caption">${emptyText}</div>`;
 const reports=['reports','results','runs','deliverables','history','research'].flatMap(k=>rows(k).filter(r=>r.date===d&&match(r,query)).map(r=>[k,r]));
 const log=[...timeline,...comments].sort((a,b)=>b.at.localeCompare(a.at));
 return `<div class="daily"><div class="daymove">${iconbtn('earlier','left','Previous day')}${btn('backcal',I('calendar',15)+'Back to calendar','all')}${iconbtn('later','right','Next day')}</div><div class="dayhead"><div><h2>${fmt(d,true)}</h2><small>${pending.length} pending · ${finished.length} completed · ${comments.length} ${comments.length===1?'comment':'comments'}</small></div><div class="flex">${can()?btn('ticket',I('plus',15)+'Request','btn dark')+btn('daynote',I('pen',14)+'Note','btn')+btn('taskday','Add task','btn'):''}</div></div>
 <div class="split"><section class="card"><div class="cap"><h2>Pending · ${pending.length}</h2></div>${work(pending,'No pending work recorded.')}</section>
 <section class="card"><div class="cap"><h2>Completed · ${finished.length}</h2></div>${work(finished,'No completions logged on this day.')}</section></div>
 <div class="split"><section class="card"><div class="cap"><h2>Day history · ${log.length}</h2></div>${log.length?log.map(c=>{let html=`<small>${timeMT(c.at)} MT · ${E(c.author)}</small><strong>${E(c.title||find(c.key,c.record)?.title||'Discussion')}</strong><p>${E(c.text||(c.kind+(c.status?' · '+(c.before?c.before+' → ':'')+c.status:'')))}</p>`;return find(c.key,c.record)?goto(c.key+'/'+c.record,html,'event'): `<div class="event">${html}</div>`}).join(''):'<div class="caption">No edits or comments recorded.</div>'}</section>
 <section class="card"><div class="cap"><h2>Reports & outputs · ${reports.length}</h2></div>${work(reports,'No dated outputs recorded.')}</section></div></div>`
}
function jump(d){
 if(!d||!/^\d{4}-\d\d-\d\d$/.test(d))return;selected=d;month=d.slice(0,7);view='calendar';history.replaceState(null,'','#schedule/'+selected);showList()
}


const server=false, offline=false, demo=true;
const $=s=>document.querySelector(s), app=$('#app'),modal=$('#modal'),key=demo?'amor:guest:lightbox-v1':'amor:owner:records:20261225';
const E=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const I=(n,z=18)=>`<svg aria-hidden="true" width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[n]||icons.file}"/></svg>`;
const btn=(a,t,c='',label='')=>`<button type="button" class="${c}" data-do="${E(a)}" ${label?`title="${E(label)}" aria-label="${E(label)}"`:''}>${t}</button>`;
const iconbtn=(a,i,t)=>btn(a,I(i),'iconbtn',t), goto=(k,t,c='')=>`<a href="#${E(k)}" class="${c}">${t}</a>`;
const logo='<img src="amor-mark.webp" class="logo" alt="Amor Med Spa & Aesthetics">';
const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Denver'}).format(new Date());
const fmt=(d,full=false)=>d&&/^\d{4}-\d\d-\d\d$/.test(d)&&isFinite(+new Date(d))?new Date(d+'T12:00:00').toLocaleDateString('en-US',full?{weekday:'long',month:'long',day:'numeric',year:'numeric'}:{month:'short',day:'numeric',year:'numeric'}):d||'';
const usd=n=>Number(n).toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2});
const sessionName=()=>server?session.user:demo?'Amor dashboard':'Local workspace';
let state,session={},version=0,events=[],cur='home',query='',filter='',kind='',sort='',view='',busy=false,month=day().slice(0,7),selected=day(),errorTimer, storage=true,stale=false;
const rows=k=>state.records[k]||[], find=(k,id)=>rows(k).find(x=>x.id===id);
const title=k=>views[k][0], icon=k=>views[k][1], can=()=>session.role!=='viewer';
const uid=()=>crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
const go=(k,id)=>{let hash='#'+k+(id?'/'+id:'');if(location.hash===hash)route();else location.hash=hash};
const valid=url=>/^https?:\/\/[^\s]+$/i.test(url||'')||/^#[a-z]+(?:\/[\w-]+)?$/.test(url||'')&&Object.hasOwn(views,url.slice(1).split('/')[0])||server&&/^\/private-files\/[\w.-]+$/.test(url||'');
const link=(url,t='Open file',cl='btn')=>valid(url)?`<a class="${cl}" href="${E(url)}" ${url.startsWith('#')?'':'target="_blank" rel="noopener noreferrer"'}>${E(t)} ${I(url.startsWith('#')?'arrow':'out',16)}</a>`:'';
const full=(r,fs)=>fs.split(' ').every(f=>r[f]!=null&&String(r[f]).trim()!==''&&Number.isFinite(+r[f]));
function calc(r){
 if(!full(r,'price cost labor other fixed units'))return null;
 const per=r.price-r.cost-r.labor-r.other,sales=r.price*r.units,contrib=per*r.units;
 return {sales,profit:contrib-r.fixed,margin:r.price>0?(per*100/r.price).toFixed(1)+'%':'—',breakeven:per>0?Math.ceil(r.fixed/per):'Unreachable',variable:sales-contrib,contrib,per}
}
function signals(r){
 let a=[];if(full(r,'stock minimum')&&+r.stock<=+r.minimum)a.push('Reorder');
 if(full(r,'price target')&&+r.price<=+r.target)a.push('Price met');
 if(r.expiry&&r.expiry<=day())a.push('Expired');else if(r.expiry&&(new Date(r.expiry)-new Date(day()))/86400000<=30)a.push('Expires soon');return a
}
function eq(r){return full(r,'capital income expense')&&r.capital>0?((r.income-r.expense)/r.capital*100).toFixed(1)+'% ROI':''}
function status(k,r){
 if(k==='inventory'&&r.kind==='Price reference'&&!signals(r).length)return 'Reference';if(k==='inventory')return signals(r).join(' · ')|| (full(r,'stock minimum price target')?'In range':'Needs data');
 if(k==='finance'){let x=calc(r);return x?usd(x.profit)+' net':r.id?.startsWith('ref-')?'Reference':'Needs data'}
 if(k==='analytics')return full(r,'bookings visits')&&r.visits>0?(r.bookings/r.visits*100).toFixed(1)+'% booked':'';
 if(k==='bookings')return full(r,'bookings capacity')&&r.capacity>0?(r.bookings/r.capacity*100).toFixed(1)+'% filled':'';
 if(k==='roi')return eq(r);
 return r.status||''
}
const openTask=r=>!['Done','Verified','Complete','Resolved','Declined','Approved'].includes(r.status);
const urgent=r=>openTask(r)&&(r.priority==='Urgent'||r.priority==='High'||r.due&&r.due<day());
const tone=s=>/failed|expired|reorder|urgent|exception|declined|blocked|overdue/i.test(s)?'red':/^(Verified|Delivered|Complete|Done|Approved|Resolved|Active|Ready|In range|Linked|Price met)/.test(s)?'green':/Partial|Hold|Needs|review|Pending|High|Expire/i.test(s)?'amber':/Progress|New|Draft|Open/i.test(s)?'blue':'grey';
const tag=s=>s?`<span class="tag ${tone(s)}">${E(s)}</span>`:'';
function note(t){let el=$('#snack');el.textContent=t;el.classList.add('on');clearTimeout(errorTimer);errorTimer=setTimeout(()=>el.classList.remove('on'),4300)}
function fail(err){let msg=err?.message||String(err);if(modal.open){const e=$('#warn');if(e){e.textContent=msg;e.scrollIntoView({block:'nearest'});return}}note(msg)}
async function api(n,body,method){
 const res=await fetch('/api/'+n,{method:method||(body?'POST':'GET'),headers:{'Content-Type':'application/json','X-CSRF-Token':session.csrf||''},body:body?JSON.stringify(body):undefined,cache:'no-store'});
 const data=await res.json();if(!res.ok){if(res.status===409)stale=true;throw Error(data.error||'Cannot save. Refresh and retry.')}return data
}
function validate(s){
 if(s?.comments&&(!Array.isArray(s.comments)||s.comments.some(c=>!c||!/^[-a-zA-Z0-9]+$/.test(c.id)||typeof c.author!=='string'||typeof c.text!=='string'||!s.records?.[c.key]?.some?.(r=>r.id===c.record))))throw Error('The backup is missing a discussion record.');
 if(s?.journal&&(!Array.isArray(s.journal)||s.journal.some(x=>!x||!Object.hasOwn(views,x.key)||!/^[-\w]+$/.test(x.record))))throw Error('The backup history is invalid.');
 if(!s||!s.records||typeof s.records!=='object'||Array.isArray(s.records)||!Object.keys(s.records).length)throw Error('Choose a valid workspace backup.');
 for(const [k,a] of Object.entries(s.records)){
 if(!Object.hasOwn(views,k)||!Array.isArray(a))throw Error('Unknown data collection. Check the backup version.');
 let seen=new Set();for(let r of a){if(!r||!r.title||!/^[\w-]{1,110}$/.test(r.id||'')||seen.has(r.id)||Object.values(r).some(v=>typeof v!=='string'&&typeof v!=='number'))throw Error('Invalid or duplicate record in '+title(k));seen.add(r.id)}}
}
async function save(next,summary){
 if(!can()||busy)throw Error('Cannot save now.');
 if(stale)throw Error('Workspace changed in another tab. Reload before saving.');
 historyOfChanges(next);validate(next);busy=true;
 try{
 let nextEvents=[{user:sessionName(),summary,at:new Date().toISOString(),version:version+1},...events].slice(0,600);
 if(server)version=(await api('state',{version,state:next,summary},'PUT')).version;
 else {if(storage){const check=localStorage.getItem(key);if(check&&(JSON.parse(check).version||0)!==version)throw Error('Changes found in another tab. Reload to continue.');localStorage.setItem(key,JSON.stringify({state:next,version:version+1,events:nextEvents}))}version++}
 state=next;events=nextEvents;modal.close();draw();note(storage?'Saved · '+summary:'Session only · Export a backup to keep changes.')
 }finally{busy=false}
}
function login(){
 app.innerHTML=`<div class="signin"><form id="auth" class="card">${logo}<h1>Welcome back</h1><p>Sign in to your private workspace.</p><label>Username<input autocomplete="username" name="user" required></label><label>Password<input type="password" name="password" autocomplete="current-password" required></label><div role="alert" id="loginerror"></div><button class="btn dark">Sign in ${I('arrow')}</button></form></div>`;
 $('#auth').onsubmit=async e=>{e.preventDefault();try{session=await api('login',Object.fromEntries(new FormData(e.target)));await start()}catch(err){$('#loginerror').textContent=err.message}}
}
async function start(){
 if(server){session=await api('session');if(!session.user)return login();
 const data=await api('state');version=data.version;state=data.state;events=(await api('audit')).events}
 else {let snap;try{snap=JSON.parse(localStorage.getItem(key));localStorage.setItem(key+'-probe','1');localStorage.removeItem(key+'-probe')}catch{storage=false}
 state=snap?.state||window.AMOR_SEED;events=snap?.events||[];version=snap?.version||0;session.role='admin'}
 validate(state);route()
}
function route(){
 if(!state)return;
 if(!location.hash.includes('/'))returnDay=null;
 let [k,id]=location.hash.slice(1).split('/');if(!Object.hasOwn(views,k))k='home';
 if(k!==cur){query=filter=kind=sort='';view=k==='schedule'?'calendar':'list';cur=k;window.scrollTo(0,0)}
 if(cur==='schedule'&&/^\d{4}-\d{2}-\d{2}$/.test(id)&&Number.isFinite(Date.parse(id))){selected=id;month=id.slice(0,7);view='calendar';id=''}
 if(modal.open)modal.close();draw();if(find(cur,id))detail(cur,id)
}
const sourceNote={
 finance:'Use a closed period, units sold and verified costs to calculate net revenue and profit.',
 analytics:'Use de-identified traffic totals for the same period as booking totals.',
 bookings:'Add only aggregate visit and sales counts.',
 roi:'Use the equipment directory to identify the device and reconcile its costs.',
 alerts:'An empty log is not evidence that no alerts exist.',
 inventory:'Blank counts remain unknown. Check the dates on price references.',
 compliance:'Review the original signed entries before marking a safety check complete.',
 research:'Open a finding to see the publisher, source and suggested action.',
 team:'Review drafts before distributing them.',
 pages:'Filter by origin to distinguish published pages from previews and service links.',
 schedule:'Check the status on each event. Times are Mountain Time.'
};
function frontDesk(){
 const info=[
 ['services','Amor catalog',rows('services').length,'Treatments & products','heart'],
 ['reports','Report log',rows('reports').length,'Reports available','chart'],
 ['deliverables','Deliverables',rows('deliverables').length,'Results and releases','folder'],
 ['research','Research',rows('research').length,'Manufacturer updates','book']
 ];
 return '<div class="realtiles">'+info.map(([url,n,v,l,i])=>goto(url,'<div>'+I(i,19)+E(n)+'</div><strong>'+E(v)+'</strong><small>'+E(l)+'</small>','card realtile')).join('')+'</div>'
}
function latestReports(){
 return [...rows('reports')].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')))
}
function briefing(){
 const recent=latestReports();
 const folder=null;
 const latest=recent[0];
 return '<div class="card sourcebar"><section><strong>Operations reports</strong><span>Review the latest saved reports and supporting sources.</span><div id="reportlinks">'+(latest?goto('reports/'+latest.id,E(latest.title),'briefLink'):'')+'</div></section><div class="flex">'+goto('reports','Report log','btn')+(folder?link(folder,'Reports folder','btn dark'):'')+'</div></div>'
}
function focusWork(){
 const review=rows('queue').filter(openTask);
 return '<div class="split">'+card('queue',review.slice(0,5),'Decisions for Amor')+card('reports',latestReports().slice(0,5),'Evidence & findings')+'</div>'
}
function highlights(){
 let html=sourceNote[cur]?'<div class="card helpText">'+E(sourceNote[cur])+'</div>':'';
 if(cur==='reports'||cur==='runs')html+=briefing();
 if(cur==='compliance')html+=goto('library','Open forms and documents','btn');
 if(cur==='bookings'||cur==='finance')html+=goto('queue','Review open tasks','btn');
 
 if(cur==='roi')html+=goto('equipment','View equipment','btn');
 return html
}

function draw(){
 const scroll=$('.rail nav')?.scrollTop||0;
 const left=group.map(([g,s])=>`<div class="navgroup"><h5>${g}</h5>${s.split(' ').map(k=>goto(k,I(icon(k))+title(k)+(k==='queue'&&rows(k).some(openTask)?`<b>${rows(k).filter(openTask).length}</b>`:''),cur===k?'chosen':'')).join('')}</div>`).join('');
 app.innerHTML=`<div class="shade" data-do="menu"></div><aside class="rail"><div class="brand">${goto('home',logo)}${iconbtn('menu','close','Close navigation')}</div><nav>${left}</nav>
 <div class="foot">${btn('settings',`<span class="avatar">${I(server?'lock':demo?'window':'folder',16)}</span><span><strong>${E(sessionName())}</strong><small>${server?E(session.role):storage?'Saved in this browser':'Session only'}</small></span>${I('more')}`)}</div></aside>
 <div class="shell"><header>${iconbtn('toggle','panel','Toggle sidebar')}<button class="moblogo" data-do="menu" aria-label="Workspace menu">${logo}</button><span class="crumb">0-brain ${I('right',13)} <strong>${title(cur)}</strong></span>
 ${btn('search',`${I('search',17)}<span>Search workspace</span><kbd>⌘ K</kbd>`,'find','Search workspace')}
 ${server?iconbtn('sync','history','Refresh team activity'):''}${iconbtn('settings',server?'lock':'down','Backups and settings')}${can()?btn('new',I('plus')+'<span>New</span>','btn dark','Create new record'):''}</header>
 <section class="page">${demo||!storage?`<div class="notice">${I('lock',14)} ${!storage?'Storage unavailable. Export before closing.':'Guest view · Saved on this device only <a style="margin-left:auto;font-weight:600;white-space:nowrap;color:#95253b" href="https://amor-med-spa-operations.amor-7467.chatgpt.site/">Team sign-in</a>'}</div>`:''}
 ${cur==='home'?home():cur==='audit'?audit():collection()}</section>
 <div class="mobile">${[['home','Home'],['deliverables','Work'],['schedule','Planner'],['tickets','Requests']].map(([k,t])=>goto(k,I(icon(k),21)+t,cur===k?'chosen':'')).join('')}${btn('menu',I('menu',21)+'Menu')}</div></div>`;
 $('.rail nav').scrollTop=scroll;
 if(cur!=='home'&&cur!=='audit')showList();
 document.title=title(cur)+' · Amor';
}
const row=(k,r,i=0)=>{const s=status(k,r),desc=(k==='deliverables'||k==='reports'?r.result:'')|| (k==='schedule'?[r.frequency,r.day,r.time].filter(Boolean).join(' · '):'')||r.cat||r.role||r.notes||r.owner||r.date||r.id;
 const code=k==='services'?r.id:r.due&&openTask(r)?'Due '+fmt(r.due):r.date?fmt(r.date):r.frequency||r.owner||r.kind||'';
 return `<div class="row">
 <a class="rowmain" href="#${k}/${r.id}"><span class="tile t${i%5}">${k==='library'&&r.cat==='Website photo'&&/^https:\/\/createlocalmarketing\.github\.io\/dev\/clients\/amormedspa\/website\/new\/media\//.test(r.link)?'<img alt="" loading="lazy" src="'+E(r.link)+'">':I(k==='deliverables'?['folder','layers','chart','heart','box'][i%5]:icon(k),19)}</span><span class="desc"><strong>${E(r.title)}</strong><small>${E(desc)}</small></span>${code?`<small class="code">${E(code)}</small>`:''}${remarks(k,r.id).length?`<span class="msgcount">${I('chat',14)} ${remarks(k,r.id).length}</span>`:''}${tag(s)}${I('right',15)}</a>
 ${k==='deliverables'&&r.report&&find('reports',r.report)?goto('reports/'+r.report,I('file',16)+'<span>Log</span>','shortcut'):''}</div>`};
function card(k,data,heading=title(k),h=''){
 return `<section class="card ${h}"><div class="cap"><h2>${heading}</h2>${goto(k,'View all '+I('arrow',15),'all')}</div>${data.length?data.map((r,i)=>row(k,r,i)).join(''):empty(k)}</section>`
}
function empty(k){return `<div class="empty">${I(icon(k),26)}<p>${query||filter||kind?'No matching records.':'No entries yet.'}</p>${query||filter||kind?btn('clear','Clear filters','btn'):can()?btn('add:'+k,'Add entry','btn'):''}</div>`}
function home(){
 const a=rows('deliverables'),b=rows('reports'),q=rows('queue').filter(openTask).sort((x,y)=>+!!urgent(y)-+!!urgent(x)),p=rows('approvals').filter(openTask);
 const d=a.filter(r=>r.status==='Delivered').length,v=b.filter(r=>r.status==='Verified').length,high=q.filter(urgent).length;
 const stat=(k,num,sub,fraction,index,label)=>goto(k,`<span class="stathead">${I(icon(k),18)}${label||title(k)}</span><span class="statbody"><b>${num}</b><svg width="50" height="50" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19"/><circle pathLength="100" cx="24" cy="24" r="19" style="stroke-dasharray:${Math.min(100,100*(fraction||0))} 100"/></svg></span><small>${sub}</small>`,`card stat t${index}`);
 const m=day().slice(0,7);let money=rows('finance').filter(r=>r.month===m).map(calc).filter(Boolean);
 const metrics=[['finance','Operating result',money.length?usd(money.reduce((a,b)=>a+b.profit,0)):'—'],['services','Service & product profiles',rows('services').length],['templates','Task templates',rows('templates').length],['inventory','Stock & price flags',rows('inventory').some(r=>full(r,'stock minimum')||full(r,'price target')||r.expiry)?rows('inventory').filter(r=>signals(r).length).length:'No counts'],['compliance','Open log reviews',rows('compliance').filter(openTask).length],['bookings','Zenoti entries',rows('bookings').length||'No import'],['analytics','Web reports',rows('analytics').length||'No import'],['team','Staff briefings',rows('team').length]];
 return `<section class="hero"><div><div class="eyebrow">${E(fmt(day(),true))}</div><h1>Amor <em>${'operations'}</em></h1><p>${rows('services').length+' services and products'} <i></i> ${rows('research').length+' research notes'}</p><div class="flex">${goto('schedule',I('calendar',16)+'Day planner','btn dark')}${can()?btn('ticket',I('plus',15)+'New request','btn glass'):goto('tickets','Requests','btn glass')}</div></div></section>
 ${frontDesk()}<div class="stats">${stat('deliverables',d,`of ${a.length} delivered`,d/a.length,0,'Deliverables')}${stat('reports',v,`of ${b.length} verified`,v/b.length,1,'Report log')}${stat('queue',q.length,high+' high priority or late',q.length/rows('queue').length,2,'Open tasks')}${stat('approvals',p.length,rows('approvals').length-p.length+' decisions logged',p.length/rows('approvals').length,3,'Pending approval')}</div>
 <div class="split">${card('deliverables',a.slice(0,5),'Deliverables','recent')}
 <section class="card"><div class="cap"><h2>Report log</h2>${goto('reports','View all '+I('arrow',15),'all')}</div><div class="timeline">${b.length?b.slice(0,4).map(r=>goto('reports/'+r.id,`<span class="point ${tone(r.status)}">${I(r.status==='Verified'?'stamp':'file',16)}</span><span class="desc"><strong>${E(r.title)}</strong><small>${E(r.result||r.notes)}</small><time>${E(fmt(r.date))} · ${E(r.status)}</time></span>`)).join(''):empty('reports')}</div></section></div>
 <div class="split">${card('tickets',rows('tickets').slice(0,4),'Requests & notes')}${card('queue',q.slice(0,4),'Next actions')}</div>
 <section class="card"><div class="cap"><h2>At a glance</h2>${goto('results','Business results '+I('arrow',15),'all')}</div><div class="metrics">${metrics.map(([k,t,v],i)=>goto(k,`<span class="tile t${i%5}">${I(icon(k))}</span><span><small>${t}</small><strong>${E(v)}</strong></span>`)).join('')}</div><div class="caption">Current month for operating result. Other counts reflect saved records. A dash means no data.</div></section>
 <div class="split">${card('results',rows('results').slice(0,4),'Business results')}${card('approvals',p.slice(0,4),'Awaiting approval')}</div>`
}


const uniq=arr=>[...new Set(arr.filter(Boolean))].sort();
const options=(list,val,prefix)=>`<option value="">${E(prefix)}</option>`+list.map(x=>`<option value="${E(x)}" ${val===x?'selected':''}>${E(x)}</option>`).join('');
function collection(){
 const k=cur,a=rows(k),states=uniq(a.map(r=>status(k,r))),cats=uniq(a.map(r=>r.cat||r.kind||r.frequency));
 const heads= k==='schedule'?['calendar','list']:taskKey(k)?['list','board']:['list'];
 return `<div class="pagehead"><div><h1>${title(k)}</h1><p>${views[k][4]}</p></div><div class="flex">${btn('csv',I('down',16)+'CSV','btn')}${can()?btn('add:'+k,I('plus',16)+(k==='finance'?'Calculate':'Add entry'),'btn dark'):''}</div></div>
 ${highlights()}<div class="tools"><div class="field">${I('search',17)}<input type="search" id="query" value="${E(query)}" placeholder="Filter ${title(k).toLowerCase()}" aria-label="Filter records"></div>
 ${states.length?`<select aria-label="Filter status" id="filter">${options(states,filter,'All statuses')}</select>`:''}
 ${cats.length?`<select aria-label="Filter category" id="kind">${options(cats,kind,'All groups')}</select>`:''}
 <select aria-label="Sort order" id="sort">${options(['A–Z','Newest date','Due first','High priority'],sort,'Default order')}</select>
 ${heads.length>1?`<div class="tabs">${heads.map(h=>btn('mode:'+h,I(h==='board'?'grid':h,16)+h,view===h?'on':'')).join('')}</div>`:''}</div>
 <div id="listing"></div>`
}
const match=(r,q)=>q.trim().toLowerCase().split(/\s+/).every(w=>Object.values(r).join(' ').toLowerCase().includes(w));
function filtered(){
 let a=rows(cur).filter(r=>match(r,query)&&(!filter||status(cur,r)===filter)&&(!kind||[r.cat,r.kind,r.frequency].includes(kind)));
 if(sort)a.sort((a,b)=>sort==='A–Z'?a.title.localeCompare(b.title):sort==='Newest date'?(b.date||b.month||'').localeCompare(a.date||a.month||''):sort==='Due first'?(a.due||'z').localeCompare(b.due||'z'):+!!urgent(b)-+!!urgent(a));
 return a
}
function showList(){
 let a=filtered(), stats='';
 if(cur==='finance'){const z=a.map(calc).filter(Boolean);stats=!z.length?'<div class="caption">No closed-period profit figures recorded.</div>':`<div class="caption">${z.length} complete models · Revenue ${usd(z.reduce((s,x)=>s+x.sales,0))} · Operating result ${usd(z.reduce((s,x)=>s+x.profit,0))} across filtered months</div>`}
 if(cur==='bookings'){const z=a.filter(r=>full(r,'sales'));stats=`<div class="caption">Recorded sales · ${['Today','Month','Year'].map((l,i)=>{let f=z.filter(r=>r.date?.startsWith(day().slice(0,[10,7,4][i])));return l+' '+(f.length?usd(f.reduce((v,r)=>v+(+r.sales),0)):'—')}).join(' · ')}</div>`}
 if(cur==='roadmap')stats=`<div class="caption">${a.filter(r=>r.status==='Complete').length} of ${a.length} stages complete</div>`;
 if(cur==='templates')stats=`<div class="caption">${uniq(a.map(r=>r.cat)).length} categories · ${a.filter(r=>r.frequency==='Daily').length} daily templates</div>`;
 $('#listing').innerHTML=`<div class="count">${a.length} ${a.length===1?'entry':'entries'}${query||filter||kind?btn('clear','Clear filters','all'):''}</div>${stats}`+
 (cur==='schedule'&&view==='calendar'?calendar(a):view==='board'&&taskKey(cur)?board(a):`<section class="card">${a.length?a.map((r,i)=>row(cur,r,i)).join(''):empty(cur)}</section>`)
}
const ymd=d=>d.toISOString().slice(0,10),stamp=(y,m,d)=>new Date(Date.UTC(y,m,d,12));
function occurs(r,d){
 let value=ymd(d);if(r.date&&value<r.date)return false;
 let f=r.frequency,refday=r.date?new Date(r.date+'T12:00:00Z'):null;
 if(f==='Daily')return true;if(f==='Weekdays')return d.getUTCDay()%6!==0;
 if(f==='Weekly')return r.day?d.toLocaleDateString('en-US',{weekday:'long',timeZone:'UTC'}).toLowerCase()===r.day.toLowerCase():refday?.getUTCDay()===d.getUTCDay();
 const interval={Monthly:1,Quarterly:3,Semiannually:6,Annually:12}[f];
 return interval&&refday?refday.getUTCDate()===d.getUTCDate()&&(d.getUTCMonth()-refday.getUTCMonth())%interval===0:value===r.date
}
function calendar(a){
 const [y,m]=month.split('-').map(Number),start=stamp(y,m-1,1),end=stamp(y,m,0).getUTCDate();
 const extras=['equipment','approvals','campaigns','compliance','alerts','inventory'].flatMap(k=>rows(k).filter(r=>match(r,query)&&(!filter||filter===r.status)&&(!kind||kind===r.cat)&&(k==='campaigns'||openTask(r))).map(r=>[k,r]));
 const dated=d=>[...a.filter(r=>occurs(r,d)).map(r=>['schedule',r]),...extras.filter(([k,r])=>(k==='campaigns'?r.date:k==='inventory'?r.expiry:r.due||r.date)===ymd(d))];
 const active=dated(new Date(selected+'T12:00:00Z'));
 const marks=new Set([...(state.journal||[]),...(state.comments||[]),...['queue','tickets','deliverables','reports','runs','results'].flatMap(k=>rows(k))].flatMap(x=>[x.date,x.closed,x.due]).filter(Boolean));
 const waiting=a.filter(r=>!r.date&&!['Daily','Weekdays'].includes(r.frequency)&&!(r.frequency==='Weekly'&&r.day));
 return `<div class="calcontrols"><label>Jump to date <input type="date" id="jump" value="${E(selected)}"></label>${btn('today','Today','btn')}<span class="keydot">Work or activity</span></div><div class="split cal"><section class="card"><div class="cap">${iconbtn('prev','left','Previous month')}<h2>${start.toLocaleDateString('en-US',{year:'numeric',month:'long',timeZone:'UTC'})}</h2>${iconbtn('next','right','Next month')}</div><div class="days">
 ${'Sun Mon Tue Wed Thu Fri Sat'.split(' ').map(s=>`<small>${s}</small>`).join('')}${'<span></span>'.repeat(start.getUTCDay())}
 ${Array.from({length:end},(_,i)=>{let d=stamp(y,m-1,i+1),n=dated(d).length;return btn('date:'+ymd(d),`${i+1}<small>${n||''}</small>`,(selected===ymd(d)?'active ':day()===ymd(d)?'today ':'')+(marks.has(ymd(d))?'mark':''),fmt(ymd(d))+' · '+n+' entries')}).join('')}</div><div class="caption">Counts show review slots and dated checks. Dots mark saved work. View details below.</div></section>
 <section class="card agenda"><div class="cap"><h2>Plan · ${fmt(selected)}</h2>${can()?iconbtn('plan','plus','Add to this date'):''}</div>${active.map(([k,r],i)=>row(k,r,i)).join('')||'<p class="empty">No matching work for this day.</p>'}</section></div>
 ${daily(selected)}${waiting.length?`<section class="card"><div class="cap"><h2>Review date needed</h2></div>${waiting.map((r,i)=>row('schedule',r,i)).join('')}</section>`:''}`
}
function board(a){
 const states=views.queue[3].split('|');
 return `<div class="board">${states.map(s=>{let tasks=a.filter(r=>(r.status||'Open')===s);return `<section data-drop="${s}"><div class="cap">${tag(s)} ${tasks.length}</div>${tasks.map(r=>`<a draggable="${can()}" data-drag="${r.id}" class="card" href="#${cur}/${r.id}"><strong>${E(r.title)}</strong><small>${E(r.owner||'Unassigned')} · ${E(fmt(r.due)||'No due date')}</small>${tag(r.priority)}</a>`).join('')}</section>`}).join('')}</div>`
}
function audit(){
 return `<div class="pagehead"><div><h1>Activity log</h1><p>${server?'Shared server activity':'Changes in this browser'} · ${events.length} recent events</p></div>${btn('csv',I('down',16)+'CSV','btn')}</div><section class="card">${events.map(e=>`<div class="event"><strong>${E(e.summary)}</strong><small>${E(e.user)} · ${E(new Date(e.at).toLocaleString())} · v${E(e.version)}</small></div>`).join('')||'<p class="empty">No changes logged yet.</p>'}</section>`
}
function popup(heading,body,cls=''){
 modal.className=cls;modal.innerHTML=`<div class="cap"><strong>${E(heading)}</strong>${iconbtn('close','close','Close')}</div><div class="inside">${body}<div role="alert" id="warn"></div></div>`;if(!modal.open)modal.showModal();modal.scrollTop=0
}
function values(k,r){
 if(k==='finance'&&r.id?.startsWith('ref-')&&!calc(r))return '<p class=caption>Historical reference only. Use Calculate for a new monthly result.</p>';if(k==='finance'){const c=calc(r);return c?`<div class="calculations">${[['Revenue',usd(c.sales)],['Operating result',usd(c.profit)],['Contribution margin',c.margin],['Break-even units',c.breakeven],['Variable costs',usd(c.variable)],['Fixed costs',usd(r.fixed)]].map(([n,v])=>`<div><small>${n}</small><strong>${v}</strong></div>`).join('')}</div>`:'<p>Enter all six amounts and counts. Use 0 for known zero costs.</p>'}
 if(k==='roi')return eq(r)?`<p>${eq(r)} · ${usd(r.income-r.expense)} operating contribution for this month</p>`:'';
 if(k==='results'&&full(r,'goal actual'))return `<p>Difference from target ${(r.actual-r.goal).toFixed(2)} ${E(r.unit)}</p>`;
 if(['inventory','analytics','bookings'].includes(k))return tag(status(k,r));
 return ''
}
const recordLabel=(k,r)=>k==='services'?r.id+' · '+r.title:r.title;
function checksFor(r){
 if(demo)return '';
 const retail=r.kind==='Retail'||r.id?.startsWith('R'),equipment=/BBL|MOXI|laser|SkinPen|facial|tattoo/i.test(r.title),inject=/toxin|inject|filler/i.test(r.cat);
 const ids=retail?['T006','T064','T066','T071','T077','T079','T073']:['T001','T005','T026','T040','T052','T061','T065','T072','T089','T102'];
 if(equipment)ids.push('T080','T082','T075');
 if(inject)ids.push('T078','T100','T101');
 const entries=ids.map(n=>find('templates',n)).filter(Boolean);
 return '<h3>Review plan for '+E(r.title)+'</h3><p class="caption">Open a check for its source and cadence. Assign it to add a dated task for this profile.</p><div class="card">'+entries.map(x=>'<div class="row">'+goto('templates/'+x.id,'<span class="desc"><strong>'+E(x.title)+'</strong><small>'+E(x.frequency)+' · '+E(x.owner)+'</small></span>','rowmain')+(can()?btn('assigncheck:'+r.id+':'+x.id,'Assign','all'):'')+'</div>').join('')+'</div>'
}
function detail(k,id){
 let r=find(k,id);if(!r)return;
 const related=[],fieldsHtml=fields(k).filter(f=>r[f]&&f!=='status'&&f!=='link'&&f!=='page').map(f=>{
 let v=r[f],target=ref[f]?find(ref[f],v):null;
 return `<div class="kv"><small>${E(labels[f])}</small><div>${target?goto(ref[f]+'/'+v,E(recordLabel(ref[f],target))+' '+I('right',13),'ref'):E(dates.includes(f)?fmt(v):v)}</div></div>`}).join('');
 for(const [f,dest] of Object.entries(ref))if(dest===k)for(let other of Object.keys(state.records))for(let rr of rows(other))if(rr[f]===id)related.push([other,rr]);
 for(let dest of ['tickets','queue'])for(let rr of rows(dest))if(rr.link==='#'+k+'/'+id&&!related.some(([sk,sr])=>sk===dest&&sr.id===rr.id))related.push([dest,rr]);
 const t=tag(status(k,r)),report=find('reports',r.report);
 const actions=[['tickets','queue','Assign task'],['tickets','reports','Log result'],['deliverables','reports','Log result'],['deliverables','approvals','Request review'],['deliverables','queue','Add task'],['services','queue','Add task'],['services','finance','Calculate P&L'],['services','research','Add research'],['services','campaigns','Plan content'],['templates','queue','Assign task'],['templates','runs','Log review'],['equipment','roi','Calculate ROI'],['queue','reports','Log result'],['schedule','queue','Add task'],['reports','results','Add measure']].filter(([u])=>u===k).map(([,dest,t])=>btn('related:'+dest+':'+k+':'+id,I('plus',15)+t,'btn')).join('');
 popup(`${title(k)}  /  ${id}`,`<div class="detailtop">${t}${can()?btn('edit:'+k+':'+id,I('pen',15)+' Edit','btn'):''}</div><h2>${E(r.title)}</h2>
 <div class="flex">${link(r.link,k==='reports'?'Open evidence':k==='services'?(demo?'View related record':'Open Doc'):k==='projects'?'Open folder':k==='deliverables'?'Open deliverable':'Open source','btn dark')}${r.page!==r.link?link(r.page,'Website'):''}${report?goto('reports/'+r.report,I('file',16)+'View report','btn'):''}${k==='team'?btn('draft:'+id,I('file')+'Prepare digest','btn'):''}${btn('discuss',I('chat',16)+'Discuss ('+remarks(k,id).length+')','btn')}${btn('copy:'+k+':'+id,I('out',16)+'Copy link','btn')}</div>
 ${values(k,r)}<div class="kvgrid">${fieldsHtml}</div>
 ${can()?`<div class="flex work">${actions}${k!=='tickets'?btn('related:tickets:'+k+':'+id,'Request change','btn'):''}${['queue','tickets','alerts','errors'].includes(k)&&openTask(r)?btn('complete:'+k+':'+id,I('stamp')+'Record outcome','btn dark'):''}</div>`:''}
 ${discussion(k,r)}${k==='services'?checksFor(r):''}${related.length?`<h3>Linked work</h3><section class="card">${related.map(([a,b],i)=>row(a,b,i)).join('')}</section>`:''}`,'drawer');bindMessage(k,id)
}
function input(k,f,r){
 let v=r[f]??'',fieldType=numeric.includes(f)?'number':dates.includes(f)?'date':f==='time'||f==='month'?f:'text';
 let req=f==='title'||k==='finance'&&['month','service','price','cost','fixed','units','labor','other'].includes(f)||k==='roi'&&['month','equipment','capital','income','expense'].includes(f)||k==='reports'&&['date','result'].includes(f);
 const props=`name="${f}" ${req?'required':''}`,area=['notes','result','body','action','watch','video','supply'].includes(f);
 const op=k==='tickets'&&f==='kind'?ticketType:f==='status'?views[k][3]:opts[f];let el;
 if(ref[f]){const dest=ref[f];el=`<select ${props}><option value="">Choose…</option>${rows(dest).map(x=>`<option value="${x.id}"${x.id===v?' selected':''}>${E(recordLabel(dest,x))}</option>`).join('')}</select>`}
 else if(op){let list=op.split('|');if(v&&!list.includes(v))list.push(v);if(k==='approvals'&&f==='status'&&session.role!=='admin')list=['Pending'];el=`<select ${props}>${options(list,v,'Select…')}</select>`}
 else if(area)el=`<textarea rows="${f==='body'?7:3}" ${props}>${E(v)}</textarea>`;
 else el=`<input ${props} type="${fieldType}" value="${E(v)}" ${fieldType==='number'?`step="${['units','visits','leads','bookings','capacity','cancel','rebook'].includes(f)?'1':'any'}" ${['actual','goal','sales'].includes(f)?'':'min="0"'} `:''} ${f==='link'||f==='page'?'placeholder="https://…"':f==='day'?'placeholder="Monday"':f==='owner'?'list="owners"':''}>`;
 return `<label class="${area||['title','link','page','service','template','report','deliverable'].includes(f)?'wide':''}">${f==='price'&&k==='finance'?'Net price per unit ($)':E(labels[f])}${req?' *':''}${el}</label>`
}
function edit(k,id='',defaults={}){
 if(!can())return;
 let orig=id&&find(k,id);if(orig&&k==='approvals'&&orig.status!=='Pending'&&session.role!=='admin')return fail(Error('An administrator must edit this decision.'));
 const r=orig||{kind:k==='tickets'?'Change request':'',status:({deliverables:'Planned',reports:'In review',runs:'Manual review',templates:'Proposed',equipment:'Review',services:'Proposed'})[k]||views[k][3].split('|')[0],date:k==='schedule'?'':day(),month:day().slice(0,7),priority:'Normal',...defaults};
 popup((orig?'Edit · ':'New · ')+title(k),`<p>${E(views[k][4])} No patient identifiers.</p>
 <form id="entry"><div class="formgrid">${['title',...fields(k)].map(f=>input(k,f,r)).join('')}</div><datalist id="owners">${uniq([...rows('team').map(x=>x.title),...rows('queue').map(x=>x.owner)]).map(x=>`<option value="${E(x)}">`).join('')}</datalist><div id="calcs"></div><div role="alert" id="problem"></div>
 <div class="formbtn">${orig?btn('delete:'+k+':'+id,'Delete','danger'):''}${btn('close','Cancel','btn')}<button class="btn dark" type="submit">Save ${I('check',16)}</button></div></form>`,'drawer');
 const form=$('#entry'),data=()=>Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
 form.oninput=()=>{$('#calcs').innerHTML=values(k,data())};form.oninput();
 form.onsubmit=async e=>{
 e.preventDefault();try{
 const v={...orig,...data(),id:id||uid()};if(!v.title)throw Error('Give this entry a title.');
 if([v.link,v.page].some(s=>s&&!valid(s)))throw Error('Use a full https:// link or valid workspace page.');
 if(k==='schedule'&&v.frequency==='Weekly'&&v.day&&!/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)$/i.test(v.day))throw Error('Enter the day of the week, such as Monday.');
 if(k==='schedule'&&v.frequency==='Once'&&!v.date)throw Error('Choose a date for this review.');
 if(k==='finance'&&rows(k).some(x=>x.service===v.service&&x.month===v.month&&x.id!==id))throw Error('That month already has a model for this entry. Edit the existing model.');
 if(k==='roi'&&+v.capital<=0)throw Error('Enter a positive investment amount.');
 if(k==='tickets'&&v.kind==='Day note'){
 if(!v.notes&&!v.result)throw Error('Enter your day note in Notes.');
 v.status='Done';v.closed=v.date||day();v.result=v.notes||v.result
 }
 if(taskKey(k)&&v.status==='Done'&&!v.result)throw Error('Record the result before closing this action.');
 if(['reports','compliance'].includes(k)&&v.status==='Verified'&&(!v.result||!v.link||!v.owner||!v.date))throw Error('Verification requires a date, owner, result and evidence link.');
 if(k==='approvals'&&v.status!=='Pending'&&(!v.result||!v.owner||!v.date))throw Error('Add the decision reason, date and responsible person.');
 if(['alerts','research'].includes(k)&&v.link&&rows(k).some(x=>x.id!==id&&x.link===v.link&&x.service===v.service&&x.published===v.published))throw Error('This source and date are already recorded for that service.');
 if(k==='reports'&&!v.result)throw Error('Enter the result.');
 const n=structuredClone(state);n.records[k]=orig?rows(k).map(x=>x.id===id?v:x):[v,...rows(k)];
 if(k==='reports'&&v.deliverable){let d=n.records.deliverables?.find(x=>x.id===v.deliverable);if(d){d.report=v.id;d.result=v.result}}
 if(k==='reports'&&orig?.deliverable&&orig.deliverable!==v.deliverable){let d=n.records.deliverables.find(x=>x.id===orig.deliverable);if(d?.report===id){d.report='';d.result=''}}
 if(k==='runs'&&v.status==='Failed'&&orig?.status!=='Failed')n.records.errors=[{id:uid(),title:v.title,owner:v.owner,date:v.date,status:'Open',priority:'High',notes:v.result||v.notes,link:'#runs/'+v.id},...(n.records.errors||[])];
 await save(n,(orig?'Updated ':'Added ')+title(k)+' · '+v.title.slice(0,100));go(k,v.id)
 }catch(e){$('#problem').textContent=e.message;$('#problem').scrollIntoView({block:'nearest'})}}
}


function download(name,body,type){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([body],{type}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function csv(){
 const a=cur==='audit'?events:filtered(),keys=cur==='audit'?['at','user','summary','version']:['id','title',...fields(cur),'computed',...(cur==='finance'?['sales','profit','margin','breakeven']:[])];
 const quote=x=>'"'+String(x??'').replace(/^[\s]*[=+@-]/,v=>"'"+v).replaceAll('"','""')+'"';
 const cells=a.map(r=>{let x=cur==='finance'?calc(r)||{}:{};return keys.map(k=>quote(k==='computed'?status(cur,r):x[k]??r[k]))});
 download(`amor-${cur}-${day()}.csv`,'\ufeff'+[keys.map(quote),...cells].map(r=>r.join(',')).join('\r\n'),'text/csv')
}
function search(){
 popup('Workspace search',`<div class="field">${I('search')}<input type="search" id="allsearch" placeholder="Search files, treatments, tasks and results…" autocomplete="off"></div><div id="hits"></div>`);
 let q=$('#allsearch');q.oninput=()=>{let pages=Object.keys(views).filter(k=>title(k).toLowerCase().includes(q.value.trim().toLowerCase()));
 let results=Object.keys(state.records).flatMap(k=>rows(k).filter(r=>match(r,q.value)||remarks(k,r.id).some(c=>match(c,q.value))).map(r=>[k,r]));
 $('#hits').innerHTML=`<div class="count">${pages.length} sections · ${results.length} records</div><div class="picks">${pages.slice(0,q.value?30:8).map(k=>goto(k,I(icon(k))+title(k),'btn')).join('')}</div>${results.slice(0,55).map(([k,r])=>goto(k+'/'+r.id,I(icon(k))+`<span><strong>${E(r.title)}</strong><small>${title(k)} · ${E(r.cat||r.status||r.id)}</small></span>`,'hit')).join('')}${results.length>55?'<small>Showing first 55. Type to narrow the results.</small>':''}`};q.oninput();q.focus()
}
function draft(r){
 let a=[...rows('queue'),...rows('tickets')].filter(t=>openTask(t)&&t.owner&&[r.owner,r.title,r.role].some(w=>w?.toLowerCase().replace(/ lead$/,'')===t.owner.toLowerCase().replace(/ lead$/,'')));
 let txt=(r.body||r.notes||r.title).replaceAll('[date]',fmt(day()))+'\n\n'+(a.length?'Assigned actions\n'+a.map(t=>'• '+t.title+(t.due?' — '+fmt(t.due):'')).join('\n'):'No open actions matched this role.');
 popup('Briefing draft · '+r.title,`<p>Review the role, source records and any bracketed text. No email is sent.</p><textarea id="draft" rows="14">${E(txt)}</textarea><div class="flex">${btn('copydraft','Copy draft','btn dark')}</div>`)
}
function settings(){
 popup('Workspace settings',`<h2>${E(sessionName())}</h2><p>${server?'Signed in as '+E(session.role)+'. Changes are saved on this private server.':demo?'The tour uses public Amor information. Your changes stay in this browser. Sign in to the private workspace for shared records.':'The file contains private business records. Changes are saved in this browser for this file location. Export a backup before moving the file or changing devices.'}</p><div class="picks"><a class="btn dark" href="https://amor-med-spa-operations.amor-7467.chatgpt.site/">Sign in to team dashboard</a>${goto('audit',I('history')+'Activity log','btn')}${goto('integrations',I('plug')+'Connections','btn')}${btn('backup',I('down')+'Export backup','btn dark')}${server?btn('logout','Sign out','btn'):btn('name','Comment as '+E(who()),'btn')}${demo?btn('reset','Restore guest dashboard','btn'):''}</div>${!demo&&session.role==='admin'?'<label>Restore workspace data from a dashboard backup<input id="restore" type="file" accept=".json"></label><p>Restoring replaces the current records. The activity log is retained. A server restore keeps existing signed discussions. Download a backup first.</p>':''}<p class="caption">No publishing, staff messages or changes to source systems from this page. Keep patient details in approved systems.</p>`);
 if($('#restore'))$('#restore').onchange=async e=>{try{let file=e.target.files[0];if(!file)return;let data=JSON.parse(await file.text());if(data.workspace!=='amor-private-1')throw Error('Select a private Amor dashboard backup.');validate(data.state);if(confirm('Replace this workspace with '+file.name+'?')){if(server)data.state.comments=state.comments||[];await save(data.state,'Restored workspace backup');go('home')}}catch(err){fail(err)}}
}
async function action(a,k,id,p){
 if(a==='backcal'){document.querySelector('.calcontrols').scrollIntoView({block:'start',behavior:'smooth'});return}
 if(a==='menu')return document.body.classList.toggle('menu');
 if(a==='toggle')return document.body.classList.toggle('compact');
 if(a==='close'){dismiss();return}
 if(a==='reply'){$('#message').dataset.reply=k;$('#respond').innerHTML=btn('unreply','Reply to '+E((state.comments||[]).find(x=>x.id===k)?.author)+' ×','btn');$('#message').elements.text.focus();return}
 if(a==='unreply'){$('#message').dataset.reply='';$('#respond').innerHTML='';return}
 if(a==='discuss'){$('#conversation').scrollIntoView({block:'center'});$('#message')?.elements.text.focus({preventScroll:true});return}
 if(a==='assigncheck'){
 const svc=find('services',k),t=find('templates',id);
 const prev=rows('queue').find(u=>u.service===k&&u.template===id&&openTask(u));
 if(prev){go('queue',prev.id);return}
 return edit('queue','',{title:svc.title+' · '+t.title,owner:t.owner,template:id,service:k,cat:t.cat,link:svc.link,notes:[t.notes,t.source,svc.action,svc.metric].filter(Boolean).join('\n')})
 }
 if(a==='ticket'||a==='daynote'||a==='taskday'){if(cur==='schedule')returnDay=selected;return edit(a==='taskday'?'queue':'tickets','',{date:cur==='schedule'?selected:day(),kind:a==='daynote'?'Day note':'Change request',title:a==='daynote'?'Day note · '+fmt(selected):''})}
 if(a==='name'){const v=prompt('Display name for local comments. This is not a signed-in identity.',who());if(v?.trim()){sessionStorage.setItem('amor-display',v.trim().slice(0,60));settings()}return}
 if(a==='settings')return settings();
 if(a==='sync'){const fresh=await api('state');if(fresh.version!==version){state=fresh.state;version=fresh.version;events=(await api('audit')).events;stale=false;route();note('Loaded team updates.')}else note('Up to date.');return}
 if(a==='backup')return download(`amor-${demo?'public':'private'}-${day()}-v${version}.json`,JSON.stringify({workspace:demo?'amor-website-1':'amor-private-1',state,version,events},null,2),'application/json');
 if(a==='reset'&&demo&&confirm('Discard your edits and restore the guest dashboard?')){localStorage.removeItem(key);location.reload();return}
 if(a==='logout'){await api('logout',{});location.reload();return}
 if(a==='csv')return csv();
 if(a==='search')return search();
 if(a==='new'){popup('Create a record',`<div class="newgrid">${[...new Set([cur,'tickets','deliverables','reports','queue','approvals','results',...Object.keys(views)])].filter(n=>!['home','audit'].includes(n)).map((n,i)=>btn('add:'+n,`<span class="tile t${i%5}">${I(icon(n))}</span>${title(n)}`)).join('')}</div>`);return}
 if(a==='add')return edit(k);
 if(a==='edit')return edit(k,id);
 if(a==='complete'){const r=find(k,id);edit(k,id);$('#entry').elements.status.value=taskKey(k)?'Done':'Resolved';$('#entry').elements.result.focus();return}
 if(a==='related'){
 let r=find(id,p),f=Object.keys(ref).find(f=>ref[f]===id),defaults={owner:r.owner||'',service:r.service||'',cat:r.cat||'',link:r.link||''};
 if(f)defaults[f]=p;
 if(k==='queue')Object.assign(defaults,{title:r.title,notes:r.action||r.notes||'',link:id==='tickets'?'#tickets/'+p:defaults.link,due:r.due||''});
 if(k==='finance'||k==='roi')defaults.title=r.title;
 if(k==='campaigns')defaults.notes=r.video||'';
 if(k==='research')defaults.notes=r.watch||'';
 if(k==='reports'){defaults.title=r.title+' · '+fmt(day());if(!defaults.deliverable)defaults.deliverable=r.deliverable||''}
 if(k==='tickets'){defaults.link='#'+id+'/'+p;defaults.title='Review '+r.title;defaults.notes='Related to '+title(id)+' · '+r.title;defaults.owner=''}
 if(k==='approvals')defaults.title='Review '+r.title;
 return edit(k,'',defaults)
 }
 if(a==='delete'){if(remarks(k,id).length)throw Error('Records with discussion must stay available. Update their status instead.');let item=find(k,id);for(let [f,target] of Object.entries(ref))if(target===k&&Object.values(state.records).some(z=>z.some(x=>x[f]===id)))throw Error('This record is linked to other work. Remove its associations before deleting.');
 if(confirm('Delete “'+item.title+'” from the dashboard? Source files will remain unchanged.')){const n=structuredClone(state);n.records[k]=rows(k).filter(x=>x.id!==id);await save(n,'Deleted '+title(k)+' · '+item.title.slice(0,100));go(k)}return}
 if(a==='draft')return draft(find('team',k));
 if(a==='copy'||a==='copydraft'){let txt=a==='copydraft'?$('#draft').value:location.href.split('#')[0]+'#'+k+'/'+id;try{await navigator.clipboard.writeText(txt);$('#warn').innerText=a==='copy'?'Link copied. Access depends on this workspace.':'Draft copied.'}catch{prompt('Copy the text below',txt)}return}
 if(a==='mode'){view=k;draw();return}
 if(a==='plan')return edit('schedule','',{date:selected,frequency:'Once'});
 if(a==='clear'){filter=kind=query=sort='';draw();return}
 if(['prev','next','today','date','earlier','later'].includes(a)){
 let [y,m]=month.split('-').map(Number);selected=['earlier','later'].includes(a)?ymd(stamp(+selected.slice(0,4),+selected.slice(5,7)-1,+selected.slice(-2)+(a==='later'?1:-1))):a==='today'?day():a==='date'?k:ymd(stamp(y,m-(a==='prev'?2:0),1));jump(selected);if(a!=='next'&&a!=='prev')$('.daily').scrollIntoView({block:'start',behavior:'smooth'})
 }
}
document.addEventListener('click',e=>{
 const anchor=e.target.closest('a[href^="#"]');
 if(anchor){
 if(anchor.closest('.daily,.agenda')&&cur==='schedule')returnDay=selected;
 else if(!modal.open||!anchor.hash.includes('/'))returnDay=null;
 document.body.classList.remove('menu');if(modal.open)modal.close();if(anchor.hash===location.hash){e.preventDefault();route()}return}
 const target=e.target.closest('[data-do]');if(target){e.preventDefault();document.body.classList.toggle('menu',target.dataset.do==='menu'&&document.body.classList.contains('menu'));action(...target.dataset.do.split(':')).catch(fail)}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('menu');if(!$('#entry')&&state&&e.key.toLowerCase()==='k'&&(e.metaKey||e.ctrlKey)){e.preventDefault();search()}});
document.addEventListener('input',e=>{if(e.target.id==='query'){query=e.target.value;showList()}});
document.addEventListener('change',e=>{let t=e.target;if(t.id==='jump'&&t.value){jump(t.value);$('.daily').scrollIntoView({block:'start',behavior:'smooth'})}if(['kind','sort','filter'].includes(t.id)){if(t.id==='kind')kind=t.value;if(t.id==='sort')sort=t.value;if(t.id==='filter')filter=t.value;showList()}});
modal.addEventListener('click',e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left||e.target===modal&&e.clientX>modal.getBoundingClientRect().right)dismiss()});
function dismiss(){
 if(returnDay){let d=returnDay;returnDay=null;modal.close();history.replaceState(null,'','#schedule/'+d);route();$('.daily')?.scrollIntoView({block:'start'});return}
 if(location.hash.includes('/')&&cur!=='schedule')history.replaceState(null,'','#'+cur);else if(cur==='schedule')history.replaceState(null,'','#schedule/'+selected);modal.close()}
 modal.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
let dragging='';
document.addEventListener('dragstart',e=>{let t=e.target.closest('[data-drag]');if(t&&can()){dragging=t.dataset.drag;e.dataTransfer.setData('text/plain',dragging)}});
document.addEventListener('dragend',()=>dragging='');
document.addEventListener('dragover',e=>{if(dragging&&e.target.closest('[data-drop]'))e.preventDefault()});
document.addEventListener('drop',async e=>{let area=e.target.closest('[data-drop]');if(area&&dragging&&can()){e.preventDefault();let n=structuredClone(state),r=n.records[cur].find(x=>x.id===dragging);if(!r||r.status===area.dataset.drop)return;
 r.status=area.dataset.drop;if(r.status==='Done'&&!r.result){r.result=prompt('What was the outcome?')?.trim();if(!r.result)return}
 try{await save(n,'Moved '+r.title.slice(0,90)+' to '+r.status)}catch(err){fail(err)}}});
window.addEventListener('hashchange',route);
window.addEventListener('storage',e=>{if(!server&&e.key===key){stale=true;note('Changes saved in another tab. Reload for the latest version.')}});
start().catch(e=>{app.innerHTML=`<div class="empty"><h2>Cannot open the workspace</h2><p>${E(e.message)}</p><a class="btn" href="">Reload</a></div>`});



(() => {
'use strict';
const tips = {"home": {"title": "Your day at a glance", "body": "Start with your service catalog. The cards beside it open the records behind each total. Use the day planner to see work for a specific date.", "try": "Tap Open tasks to see what’s waiting."}, "schedule": {"title": "Make room for the day", "body": "Pick a date to see that day’s tasks, notes and results. Use the arrows to step through each day.", "try": "Select a date in the highlighted calendar control."}, "tickets": {"title": "Keep each idea together", "body": "A quick note can become a website change, a staff question or a story for the spa. Replies stay with the original request.", "try": "Choose Add entry and select Article idea under Type."}, "deliverables": {"title": "Find the finished work", "body": "See what’s ready to use and what still needs a review. A deliverable can hold the final file and its supporting report.", "try": "Sort by Newest date to bring recent work to the top."}, "reports": {"title": "See what changed", "body": "A useful report answers two questions. What happened, and where can you check the evidence?", "try": "Start an entry and look for the Result and source fields."}, "queue": {"title": "See where work stands", "body": "Follow each task from the first assignment through the final outcome. The board groups the work by status.", "try": "Switch from List to Board."}, "approvals": {"title": "Keep decisions easy to trace", "body": "Record who reviewed an idea and why they approved or declined it. Publishing stays a separate step.", "try": "Open Add entry and explore the Status choices."}, "services": {"title": "Know each treatment at a glance", "body": "A service profile brings together appointment time, supplies, follow-up checks and a content idea for the team.", "try": "Filter by a treatment name, such as facial."}, "templates": {"title": "Make recurring work easier", "body": "A template gives a recurring check a clear owner, source and destination. You decide when to assign it.", "try": "Enter weekly in the filter to find recurring reviews."}, "research": {"title": "Keep the evidence close", "body": "Save a study or manufacturer notice with its publication date and the question it raises for the spa.", "try": "Open Add entry and find the Publication date field."}, "campaigns": {"title": "Plan the next spa story", "body": "Keep a Reel, seasonal facial or product tip together with its channel and proposed date. Drafts stay here until you publish them elsewhere.", "try": "Start an entry and type Instagram in Channel."}, "pages": {"title": "Improve the path to booking", "body": "Track one page at a time, from the first treatment question to the booking button. Use a single record for a shared page.", "try": "Start a page review titled Check the booking button."}, "analytics": {"title": "See which pages lead to visits", "body": "Use counts from the same page, channel and date to compare traffic with confirmed bookings.", "try": "A booking rate needs matched visit and booking totals."}, "local": {"title": "Keep local details current", "body": "Collect Google Business changes, review replies and local offers in one place. You can prepare a response here before posting it.", "try": "Start a draft titled Holiday hours."}, "compliance": {"title": "Spot missing checks early", "body": "Track the next review and link to the approved log. Signatures and clinical records stay in the authorized system.", "try": "Open Add entry and select Per SOP under Frequency."}, "alerts": {"title": "Give safety concerns priority", "body": "Track the source, urgency and responsible role without client details. Use the spa’s emergency process immediately for urgent issues.", "try": "Find the Priority choices in a new entry."}, "inventory": {"title": "Catch a low shelf early", "body": "Compare stock with your reorder level and unit cost with your target. Flags appear as you enter the figures.", "try": "Try 2 on hand and a reorder level of 3."}, "equipment": {"title": "Stay ahead of maintenance", "body": "Keep the next service date and manufacturer instructions close to each device. Use the interval specified for that model.", "try": "Choose Add entry and find the Due date field."}, "brands": {"title": "Keep supplier details handy", "body": "Give each product line a home for vendor details, ordering references and packaging notes.", "try": "Start an entry and find the Vendor field."}, "team": {"title": "Prepare a more useful briefing", "body": "Give each role a short daily note. A saved role can pull matching open requests and tasks into a draft for review.", "try": "Choose Add entry and sketch a front desk greeting in Briefing draft."}, "bookings": {"title": "See how the schedule fills", "body": "Use daily totals from Zenoti to compare appointments with available slots. Leave client names and details in Zenoti.", "try": "Try 8 bookings and 10 available slots to see the fill rate."}, "finance": {"title": "Find the break-even point", "body": "See how price, supplies, staff time and fixed costs affect a treatment’s monthly result. Change the volume to test a quieter month.", "try": "Use a reconciled monthly statement before saving a result."}, "roi": {"title": "Review a device’s return", "body": "Compare the income a device generated this month with its operating costs and original investment.", "try": "Try a $10,000 investment, $900 income and $300 in costs."}, "results": {"title": "Measure progress toward a goal", "body": "Compare the actual result with a target in the same units, such as new memberships this month.", "try": "Enter 12 under Actual and 10 under Goal to preview the difference."}, "projects": {"title": "Go straight to the source", "body": "Keep the folder for each area of the spa close to the work it supports. The original folder’s access settings still apply.", "try": "Use the filter to look for a project by topic."}, "library": {"title": "Find a document quickly", "body": "Keep the current guide, manual or report within reach by saving a link to the original file.", "try": "Type a word from a document title into the filter."}, "history": {"title": "Pick up an earlier decision", "body": "Search the conversation records available here. A partial archive may leave gaps in the discussion.", "try": "Filter by a topic you remember discussing."}, "roadmap": {"title": "See what comes next", "body": "Follow each stage of the workspace from planning through completion. Notes can explain what still needs a decision.", "try": "Start an entry and look for the Blocked status."}, "integrations": {"title": "Know what’s connected", "body": "A saved link opens the original source. Check the status and notes before relying on a live feed.", "try": "Search for a system by name in the filter."}, "runs": {"title": "Keep a record of checks", "body": "Log what was reviewed and what happened. Recording a check here won’t start a scheduled task.", "try": "Open Add entry to see the Manual review option."}, "errors": {"title": "Give every issue a next step", "body": "Track a missing report or failed check with a responsible person and a due date. Record the fix when it’s resolved.", "try": "Choose Due first in the sort menu."}, "audit": {"title": "See the changes you made", "body": "Review recent saves in this workspace, including when each change happened. In the browser version, this history stays on this device.", "try": "Choose CSV to download the activity log."}};
const seasonal=document.body.dataset.celebration==='gift';
const base=document.body.dataset.media||'';
const extra={
  search:['home','Workspace search','Find a thread in seconds','Search across titles, saved details, and comments without opening every section. You can also press ⌘K or Ctrl+K.','Search for “facial” and pick a result.'],
  create:['home','New entries','Capture an idea quickly','The New button starts an entry from anywhere. Choose a request, a deliverable, a measurement, or a report.','Open the menu to see all the options.'],
  daywork:['schedule','Daily history','Look back at a day','Pending and completed work appear beside comments, edits, reports and outputs. The arrows move one day at a time.','Choose a day and leave a note for the team.'],
  threads:['tickets','Threaded replies','Give feedback in context','Every record has a discussion. A reply quotes the original comment, so the writer can tell exactly what you mean.','Open an existing request and look for Discuss.'],
  track:['deliverables','Linked work','Follow a result to its source','Use the log icon beside a deliverable to see the result, review date and supporting evidence.','Follow the first available report.'],
  transfer:['deliverables','Filters & export','Take a list with you','Narrow a list by status or group and change the order. CSV downloads the matching rows for your own review.','Try a status filter, then clear it.'],
  account:['home','Workspace settings','Keep your work safe','The download button opens backups and activity. In a shared workspace, the lock opens your account controls.','Explore the backup and connection options.']
};
const chapters=group.map(([name,list])=>[name,list.split(' ')]);
chapters[0][1]=['home','schedule','daywork','tickets','threads','deliverables','track','reports','queue','approvals'];
chapters.push(['Tools',['search','create','transfer','account']]);
const steps=chapters.flatMap(([chapter,keys])=>keys.map(key=>{
 const x=extra[key], page=x?x[0]:key;
 return {chapter,key,page,name:x?x[1]:title(key),...x?{title:x[2],body:x[3],try:x[4]}:tips[key]}
}));
const parcel=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C12-1 1 2 6 7c1 1 3 1 6 1ZM12 8c0-9 11-6 6-1-1 1-3 1-6 1Z"/></svg>`;
const sym=(n,s=16)=>I(n,s);
const box=document.createElement('dialog'), guide=document.createElement('section');
box.id='am-welcome';box.setAttribute('aria-labelledby','am-greeting');
guide.id='am-guide';guide.setAttribute('role','region');guide.setAttribute('aria-label','Interactive dashboard tour');guide.hidden=true;
document.body.append(box,guide);
const pick=(act,t,c='',label='')=>`<button type="button" data-am="${act}" class="${c}" ${label?`aria-label="${E(label)}" title="${E(label)}"`:''}>${t}</button>`;
let ready=false,active=false,pos=0,spot=null,paused=false,slot='';
const storageFor=()=>seasonal?sessionStorage:localStorage;
const read=(k,other=null)=>{try{return (k==='seen'?storageFor():localStorage).getItem(slot+k)??other}catch{return other}};
const write=(k,v)=>{try{(k==='seen'?storageFor():localStorage).setItem(slot+k,v)}catch{}};
const seen=()=>new Set((read('visited','')).split(',').filter(Boolean));
const resume=()=>Math.max(0,Math.min(steps.length-1,Number(read('step'))||0));
const setSeen=()=>write('seen','yes');
const focusLauncher=()=>document.querySelector('#am-launch')?.focus({preventScroll:true});
const addLauncher=()=>{
 const head=app.querySelector('.shell header');if(!head||head.querySelector('#am-launch')||!state)return;
 const launch=document.createElement('button');launch.type='button';launch.id='am-launch';launch.dataset.am='welcome';
 launch.title='Welcome and guided tour';launch.setAttribute('aria-label',launch.title);
 launch.innerHTML=parcel+'<span>Tour</span>';head.querySelector('.find').after(launch);
 if(!ready){
  ready=true;slot='amor-focus-v3:'+(server?'server:'+session.user:offline?'local':seasonal?'gift':'public')+':';
  if(!modal.open&&cur==='home'&&(!location.hash||location.hash==='#home')&&(seasonal||day()<='2027-01-06'||!read('seen')))welcome()
 }
};
function stopFilm(){
 const v=box.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load();v.remove()}
}
function welcomeMotion(){
 const area=box.querySelector('.am-picture');
 if(!area||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const v=document.createElement('video');
 v.muted=true;v.defaultMuted=true;v.loop=true;v.autoplay=true;v.playsInline=true;
 for(const key of ['muted','loop','autoplay','playsinline','webkit-playsinline','disablepictureinpicture'])v.setAttribute(key,'');
 v.setAttribute('aria-hidden','true');
 v.addEventListener('playing',()=>area.classList.add('am-running'),{once:true});
 const fallback=()=>{if(v.isConnected){area.classList.remove('am-running');v.remove()}};
 v.addEventListener('error',fallback,{once:true});
 v.src=base+'amor-motion.mp4';area.append(v);v.play().catch(fallback);
}
box.addEventListener('close',stopFilm);
function showPage(next,markup){
 stopFilm();
 box.dataset.screen=next;box.innerHTML=pick('leave',sym('close',18),'am-x','Close welcome')+markup;
 if(!box.open)box.showModal();box.scrollTop=0;
 if(next==='greeting')welcomeMotion();
 (box.querySelector('.am-cta, .am-index button')||box.querySelector('.am-x'))?.focus({preventScroll:true});
}
function shine(){
 return Array.from({length:19},(_,i)=>`<i style="left:${(i*31+5)%98}%;top:${(i*13+7)%80}%;--wait:${-i*.63}s;--size:${i%4===0?'10px':'4px'}"></i>`).join('')
}
function welcome(){
 if(modal.open||!state)return;
 if(active)stop(false);
 
 const christmas=seasonal||day()<='2027-01-06';
 showPage('greeting',`<div class="am-spread"><div class="am-picture"><img src="${E(base)}amor-iphone.jpg" alt="An iPhone showing the dashboard rests against an Amor Christmas present">${shine()}</div>
 <div class="am-card"><div class="am-logo">${logo}</div><div class="am-stars" aria-hidden="true"><b></b>✦<b></b></div>
 <h1 id="am-greeting">${christmas?'Merry<br><em>Christmas!</em>':'Welcome<br><em>to Amor</em>'}</h1>
 <h2>${christmas?'Unwrap your new Amor dashboard.':'Welcome to your Amor dashboard.'}</h2>
 <p class="am-dedication">You’re the heart of Amor.<br><em>Here’s your second brain.</em></p><p class="am-coffee">Before your first client, catch up on treatment news, see what’s due and find the spark for your next Reel.</p>
 ${pick('begin',`Take the interactive tour ${sym('arrow',19)}`,'am-cta')}
 <div class="am-under">${pick('index','Choose a feature')}${pick('open','Open dashboard')}</div>
 </div></div>`);
}
function index(){
 let visited=seen();
 showPage('index',`<div class="am-inner"><div class="am-kicker">${parcel} AMOR &nbsp; / &nbsp; GUIDED TOUR</div><h2 id="am-greeting">Explore your dashboard</h2>
 <p>${visited.size} of ${steps.length} stops visited. Pick a feature or start at the beginning.</p>
 <div class="am-under">${pick('begin',sym('history')+' Start over')}${pick('resume',visited.size?'Continue tour '+sym('arrow'):'Begin tour '+sym('arrow'))}</div>
 <div class="am-index">${chapters.map(([chapter,keys])=>`<section><h3>${E(chapter)}</h3>${keys.map(key=>{
 const n=steps.findIndex(x=>x.key===key),s=steps[n];return pick('jump-'+n,`${sym(icon(s.page))}<span>${E(s.name)}</span>${visited.has(key)?sym('stamp'):sym('right',14)}`,visited.has(key)?'am-done':'')}).join('')}</section>`).join('')}</div></div>`)
}
const beam=document.createElement('div'),shade=document.createElement('div'),pointer=document.createElement('i');
beam.id='am-spot';shade.id='am-scrim';pointer.id='am-pointer';
for(const el of [beam,shade,pointer]){el.setAttribute('aria-hidden','true');el.hidden=true;document.body.append(el)}
let raf=0,busySpot=false,previous=null,cuePending=false;
const reduceSpot=matchMedia('(prefers-reduced-motion: reduce)');
function cueSpot(){
 if(!active||paused)return;
 cuePending=true;scheduleSpot();
}
function fadeSpot(){
 cuePending=false;
 shade.getAnimations().forEach(a=>a.cancel());
 if(!reduceSpot.matches)shade.animate([{opacity:1},{opacity:0}],{duration:2500,easing:'ease-in-out'});
}
reduceSpot.addEventListener('change',()=>{
 if(reduceSpot.matches)for(const el of [shade,beam,guide])el.getAnimations().forEach(a=>a.cancel());
});
const hideBeam=()=>{beam.hidden=shade.hidden=pointer.hidden=true};
function clearSpot(){
 if(spot)spot.classList.remove('am-highlight');
 guide.classList.remove('am-typing');spotSize.disconnect();spot=null;hideBeam();
}
const clampSpot=(v,lo,hi)=>Math.min(Math.max(v,lo),Math.max(lo,hi));
function chooseTarget(){
 const k=steps[pos].key;
 const paths={
  home:'.realtile[href="#services"]',schedule:'#jump',daywork:'.daily [data-do="daynote"]',
  tickets:'.pagehead [data-do="add:tickets"]',threads:'#listing .rowmain',
  deliverables:'#sort',track:'#listing .shortcut',queue:'[data-do="mode:board"]',
  services:'#query',templates:'#query',projects:'#query',library:'#query',history:'#query',
  integrations:'#query',errors:'#sort',audit:'.pagehead [data-do="csv"]',
  search:'header .find',create:'header [data-do="new"]',account:'header [data-do="settings"]',transfer:'#filter'
 };
 const emptyFilter=paths[k]==='#query'&&!rows(steps[pos].page).length&&can();
 const preferred=emptyFilter?'.pagehead [data-do^="add:"]':paths[k]||'#listing .rowmain';
 for(const selector of [preferred,k==='daywork'?'.daily .dayhead':null,'.pagehead [data-do^="add:"]','#listing .rowmain','#query','.pagehead [data-do="csv"]']){
  const node=selector&&app.querySelector(selector);
  if(!node)continue;
  const target=node.closest('.field')||node;
  if(target.getClientRects().length&&target.offsetWidth&&target.offsetHeight)return target;
 }
}
function scheduleSpot(){
 if(raf||!active||paused)return;
 raf=requestAnimationFrame(()=>{raf=0;mark()});
}
const spotSize=new ResizeObserver(scheduleSpot);
function watchTarget(node){
 spotSize.disconnect();
 for(const n of [node,guide,app.querySelector('header'),...app.querySelectorAll('.page > *')]){
  if(n)spotSize.observe(n);
 }
}
function mark(){
 if(!active||paused||guide.hidden||modal.open||box.open){hideBeam();return}
 if(busySpot)return;busySpot=true;
 try{
 const vv=window.visualViewport,root=document.documentElement;
 const shell=app.querySelector('.shell');
 if(shell&&root.clientWidth<740){
  const narrow=vv?.scale>1.01&&vv.width>=280;
  shell.classList.toggle('am-zoomed',narrow);
  if(narrow){
   shell.style.setProperty('--am-view-width',Math.floor(vv.width)+'px');
   shell.style.setProperty('--am-pan-x',vv.offsetLeft+'px');
   shell.style.setProperty('--am-pan-y',vv.offsetTop+'px');
  }
 }
 const field=document.activeElement;
 const editing=app.contains(field)&&field.matches('input,textarea,select,[contenteditable=true]')&&
  (matchMedia('(pointer:coarse)').matches||root.clientWidth<740||vv?.height<innerHeight-100);
 guide.classList.toggle('am-typing',editing);
 const next=editing?(field.closest('.field')||field):chooseTarget();if(!next){clearSpot();return}
 if(spot!==next){
  spot?.classList.remove('am-highlight');spot=next;spot.classList.add('am-highlight');watchTarget(spot);
 }
 const css=getComputedStyle(guide),safe=side=>parseFloat(css.getPropertyValue('--am-safe-'+side))||0;
 const left=(vv?.offsetLeft||0)+safe('left'),top=(vv?.offsetTop||0)+safe('top');
 const w=Math.min(root.clientWidth,vv?.width||root.clientWidth)-safe('left')-safe('right');
 const h=Math.min(root.clientHeight,vv?.height||innerHeight)-safe('top')-safe('bottom');
 const short=h<500,edge=short?6:w<740?10:16,gap=short?14:w<740?17:20;
 const head=app.querySelector('header')?.getBoundingClientRect(),isHead=!!spot.closest('header');
 const pad=spot.closest('.tabs,header')?3:4;
 const topLimit=isHead?top+1:Math.max(top+edge,(head?.bottom||0)+8);
 let r=spot.getBoundingClientRect();
 // Reserve the whole control before measuring the guide. Never crop the ring to fit the guide.
 const cap=Math.floor(top+h-edge-gap-(isHead?r.bottom+pad:topLimit+r.height+pad*2)-2);
 guide.style.maxWidth=Math.floor(w-2*edge)+'px';
 guide.style.maxHeight=Math.max(56,cap)+'px';
 const sw=guide.offsetWidth,sh=guide.offsetHeight;
 const minTop=topLimit+pad,maxTop=top+h-edge-gap-sh-r.height-pad-1;
 if(!isHead&&(r.top<minTop-.5||r.top>maxTop+.5)){
  const anchor=minTop+Math.max(0,maxTop-minTop)*.34;
  window.scrollBy({top:r.top-anchor,behavior:'instant'});
  r=spot.getBoundingClientRect();
 }
 const x=Math.max(left+1,Math.floor(r.left-pad)),right=Math.min(left+w-1,Math.ceil(r.right+pad));
 const y=Math.max(top+1,Math.floor(r.top-pad)),bottom=Math.min(top+h-1,Math.ceil(r.bottom+pad));
 const center=(r.left+r.right)/2;
 const railRight=app.querySelector('.rail')?.getBoundingClientRect().right||0;
 const minX=Math.max(left+edge,railRight+8+sw+edge<=left+w?railRight+8:0);
 const px=clampSpot(Math.round(center-sw/2),minX,left+w-sw-edge);
 const py=editing?top+h-sh-edge:clampSpot(bottom+gap,top+edge,top+h-sh-edge);
 Object.assign(guide.style,{left:px+'px',top:py+'px',right:'auto',bottom:'auto'});
 if(x>r.left||right<r.right||y>r.top||bottom<r.bottom||py<bottom+10){hideBeam();return}
 const radius=(parseFloat(getComputedStyle(spot).borderTopLeftRadius)||6)+pad;
 Object.assign(beam.style,{left:x+'px',top:y+'px',width:right-x+'px',height:bottom-y+'px',borderRadius:radius+'px'});
 Object.assign(pointer.style,{left:clampSpot(center,px+21,px+sw-21)+'px',top:py+'px'});
 const rad=Math.min(radius,(bottom-y)/2,(right-x)/2);
 const cut='M'+(x+rad)+' '+y+'H'+(right-rad)+'Q'+right+' '+y+' '+right+' '+(y+rad)+
  'V'+(bottom-rad)+'Q'+right+' '+bottom+' '+(right-rad)+' '+bottom+
  'H'+(x+rad)+'Q'+x+' '+bottom+' '+x+' '+(bottom-rad)+
  'V'+(y+rad)+'Q'+x+' '+y+' '+(x+rad)+' '+y+'Z';
 const hole='path(evenodd,"M0 0H'+root.clientWidth+'V'+root.clientHeight+'H0Z '+cut+'")';
 shade.style.clipPath=CSS.supports('clip-path',hole)?hole:
  'polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,'+x+'px '+y+'px,'+right+'px '+y+'px,'+right+'px '+bottom+'px,'+x+'px '+bottom+'px,'+x+'px '+y+'px)';
 beam.hidden=shade.hidden=false;pointer.hidden=editing;
 const tag=steps[pos].key;
 if(previous!==tag||cuePending)fadeSpot();
 previous=tag;
 }finally{busySpot=false}
}
window.addEventListener('scroll',scheduleSpot,{passive:true,capture:true});
window.addEventListener('resize',scheduleSpot,{passive:true});
window.visualViewport?.addEventListener('resize',scheduleSpot);
window.visualViewport?.addEventListener('scroll',scheduleSpot);
document.fonts?.addEventListener('loadingdone',scheduleSpot);
app.addEventListener('focusin',scheduleSpot);
app.addEventListener('focusout',()=>{if(active)setTimeout(scheduleSpot,140)});
app.addEventListener('animationend',scheduleSpot);
app.addEventListener('transitionend',scheduleSpot);
app.addEventListener('load',scheduleSpot,true);
// Repositioning alone never resets the fade. Cue only deliberate interactions.
document.addEventListener('click',e=>{
 if(!active||modal.open)return;
 if(e.target.closest('[data-am="try"],[data-am="jump-'+pos+'"],[data-am="resume"],[data-am="leave"]')||spot?.contains(e.target))cueSpot();
},true);
modal.addEventListener('close',cueSpot);
function render(){
 const s=steps[pos],p=pos+1,c=steps.length;
 guide.hidden=false;guide.classList.toggle('am-small',paused);guide.scrollTop=0;
 let hint=s.try;
 if(rows(s.page).length&&['inventory','equipment','research','finance','campaigns','reports','team','local','compliance','approvals','runs','pages','brands','roadmap','errors','results'].includes(s.key))hint='Try it opens “'+rows(s.page)[0].title+'”.';
 if(s.key==='home')hint='Choose Try it to open the first service profile.';
 if(s.key==='daywork')hint='Choose Note to leave feedback on the selected date.';
 if(s.key==='threads'&&!rows('tickets').length)hint='Create a request, then open it and choose Discuss to start the thread.';
 if(['history','templates','integrations','projects','library'].includes(s.key)&&!rows(s.page).length)hint='Open a practice form to see which details you can record.';
 if(!rows(s.page).length&&['finance','analytics','results','bookings','inventory','roi'].includes(s.key))hint='Open the calculator or entry form to explore the fields without saving.';
 if(s.key==='queue'&&!rows('queue').length)hint='Try the Board view. Tasks you create will appear under their current status.';
 if(s.key==='audit'&&!events.length)hint='Your activity log will fill in as you save work. CSV exports this list.';
 if(!can()&&!['home','queue','schedule','threads','track','deliverables','search','account','audit','transfer'].includes(s.key))hint='View the available records. This account is read-only.';
 if(server&&s.key==='account')hint='Use the refresh icon to see the latest team changes.';
 const tools=pick('index',sym('list',17)+' '+p+' / '+c,'am-counter','Browse tour stops')+
 pick(paused?'unfold':'fold',paused?'Show tour':`<span aria-hidden="true">−</span>`,'am-fold',paused?'Expand tour':'Minimize tour')+
 pick('end',sym('close'),'am-exit','Exit tour');
 guide.innerHTML=`<div class="am-line" aria-hidden="true"><b style="width:${100*p/c}%"></b></div>
 <div class="am-ghead"><div class="am-tag">${sym(icon(s.page))}<span>${E(s.name)}</span></div>${tools}</div>
 ${paused?'':`<div class="am-learning" aria-live="polite"><h3>${E(s.title)}</h3><p>${E(s.body)}</p><div class="am-exercise">${sym('spark')}<span>${E(hint)}</span></div></div>
 <div class="am-foot">${pick('back',sym('left',15)+' Back','am-back')}${pick('try',sym('out',14)+' Try it','am-try')}${pick('next',(p===c?'Finish':'Next')+' '+sym('arrow'),'am-next')}</div>`}`;
 measure();mark();requestAnimationFrame(mark)
}
function measure(){if(active)document.documentElement.style.setProperty('--am-bottom',(guide.offsetHeight+110)+'px')}
function step(indexNumber,focus=false){
 if(modal.open)return;
 if(box.open)box.close();
 setSeen();document.body.classList.remove('menu');
 
 pos=Math.max(0,Math.min(indexNumber,steps.length-1));active=true;paused=false;document.body.classList.add('am-touring');
 clearSpot();const s=steps[pos],set=seen();set.add(s.key);write('visited',[...set].join(','));write('step',pos);write('done','no');
 query=filter=kind=sort='';view=s.page==='schedule'?'calendar':'list';returnDay=null;
 history.replaceState(null,'','#'+s.page);route();window.scrollTo(0,0);render();
 if(focus)guide.querySelector('[data-am="next"]')?.focus({preventScroll:true})
}
function stop(focus=true){
 clearSpot();previous=null;active=false;paused=false;guide.hidden=true;document.body.classList.remove('am-touring');
 document.documentElement.style.removeProperty('--am-bottom');if(focus)focusLauncher()
}
function leave(){
 setSeen();box.close();if(active){paused=false;render()}else focusLauncher()
}
function finish(){
 const n=seen().size;write('done','yes');write('step',0);stop(false);
 showPage('finish',`<div class="am-inner am-end"><div class="am-logo">${logo}</div><div class="am-stars"><b></b>✦<b></b></div><h2 id="am-greeting">${n===steps.length?'You’ve seen it all.':'Ready for the day?'}</h2>
 <p>${n} of ${steps.length} stops visited. Use the gift icon to revisit any feature.</p>
 ${pick('planner','Open my day planner '+sym('calendar'),'am-cta')}
 <div class="am-under">${pick('index','Browse features')}${pick('open','Go to overview')}</div></div>`)
}
function attempt(){
 if(!active||modal.open)return;
 const s=steps[pos],k=s.key;
 if(cur!==s.page)step(pos);
 if(!can()&&!['home','queue','schedule','threads','track','deliverables','search','account','audit','transfer'].includes(k)){app.querySelector('.rowmain')?.click();return}
 if(k==='schedule'){const f=app.querySelector('#jump');f?.focus();try{f?.showPicker?.()}catch{}return}
 if(k==='daywork'){if(can())action('daynote');else app.querySelector('.daily')?.scrollIntoView();return}
 if(k==='home'){const first=rows('services')[0];if(first)detail('services',first.id);else go('services');return}
 if(k==='threads'&&rows('tickets').length){const r=rows('tickets')[0];detail('tickets',r.id);action('discuss');return}
 if(k==='track'){const el=app.querySelector('#listing .shortcut');if(el){let id=el.hash.split('/')[1];detail('reports',id)}else app.querySelector('.rowmain')?.click();return}
 if(k==='queue'){view=view==='board'?'list':'board';draw();requestAnimationFrame(mark);return}
 if(k==='deliverables'||k==='errors'){sort=k==='deliverables'?'Newest date':'Due first';draw();requestAnimationFrame(mark);return}
 if(k==='search'){search();return}
 if(k==='create'){if(can())action('new');else search();return}
 if(k==='account'){settings();return}
 if(k==='audit'){app.querySelector('[data-do="csv"]')?.focus();note('Select CSV to download a copy.');return}
 if(k==='transfer'){const f=app.querySelector('#filter')||app.querySelector('#sort');f?.focus();try{f?.showPicker?.()}catch{}return}
 if(['services','templates','projects','library','history','integrations'].includes(k)&&rows(s.page).length){
   const f=app.querySelector('#query');if(f){f.focus();f.value=k==='services'?'facial':k==='templates'?'weekly':'';f.dispatchEvent(new Event('input',{bubbles:true}));f.select()}return
 }
 const existing=rows(s.page)[0];
 if(existing&&!['tickets'].includes(s.page)){detail(s.page,existing.id);return}
 edit(s.page,'',k==='tickets'?{kind:'Article idea'}:{});
 const form=document.querySelector('#entry');
 if(form){
 const h=document.createElement('div');h.className='am-tip';h.textContent='Practice only. Close to return to the tour. Nothing here has been saved.';
 form.before(h);
 const saveButton=form.querySelector('[type="submit"]');
 if(saveButton)saveButton.remove();
 form.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation()},{capture:true});
 const cancel=form.querySelector('[data-do="close"]');if(cancel)cancel.textContent='Return to tour';
 const target=({analytics:'bookings',finance:'units',inventory:'minimum',roi:'expense',bookings:'bookings',results:'actual',campaigns:'channel',reports:'result',team:'body',research:'published',equipment:'due',brands:'vendor',approvals:'status',compliance:'frequency',alerts:'priority',runs:'status',roadmap:'status',tickets:'kind'})[k]||'title';
 requestAnimationFrame(()=>{const f=form.elements.namedItem(target);if(f){f.scrollIntoView({block:'center'});f.focus({preventScroll:true})}if(['analytics','finance','inventory','roi','bookings','results'].includes(k))modal.scrollTop=modal.scrollHeight})
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-am]');if(!el)return;
 const code=el.dataset.am;e.preventDefault();
 if(code==='welcome')welcome();
 else if(code==='index'){clearSpot();index()}
 else if(code==='leave')leave();
 else if(code==='begin')step(0,true);
 else if(code==='resume')step(resume(),true);
 else if(code.startsWith('jump-'))step(Number(code.slice(5)),true);
 else if(code==='end')stop();
 else if(code==='open'||code==='planner'){setSeen();if(box.open)box.close();stop(false);go(code==='planner'?'schedule':'home')}
 else if(code==='back'){if(pos===0){stop(false);welcome()}else step(pos-1,true)}
 else if(code==='next'){if(pos===steps.length-1)finish();else step(pos+1,true)}
 else if(code==='try')attempt();
 else if(code==='fold'||code==='unfold'){paused=!paused;clearSpot();render()}
},true);
box.addEventListener('cancel',e=>{e.preventDefault();leave()});
document.addEventListener('keydown',e=>{
 if(box.open&&e.key.toLowerCase()==='k'&&(e.metaKey||e.ctrlKey)){e.preventDefault();e.stopImmediatePropagation();return}
 if(!active||modal.open||box.open)return;
 if(e.key==='Tab'&&!paused){const items=[...guide.querySelectorAll('button')];const i=items.indexOf(document.activeElement);if(i===-1||i===0&&e.shiftKey||i===items.length-1&&!e.shiftKey){e.preventDefault();items[e.shiftKey?items.length-1:0]?.focus({preventScroll:true})}return}
 if(e.target.closest('input,select,textarea,[contenteditable]'))return;
 if(e.key==='Escape'){e.preventDefault();stop()}
 if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!paused){e.preventDefault();guide.querySelector('[data-am="'+(e.key==='ArrowRight'?'next':'back')+'"]')?.click()}
},true);
window.addEventListener('resize',()=>{if(active){measure();mark();requestAnimationFrame(mark)}});
window.addEventListener('hashchange',()=>{if(!active)return;
 if(cur!==steps[pos].page){const idx=steps.findIndex(s=>s.key===cur);if(idx>=0){pos=idx;write('step',idx);let list=seen();list.add(steps[idx].key);write('visited',[...list].join(','));render()}}
 else requestAnimationFrame(mark)
});
modal.addEventListener('close',()=>{if(active&&!modal.open)requestAnimationFrame(mark)});
const observer=new MutationObserver(()=>{addLauncher();if(active&&!paused&&!spot?.isConnected&&!modal.open)requestAnimationFrame(mark)});
observer.observe(app,{childList:true,subtree:true});addLauncher()
})();

