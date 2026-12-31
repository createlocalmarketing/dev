;(() => {
  'use strict'
  const endpoint='https://dashboard.amormedspa.com/api/site/v1/request'
  // A retry of the same request after a lost response reuses its ticket.
  // No contact values, IDs or request details in browser storage or URLs.
  const retries=new Map()
  window.amorIntake=async input=>{
    const page=location.pathname.replace(/index\.html$/,'')
    const source=/^\/[a-z0-9/_-]{0,239}$/.test(page)?page:'/'
    const body={...input,source}
    const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(body)))
    const key=Array.from(new Uint8Array(digest)).join(',')
    if(!retries.has(key))retries.set(key,crypto.randomUUID())
    const requestId=retries.get(key)
    const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),25000)
    try{
      const r=await fetch(endpoint,{method:'POST',mode:'cors',credentials:'omit',redirect:'error',
        cache:'no-store',referrerPolicy:'no-referrer',signal:abort.signal,
        headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,requestId})})
      if(!r.ok)throw new Error(r.status===422?'validation':'unavailable')
      const id=r.headers.get('X-Amor-Receipt')
      if(!id||!/^[0-9a-f]{32}$/.test(id))throw new Error('receipt')
      if(body.kind==='guide'){
        if(!r.headers.get('Content-Type')?.startsWith('application/pdf'))throw new Error('file')
        const download=await r.blob()
        if(await download.slice(0,5).text()!=='%PDF-')throw new Error('file')
        return {id,download}
      }
      if((await r.json()).id!==id)throw new Error('receipt')
      retries.delete(key)
      return {id}
    }finally{clearTimeout(timer)}
  }
  const el=document.querySelector('#amor-inquiry')
  if(!el)return
  const kind=el.dataset.kind
  const query=new URLSearchParams(location.search).get('service')
  const topic=kind==='booking'&&typeof catalog!=='undefined'&&Object.hasOwn(catalog,query)?catalog[query][1]:el.dataset.topic
  el.querySelector('.ai-topic').textContent=topic
  const form=el.querySelector('form'),status=el.querySelector('[role=status]'),btn=form.querySelector('button')
  const confirmation=el.querySelector('.ai-thanks')
  const field=name=>form.elements.namedItem(name)
  const label=btn.textContent
  form.addEventListener('input',e=>e.target.setCustomValidity(''))
  form.addEventListener('submit',async event=>{
    event.preventDefault()
    if(btn.disabled||!form.reportValidity())return
    const phone=field('phone')
    if(!/^1?[0-9]{10}$/.test(phone.value.replace(/[^0-9]/g,''))||!/^[0-9 ().+\-]+$/.test(phone.value)){
      phone.setCustomValidity('Enter a 10-digit phone number including the area code.')
    }
    for(const name of ['firstName','lastName']){
      if(!/\p{L}/u.test(field(name).value))field(name).setCustomValidity('Enter a name.')
    }
    if(kind==='contact'&&!field('message').value.trim())field('message').setCustomValidity('Enter a question.')
    if(!form.reportValidity())return
    const payload={kind,topic,studio:'amor',callback:field('callback').checked}
    for(const k of ['firstName','lastName','phone','email','message'])payload[k]=field(k).value.trim()
    btn.disabled=true
    form.inert=true
    status.textContent='Sending…'
    try{
      await window.amorIntake(payload)
      form.reset()
      form.hidden=true
      status.textContent=''
      confirmation.hidden=false
      confirmation.focus()
    }catch(err){
      status.textContent=err.message==='validation'?'Please check your name, email and phone number.':'We couldn’t confirm receipt. Please try again or call reception.'
      status.focus()
    }finally{btn.disabled=false;form.inert=false;btn.textContent=label}
  })
  btn.disabled=false
})()
