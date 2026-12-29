(()=>{
 const area=document.querySelector('#on-shore');
 if(!area)return;
 const toggles=[...area.querySelectorAll('.wf-options button')],all=[...area.querySelectorAll('.wf-pane')];
 const box=area.querySelector('.wf-lightbox'),photos=[...area.querySelectorAll('[data-wf-photo]')];
 const pane=area.querySelector('.wf-player>div'),clip=pane.firstElementChild;
 const original=area.querySelector('#wf-original'),url=original.href;
 const films=[...area.querySelectorAll('[data-film]')];
 function film(button){
   const id=button.dataset.film;
   clip.pause();
   area.querySelector('.wf-caption h3').textContent=button.dataset.title;
   area.querySelector('.wf-caption p').textContent=button.dataset.caption;
   for(const b of films)b.setAttribute('aria-pressed',String(button===b));
   if(!id){pane.replaceChildren(clip);original.href=url;original.textContent='Visit Svenson’s original gallery ↗';return}
   const frame=document.createElement('iframe');
   frame.title=button.dataset.title+' · Svenson Sportfishing';
   frame.src='https://www.youtube-nocookie.com/embed/'+id+'?rel=0';
   frame.allow='encrypted-media; picture-in-picture; fullscreen';
   frame.referrerPolicy='strict-origin-when-cross-origin';
   pane.replaceChildren(frame);
   original.href='https://www.youtube.com/watch?v='+id;original.textContent='Open this film on YouTube ↗';
 }
 for(const b of films)b.onclick=()=>film(b);
 function activate(id,jump){
   if(!all.some(p=>p.id===id))return;
   if(id!=='wf-videos')film(films[0]);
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
