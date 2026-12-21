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
all('[data-panel]').forEach(b=>b.onclick=()=>{
 const panel=$('#menu-'+b.dataset.panel),opening=panel.hidden
 close(false)
 if(opening){panel.hidden=false;shade.hidden=false;b.setAttribute('aria-expanded','true');panel.scrollTop=0;panel.querySelector('a').focus({preventScroll:true})}
})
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
 $('output').value='0'+(slide+1)
 $('.progress div').style.width=(slide+1)*100/slides.length+'%'
}
all('.controls button').forEach((b,i)=>b.onclick=()=>change(i?1:-1))
if($('.hero')){
 let start
 $('.hero').ontouchstart=e=>start=e.touches[0].clientX
 $('.hero').ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>65)change(dx<0?1:-1)}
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
