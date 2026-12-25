
(() => {
'use strict';
const tips = {"home":{"title":"Start with today’s priorities","body":"See what needs your attention before the first appointment. The cards show open tasks, pending decisions and recent work.","try":"Tap Open tasks to see what’s waiting."},"schedule":{"title":"Make room for the day","body":"Choose a date to see planned reviews, unfinished work and the day’s notes. Dots mark dates with saved activity.","try":"Select a date and scroll to Day history."},"tickets":{"title":"Keep each idea together","body":"A quick note can become a website change, a staff question or a story for the spa. Replies stay with the original request.","try":"Choose Add entry and select Article idea under Type."},"deliverables":{"title":"Find the finished work","body":"See what’s ready to use and what still needs a review. A deliverable can hold the final file and its supporting report.","try":"Sort by Newest date to bring recent work to the top."},"reports":{"title":"See what changed","body":"A useful report answers two questions. What happened, and where can you check the evidence?","try":"Start an entry and look for the Result and source fields."},"queue":{"title":"See where work stands","body":"Follow each task from the first assignment through the final outcome. The board groups the work by status.","try":"Switch from List to Board."},"approvals":{"title":"Keep decisions easy to trace","body":"Record who reviewed an idea and why they approved or declined it. Publishing stays a separate step.","try":"Open Add entry and explore the Status choices."},"services":{"title":"Know each treatment at a glance","body":"A service profile brings together appointment time, supplies, follow-up checks and a content idea for the team.","try":"Filter by a treatment name, such as facial."},"templates":{"title":"Make recurring work easier","body":"A template gives a recurring check a clear owner, source and destination. You decide when to assign it.","try":"Enter weekly in the filter to find recurring reviews."},"research":{"title":"Keep the evidence close","body":"Save a study or manufacturer notice with its publication date and the question it raises for the spa.","try":"Open Add entry and find the Publication date field."},"campaigns":{"title":"Plan the next spa story","body":"Keep a Reel, seasonal facial or product tip together with its channel and proposed date. Drafts stay here until you publish them elsewhere.","try":"Start an entry and type Instagram in Channel."},"pages":{"title":"Improve the path to booking","body":"Track one page at a time, from the first treatment question to the booking button. Use a single record for a shared page.","try":"Start a page review titled Check the booking button."},"analytics":{"title":"See which pages lead to visits","body":"Use counts from the same page, channel and date to compare traffic with confirmed bookings.","try":"Try 100 visits and 5 bookings in a new entry to preview the rate."},"local":{"title":"Keep local details current","body":"Collect Google Business changes, review replies and local offers in one place. You can prepare a response here before posting it.","try":"Start a draft titled Holiday hours."},"compliance":{"title":"Spot missing checks early","body":"Track the next review and link to the approved log. Signatures and clinical records stay in the authorized system.","try":"Open Add entry and select Per SOP under Frequency."},"alerts":{"title":"Give safety concerns priority","body":"Track the source, urgency and responsible role without client details. Use the spa’s emergency process immediately for urgent issues.","try":"Find the Priority choices in a new entry."},"inventory":{"title":"Catch a low shelf early","body":"Compare stock with your reorder level and unit cost with your target. Flags appear as you enter the figures.","try":"Try 2 on hand and a reorder level of 3."},"equipment":{"title":"Stay ahead of maintenance","body":"Keep the next service date and manufacturer instructions close to each device. Use the interval specified for that model.","try":"Choose Add entry and find the Due date field."},"brands":{"title":"Keep supplier details handy","body":"Give each product line a home for vendor details, ordering references and packaging notes.","try":"Start an entry and find the Vendor field."},"team":{"title":"Prepare a more useful briefing","body":"Give each role a short daily note. A saved role can pull matching open requests and tasks into a draft for review.","try":"Choose Add entry and sketch a front desk greeting in Briefing draft."},"bookings":{"title":"See how the schedule fills","body":"Use daily totals from Zenoti to compare appointments with available slots. Leave client names and details in Zenoti.","try":"Try 8 bookings and 10 available slots to see the fill rate."},"finance":{"title":"Find the break-even point","body":"See how price, supplies, staff time and fixed costs affect a treatment’s monthly result. Change the volume to test a quieter month.","try":"Choose Calculate and enter sample figures to preview the result."},"roi":{"title":"Review a device’s return","body":"Compare the income a device generated this month with its operating costs and original investment.","try":"Try a $10,000 investment, $900 income and $300 in costs."},"results":{"title":"Measure progress toward a goal","body":"Compare the actual result with a target in the same units, such as new memberships this month.","try":"Enter 12 under Actual and 10 under Goal to preview the difference."},"projects":{"title":"Go straight to the source","body":"Keep the folder for each area of the spa close to the work it supports. The original folder’s access settings still apply.","try":"Use the filter to look for a project by topic."},"library":{"title":"Find a document quickly","body":"Keep the current guide, manual or report within reach by saving a link to the original file.","try":"Type a word from a document title into the filter."},"history":{"title":"Pick up an earlier decision","body":"Search the conversation records available here. A partial archive may leave gaps in the discussion.","try":"Filter by a topic you remember discussing."},"roadmap":{"title":"See what comes next","body":"Follow each stage of the workspace from planning through completion. Notes can explain what still needs a decision.","try":"Start an entry and look for the Blocked status."},"integrations":{"title":"Know what’s connected","body":"A saved link opens the original source. Check the status and notes before relying on a live feed.","try":"Search for a system by name in the filter."},"runs":{"title":"Keep a record of checks","body":"Log what was reviewed and what happened. Recording a check here won’t start a scheduled task.","try":"Open Add entry to see the Manual review option."},"errors":{"title":"Give every issue a next step","body":"Track a missing report or failed check with a responsible person and a due date. Record the fix when it’s resolved.","try":"Choose Due first in the sort menu."},"audit":{"title":"See the changes you made","body":"Review recent saves in this workspace, including when each change happened. In the browser version, this history stays on this device.","try":"Choose CSV to download the activity log."}};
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
guide.id='am-guide';guide.setAttribute('role','region');guide.setAttribute('aria-label','Interactive platform tour');guide.hidden=true;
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
  ready=true;slot='amor-tour-v1:'+(server?'server:'+session.user:offline?'local':seasonal?'gift':'public')+':';
  if(!modal.open&&cur==='home'&&(!location.hash||location.hash==='#home')&&!read('seen')&&(seasonal||day()<='2027-01-06'))welcome()
 }
};
const playLabel='<svg aria-hidden="true" viewBox="0 0 16 16" width="13" height="13" fill="currentColor"><path d="M3 2q0-1.4 1.25-.74l10.2 5.95q1 .72 0 1.45l-10.2 5.97Q3 15.3 3 14Z"/></svg>Play clip';
function stopFilm(){
 const v=box.querySelector('video'); if(v){v.pause();v.remove()}
}
function toggleFilm(){
 const wrap=box.querySelector('.am-picture'), btn=wrap.querySelector('[data-am=film]');
 if(wrap.querySelector('video')){stopFilm();btn.innerHTML=playLabel;return}
 const v=document.createElement('video');
 v.muted=true;v.loop=true;v.playsInline=true;v.controls=true;v.setAttribute('aria-label','The Amor gift opens onto a laptop with falling confetti and snow.');
 v.src=base+'amor-motion.mp4';wrap.append(v);
 btn.innerHTML='‹ &nbsp; Photo';
 v.play().catch(()=>{if(!v.isConnected)return;stopFilm();btn.textContent='Retry clip';});
}
box.addEventListener('close',stopFilm);
function showPage(next,markup){
 stopFilm();
 box.dataset.screen=next;box.innerHTML=pick('leave',sym('close',18),'am-x','Close welcome')+markup;
 if(!box.open)box.showModal();box.scrollTop=0;
 (box.querySelector('.am-cta, .am-index button')||box.querySelector('.am-x'))?.focus({preventScroll:true});
}
function shine(){
 return Array.from({length:19},(_,i)=>`<i style="left:${(i*31+5)%98}%;top:${(i*13+7)%80}%;--wait:${-i*.63}s;--size:${i%4===0?'10px':'4px'}"></i>`).join('')
}
function welcome(){
 if(modal.open||!state)return;
 if(active)stop(false);
 const last=resume(),ongoing=last>0&&read('done')!=='yes';
 const christmas=seasonal||day()<='2027-01-06';
 showPage('greeting',`<div class="am-spread"><div class="am-picture"><img src="${E(base)}amor-iphone.jpg" alt="An iPhone showing the dashboard rests against an Amor Christmas present">${shine()}${pick('film',playLabel,'am-film')}</div>
 <div class="am-card"><div class="am-logo">${logo}</div><div class="am-stars" aria-hidden="true"><b></b>✦<b></b></div>
 <h1 id="am-greeting">${christmas?'Merry<br><em>Christmas!</em>':'Welcome<br><em>to Amor</em>'}</h1>
 <h2>Welcome to your new platform.</h2>
 <p>You put so much care into every day at Amor. Here’s a little something to give you more of that day back.</p>
 ${pick(ongoing?'resume':'begin',`${ongoing?'Resume your tour':'Take the interactive tour'} ${sym('arrow',19)}`,'am-cta')}
 <div class="am-under">${pick('index','Choose a feature')}${pick('open','Open dashboard')}</div>
 </div></div>`);
}
function index(){
 let visited=seen();
 showPage('index',`<div class="am-inner"><div class="am-kicker">${parcel} AMOR &nbsp; / &nbsp; GUIDED TOUR</div><h2 id="am-greeting">Explore your platform</h2>
 <p>${visited.size} of ${steps.length} stops visited. Pick a feature or start at the beginning.</p>
 <div class="am-under">${pick('begin',sym('history')+' Start over')}${pick('resume',visited.size?'Continue tour '+sym('arrow'):'Begin tour '+sym('arrow'))}</div>
 <div class="am-index">${chapters.map(([chapter,keys])=>`<section><h3>${E(chapter)}</h3>${keys.map(key=>{
 const n=steps.findIndex(x=>x.key===key),s=steps[n];return pick('jump-'+n,`${sym(icon(s.page))}<span>${E(s.name)}</span>${visited.has(key)?sym('stamp'):sym('right',14)}`,visited.has(key)?'am-done':'')}).join('')}</section>`).join('')}</div></div>`)
}
function clearSpot(){spot?.classList.remove('am-highlight');spot=null}
function mark(){
 const x=steps[pos]; if(!active||paused||guide.hidden||modal.open||box.open)return;
 clearSpot();
 const path=({home:'.stats',schedule:'#jump',daywork:'.daily .dayhead',tickets:'.pagehead [data-do="add:tickets"]',threads:'#listing .rowmain',deliverables:'#sort',track:'#listing .shortcut',queue:'[data-do="mode:board"]',templates:'#query',services:'#query',projects:'#query',library:'#query',history:'#query',integrations:'#query',errors:'#sort',audit:'.pagehead [data-do="csv"]',search:'header .find',create:'header [data-do="new"]',account:'header [data-do="settings"]',transfer:'.tools'})[x.key]||'.pagehead [data-do^="add:"]';
 spot=app.querySelector(path)||app.querySelector('#listing .rowmain')||app.querySelector('.pagehead')||app.querySelector('.hero');
 if(!spot)return;
 spot.classList.add('am-highlight');
 const tgt=spot.getBoundingClientRect(),panel=guide.getBoundingClientRect();
 if(!spot.closest('header')&&(tgt.top<80||tgt.bottom>panel.top-12))window.scrollBy({top:tgt.top-94,behavior:'instant'});
}
function render(){
 const s=steps[pos],p=pos+1,c=steps.length;
 guide.hidden=false;guide.classList.toggle('am-small',paused);
 let hint=s.try;
 if(!can()&&!['home','queue','schedule','threads','track','deliverables','search','account','audit','transfer'].includes(s.key))hint='View the available records. This account is read-only.';
 if(server&&s.key==='account')hint='Use the refresh icon to see the latest team changes.';
 const tools=pick('index',sym('list',17)+' '+p+' / '+c,'am-counter','Browse tour stops')+
 pick(paused?'unfold':'fold',paused?'Show tour':`<span aria-hidden="true">−</span>`,'am-fold',paused?'Expand tour':'Minimize tour')+
 pick('end',sym('close'),'am-exit','Exit tour');
 guide.innerHTML=`<div class="am-line" aria-hidden="true"><b style="width:${100*p/c}%"></b></div>
 <div class="am-ghead"><div class="am-tag">${sym(icon(s.page))}<span>${E(s.name)}</span></div>${tools}</div>
 ${paused?'':`<div class="am-learning" aria-live="polite"><h3>${E(s.title)}</h3><p>${E(s.body)}</p><div class="am-exercise">${sym('spark')}<span>${E(hint)}</span></div></div>
 <div class="am-foot">${pick('back',sym('left',15)+' Back','am-back')}${pick('try',sym('out',14)+' Try it','am-try')}${pick('next',(p===c?'Finish':'Next')+' '+sym('arrow'),'am-next')}</div>`}`;
 measure();requestAnimationFrame(mark)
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
 clearSpot();active=false;paused=false;guide.hidden=true;document.body.classList.remove('am-touring');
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
 if(k==='home'){step(steps.findIndex(x=>x.key==='queue'),true);return}
 if(k==='threads'){const r=rows('tickets')[0];if(r){detail('tickets',r.id);action('discuss')}else if(can())edit('tickets');return}
 if(k==='track'){const el=app.querySelector('#listing .shortcut');if(el){let id=el.hash.split('/')[1];detail('reports',id)}else app.querySelector('.rowmain')?.click();return}
 if(k==='queue'){view=view==='board'?'list':'board';draw();requestAnimationFrame(mark);return}
 if(k==='deliverables'||k==='errors'){sort=k==='deliverables'?'Newest date':'Due first';draw();requestAnimationFrame(mark);return}
 if(k==='search'){search();return}
 if(k==='create'){if(can())action('new');else search();return}
 if(k==='account'){settings();return}
 if(k==='audit'){app.querySelector('[data-do="csv"]')?.focus();note('Select CSV to download a copy.');return}
 if(k==='transfer'){const f=app.querySelector('#filter')||app.querySelector('#sort');f?.focus();try{f?.showPicker?.()}catch{}return}
 if(['services','templates','projects','library','history','integrations'].includes(k)){
   const f=app.querySelector('#query');if(f){f.focus();f.value=k==='services'?'facial':k==='templates'?'weekly':'';f.dispatchEvent(new Event('input',{bubbles:true}));f.select()}return
 }
 const sample=({tickets:{kind:'Article idea'},research:{},campaigns:{channel:'Instagram'},pages:{title:'Check the booking button'},analytics:{visits:'100',bookings:'5'},local:{title:'Holiday hours',status:'Draft'},compliance:{frequency:'Per SOP'},inventory:{stock:'2',minimum:'3'},bookings:{capacity:'10',bookings:'8'},finance:{price:'200',units:'40',cost:'45',labor:'35',other:'10',fixed:'1200'},roi:{capital:'10000',income:'900',expense:'300'},results:{actual:'12',goal:'10'},roadmap:{status:'Blocked'}})[k]||{};
 edit(s.page,'',sample);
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
 if(code==='film')toggleFilm();else if(code==='welcome')welcome();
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
 if(!active||modal.open||box.open||e.target.closest('input,select,textarea,[contenteditable]'))return;
 if(e.key==='Escape'){e.preventDefault();stop()}
 if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!paused){e.preventDefault();guide.querySelector('[data-am="'+(e.key==='ArrowRight'?'next':'back')+'"]')?.click()}
},true);
window.addEventListener('resize',()=>{if(active){measure();requestAnimationFrame(mark)}});
window.addEventListener('hashchange',()=>{if(!active)return;
 if(cur!==steps[pos].page){const idx=steps.findIndex(s=>s.key===cur);if(idx>=0){pos=idx;write('step',idx);let list=seen();list.add(steps[idx].key);write('visited',[...list].join(','));render()}}
 else requestAnimationFrame(mark)
});
modal.addEventListener('close',()=>{if(active&&!modal.open)requestAnimationFrame(mark)});
const observer=new MutationObserver(()=>{addLauncher();if(active&&!paused&&!spot?.isConnected&&!modal.open)requestAnimationFrame(mark)});
observer.observe(app,{childList:true,subtree:true});addLauncher()
})();

