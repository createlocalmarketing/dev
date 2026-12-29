(()=>{
  const byId=id=>document.getElementById(id);
  const all=selector=>Array.from(document.querySelectorAll(selector));
  const drawer=byId('kp-day');
  if(!drawer)return;
  const catalog=JSON.parse(byId('kp-records').textContent);
  const key='svenson:ketchikan-day:v1';
  const list=byId('kp-list'), message=byId('kp-status'), copy=byId('kp-copy'), text=byId('kp-text');
  const saves=all('[data-kp-save]'), openers=all('[data-kp-day]'), adds=all('[data-kp-add]');
  const form=byId('directory-filters'),sort=byId('kp-sort'),routes=document.querySelector('.kp-plans'),shortcuts=document.querySelector('.kp-shortcuts');
  const grid=document.querySelector('#directory-results .dr-cards');
  const cards=grid?[...grid.children]:[];
  let saved=[];
  function limited(){byId('kp-policy').textContent='Your browser is blocking local storage. Copy this plan before leaving the page.'}
  function load(){
    try {
      const values=JSON.parse(localStorage.getItem(key)||'[]');
      if(Array.isArray(values))saved=[...new Set(values.filter(id=>typeof id==='string'&&Object.hasOwn(catalog,id)))];
    } catch {limited()}
  }
  function order(){
    if(!sort)return;
    const rank=el=>saved.indexOf(el.dataset.kpId)<0?Infinity:saved.indexOf(el.dataset.kpId);
    const sorted=cards.slice();
    if(sort.value==='saved')sorted.sort((a,b)=>rank(a)-rank(b));
    if(sort.value==='area')sorted.sort((a,b)=>a.dataset.area.localeCompare(b.dataset.area));
    if(!sorted.every((el,i)=>el===grid.children[i]))grid.append(...sorted);
  }
  function update(){
    for(const el of saves){
      const id=el.dataset.kpSave,on=saved.includes(id);
      el.setAttribute('aria-pressed',String(on));
      el.setAttribute('aria-label',(on?'Remove from my day, ':'Save to my day, ')+catalog[id][0]);
      el.querySelector('b').textContent=on?'Saved':'Save';
    }
    all('[data-kp-count]').forEach(count=>count.textContent=saved.length);
    order();
  }
  function commit(){
    try {localStorage.setItem(key,JSON.stringify(saved))}catch{limited()}
    update();
  }
  function make(name,str){
    const el=document.createElement(name);el.textContent=str;return el;
  }
  function render(){
    list.replaceChildren();text.hidden=true;message.textContent='';copy.hidden=!saved.length;
    if(!saved.length)message.textContent='Save a place or choose a day plan to see your stops here.';
    saved.forEach((id,index)=>{
      const [title,address,map]=catalog[id];
      const li=document.createElement('li'),details=document.createElement('div');
      const a=make('a',title),m=make('a','Map search ↗');
      a.href='/directory/business/'+id+'/';m.href=map;m.target='_blank';m.rel='noopener noreferrer';
      details.append(a,make('p',address),m);
      li.append(details);
      for(const [label,action,change] of [['↑','Move up',-1],['↓','Move down',1],['×','Remove',0]]){
        const b=make('button',label);b.type='button';b.title=action;b.setAttribute('aria-label',action+', '+title);
        b.disabled=index+change<0||index+change>=saved.length;
        b.onclick=()=>{
          saved.splice(index,1);if(change)saved.splice(index+change,0,id);
          commit();render();
          const row=list.children[Math.min(saved.length-1,index+change)];
          (row?.querySelector('a')||drawer.querySelector('[data-kp-close]')).focus();
          message.textContent=change?title+' moved to stop '+(index+change+1)+'.':title+' removed.';
        };
        li.append(b);
      }
      list.append(li);
    });
  }
  const open=()=>{render();drawer.showModal();drawer.scrollTop=0};
  drawer.querySelector('[data-kp-close]').onclick=()=>drawer.close();
  copy.onclick=async()=>{
    const plan=['My Ketchikan day',...saved.map((id,i)=>{
      const [title,address]=catalog[id];return (i+1)+'. '+title+' • '+address+'\n'+location.origin+'/directory/business/'+id+'/';
    })].join('\n\n');
    try{await navigator.clipboard.writeText(plan);message.textContent='Copied your stops and links.'}
    catch{text.hidden=false;text.value=plan;text.focus();text.select();message.textContent='Use Copy to share the selected itinerary.'}
  };
  [...saves,...openers,...adds].forEach(el=>el.hidden=false);
  openers.forEach(el=>el.onclick=open);
  adds.forEach(el=>el.onclick=()=>{saved=[...new Set([...saved,...el.dataset.kpAdd.split(' ')])];commit();open()});
  saves.forEach(el=>el.onclick=()=>{
    const id=el.dataset.kpSave;saved=saved.includes(id)?saved.filter(s=>s!==id):[...saved,id];commit();
    if(sort?.value==='saved')el.focus();
  });
  if(form){
    const sync=()=>{
      const active=['search','category','area'].some(id=>byId(id)?.value.trim());
      if(routes)routes.hidden=active;
      if(shortcuts)shortcuts.hidden=active;
      order();
    };
    ['input','change','submit'].forEach(type=>form.addEventListener(type,sync));
    form.addEventListener('reset',()=>setTimeout(sync,0));sync();
    addEventListener('pageshow',sync);
  }
  function restore(){load();update();if(drawer.open)render()}
  addEventListener('storage',e=>{if(e.key===key)restore()});
  addEventListener('pageshow',restore);restore();
})();
