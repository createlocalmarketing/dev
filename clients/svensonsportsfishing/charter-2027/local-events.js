;(()=>{
 'use strict';
 const root=document.querySelector('.ke-events');
 if(!root)return;
 const q=s=>root.querySelector(s), toggle=q('#ke-toggle'), panel=q('#ke-month'), filter=q('#ke-filter');
 const grid=q('.ke-days'), agenda=q('.ke-agenda div'), more=q('#ke-more'),reset=q('#ke-reset');
 const cards=[...root.querySelectorAll('.ke-card')].map(el=>({el,days:el.dataset.days.split(' '),name:el.querySelector('h3').textContent}));
 const fmt=(v,style)=>new Date(v+'T12:00:00Z').toLocaleDateString('en-US',{timeZone:'UTC',...style});
 const label=d=>fmt(d,{month:'long',day:'numeric',year:'numeric'});
 const pad=n=>('0'+n).slice(-2);
 const monthName=m=>filter.options[m].text+' 2027';
 const monthOf=d=>Number(d.slice(5,7));
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Anchorage'}).format(new Date());
 const first=cards.flatMap(c=>c.days).sort().find(d=>d>=today);
 let month=first?monthOf(first):1,selected='',limit=6;
 const onDate=d=>cards.filter(c=>c.days.includes(d));
 function results(){
   const items=cards.filter(c=>selected?c.days.includes(selected):!filter.value||monthOf(c.days[0])===Number(filter.value));
   for(const c of cards)c.el.hidden=true;
   for(const c of items.slice(0,limit))c.el.hidden=false;
   const count=items.length;
   const period=selected?'on '+label(selected):filter.value?'in '+monthName(month):'in 2027';
   q('#ke-status').textContent=count?(count===1?'1 event':(count>limit?'Showing '+limit+' of ':'')+count+' events')+' '+period+'.':'No events listed '+period+'. Choose another date or show all events.';
   more.hidden=count<=limit;
   more.textContent='Show all '+count+' events';
   reset.disabled=!filter.value&&!selected&&limit===6;
 }
 function renderCalendar(){
   q('.ke-nav strong').textContent=monthName(month);
   q('[data-month-shift="-1"]').disabled=month===1;
   q('[data-month-shift="1"]').disabled=month===12;
   const days=new Date(Date.UTC(2027,month,0)).getUTCDate();
   const offset=new Date(Date.UTC(2027,month-1,1)).getUTCDay();
   grid.innerHTML=['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>'<span>'+d+'</span>').join('');
   for(let i=1;i<=days;i++){
     const date='2027-'+pad(month)+'-'+pad(i),hits=onDate(date);
     const b=document.createElement('button');
     b.type='button';b.textContent=i;b.dataset.date=date;
     if(i===1)b.style.gridColumnStart=offset+1;
     if(today===date)b.setAttribute('aria-current','date');
     b.setAttribute('aria-label',label(date)+', '+hits.length+(hits.length===1?' event':' events'));
     b.setAttribute('aria-pressed',String(selected===date));
     if(hits.length){b.classList.add('ke-hit');b.title=hits.map(c=>c.name).join(' · ')}
     grid.append(b);
   }
   q('.ke-agenda h3').textContent=selected?label(selected):'This month';
   agenda.replaceChildren();
   const visible=selected?onDate(selected):cards.filter(c=>monthOf(c.days[0])===month);
   if(!visible.length)agenda.textContent='No event listed for this day. Choose a highlighted date to see what’s on.';
   for(const c of visible){
     const a=document.createElement('a');
     a.href='#'+c.el.id;
     a.textContent=c.name;
     const note=document.createElement('small');
     note.textContent=c.el.querySelector('.ke-dates, time').textContent+' · '+c.el.querySelector('.ke-info>div').textContent;
     a.append(note);agenda.append(a);
   }
   q('#ke-view').textContent=selected?'See all '+filter.options[month].text+' events':'View '+filter.options[month].text+' listings';
 }
 function open(value){
   panel.hidden=!value;
   toggle.setAttribute('aria-expanded',String(value));
   toggle.querySelector('b').textContent=value?'Close calendar':'Open calendar';
   if(value)renderCalendar();
 }
 function visit(m,date=''){
   month=m;filter.value=pad(m);selected=date;limit=6;
   results();if(!panel.hidden)renderCalendar();
 }
 function jump(date){
   if(date&&onDate(date).length)visit(monthOf(date),date);
   open(true);
   const target=selected?grid.querySelector('[aria-pressed=true]'):toggle;
   target.focus({preventScroll:true});
   q('#calendar').scrollIntoView({block:'start'});
 }
 function showCard(card){
   if(card.el.hidden){visit(monthOf(card.days[0]));limit=cards.length;results()}
   card.el.tabIndex=-1;
   card.el.focus({preventScroll:true});card.el.scrollIntoView({block:'start'});
 }
 function followHash(){
   const id=location.hash.slice(1);
   if(/^calendar(?:-2027-\d\d-\d\d)?$/.test(id))jump(id.slice(9));
   const hit=cards.find(c=>c.el.id===id);
   if(hit)showCard(hit);
 }
 toggle.onclick=()=>open(panel.hidden);
 grid.onclick=e=>{
   const date=e.target.closest('[data-date]')?.dataset.date;
   if(!date)return;
   visit(month,selected===date?'':date);
   grid.querySelector('[data-date="'+date+'"]').focus({preventScroll:true});
 };
 for(const b of panel.querySelectorAll('[data-month-shift]')){
   b.onclick=()=>visit(month+Number(b.dataset.monthShift));
 }
 filter.onchange=()=>filter.value?visit(Number(filter.value)):reset.click();
 reset.onclick=()=>{
   filter.value='';selected='';limit=6;month=first?monthOf(first):1;
   results();if(!panel.hidden)renderCalendar();
   filter.focus({preventScroll:true});
 };
 more.onclick=()=>{
   const target=cards.find(c=>c.el.hidden);
   limit=cards.length;results();
   if(target&&!target.el.hidden)showCard(target);
 };
 q('#ke-view').onclick=()=>visit(month);
 document.addEventListener('click',e=>{
   const a=e.target.closest('a');
   if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.pathname!==location.pathname||a.origin!==location.origin)return;
   if(/^#calendar(?:-2027-\d\d-\d\d)?$/.test(a.hash)){
     e.preventDefault();jump(a.dataset.at||a.hash.slice(10));return;
   }
   const match=cards.find(c=>a.hash==='#'+c.el.id);
   if(match){e.preventDefault();showCard(match)}
 });
 q('#calendar').hidden=q('.ke-filters').hidden=false;
 results();
 window.addEventListener('hashchange',followHash);
 if(location.hash)requestAnimationFrame(followHash);
})();
