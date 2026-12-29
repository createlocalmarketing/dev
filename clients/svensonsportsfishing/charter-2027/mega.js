function visualMenus(markup){
 'use strict';
 const nav=document.getElementById('svm-nav');
 if(!nav)return;
 const doc=document, all=(s,e=doc)=>[...e.querySelectorAll(s)];
 const tray=doc.createElement('div');
 tray.className='svm-tray';tray.hidden=true;tray.innerHTML=markup;
 doc.body.append(tray);
 const pairs=all('.svm-pair'),toggle=doc.querySelector('.mobile,.svm-mini'),mini=!!toggle.closest('.mast');
 const small=()=>mini||innerWidth<=920,hover=matchMedia('(hover:hover) and (pointer:fine)');
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 let pair=null,panel=null,pin=false,openTimer,closeTimer,savedY=0,frame=0;
 const plan=doc.querySelector('.main-book');
 if(plan){
   const url=new URL(plan.href);
   for(const a of all('[data-plan]',tray)){
     const u=new URL(url);
     if(a.dataset.plan==='1')u.searchParams.set('mode','express');
     a.href=u.pathname+u.search;
   }
 }
 const cancel=()=>{clearTimeout(openTimer);clearTimeout(closeTimer)};
 function drawer(on){
   toggle.setAttribute('aria-expanded',String(on));
   nav.classList.toggle('opened',on);
   if(on)nav.scrollTop=savedY;
 }
 function dismiss(focus=false,back=false){
   cancel();
   if(!panel)return;
   const b=pair.querySelector('.svm-expand');
   b.setAttribute('aria-expanded','false');
   pair.classList.remove('svm-on');panel.hidden=tray.hidden=true;
   pair=panel=null;pin=false;
   if(back&&small()){
     drawer(true);
     const t=nav.querySelector('[aria-controls="'+b.getAttribute('aria-controls')+'"]');
     t?.focus({preventScroll:true});t?.scrollIntoView({block:'nearest'});
   }else if(focus)b.focus({preventScroll:true});
 }
 function place(){
   if(!pair)return;
   const source=pair.closest('.utility,.localbar,.navigation,.mast')||pair;
   const rect=source.getBoundingClientRect();
   const y=Math.ceil((small()?doc.querySelector('.navigation,.mast').getBoundingClientRect().bottom:rect.bottom));
   if(y<=0||(!small()&&source.matches('.localbar')&&rect.top<doc.querySelector('.navigation').getBoundingClientRect().bottom-3))return dismiss();
   tray.style.setProperty('--menu-top',Math.max(0,y)+'px');
 }
 function metrics(track){
   const cards=[...track.children],r=track.getBoundingClientRect();
   const first=cards.findIndex(c=>c.getBoundingClientRect().right>r.left+c.offsetWidth*.55);
   const limit=Math.min(cards.length,Math.max(1,Math.round(r.width/cards[0].offsetWidth)));
   const i=Math.max(0,first),pager=track.nextElementSibling;
   pager.hidden=track.scrollWidth<=track.clientWidth+3;
   pager.firstElementChild.disabled=i===0;
   pager.lastElementChild.disabled=i+limit>=cards.length;
   const text=(i+1)+(limit>1?' – '+Math.min(i+limit,cards.length):'')+' of '+cards.length;
   if(pager.children[1].textContent!==text)pager.children[1].textContent=text;
   return {cards,i,limit};
 }
 function go(track,to,byKey=false){
   const {cards}=metrics(track);
   const c=cards[Math.min(cards.length-1,Math.max(0,to))];
   track.scrollTo({left:c.offsetLeft-cards[0].offsetLeft,behavior:reduce.matches?'instant':'smooth'});
   if(byKey)c.focus({preventScroll:true});
 }
 function show(p,locked,keyboard=false){
   cancel();
   if(p===pair){pin=locked||pin;return}
   dismiss();
   if(nav.classList.contains('opened'))savedY=nav.scrollTop;
   if(small())drawer(false);
   pair=p;pin=locked;
   panel=doc.getElementById('svm-'+p.dataset.menu);
   pair.classList.add('svm-on');
   pair.querySelector('.svm-expand').setAttribute('aria-expanded','true');
   tray.hidden=panel.hidden=false;
   place();if(!panel)return;
   panel.querySelector('.svm-scroll').scrollTop=0;
   const sel=panel.querySelector('select');if(sel)sel.selectedIndex=0;
   all('.svm-track',panel).forEach(t=>{t.scrollLeft=0;metrics(t)});
   if(keyboard)panel.querySelector('a')?.focus({preventScroll:true});
 }
 function leave(){
   cancel();
   if(!pin&&!panel?.contains(doc.activeElement))closeTimer=setTimeout(()=>dismiss(),280);
 }
 for(const p of pairs){
   const b=p.querySelector('.svm-expand');
   b.addEventListener('click',e=>{
     if(p===pair&&pin){dismiss();return}
     show(p,true,e.detail===0);
   });
   p.addEventListener('pointerenter',e=>{
     if(!hover.matches||small()||e.pointerType!=='mouse'||pin)return;
     cancel();openTimer=setTimeout(()=>show(p,false),160);
   });
   p.addEventListener('pointerleave',leave);
   p.addEventListener('keydown',e=>{
     if(['ArrowDown','ArrowUp'].includes(e.key)){
       e.preventDefault();show(p,true);
       const links=all('a',panel);links[e.key==='ArrowDown'?0:links.length-1].focus();
     }
   });
 }
 tray.addEventListener('pointerenter',cancel);
 tray.addEventListener('pointerleave',leave);
 tray.addEventListener('click',e=>{
   if(e.target.closest('.svm-return'))dismiss(false,true);
   else if(e.target.closest('a'))dismiss();
 });
 for(const t of all('.svm-track',tray)){
   const controls=t.nextElementSibling;
   controls.firstElementChild.onclick=()=>go(t,metrics(t).i-1);
   controls.lastElementChild.onclick=()=>go(t,metrics(t).i+1);
   let pending=0;
   t.addEventListener('scroll',()=>{
    cancelAnimationFrame(pending);
    pending=requestAnimationFrame(()=>{if(t.clientWidth)metrics(t)});
   },{passive:true});
   t.addEventListener('keydown',e=>{
     const c=e.target.closest('.svm-tile');
     if(!c)return;
     const {cards}=metrics(t),j=cards.indexOf(c);
     const targets={Home:0,End:cards.length-1,ArrowLeft:j-1,ArrowRight:j+1};
     if(Object.hasOwn(targets,e.key)){e.preventDefault();go(t,targets[e.key],true)}
   });
 }
 for(const s of all('select',tray))s.onchange=()=>{
   const box=panel.querySelector('.svm-scroll'),row=box.children[Number(s.value)];
   box.scrollTo({top:row.offsetTop-box.children[0].offsetTop,behavior:reduce.matches?'instant':'smooth'});
 };
 toggle.onclick=()=>{const open=nav.classList.contains('opened');dismiss();savedY=0;drawer(!open)};
 // Restore focus to the visible menu toggle when the mobile forecast closes.
 // weather.js owns the single delegated click that opens the dialog.
 nav.querySelector('.svm-forecast')?.addEventListener('click',()=>{
   drawer(false);
   toggle.focus({preventScroll:true});
 });
 doc.addEventListener('click',e=>{
   if(!e.target.closest('.svm-expand,.svm-tray,.mobile,.svm-mini')){
     dismiss();if(!nav.contains(e.target))drawer(false);
   }
 });
 doc.addEventListener('focusin',e=>{
   if(panel&&!panel.contains(e.target)&&!pair.contains(e.target)&&!e.target.closest('.svm-expand'))dismiss();
   if(nav.classList.contains('opened')&&!nav.contains(e.target)&&!toggle.contains(e.target))drawer(false);
 });
 doc.addEventListener('keydown',e=>{
   if(e.key==='Escape'){
     if(panel){e.preventDefault();dismiss(true,small())}
     else if(nav.classList.contains('opened')){drawer(false);toggle.focus()}
   }
   if(panel&&e.key==='Tab'){
     const targets=all('button:enabled,a,select',panel).filter(q=>q.getClientRects().length);
     if(doc.activeElement===pair.querySelector('button.svm-expand')&&!e.shiftKey){
       e.preventDefault();targets[0].focus();
     }else if((e.shiftKey&&doc.activeElement===targets[0])||(!e.shiftKey&&doc.activeElement===targets.at(-1))){
       e.preventDefault();dismiss(true,small());
     }
   }
 });
 window.addEventListener('scroll',()=>{if(pair){cancelAnimationFrame(frame);frame=requestAnimationFrame(place)}},{passive:true});
 window.addEventListener('resize',()=>{
   if(!small())drawer(false);
   if(!pair)return;place();
   if(panel)all('.svm-track',panel).forEach(metrics);
 });
 window.addEventListener('pagehide',()=>{dismiss();drawer(false)});
}
