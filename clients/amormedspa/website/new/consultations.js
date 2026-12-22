/* Shared consultation request preview. No personal data is serialized, saved or sent. */
;(()=>{
 'use strict'
 const byId=id=>document.getElementById(id)
 const localSheet=byId('consultation-config')
 if(!localSheet)return
 const cfg=JSON.parse(localSheet.textContent)
 const utah=()=>Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(p=>[p.type,p.value]))
 const day=86400000
 const iso=t=>new Date(t).toISOString().slice(0,10)
 const ymd=c=>c.year+'-'+c.month+'-'+c.day
 const stamp=s=>Date.parse(s+'T00:00:00Z')
 const format=(n,options)=>new Intl.DateTimeFormat('en-US',{timeZone:'UTC',...options}).format(new Date(n))
 const longDate=n=>format(n,{weekday:'long',month:'long',day:'numeric',year:'numeric'})
 const clock=m=>(Math.floor(m/60)%12||12)+':'+String(m%60).padStart(2,'0')+(m>=720?' pm':' am')
 const slots=(topic,dt,now)=>{
  const key=iso(dt),today=ymd(now),wk=new Date(dt).getUTCDay(),studio=cfg.studios[topic.studio]
  if(key<today||dt>stamp(today)+89*day||studio.closed.includes(key)||topic.closed?.includes(key))return []
  const result=[]
  for(const [start,stop] of studio.week[wk]||[]){
   for(let t=start;t+(topic.minutes||30)<=stop;t+=30){
    if(key===today&&t<=(+now.hour)*60+(+now.minute))continue
    if(topic.week&&!topic.week[wk]?.some(([a,b])=>a<=t&&t+(topic.minutes||30)<=b))continue
    result.push(t)
   }
  }
  return result
 }
 const receipt=byId('consult-receipt')
 if(receipt){
  const t=cfg.topics[receipt.dataset.topic]
  const stampMatch=/^#preview-(\d{4}-\d\d-\d\d)-(\d{1,4})$/.exec(location.hash)
  const local=utah()
  for(const promo of receipt.querySelectorAll('[data-start][data-end]')){
   promo.hidden=ymd(local)<promo.dataset.start||ymd(local)>promo.dataset.end
  }
  const empty=byId('offers-empty')
  if(empty)empty.hidden=!!receipt.querySelector('[data-start]:not([hidden])')
  const pref=byId('consult-preference')
  if(stampMatch&&Number.isFinite(stamp(stampMatch[1]))&&slots(t,stamp(stampMatch[1]),local).includes(Number(stampMatch[2]))){
   pref.textContent=longDate(stamp(stampMatch[1]))+' · '+clock(+stampMatch[2])+' Mountain Time'
  }else pref.textContent='Your preferred time is subject to confirmation.'
  return
 }
 const triggers=[...document.querySelectorAll('main a[data-consult]')]
 if(!triggers.length||!window.HTMLDialogElement?.prototype.showModal)return
 const box=document.createElement('dialog')
 box.id='consult-popup'
 box.setAttribute('aria-labelledby','cr-title')
 box.setAttribute('aria-describedby','cr-preview')
 box.innerHTML=`
 <div class="cr-top"><div><span id="cr-studio"></span><h2 id="cr-title"></h2></div>
 <button type="button" id="cr-close" aria-label="Close consultation request"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>
 <div class="cr-preview" id="cr-preview"><b>Preview only.</b> Use sample details. This form won’t send a request or reserve an appointment.</div>
 <form method="dialog" autocomplete="off">
 <div class="cr-columns"><div class="cr-calendar">
 <div class="cr-caption"><span class="cr-num">1</span> Choose a Preferred Time</div>
 <div id="cr-where"></div>
 <div class="cr-month"><button type="button" id="cr-back" aria-label="Previous month"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
 <strong aria-live="polite" id="cr-month-name"></strong>
 <button type="button" id="cr-forward" aria-label="Next month"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
 <div role="group" aria-label="Preferred date" class="cr-days" id="cr-days"></div>
 <div id="cr-day" aria-live="polite">Choose a date</div>
 <label for="cr-time">Preferred Time · St. George, UT</label>
 <select required id="cr-time"><option value="">Choose a date first</option></select>
 <p id="cr-hours"></p><p class="cr-hint">Times reflect studio hours. Your provider will confirm availability.</p>
 </div>
 <div class="cr-fields">
 <div class="cr-caption"><span class="cr-num">2</span> Your Contact Details</div>
 <div class="cr-field-grid">
 <label>First Name<input id="cr-first" required type="text" maxlength="60" autocomplete="off" pattern=".*\\S.*"></label>
 <label>Last Name<input id="cr-last" required type="text" maxlength="60" autocomplete="off" pattern=".*\\S.*"></label>
 <label class="cr-wide">Phone Number<input id="cr-phone" required type="tel" inputmode="tel" autocomplete="off" maxlength="24" placeholder="(435) 555-0100"></label>
 <label class="cr-wide">Email Address<input id="cr-email" required type="email" maxlength="160" autocomplete="off" placeholder="name@example.com"></label>
 <label>ZIP Code<input id="cr-zip" required type="text" pattern="[0-9]{5}(-[0-9]{4})?" inputmode="numeric" maxlength="10" autocomplete="off"></label>
 <button type="button" id="cr-sample">Use Sample Details</button>
 </div>
 <label class="cr-agree"><input type="checkbox" checked id="cr-consent"><span>I agree to receive a phone call or text from <span id="cr-who"></span> to book my free consultation.</span></label>
 <p id="cr-email-only" hidden>Contact me by email only.</p>
 <div id="cr-error" role="alert"></div>
 <button type="submit" id="cr-submit">Submit Consultation Request <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
 </div></div></form>`
 document.body.append(box)
 const get=k=>byId('cr-'+k)
 const form=box.querySelector('form'),time=get('time'),grid=get('days')
 let topic,trigger,selected='',viewMonth
 const monthOf=dt=>stamp(iso(dt).slice(0,7)+'-01')
 function renderMonth(){
  const now=utah(),today=stamp(ymd(now)),first=new Date(viewMonth)
  const next=Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,1)
  get('month-name').textContent=format(first,{month:'long',year:'numeric'})
  get('back').disabled=viewMonth<=monthOf(today)
  get('forward').disabled=next>today+89*day
  grid.replaceChildren()
  for(const name of ['Su','Mo','Tu','We','Th','Fr','Sa']){
   const h=document.createElement('span');h.textContent=name;h.setAttribute('aria-hidden','true');grid.append(h)
  }
  for(let k=viewMonth;k<next;k+=day){
   const b=document.createElement('button')
   if(k===viewMonth)b.style.gridColumnStart=String(first.getUTCDay()+1)
   b.type='button';b.textContent=new Date(k).getUTCDate()
   b.dataset.day=iso(k);b.disabled=!slots(topic,k,now).length
   b.setAttribute('aria-label',longDate(k))
   b.setAttribute('aria-pressed',String(selected===iso(k)))
   if(k===today)b.setAttribute('aria-current','date')
   grid.append(b)
  }
 }
 function setDate(key){
  selected=key
  for(const b of grid.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.day===key))
  time.replaceChildren(new Option(key?'Select a time':'Choose a date first',''))
  get('day').textContent=key?longDate(stamp(key)):'Choose a date'
  if(key)for(const t of slots(topic,stamp(key),utah()))time.add(new Option(clock(t),String(t)))
  time.setCustomValidity('');get('error').textContent=''
 }
 grid.onclick=e=>{const b=e.target.closest('[data-day]');if(b&&!b.disabled)setDate(b.dataset.day)}
 function changeMonth(dir){
  const pivot=new Date(viewMonth)
  viewMonth=Date.UTC(pivot.getUTCFullYear(),pivot.getUTCMonth()+dir,1)
  setDate('');renderMonth()
 }
 get('back').onclick=()=>changeMonth(-1)
 get('forward').onclick=()=>changeMonth(1)
 function open(button){
  trigger=button;topic=cfg.topics[button.dataset.consult]
  const office=cfg.studios[topic.studio]
  form.reset();get('email-only').hidden=true
  get('studio').textContent=office.name+' · St. George, UT'
  get('who').textContent=office.name
  get('title').textContent='Free '+topic.name+' Consultation'+(topic.provider?' with '+topic.provider:'')
  get('where').textContent=office.address
  get('hours').textContent=topic.hours||office.hours
  const now=utah(),start=stamp(ymd(now))
  let first=null
  for(let d=0;d<90;d++){const t=start+day*d;if(slots(topic,t,now).length){first=t;break}}
  viewMonth=monthOf(first||start)
  setDate('');renderMonth()
  if(first===null)get('error').textContent='Please contact the studio for dates.'
  for(const input of form.querySelectorAll('input'))input.setCustomValidity('')
  box.showModal();box.scrollTop=0;get('close').focus({preventScroll:true})
 }
 for(const a of triggers){
  if(!cfg.topics[a.dataset.consult])continue
  a.setAttribute('aria-haspopup','dialog');a.setAttribute('aria-controls',box.id)
  a.addEventListener('click',e=>{
   if(e.button||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return
   e.preventDefault();open(a)
  })
 }
 const preset=new URLSearchParams(location.search).get('consult')
 if(preset){
  const a=triggers.find(x=>x.dataset.consult===preset)
  if(a)open(a)
 }
 get('consent').onchange=()=>{get('email-only').hidden=get('consent').checked}
 get('sample').onclick=()=>{
  for(const [key,v] of Object.entries({first:'Sample',last:'Visitor',email:'visitor@example.com',phone:'435-555-0100',zip:'84770'})){
   get(key).value=v;get(key).setCustomValidity('')
  }
 }
 get('close').onclick=()=>box.close()
 box.addEventListener('click',e=>{
  const b=box.getBoundingClientRect()
  if(e.target===box&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))box.close()
 })
 box.addEventListener('close',()=>{form.reset();trigger?.focus({preventScroll:true})})
 form.addEventListener('input',e=>{e.target.setCustomValidity('');get('error').textContent=''})
 time.oninvalid=()=>{get('error').textContent=selected?'Select a preferred time.':'Choose a date and a preferred time.'}
 form.addEventListener('submit',e=>{
  e.preventDefault()
  const phone=get('phone'),email=get('email')
  const digits=phone.value.replace(/\D/g,'')
  if(!/^[\d ().+-]+$/.test(phone.value)||!/^1?\d{10}$/.test(digits))phone.setCustomValidity('Enter a 10-digit phone number with area code.')
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value))email.setCustomValidity('Enter a complete email address.')
  if(!form.reportValidity())return
  if(!selected||!time.value||!slots(topic,stamp(selected),utah()).includes(+time.value)){
   setDate('');renderMonth();get('error').textContent='Please choose a new date and time.';return
  }
  // Only the chosen preview time goes in the fragment. No contact data is sent.
  const target=new URL(topic.receipt,document.baseURI)
  target.hash='preview-'+selected+'-'+time.value
  form.reset();box.close();location.assign(target.href)
 })
})()
