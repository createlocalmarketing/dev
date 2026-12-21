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
 all('.card').forEach(a=>a.closest('.boxed').hidden=b.dataset.filter!=='all'&&!b.dataset.filter.split(' ').some(k=>a.getAttribute('href')===catalog[k][0]))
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
 const rail=$('#journal'),items=all('#journal article'),out=$('.turn output')
 let current=0
 function jump(n){
  current=(n+items.length)%items.length
  rail.scrollTo({left:items[current].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  out.value=(current+1)+' / '+items.length
 }
 $('.turn button:first-child').onclick=()=>jump(current-1)
 $('.turn button:last-child').onclick=()=>jump(current+1)
 rail.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();jump(current+(e.key==='ArrowRight'?1:-1))}}
 rail.addEventListener('scrollend',()=>{current=Math.round(rail.scrollLeft/items[1].offsetLeft);out.value=(current+1)+' / '+items.length})
}
const requestedMenu=new URLSearchParams(location.search).get('menu')
const targetMenu=all('[data-panel]').find(b=>b.dataset.panel===requestedMenu)
if(targetMenu){
 if(matchMedia('(max-width:1000px)').matches)toggle.click()
 openMenu(targetMenu,false)
}

const weather=$('#weather')
async function localWeather(){
 if(!weather)return
 const key='amor-stg-observation-v1'
 let cached
 try{cached=JSON.parse(sessionStorage.getItem(key))}catch{}
 function paint(report){
  const {temperature_2m:t,weather_code:code,is_day:day}=report.current
  if(!Number.isFinite(t)||!Number.isInteger(code))return
  const label=code===0?'Clear':code===1?'Mostly clear':code===2?'Partly cloudy':code===3?'Overcast':code<=48?'Fog':code<=57?'Drizzle':code<=67?'Rain':code<=77?'Snow':code<=82?'Showers':code<=86?'Snow showers':'Thunderstorms'
  weather.textContent=Math.round(t)+'°F · '+label
  const icon=document.createElementNS('http://www.w3.org/2000/svg','svg')
  icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true')
  icon.innerHTML=code>1?'<path d="M7 19a5 5 0 1 1 .5-10A7 7 0 0 1 21 12a4 4 0 0 1-3 7Z"/>':day?'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>':'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'
  weather.prepend(icon)
  weather.title='St. George, UT · Open-Meteo · '+report.current.time.replace('T',' ')+' MT'
  weather.setAttribute('aria-label','St. George, Utah weather, '+weather.textContent+'. Data by Open-Meteo.')
  weather.href='https://open-meteo.com/en/docs#latitude=37.1085&longitude=-113.5833'
 }
 if(cached&&Date.now()-cached.saved<600000){paint(cached);return}
 try{
  const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude=37.1085&longitude=-113.5833&current=temperature_2m,weather_code,is_day&temperature_unit=fahrenheit&timezone=America%2FDenver',{referrerPolicy:'no-referrer',credentials:'omit',signal:AbortSignal.timeout(8000)})
  if(!r.ok)return
  const report=await r.json()
  paint(report);sessionStorage.setItem(key,JSON.stringify({...report,saved:Date.now()}))
 }catch{}
}
localWeather()
setInterval(()=>{if(!document.hidden)localWeather()},600000)

const tabs=all('.choose a'),panels=all('.choices')
if(tabs.length){
 const group=$('.choose')
 group.setAttribute('role','tablist')
 function selectTab(idx,focus=false){
  tabs.forEach((a,j)=>{
   a.setAttribute('aria-selected',String(j===idx))
   a.tabIndex=j===idx?0:-1
   panels[j].hidden=j!==idx
  })
  if(focus)tabs[idx].focus({preventScroll:true})
 }
 tabs.forEach((a,i)=>{
  a.setAttribute('role','tab')
  a.setAttribute('aria-controls',panels[i].id)
  panels[i].setAttribute('role','tabpanel')
  a.onclick=e=>{e.preventDefault();selectTab(i);history.replaceState(null,'',a.href)}
  a.onkeydown=e=>{
   const next={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key]
   if(next!==undefined){e.preventDefault();selectTab(next,true);history.replaceState(null,'',tabs[next].href)}
  }
 })
 function fromHash(){
  const target=document.getElementById(location.hash.slice(1))
  const index=panels.indexOf(target?.closest('.choices'))
  selectTab(Math.max(index,0))
  if(index>=0)requestAnimationFrame(()=>$('.explorer').scrollIntoView())
 }
 fromHash()
 window.addEventListener('hashchange',fromHash)
}

;(()=>{
 const people=all('.profile'), dots=all('[data-person]'), control=$('#rotate'), box=$('.roster')
 let index=0, paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 function show(n){
  index=n
  people.forEach((a,j)=>{a.hidden=n!==j;dots[j].setAttribute('aria-pressed',String(j===n))})
 }
 function pause(value){
  paused=value
  control.setAttribute('aria-label',(value?'Play':'Pause')+' provider rotation')
  control.classList.toggle('paused',value)
 }
 pause(paused)
 dots.forEach((b,n)=>b.onclick=()=>{show(n);pause(true)})
 control.onclick=()=>pause(!paused)
 setInterval(()=>{if(!paused&&!document.hidden&&box.offsetWidth&&!box.matches(':hover')&&!people[index].matches(':focus'))show((index+1)%people.length)},6500)
})()
;(()=>{
 const bar=document.querySelector('.bar')
 if(!bar.querySelector('.call-sticky')){
 const tel=document.querySelector('aside a[href^="tel:"]').cloneNode(true)
 tel.className="call-sticky";tel.lastChild.textContent="435-218-6340"
 bar.querySelector('.btn').before(tel)
 }
 for(const b of document.querySelectorAll('.turn button,.controls button:not([data-dot])'))b.textContent=b===b.parentElement.firstElementChild?'Previous':'Next'
 const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
 while(tw.nextNode())if(/[↑→↓←↗]/.test(tw.currentNode.data))tw.currentNode.data=tw.currentNode.data.replace(/[↑→↓←↗]/g,'').trimEnd()
})()
;(()=>{
 const mast=$('.mast')
 const stick=()=>document.body.classList.toggle('compact',mast.getBoundingClientRect().bottom<=0)
 stick()
 addEventListener('scroll',stick,{passive:true});addEventListener('resize',stick)
 const d=$('#member')
 if(d){
 all('a[href="account/"],[data-sign-in]').forEach(a=>a.onclick=e=>{e.preventDefault();close();d.showModal()})
 d.querySelector('[data-dismiss]').onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d)d.close()}
 d.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{
 d.querySelectorAll('[data-choice]').forEach(c=>c.setAttribute('aria-pressed',String(b===c)))
 d.querySelector('[role=status]').textContent=b.dataset.choice+' is a preview option. Use the sign-in methods available in the secure portal below.'
 })
 }
})()
