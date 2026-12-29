(()=>{
 const area=document.querySelector('#on-shore');
 if(!area)return;
 const filter=document.querySelector('#wf-event-filter');
 if(filter)filter.onchange=()=>{
   const shelf=filter.closest('.ed-shelf');
   const cards=[...shelf.querySelectorAll('article.card')];
   for(const card of cards)card.hidden=!!filter.value&&!card.querySelector('a[href*="/'+filter.value+'/"]');
   shelf.querySelector('output').textContent=cards.filter(c=>!c.hidden).length+' of '+cards.length+' guides';
 };
 const toggles=[...area.querySelectorAll('.wf-options button')],all=[...area.querySelectorAll('.wf-pane')];
 const box=area.querySelector('.wf-lightbox'),photos=[...area.querySelectorAll('[data-wf-photo]')];
 const pane=area.querySelector('.wf-player>div'),clip=pane.firstElementChild;
 const caption=area.querySelector('.wf-caption'),initial=caption.cloneNode(true);
 const films=[...area.querySelectorAll('[data-film]')];
 function film(button){
   const id=button.dataset.film;
   pane.querySelector('video')?.pause();
   for(const b of films)b.setAttribute('aria-pressed',String(button===b));
   if(id==='charter'){
     pane.replaceChildren(clip);
     caption.replaceChildren(...initial.cloneNode(true).childNodes);
     return;
   }
   const rubric=document.createElement('small'),title=document.createElement('h3'),desc=document.createElement('p');
   rubric.textContent='Svenson film archive';title.textContent=button.dataset.title;desc.textContent=button.dataset.caption;
   caption.replaceChildren(rubric,title,desc);
   if(id==='boat'){
     const boat=document.createElement('video');
     boat.controls=boat.playsInline=boat.muted=boat.loop=true;
     boat.src='/assets/svenson-hero-background.mp4';
     boat.poster='/assets/hero-poster.webp';
     boat.setAttribute('aria-label',button.dataset.title);
     pane.replaceChildren(boat);
     return;
   }
   const frame=document.createElement('iframe');
   frame.title=button.dataset.title+' · Svenson Sportfishing';
   frame.src='https://www.youtube-nocookie.com/embed/'+id+'?rel=0';
   frame.allow='encrypted-media; picture-in-picture; fullscreen';
   frame.referrerPolicy='strict-origin-when-cross-origin';
   pane.replaceChildren(frame);
   const direct=document.createElement('a');
   direct.href='https://www.youtube.com/watch?v='+id;
   direct.target='_blank';direct.rel='noopener';
   direct.textContent='Watch on YouTube';
   caption.append(direct);
 }
 for(const b of films)b.onclick=()=>film(b);
 const modal=document.querySelector('.sv-film-dialog');
 if(films.length&&modal){
   // The banner can open the dialog via replaceState, which does not fire hashchange.
   const pauseInline=()=>{
     if(!modal.open)return;
     pane.querySelector('video')?.pause();
     if(pane.querySelector('iframe'))film(films[0]);
   };
   new MutationObserver(pauseInline).observe(modal,{attributes:true,attributeFilter:['open']});
   pauseInline();
 }
 function activate(id,jump){
   if(!all.some(p=>p.id===id))return;
   if(id!=='wf-videos'){clip.pause();if(films.length)film(films[0]);}
   for(const p of all)p.hidden=p.id!==id;
   for(const b of toggles)b.setAttribute('aria-pressed',String(b.getAttribute('aria-controls')===id));
   if(jump)area.scrollIntoView({block:'start'});
 }
 for(const b of toggles)b.onclick=()=>{const id=b.getAttribute('aria-controls');activate(id,false);history.replaceState(null,'','#'+id)};
 window.addEventListener('hashchange',()=>activate(location.hash.slice(1),true));
 if(location.hash.startsWith('#wf-'))requestAnimationFrame(()=>activate(location.hash.slice(1),true));
 let pos=0;
 function show(i){
   pos=(i+photos.length)%photos.length;
   const fig=photos[pos],copy=fig.nextElementSibling.cloneNode(true);
   box.querySelector('div').replaceChildren(fig.querySelector('img').cloneNode(),copy);
   box.querySelector('.wf-step span').textContent=(pos+1)+' of '+photos.length;
   if(!box.open)box.showModal();
 }
 photos.forEach((b,i)=>b.onclick=()=>show(i));
 box.querySelector('.wf-step button').onclick=()=>show(pos-1);
 box.querySelector('.wf-step button:last-child').onclick=()=>show(pos+1);
 box.onkeydown=e=>{if(e.key==='ArrowLeft')show(pos-1);if(e.key==='ArrowRight')show(pos+1)};
 box.onclick=e=>{if(e.target===box)box.close()};
})();
