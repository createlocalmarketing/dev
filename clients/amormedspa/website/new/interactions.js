/* Progressive enhancement. The original steps, destinations and tables work without JS. */
;(() => {
  const icons = {
    find:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
    syringe:'<path d="m16 3 5 5M18.5 5.5l-4 4m-3-3 6 6m-1.5-1.5-8 8H5v-3l8-8M5 19l-3 3m7-10 2 2m-5 1 2 2"/>',
    bag:'<rect x="4" y="7" width="16" height="14" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4"/>',
    bottle:'<rect x="4" y="9" width="9" height="12" rx="2"/><path d="M7 9V5h3v4M8.5 5V2h6l1 1M4 14h9m3-6h6l-1 10v3h-4v-3zm1 10h4"/>',
    layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
    list:'<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 6V2h8v4z" fill="currentColor"/><path d="m7 11 1 1 2-2m3 1h4M7 16l1 1 2-2m3 1h4"/>',
    sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    moon:'<path d="M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11z"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/>',
    tag:'<path d="M3 3h9l9 9-9 9-9-9z"/><circle cx="8" cy="8" r="1.25"/>',
    gift:'<path d="M4 12v9h16v-9M2 8h20v4H2zm10 0v13M12 8C12-1 2 1 5 6q1 2 7 2c0-9 10-7 7-2q-1 2-7 2"/>',
    heart:'<path d="M12 21 4 13C-2 6 7 0 12 6c5-6 14 0 8 7z"/>',
    camera:'<path d="M5 7h2l2-3h6l2 3h2a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3Z"/><circle cx="12" cy="13" r="4"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    drop:'<path d="M12 2c-2 4-7 8-7 12a7 7 0 0 0 14 0c0-4-5-8-7-12zM9 14a3 3 0 0 0 3 3"/>',
    spark:'<path d="M10 4c0 6-2 8-8 9 6 1 8 3 8 9 1-6 3-8 9-9-6-1-8-3-9-9ZM19 2v6m-3-3h6"/>',
    face:'<path d="M4 10C4-1 20-1 20 10q0 10-8 12-8-2-8-12zm3 0q1.5-1 3 0m4 0q1.5-1 3 0M12 11l-1 3h1m-2 3q2 1.5 4 0"/>',
    ask:'<path d="M4 18a9 9 0 1 1 5 3l-6 1zM9 10c0-4 6-4 6 0 0 2-3 2-3 4m0 3v-.1"/>',
    compare:'<rect x="2" y="4" width="8" height="16" rx="1.5"/><rect x="14" y="4" width="8" height="16" rx="1.5"/><path d="M5 9h2m10 0h2"/>',
    back:'<path d="m14 6-6 6 6 6"/>', next:'<path d="m9 6 6 6-6 6"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    phone:'<path d="M5 3h4l2 5-3 2q2 5 6 6l2-3 5 2v4q0 3-4 2A18 18 0 0 1 3 7Q2 3 5 3Z"/>',
    book:'<path d="M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15"/>',
    mail:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>'
  }
  function icon(key) {
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('viewBox','0 0 24 24')
    svg.setAttribute('aria-hidden','true')
    svg.classList.add('iv-icon')
    svg.innerHTML=icons[key]
    return svg
  }
  function node(tag,cls,txt='') {
    const el=document.createElement(tag)
    el.className=cls
    if(txt) el.textContent=txt
    return el
  }
  function button(cls,txt,art) {
    const b=node('button',cls,txt)
    b.type='button'
    if(art)b.prepend(icon(art))
    return b
  }
  const entries=(parent,selector)=>[...parent.querySelectorAll(selector)]
  function go(id) {
    // The shared base points to the site root. Keep the path and the preview query.
    const link=new URL(location.href)
    link.hash=id
    try { history.replaceState(history.state,'',link) } catch { /* local file preview */ }
  }
  function linkIcon(link) {
    const href=link.getAttribute('href')||''
    if(href.startsWith('tel:')) return 'phone'
    if(href.startsWith('mailto:')) return 'mail'
    if(/^(book\/|https:\/\/booking)/.test(href)) return 'calendar'
    if(/tattoo|photofacial|laser|moxi|bbl/i.test(link.textContent))return 'spark'
    if(/consult|book|time|request|appointment/i.test(link.textContent))return 'calendar'
    if(/cost|pricing|fees|expensive/i.test(link.textContent))return 'tag'
    if(/medical-grade|routine|products|skin care/i.test(link.textContent))return 'bottle'
    if(/facial|makeup|my skin/i.test(link.textContent))return 'face'
    if(/compare/i.test(link.textContent))return 'compare'

    return 'book'
  }
  for(const a of entries(document,'main :is(.compare-link,.detail-comparison th a, .actions > .under, .expert > .under, .explorer td a.under,.visit-note a.under, .reader-panel a.under, .booking a.under, .guide-conversation a, .networks .under,.plan > div > a.under,.artist a.under,.visit.wrap a.under,.schedule form a.under)')) {
    if(!a.querySelector('svg'))a.prepend(icon(linkIcon(a)))
  }
  function visit(root) {
    const box=root.querySelector('.visit-stage'), copy=box.querySelector('.visit-copy')
    const items=entries(copy,':scope > section')
    const ordered=root.dataset.visit==='steps'
    const holder=node('div','iv-switches')
    const rail=node('div','iv-rail')
    rail.setAttribute('role','group')
    rail.setAttribute('aria-labelledby',root.querySelector('h2').id)
    const position=node('span','iv-count')
    position.setAttribute('aria-live','polite')
    position.setAttribute('aria-atomic','true')
    const mode=button('iv-mode','','grid')
    const modeText=node('span','')
    mode.append(modeText)
    const top=node('div','iv-top')
    top.append(position,mode)
    const controls=node('div','iv-controls')
    const back=button('iv-back','Back','back')
    const next=button('iv-next','')
    const nextLabel=node('span','')
    next.append(nextLabel,icon('next'))
    controls.append(back,next)
    holder.append(top,rail)
    copy.prepend(holder)
    copy.append(controls)
    let current=0,expanded=false
    const options=items.map((item,i)=>{
      const control=button('iv-picker','','')
      const label=node('span','iv-label',item.dataset.label)
      const badge=node('span','iv-badge')
      badge.append(icon(item.dataset.icon))
      if(ordered)control.append(node('span','iv-num',String(i+1).padStart(2,'0')))
      control.append(badge,label)
      control.setAttribute('aria-controls',item.id)
      control.addEventListener('click',()=>select(i,false,true))
      control.addEventListener('keydown',e=>{
        const dest={ArrowRight:(i+1)%items.length,ArrowLeft:(i+items.length-1)%items.length,Home:0,End:items.length-1}[e.key]
        if(dest===undefined)return
        e.preventDefault();options[dest].focus();select(dest,false,true)
      })
      rail.append(control)
      const question=item.querySelector('.visit-ask b')
      question.prepend(icon('ask'))
      const title=item.querySelector('.step')
      title.setAttribute('role','heading')
      title.setAttribute('aria-level','3')
      const index=node('span','iv-all-label',ordered?'Step '+(i+1):item.dataset.label)
      index.prepend(icon(item.dataset.icon))
      item.prepend(index)
      return control
    })
    function select(index,showAll=false,manual=false) {
      current=index; expanded=showAll
      items.forEach((el,i)=>{
        el.hidden=!showAll&&i!==index
        options[i].setAttribute('aria-pressed',String(!showAll&&i===index))
      })
      box.classList.toggle('iv-full',showAll)
      mode.setAttribute('aria-pressed',String(showAll))
      modeText.textContent=showAll?(ordered?'One Step at a Time':'Focus on One'):(ordered?'Show All Steps':'Compare All')
      position.textContent=showAll?(ordered?'All Steps':'All Options'):(ordered?'Step ':'Option ')+(index+1)+' of '+items.length
      const last=index===items.length-1
      nextLabel.textContent=last?(ordered?'Review All Steps':'Compare All'):'Next · '+items[index+1].dataset.label
      back.disabled=index===0
      if(showAll&&controls.contains(document.activeElement))mode.focus({preventScroll:true})
      if(back.disabled&&document.activeElement===back)options[index].focus({preventScroll:true})
      controls.hidden=showAll
      if(manual){
        go(showAll?root.querySelector('h2').id:items[index].id)
        if(holder.getBoundingClientRect().top<(innerWidth>1100?140:80))holder.scrollIntoView({block:'start',behavior:'instant'})
      }
    }
    mode.onclick=()=>select(current,!expanded,true)
    back.onclick=()=>select(Math.max(current-1,0),false,true)
    next.onclick=()=>current+1===items.length?select(current,true,true):select(current+1,false,true)
    function reveal(){
      const i=items.findIndex(el=>'#'+el.id===location.hash)
      if(i>=0){
        select(i)
        requestAnimationFrame(()=>holder.scrollIntoView({block:'start',behavior:'instant'}))
      }
    }
    select(0)
    reveal()
    window.addEventListener('hashchange',reveal)
  }
  entries(document,'main .options[data-visit]').forEach(visit)

  // Existing row headings remain readable and printable even with scripting disabled.
  function compare(block,number) {
    const table=block.querySelector('table')
    const rows=entries(table,'tbody > tr')
    const title=table.caption || document.getElementById(table.getAttribute('aria-labelledby'))
    if(!title||rows.length<2)return
    const peel=block.id==='peel-recovery'
    const timed=!!block.closest('[data-timing]')
    const heading=node('div','iv-compare-title')
    const mode=button('iv-view','', 'compare')
    const label=node('span','')
    mode.append(label)
    const name=node('span','',title.textContent)
    name.prepend(icon(peel||timed?'calendar':'layers'))
    name.setAttribute('role','heading')
    name.setAttribute('aria-level',block.closest('.options,.block')?'3':'2')
    heading.append(name,mode)
    const picker=node('div','iv-filters')
    picker.setAttribute('role','group')
    picker.setAttribute('aria-label',title.textContent)
    let active=-1
    const toggles=rows.map((row,i)=>{
      const text=(row.cells[0].innerText || row.cells[0].textContent).split('\n')[0].trim()
      const b=button('iv-filter',text)
      if(!row.id)row.id='compare-'+(number+1)+'-'+(i+1)
      b.setAttribute('aria-controls',row.id)
      if(timed){
        const number=node('span','iv-index',String(i+1))
        number.setAttribute('aria-hidden','true')
        b.prepend(number)
        row.cells[0].prepend(number.cloneNode(true))
      }
      b.onclick=()=>{
        if(active===i){mode.focus({preventScroll:true});render(-1)}
        else render(i)
      }
      picker.append(b)
      return b
    })
    function render(i) {
      active=i
      rows.forEach((row,n)=>{
        row.hidden=i>=0&&n!==i
        toggles[n].setAttribute('aria-pressed',String(n===i))
      })
      label.textContent=i<0?(timed?'Step by Step':'Focus on One'):(timed?'Show All Stages':'Compare All')
      mode.setAttribute('aria-expanded',String(i<0))
      picker.hidden=i<0
    }
    mode.setAttribute('aria-controls',rows.map(r=>r.id).join(' '))
    mode.onclick=()=>render(active===-1?0:-1)
    table.before(heading,picker)
    if(table.caption)table.caption.classList.add('iv-visually-hidden')
    else {
      name.remove()
      const firstHeader=table.querySelector('thead th')
      if(firstHeader)heading.prepend(icon('compare'),node('strong','','Compare Options'))
    }
    if(peel){
      const legend=node('div','iv-scale')
      legend.append(node('span','','Day 1'),node('span','','Day 7'),node('span','','Day 14'))
      legend.setAttribute('aria-hidden','true')
      rows[0].cells[0].append(legend)
    }
    render(-1)
  }
  entries(document,'main .service-comparison,main .detail-comparison,main .reader-panel table[aria-labelledby]').forEach((el,i)=>compare(el.matches('table')?el.parentElement:el,i))
  function questions(section) {
    const items=entries(section,':scope > div > details')
    if(items.length<3)return
    const bar=node('div','iv-faq-tools')
    const state=node('span','iv-faq-count')
    state.setAttribute('role','status')
    const all=button('iv-mode','', 'list')
    const label=node('span','')
    all.append(label)
    let visible=items
    const update=()=>{
      const open=visible.every(d=>d.open)
      label.textContent=open&&visible.length?'Close Answers':visible.length===1?'Open Answer':'Open Answers'
      all.disabled=!visible.length
      all.setAttribute('aria-expanded',String(open&&!!visible.length))
    }
    all.onclick=()=>{
      const expand=visible.some(d=>!d.open)
      visible.forEach(d=>d.open=expand)
      update()
    }
    items.forEach(d=>d.addEventListener('toggle', update))
    if(items.length>=5){
      const field=node('label','iv-find')
      const input=node('input','')
      input.type='search'
      input.placeholder='Search these FAQs'
      input.autocomplete='off'
      input.setAttribute('aria-label','Search questions and answers on this page')
      field.append(icon('find'),input)
      const reset=button('iv-mode','Clear')
      reset.hidden=true
      reset.onclick=()=>{input.value='';input.focus();filter()}
      const clean=value=>value.toLowerCase().replace(/[®™]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
      const texts=items.map(d=>clean(entries(d,':scope > *').map(n=>n.textContent).join(' ')))
      function filter(){
        const q=clean(input.value)
        const words=q.split(' ')
        visible=items.filter((d,i)=>{
          d.hidden=!words.every(w=>texts[i].includes(w))
          return !d.hidden
        })
        state.textContent=!q?'':visible.length?visible.length+' of '+items.length+' questions':'No matches. Try a shorter phrase.'
        state.hidden=!q
        reset.hidden=!input.value
        update()
      }
      input.addEventListener('input',filter)
      input.addEventListener('keydown',e=>{
        if(e.key==='Escape'&&input.value){e.preventDefault();reset.click()}
      })
      bar.append(field,reset)
      filter()
    }else {
      bar.append(node('strong','',items.length+' Questions'))
    }
    bar.append(all,state)
    items[0].before(bar)
    update()
  }
  entries(document,'main .qa').forEach(questions)
  for(const group of entries(document,'main .explorer .choose')){
    const art={selected:'heart',facials:'bottle',injectables:'syringe',laser:'spark',studio:'drop'}
    for(const a of group.querySelectorAll('a')){
      const id=a.id.replace('tab-','')
      a.prepend(icon(art[id]||'list'))
    }
  }
})()
/* Visit and packing checklists. Keep the original lists as the no-script version.
   Review state is local to this page. No saved data or submissions. */
;(() => {
  const icons = {
    reset: '<path d="M3 10a9 9 0 1 1 1 7M3 4v6h6"/>',
    checklist: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M8.5 12l2.5 2.5 4.5-5"/>',
    expand: '<path d="m8 7 4-4 4 4M8 17l4 4 4-4M4 12h16"/>',
    down: '<path d="m5 9 7 7 7-7"/>'
  }
  const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24" stroke-linejoin="round" stroke-linecap="round">'+icons[key]+'</svg>'
  function node(tag, cls, text) {
    const element = document.createElement(tag)
    element.className = cls
    if (text) element.textContent = text
    if (tag === 'button') element.type = 'button'
    return element
  }
  function action(cls, image, label) {
    const button = node('button', cls)
    button.innerHTML = icon(image)
    button.append(node('span','',label))
    return button
  }
  function build(list, prefix, guide) {
    const group = guide || node('div','amor-check')
    if (guide) guide.classList.add('amor-check')
    else {
      list.before(group)
      group.append(list)
    }
    const rows = [...group.querySelectorAll(':scope > :is(ol,ul) > li')]
    const switches = []
    const marks = []
    const tools = node('div','ac-tools')
    const status = node('span','ac-status')
    status.setAttribute('role','status')
    status.innerHTML = icon('checklist')+'<span></span>'
    const progress = node('div','ac-track')
    progress.setAttribute('aria-hidden','true')
    const reset = action('ac-control','reset','Reset')
    const all = action('ac-control','expand','Show All Steps')
    tools.append(status)
    if (!guide) tools.append(all)
    tools.append(reset)
    group.prepend(tools,progress)
    for (const host of group.querySelectorAll(':scope > ol,:scope > ul')) {
      host.removeAttribute('style')
      host.setAttribute('role','list')
    }

    function show(toggle, open) {
      toggle.setAttribute('aria-expanded', String(open))
      toggle.nextElementSibling.hidden = !open
    }
    function sync() {
      const count = marks.filter(input => input.checked).length
      status.lastElementChild.textContent = count+' of '+rows.length+(guide ? ' checked' : ' reviewed')
      progress.style.setProperty('--done', count / rows.length * 100 + '%')
      reset.disabled = !count
      if (!guide) {
        all.lastElementChild.textContent = switches.every(button => button.getAttribute('aria-expanded')==='true') ? 'Collapse Steps' : 'Show All Steps'
      }
    }

    rows.forEach((li,index) => {
      li.removeAttribute('style')
      const order = li.parentElement.tagName === 'OL'
      const step = [...li.parentElement.children].indexOf(li) + 1
      li.id = li.id || (order ? prefix+'-step-' : prefix+'-bring-') + step
      const pin = node('span','ac-pin',String(step).padStart(2,'0'))
      pin.setAttribute('aria-hidden','true')
      const label = node('label','ac-item')
      const input = li.querySelector('input[type=checkbox]') || node('input','')
      input.type = 'checkbox'
      input.autocomplete = 'off'
      input.removeAttribute('style')
      label.append(input)
      marks.push(input)
      if (guide) {
        const sentence = node('span','')
        sentence.append(...li.childNodes)
        if (order) label.prepend(pin)
        label.append(sentence)
        li.append(label)
      } else {
        const title = li.querySelector('strong')
        const toggle = node('button','ac-heading')
        const panel = node('div','ac-details')
        panel.id = li.id+'-text'
        toggle.setAttribute('aria-controls',panel.id)
        const words = node('span','ac-description')
        // Older articles wrap the existing heading and body in an extra span.
        while (title.nextSibling) words.append(title.nextSibling)
        if (!title.children.length) title.textContent = title.textContent.replace(/\.$/,'').replace(/\b[a-z][a-z]*\b/g, word => /^(the|of|a|to|and)$/.test(word) ? word : word[0].toUpperCase()+word.slice(1))
        toggle.append(pin, title)
        toggle.insertAdjacentHTML('beforeend',icon('down'))
        toggle.addEventListener('click', () => { show(toggle,panel.hidden); sync() })
        switches.push(toggle)
        input.setAttribute('aria-label','Mark Reviewed, step '+step+'. '+title.textContent)
        label.append(node('span','', 'Mark Reviewed'))
        panel.append(words,label)
        li.replaceChildren(toggle,panel)
        show(toggle,!index)
      }
      input.addEventListener('change', () => {
        li.classList.toggle('ac-done', input.checked)
        if (!guide) label.lastElementChild.textContent = input.checked ? 'Reviewed' : 'Mark Reviewed'
        sync()
      })
      progress.append(node('span',''))
    })

    all.addEventListener('click', () => {
      const open = switches.some(button => button.getAttribute('aria-expanded')==='false')
      switches.forEach(button => show(button,open))
      sync()
    })
    reset.addEventListener('click', () => {
      marks.forEach(input => {
        input.checked = false
        input.dispatchEvent(new Event('change'))
      })
      switches.forEach((button,index) => show(button,!index))
      sync()
      const first = switches[0] || marks[0]
      first.focus()
    })
    function reveal() {
      const row = rows.find(item => '#'+item.id === location.hash)
      if (!row) return
      const button = row.querySelector('.ac-heading')
      if (button) show(button,true)
      sync()
      row.scrollIntoView({block:'start'})
    }
    sync()
    reveal()
    window.addEventListener('hashchange', reveal)
  }

  const lists = document.querySelectorAll('main .guide-prepare > ol, main .topic-clinic ol, main .visit-checklist > ol, main .reader-panel ol')
  lists.forEach(list => {
    const guide = list.closest('.guide-prepare')
    if (list.closest('.amor-check') || !list.children.length) return
    if (!guide && [...list.children].some(item => !item.querySelector('strong'))) return
    build(list, guide ? 'guide' : 'visit', guide)
  })
})()


// The finder links to the original reviews and stories on both pages.
;(()=>{
 const root=document.getElementById('find-reviews')
 if(!root)return
 const pick=key=>root.querySelector('[data-rf="'+key+'"]')
 const category=pick('service'), treatment=pick('treatment'), format=pick('format')
 const more=root.querySelector('.rf-more'), count=root.querySelector('.rf-count')
 const choices=[...root.querySelectorAll('#rf-list a')].map(link=>({
  link, category:link.dataset.service, format:link.dataset.format,
  treatments:link.dataset.treatments.split('|').filter(Boolean)
 }))
 const limit=4
 let expanded=false
 const slug=value=>value.toLowerCase().replace(/[®™]/g,'').replace(/[^a-z0-9]+/g,'-')
 function options(select,values){
  const previous=select.value
  select.length=1
  for(const label of new Set(values))select.add(new Option(label,slug(label)))
  select.value=previous
  if(select.selectedIndex<0)select.selectedIndex=0
 }
 function update(){
  const section=choices.filter(c=>!category.value||slug(c.category)===category.value)
  options(treatment,section.flatMap(c=>c.treatments))
  treatment.disabled=treatment.options.length===1
  treatment.options[0].text=treatment.disabled?'General visits':'All treatments'
  const byTopic=section.filter(c=>!treatment.value||c.treatments.some(t=>slug(t)===treatment.value))
  options(format,byTopic.map(c=>c.format))
  const subset=byTopic.filter(c=>!format.value||slug(c.format)===format.value)
  const visible=expanded?subset:subset.slice(0,limit)
  for(const c of choices)c.link.hidden=!visible.includes(c)
  more.hidden=subset.length<=limit
  more.setAttribute('aria-expanded',String(expanded))
  more.querySelector('span').textContent=expanded?'Show Fewer Matches':'Show All '+subset.length+' Matches'
  count.textContent=visible.length<subset.length?'Showing '+visible.length+' of '+subset.length+' matches':subset.length+(subset.length===1?' match':' matches')
  return visible
 }
 function reset(){
  expanded=false
  category.value=treatment.value=format.value=''
  update()
 }
 category.addEventListener('change',()=>{treatment.value=format.value='';expanded=false;update()})
 treatment.addEventListener('change',()=>{format.value='';expanded=false;update()})
 format.addEventListener('change',()=>{expanded=false;update()})
 root.querySelector('.rf-clear').addEventListener('click',()=>{reset();category.focus({preventScroll:true})})
 more.addEventListener('click',()=>{
  expanded=!expanded
  const visible=update()
  if(expanded)visible[limit].link.focus()
  else category.focus()
 })
 for(const {link} of choices){
  link.addEventListener('click',e=>{
   if(e.metaKey||e.shiftKey||e.ctrlKey||e.altKey||e.button!==0)return
   const target=document.getElementById(link.hash.slice(1))
   if(!target||!target.matches('#patient-library .voice-tile'))return
   if(target.hidden)document.querySelector('#patient-library [data-voice-filter="All"]')?.click()
   target.tabIndex=-1
   target.focus({preventScroll:true})
  })
 }
 options(category,choices.map(c=>c.category))
 reset()
 const params=new URLSearchParams(location.search)
 for(const [key,control] of [['service',category],['treatment',treatment],['format',format]]){
  const selected=params.get(key)
  if(selected&&[...control.options].some(o=>o.value===selected)){control.value=selected;update()}
 }
 root.querySelector('.rf-controls').hidden=false
})()


/* The source image lives in exactly one editorial placement. Open its full-size
   file on request. No copied thumbnails, automatic crops, or guessed treatments. */
;(()=>{
 const links=[...document.querySelectorAll('main .cp-photo[data-case]')]
 const reveal=()=>{
  const target=document.getElementById(location.hash.slice(1))
  const panel=target?.closest('.cp-needed')
  if(panel){panel.open=true;target.scrollIntoView({block:'center'})}
 }
 addEventListener('hashchange',reveal)
 if(location.hash)requestAnimationFrame(reveal)
 if(!links.length||!window.HTMLDialogElement?.prototype.showModal)return
 const viewer=document.createElement('dialog')
 viewer.id='cp-viewer'
 viewer.setAttribute('aria-labelledby','cp-name')
 viewer.setAttribute('aria-describedby','cp-caption')
 viewer.innerHTML='<div><strong id="cp-name" aria-live="polite"></strong><button type="button" id="cp-close" autofocus>Close</button></div><img alt=""><p id="cp-caption"></p><div><button type="button" id="cp-prev">Previous</button><a target="_blank" rel="nofollow noopener noreferrer">View Source</a><button type="button" id="cp-next">Next</button></div>'
 document.body.append(viewer)
 const get=selector=>viewer.querySelector(selector)
 let active=[],i=0,trigger
 const show=index=>{
  i=(index+active.length)%active.length
  const anchor=active[i],d=anchor.dataset
  get('#cp-name').textContent=d.name
  get('#cp-caption').textContent=d.note
  get('a').href=d.evidence
  get('img').alt=d.name+'. '+d.note
  get('img').src=anchor.href
  get('#cp-prev').hidden=get('#cp-next').hidden=active.length<2
  viewer.scrollTop=0
 }
 for(const link of links){
  link.setAttribute('aria-haspopup','dialog')
  link.addEventListener('click',e=>{
   if(e.button!==0||e.metaKey||e.shiftKey||e.altKey||e.ctrlKey)return
   e.preventDefault()
   trigger=link
   active=[...link.closest('.cp-list').querySelectorAll('.cp-photo')]
   show(active.indexOf(link))
   viewer.showModal()
  })
 }
 // A treatment shortcut leads directly to its first matching pair. Category
 // shortcuts land on the chooser so visitors can pick the relevant treatment.
 const result=document.querySelector('#results-reviews')
 const registered=result?.querySelectorAll('.cp-photo')
 if(registered?.length&&!result.querySelector('.cp-related a[href$="#results-reviews"]')){
  for(const jump of document.querySelectorAll('.topic-shortcuts a[href$="#results-reviews"],.slide a.outline[href$="#results-reviews"]')){
   jump.addEventListener('click',e=>{
    if(e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
    requestAnimationFrame(()=>{if(!viewer.open)registered[0].click()})
   })
  }
 }
 get('#cp-close').onclick=()=>viewer.close()
 get('#cp-prev').onclick=()=>show(i-1)
 get('#cp-next').onclick=()=>show(i+1)
 viewer.addEventListener('close',()=>{get('img').removeAttribute('src');trigger?.focus({preventScroll:true})})
 viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   show(i+(e.key==='ArrowLeft'?-1:1))
  }
 })
 viewer.addEventListener('click',e=>{
  if(e.target===viewer){
   const b=viewer.getBoundingClientRect()
   if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)viewer.close()
  }
 })
})()
