(() => {
 const nav=document.querySelector('header nav'), toggle=document.querySelector('#toggle'), menus=document.querySelector('#menus');
 const close=()=>{for(const el of nav.querySelectorAll('.menu>button')){el.setAttribute('aria-expanded',false);el.nextElementSibling.hidden=true}};
 const hide=()=>{close();menus.classList.remove('open');toggle.setAttribute('aria-expanded',false)};
 toggle.onclick=()=>{close();toggle.setAttribute('aria-expanded',menus.classList.toggle('open'))};
 for(const el of nav.querySelectorAll('.menu>button')) el.onclick=()=>{
   const open=el.nextElementSibling.hidden;close();el.nextElementSibling.hidden=!open;el.setAttribute('aria-expanded',open)
 };
 document.addEventListener('click',e=>{if(!nav.contains(e.target))hide()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.querySelector('[aria-expanded="true"]')?.focus();hide()}});
 nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget))hide()});
 const slides=[...document.querySelectorAll('.slide')],dots=[...document.querySelectorAll('[data-at]')];
 let active=0;
 function show(i){
  active=(i+slides.length)%slides.length;
  slides.forEach((el,j)=>{el.hidden=j!==active;dots[j].setAttribute('aria-pressed',j===active)})
 }
 dots.forEach((el,i)=>el.onclick=()=>show(i));
 document.querySelectorAll('[data-step]').forEach(el=>el.onclick=()=>show(active+Number(el.dataset.step)));
 const deck=document.querySelector('.deck');
 if(deck){
  let start;
  deck.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
  deck.addEventListener('touchend',e=>{let dx=start.clientX-e.changedTouches[0].clientX,dy=start.clientY-e.changedTouches[0].clientY;if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.5))show(active+Math.sign(dx))},{passive:true});
  deck.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){show(active+(e.key==='ArrowLeft'?-1:1));dots[active].focus()}})
 }
 const map=document.querySelector('.map');
 if(map)map.ontoggle=()=>{const frame=map.querySelector('iframe');if(map.open&&!frame.getAttribute('src'))frame.src=frame.dataset.src};
 const box=document.querySelector('#lightbox');
 if(box){
  box.querySelector('button').onclick=()=>box.close();
  box.onclick=e=>{if(e.target===box)box.close()};
  document.querySelectorAll('.frame-photo').forEach(btn=>btn.onclick=()=>{
    const img=btn.querySelector('img').cloneNode();img.loading='eager';box.querySelector('figure').replaceChildren(img);
    box.querySelector('p').textContent=img.alt+(btn.querySelector('small')?' · '+btn.querySelector('small').textContent:'');box.showModal();
  })
 }
})();
