;(() => {
  'use strict'
  if(window.top!==window.self || location.origin!=='https://new.amormedspa.com')return
  const login=document.querySelector('[data-amor-staff-login]')
  if(!login)return
  const dashboard='https://dashboard.amormedspa.com'
  const suffix=login.hash.slice('#photos/site-edit'.length)
  if(!/^(?:\/[a-z0-9-]{1,96}){0,10}$/.test(suffix))return
  const dialog=login.closest('dialog'),management=dialog.querySelector('.staff-dashboard')
  const label=login.querySelector('span'),icon=login.querySelector('svg')
  const purpose=dialog.querySelector('#staff-purpose'),original=purpose.textContent
  // This tab remembers only the request for edit mode. The dashboard verifies
  // the host-only cookie and role on every return, without exporting credentials.
  const key='amor.staff.edit'
  let wanted=false,editing=true,bar,request,refresh
  function remember(value){
    wanted=value
    try{
      if(value)sessionStorage.setItem(key,'1')
      else sessionStorage.removeItem(key)
    }catch{}
  }
  try{wanted=sessionStorage.getItem(key)==='1'}catch{}
  if(location.hash==='#amor-edit'){
    remember(true)
    history.replaceState(history.state,'',location.pathname+location.search)
  }

  let ids=new Set(),sources=new Map()
  const saved=new Map()
  function restore(el){
    delete el.dataset.amorEdit
    for(const [name,value] of saved.get(el)||[]){
      if(value===null)el.removeAttribute(name)
      else el.setAttribute(name,value)
    }
    saved.delete(el)
  }
  function mark(){
    for(const el of saved.keys())if(!el.isConnected)restore(el)
    for(const el of document.querySelectorAll('img,[data-shot],.ft-logo,[data-amor-edit]')){
      const matches=sources.get(el.getAttribute('src'))||[]
      const logo=el.closest('footer')?'IM-E7E3583E':'IM-C82EB75D'
      const id=el.dataset.devPlacement||el.dataset.shot||(el.matches('.ft-logo')?'IM-E7E3583E':
        matches.length===1?matches[0]:matches.find(x=>x===logo))
      if(!ids.has(id)){if(saved.has(el))restore(el);continue}
      if(el.dataset.amorEdit===id)continue
      if(saved.has(el))restore(el)
      el.dataset.amorEdit=id
      const attrs=[]
      saved.set(el,attrs)
      if(!el.closest('a[href],button')){
        for(const k of ['role','tabindex','aria-label'])attrs.push([k,el.getAttribute(k)])
        el.tabIndex=0
        el.setAttribute('role','button')
        el.setAttribute('aria-label','Edit image · '+(el.alt||id))
      }
    }
  }
  const observer=new MutationObserver(mark)
  function highlight(){
    observer.disconnect()
    if(!editing){
      for(const el of saved.keys())restore(el)
      return
    }
    mark()
    observer.observe(document.body,{childList:true,subtree:true,attributes:true,
      attributeFilter:['src','data-dev-placement','data-shot']})
  }
  function choose(event){
    if(!bar||!editing||event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return
    if(event.type==='keydown'&&!['Enter',' '].includes(event.key))return
    let el=event.target.closest('[data-amor-edit]')
    if(!el){
      const wrapper=event.target.closest('picture,figure,a,button,.photo,.banner-slide')
      const images=wrapper?.querySelectorAll('[data-amor-edit]')
      if(images?.length===1)el=images[0]
    }
    if(!el||!saved.has(el)||!ids.has(el.dataset.amorEdit))return
    event.preventDefault()
    event.stopImmediatePropagation()
    if(event.repeat)return
    window.open(dashboard+'/login?next=home#photos/site-'+el.dataset.amorEdit,'_blank','noopener,noreferrer')
  }
  function hide(){
    request?.abort()
    clearTimeout(refresh)
    observer.disconnect()
    for(const el of saved.keys())restore(el)
    ids.clear();sources.clear()
    bar?.remove();bar=null
    label.textContent='Sign in with Google'
    icon.style.removeProperty('display')
    purpose.textContent=original
    window.removeEventListener('click',choose,true)
    window.removeEventListener('keydown',choose,true)
  }
  function show(slots){
    ids.clear();sources.clear()
    for(const [id,src] of slots){
      if(!/^[A-Za-z0-9_-]{1,96}$/.test(id))continue
      ids.add(id)
      if(src)sources.set(src,[...(sources.get(src)||[]),id])
    }
    if(!bar){
      bar=document.createElement('div')
      bar.id='amor-edit-bar'
      bar.setAttribute('role','region')
      bar.setAttribute('aria-label','Amor website editor')
      bar.innerHTML='<button type="button" aria-pressed="true" title="Toggle image editing"></button>'+
        '<a target="_blank" rel="nofollow noopener noreferrer">Edit page</a>'+
        '<a target="_blank" rel="nofollow noopener noreferrer">Dashboard management</a>'+
        '<button type="button">Done</button>'
      const [page,manage]=bar.querySelectorAll('a')
      page.href=login.href
      manage.href=management.href
      const [toggle,done]=bar.querySelectorAll('button')
      const update=()=>{
        toggle.textContent=editing?'Editing on':'Editing off'
        toggle.setAttribute('aria-pressed',String(editing))
      }
      toggle.onclick=()=>{editing=!editing;update();highlight()}
      done.onclick=()=>{remember(false);hide()}
      update()
      document.body.append(bar)
      label.textContent='Edit this page'
      icon.style.display='none'
      purpose.textContent='Open the website editor in a new tab.'
      window.addEventListener('click',choose,true)
      window.addEventListener('keydown',choose,true)
    }
    highlight()
  }
  async function verify(){
    if(!wanted||document.hidden)return
    clearTimeout(refresh)
    request?.abort()
    const check=request=new AbortController()
    const timeout=setTimeout(()=>check.abort(),10000)
    try{
      const res=await fetch(dashboard+'/api/site/v1/editor'+suffix,{
        mode:'cors',credentials:'include',referrerPolicy:'no-referrer',
        cache:'no-store',redirect:'error',signal:check.signal
      })
      const data=res.ok?await res.json():null
      if(check!==request||!wanted||document.hidden)return
      if(data?.enabled===true&&Array.isArray(data.slots)){
        show(data.slots)
        refresh=setTimeout(verify,60000)
      }else hide()
    }catch{if(check===request)hide()}
    finally{clearTimeout(timeout)}
  }
  login.addEventListener('click',()=>{
    remember(true)
    editing=true
    dialog.close()
    // Also works if the dashboard opens in a background tab.
    setTimeout(verify,350)
  })
  window.addEventListener('pageshow',verify)
  window.addEventListener('focus',verify)
  window.addEventListener('pagehide',hide)
  document.addEventListener('visibilitychange',()=>document.hidden?hide():verify())
})()
