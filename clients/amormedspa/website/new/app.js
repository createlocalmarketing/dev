const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const nav=$('nav'),shade=$('#shade'),toggle=$('#toggle'),dialog=$('dialog')
function close(full=true){
 all('.mega').forEach(m=>m.hidden=true)
 all('[data-panel]').forEach(b=>b.setAttribute('aria-expanded','false'))
 if(full){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}
 shade.hidden=!nav.classList.contains('open')
 dialog.close()
}
toggle.onclick=()=>{const open=!nav.classList.contains('open');close();if(open){nav.classList.add('open');toggle.setAttribute('aria-expanded','true');toggle.textContent='×';shade.hidden=false}}
let hover
function resizePanel(){
 document.documentElement.style.setProperty('--barBottom',Math.max(0,$('header').getBoundingClientRect().bottom)+'px')
}
window.addEventListener('scroll',resizePanel,{passive:true})
window.addEventListener('resize',resizePanel)
function openMenu(b,focus){
 close(false);resizePanel()
 const m=$('#menu-'+b.dataset.panel),box=m.querySelector('.menu-scroll')
 m.hidden=false;shade.hidden=false;b.setAttribute('aria-expanded','true')
 box.scrollTop=0
 function state(){m.querySelector('[data-up]').disabled=box.scrollTop<1;m.querySelector('[data-more]').disabled=box.scrollTop+box.clientHeight>=box.scrollHeight-2}
 box.onscroll=state;state()
 m.querySelector('[data-up]').onclick=()=>box.scrollTop=0
 m.querySelector('[data-more]').onclick=()=>box.scrollTop+=box.clientHeight*.78
 if(focus)m.querySelector('a').focus({preventScroll:true})
}
all('[data-panel]').forEach(b=>{
 const pair=b.parentElement
 pair.onmouseenter=()=>{if(matchMedia('(min-width:1001px) and (hover:hover)').matches)hover=setTimeout(()=>openMenu(b,false),200)}
 pair.onmouseleave=()=>clearTimeout(hover)
 b.onclick=()=>{clearTimeout(hover);if(b.getAttribute('aria-expanded')==='true')close(false);else openMenu(b,true)}
 b.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();openMenu(b,true)}}
})
shade.onmouseenter=()=>{if(matchMedia('(min-width:1001px) and (hover:hover)').matches)close()}
shade.onclick=()=>close()
function back(){
 const active=$('[data-panel][aria-expanded=true]')
 if(active){close(false);active.focus({preventScroll:true})}else close()
}
all('[data-close]').forEach(b=>b.onclick=back)
document.addEventListener('keydown',e=>{if(e.key==='Escape')back()})
document.addEventListener('focusin',e=>{if(!shade.hidden&&!$('header').contains(e.target))close()})
window.matchMedia('(max-width:1000px)').onchange=()=>close()
$('.skip').onclick=e=>{e.preventDefault();$('main').tabIndex=-1;$('main').focus()}
const query=$('#query')
$('#search').onclick=()=>{close();dialog.showModal();query.value='';query.oninput();query.focus()}
query.oninput=()=>{
 const words=query.value.toLowerCase().trim().split(/\s+/)
 const results=Object.values(catalog).filter(row=>words.every(w=>row.join(' ').toLowerCase().includes(w)))
 $('#results').innerHTML=results.map(([url,t])=>'<a href="'+url+'">'+t+' →</a>').join('')||'<p>Try a treatment name or call <a href="tel:+14352186340">435-218-6340</a></p>'
}
let slide=0
const slides=all('.slide')
function change(d){
 slide=(slide+d+slides.length)%slides.length
 slides.forEach((s,n)=>{s.hidden=n!==slide})
 all('[data-dot]').forEach((b,n)=>b.setAttribute('aria-current',String(n===slide)))
}
all('[data-dot]').forEach((b,n)=>b.onclick=()=>change(n-slide))
all('.controls button:not([data-dot])').forEach((b,i)=>b.onclick=()=>change(i?1:-1))
if($('.showcase')){
 $('.showcase').onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();change(e.key==='ArrowLeft'?-1:1)}}
 let start
 $('.showcase').ontouchstart=e=>start=e.touches[0].clientX
 $('.showcase').ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>65)change(dx<0?1:-1)}
}
const key=new URLSearchParams(location.search).get('service')
if($('#choice')&&Object.hasOwn(catalog,key)){
 $('#choice').textContent=catalog[key][1]
 $('#instructions').textContent='You selected '+catalog[key][1]+'. In the Amor calendar, select the matching service or provider, then choose a time. For a first visit, select a consultation. Your appointment is confirmed only after checkout.'
}
all('[data-filter]').forEach(b=>b.onclick=()=>{
 all('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
 all('.card').forEach(a=>a.hidden=b.dataset.filter!=='all'&&!b.dataset.filter.split(' ').some(k=>a.getAttribute('href')===catalog[k][0]))
})

const fbButton=$('[data-feed=fb]')
if(fbButton){const a=fbButton.nextElementSibling;a.className='btn';a.textContent='View Facebook timeline →';fbButton.remove()}
all('[data-feed]').forEach(button=>button.onclick=()=>{
 const frame=document.createElement('iframe')
 const insta=button.dataset.feed==='ig'
 frame.title=insta?'Amor Med Spa Instagram':'Amor Med Spa Facebook'
 frame.src=insta?'https://www.instagram.com/amormedspa/embed/':'https://www.facebook.com/plugins/page.php?href='+encodeURIComponent('https://www.facebook.com/profile.php?id=100078131312127')+'&tabs=timeline&width=450&height=480&adapt_container_width=true'
 frame.referrerPolicy='strict-origin-when-cross-origin'
 button.closest('section').querySelector('img').replaceWith(frame)
 button.remove()
})
if($('#journal')){
 const journal=$('#journal')
 const refresh=async()=>{
  try{
   const response=await fetch('https://amormedspa.com/wp-json/wp/v2/posts?per_page=6&_fields=date,link,title',{credentials:'omit',referrerPolicy:'no-referrer'})
   const data=await response.json(),links=[]
   for(const item of data){
    const url=new URL(item.link)
    if(url.origin!=='https://amormedspa.com'||!item.title?.rendered)continue
    const title=new DOMParser().parseFromString(item.title.rendered,'text/html').body.textContent
    if(/special|promotion|sale/i.test(title))continue
    const a=document.createElement('a')
    a.href=url.href
    a.textContent=title+' · '+item.date.slice(0,10)+' →'
    links.push(a)
   }
   if(links.length)journal.replaceChildren(...links)
  }catch{}
 }
 const observe=new IntersectionObserver(x=>{if(x[0].isIntersecting){observe.disconnect();refresh()}},{rootMargin:'400px'})
 observe.observe(journal)
}
const requestedMenu=new URLSearchParams(location.search).get('menu')
const targetMenu=all('[data-panel]').find(b=>b.dataset.panel===requestedMenu)
if(targetMenu){
 if(matchMedia('(max-width:1000px)').matches)toggle.click()
 openMenu(targetMenu,false)
}
