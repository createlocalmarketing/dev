(() => {
'use strict';
const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
const base=new URL('.',document.currentScript.src), path=base.pathname, latest=path+'latest/';
let initialKey=location.hash.startsWith('#open=')?location.hash.slice(6):'';
if(initialKey) history.replaceState(null,'',location.pathname);
let unlocked=null, session=null, pending=null, timer, currentSection='overview';
const icons={
 library:'M3 3h5v18H3z M8 5h5v16H8z M14 5l4-1 4 16-4 1z M4 8h3M9 17h3',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 file:'M5 3h9l5 5v13H5z M14 3v6h5 M8 13h8M8 17h6',
 chat:'M4 4h16q2 0 2 2v10q0 2-2 2h-9l-6 4v-4H4q-2 0-2-2V6q0-2 2-2z M7 9h10M7 13h7',
 folder:'M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2z M2 10h20',
 staff:'M4 21v-2a6 6 0 0 1 12 0v2M10 3a4 4 0 1 1-.01 0M17 4q5 3 0 7M18 14q4 1 4 6',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0z',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0z M12 6v6l4 2',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0z M15 15l6 6',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 15v2',
 unlock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0M12 15v2',
 eye:'M2 12q10-15 20 0-10 15-20 0zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0z',
 next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',up:'M5 15l7-7 7 7',close:'M5 5l14 14M5 19L19 5',
 external:'M13 4h7v7M20 4L9 15M9 5H4v15h15v-5',
 check:'M9 3h6v4H9zM8 5H4v16h16V5h-4M8 14l3 3 5-6',
 add:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
 shield:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5z M8 12l3 3 5-6',
 upload:'M4 15v5h16v-5M12 16V3M6 9l6-6 6 6',download:'M4 15v5h16v-5M12 3v13M6 10l6 6 6-6',
 list:'M4 6h1M4 12h1M4 18h1M9 6h12M9 12h12M9 18h12',
 reset:'M4 10a8 8 0 1 1 1 7M4 4v6h6',mail:'M2 5h20v14H2z M2 6l10 8L22 6',
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+(icons[k]||icons.file)+'"/></svg>';
$$('[data-icon]').forEach(n=>n.outerHTML=icon(n.dataset.icon));
const esc=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const norm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/\bp\s*[&+]\s*p\b/g,' policies procedures ').replace(/[^a-z0-9]+/g,' ').replace(/\bpolicy\b/g,'policies').replace(/\bproce+dures?\b/g,'procedures').trim();
const terms=s=>norm(s).split(' ').filter(x=>x&&x!=='and');
const match=(s,t)=>t.every(w=>s.includes(w));
const btn=(label,ico,attr,cls='btn')=>'<button type="button" class="'+cls+'" '+attr+'>'+icon(ico)+esc(label)+'</button>';
const ext=(label,url,cls='btn blush')=>'<a class="'+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer nofollow">'+esc(label)+icon('external')+'</a>';
const isBook=()=>location.pathname.replace(/index\.html$/,'').endsWith('/latest/');
const pool=()=>unlocked||preview;
const goTo=el=>{el.scrollIntoView({block:'start'});};
const top=()=>window.scrollTo(0,0);
function message(s){clearTimeout(timer);$('#toast').textContent=s;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,4700)}
function dialog(d){if(d.showModal)d.showModal();else d.setAttribute('open','')}
function close(d){if(d.close)d.close();else d.removeAttribute('open')}
function promptStaff(action){
 if(unlocked){action?.();return}
 pending=action;$('#problem').textContent='';$('#code').value='';dialog($('#gate'));$('#code').focus();
}
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function decrypt(name,count,key){
 const a=await Promise.all(Array.from({length:count},async (_,i)=>{
  const r=await fetch(new URL(name+'-'+i+'.json',base),{credentials:'omit',referrerPolicy:'no-referrer'});
  if(!r.ok)throw Error('load');return r.json()
 }));
 const bytes=decode(a.join(''));
 return crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.subarray(0,12),additionalData:new TextEncoder().encode('amor-pp-v1/'+name)},key,bytes.subarray(12))
}
let busy=false,epoch=0;
async function openWith(raw){
 if(busy)return;
 busy=true;
 const stamp=epoch, submit=$('#unlock button[type="submit"]');
 submit.disabled=true;$('#problem').textContent='';$('#code').value='';
 try{
  if(!globalThis.crypto?.subtle||!globalThis.DecompressionStream)throw Error('browser');
  const text=raw.trim().replace(/-/g,'+').replace(/_/g,'/').replace(/\s/g,'');
  if(!/^[A-Za-z0-9+/]{43}$/.test(text))throw Error('key');
  const key=await crypto.subtle.importKey('raw',decode(text+'='),'AES-GCM',false,['decrypt']);
  const data=await decrypt('collection',preview.parts,key);
  const result=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
  if(stamp!==epoch)return;
  session=key;unlocked=result;const after=pending;pending=null;
  if($('#gate').open)close($('#gate'));
  render();
  if(after)after();
 }catch(e){
  if(stamp!==epoch)return;
  if(!$('#gate').open)dialog($('#gate'));
  $('#problem').textContent=e.message==='browser'?'Open this page in a current browser over HTTPS.':e.message==='load'||e.name==='TypeError'?'Could not load the library. Check your connection and try again.':'The code did not open this edition. Copy the entire code from the access card.';
  $('#code').focus()
 }finally{busy=false;submit.disabled=false}
}
function download(bytes,name,mime){
 const link=document.createElement('a');link.download=name;link.href=URL.createObjectURL(new Blob([bytes],{type:mime}));
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
async function getPDF(){
 if(!session)return promptStaff(getPDF);
 const active=session;message('Preparing the 24-page manual…');
 try{const bytes=await decrypt('print',preview.prints,active);if(active!==session)return;download(bytes,'Amor_Policies_and_Procedures_2027.pdf','application/pdf');message('Your PDF is ready.')}
 catch{message('Download interrupted. Please retry.')}
}
function lock(){
 epoch++;session=null;unlocked=null;pending=null;state=fresh();searchText='';currentSection='overview';filtered=[];rowIndex=[];chapterText=[];$('#record').textContent='';$('#code').value='';
 if($('#detail').open)close($('#detail'));history.replaceState(null,'',isBook()?latest:path);render();top();message('Staff library locked.')
}
function route(view){
 if($('#detail').open)close($('#detail'));
 const dest=view==='latest'?latest:path;
 if(location.pathname!==dest||location.hash)history.pushState(null,'',dest);
 if(view==='latest'){currentSection='overview';searchText=''}else state=fresh();
 render();top()
}
function render(){
 const book=isBook();const title=book?'Policies & Procedures Manual':'Policy Library';
 document.documentElement.dataset.view=book?'latest':'directory';
 document.title=title+' | Amor Med Spa';
 $('#here').textContent=book?'Latest Manual':'Policy Library';$('#title').textContent=title;
 $('#accessState').textContent=unlocked?'Unlocked':'Preview';
 $('.access').innerHTML=icon('lock')+(unlocked?'Lock Library':'Staff Access');
 $$('[data-route]').forEach(e=>{
  const manual=e.dataset.route==='latest';e.href=manual?latest:path;
  if(manual===book)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current')
 });
 $('#eyebrow').textContent=book?'Binder 01   /   2027 Edition':'Amor Med Spa & Aesthetics';
 $('#subtitle').textContent=book?'Clinical governance, safety and patient care':'Manuals, handbooks and clinical resources';
 $('#summary').textContent=book?'Version 1.0, corrected December 18, 2026. Prepared for approval. The signature and effective date fields are blank.':unlocked?'Search 673 records by subject, date or source. Open a conversation to find its drafts, uploads and related documents.':'Explore selected records or unlock all 673 entries, including staff policies, clinical forms, earlier editions and original conversations.';
 $('#actions').innerHTML=book?btn('View Contents','list','data-contents')+btn(unlocked?'Download PDF':'Read Manual',unlocked?'download':'lock',unlocked?'data-pdf':'data-read','btn blush'):btn('Search Library','search','data-search')+btn('Latest Manual','book','data-route="latest"','btn blush');
 const buttons=book?[['Contents','list','overview'],['Staff Roles','staff','section-03'],['Clinical Care','add','section-05'],['Emergencies','shield','section-08'],['Appendices','folder','appendix-a']]:[['Conversations','chat','chats'],['Handbook','staff','handbook'],['Compliance','check','compliance'],['Clinical SOPs','add','sop'],['Uploads','upload','uploads']];
 $('#shortcuts').innerHTML=buttons.map(([s,i,k])=>btn(s,i,'data-jump="'+k+'"','shortcut')).join('');
 if(book)renderBook();else renderDirectory()
}
function fresh(){return {q:'',source:'',category:'',order:'default',scope:'',filter:'',page:1,chat:0}}
let state=fresh(),filtered=[],rowIndex=[],searchText='',chapterText=[];
const dateFmt=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
function niceDate(d){return d?dateFmt.format(new Date(d+'T00:00:00Z')):''}
function select(items,v){return items.map(([k,t])=>'<option value="'+esc(k)+'" '+(v===k?'selected':'')+'>'+esc(t)+'</option>').join('')}
const typeIcon=r=>r.format.startsWith('Upload')?'upload':r.format==='Folder'?'folder':({'Gmail':'mail','Chats':'chat','Chat leads':'search','Google Drive':'folder','Canva':'grid','Archives':'clock'})[r.source]||'file';
function renderDirectory(){
 const source=pool().rows;
 rowIndex=source.map((r,i)=>({i,r,hay:norm([r.title,r.category,r.description,r.date,niceDate(r.date),r.source,r.format,r.folder,...(r.attachments||[]),...(r.links||[]).map(l=>l.label)].join(' '))}));
 const options=k=>Array.from(new Set(source.map(r=>r[k]))).sort().map(x=>[x,x]);
 $('#workspace').innerHTML='<div class="topline"><div><h2>'+(unlocked?'All Records':'Library Preview')+'</h2><p>'+(unlocked?'Search the filenames, topics and attachments. Select a record for related links.':'Search the featured records. Staff access opens original links and the complete collection.')+'</p></div>'+
 (unlocked?btn('Export Results','download','data-export','mini'):btn('Unlock Library','lock','data-access','btn ink'))+'</div>'+
 '<div class="tools"><label>Search<div class="find">'+icon('search')+'<input id="query" type="search" placeholder="Try handbook or Binder 01" value="'+esc(state.q)+'"></div></label>'+
 '<label>Source<select id="source">'+select([['','All sources'],...options('source')],state.source)+'</select></label>'+
 '<label>Topic<select id="category">'+select([['','All topics'],...options('category')],state.category)+'</select></label>'+
 '<label>Sort by<select id="order">'+select([['default','Featured first'],['new','Newest first'],['old','Oldest first'],['az','Title A–Z'],['za','Title Z–A'],['source','Source'],['format','File type']],state.order)+'</select></label>'+
 btn('Reset','reset','data-reset','clear')+'</div><div class="result-head"><span id="count" role="status"></span><div id="subfilters"></div></div><div id="results"></div><div class="pager" id="pager"></div>';
 $('#query').oninput=e=>{state.q=e.target.value;state.page=1;updateResults()};
 for(const key of ['source','category','order'])$('#'+key).onchange=e=>{state[key]=e.target.value;state.page=1;if(key!=='order'){state.filter='';state.chat=0}updateResults()};
 updateResults()
}
function matchesFilter(r){
 switch(state.filter){
 case 'handbook':return r.category==='Employee handbook'||/handbook/i.test(r.title);
 case 'compliance':return ['Compliance logs','Safety & emergencies','Licensing & oversight','HIPAA & records'].includes(r.category)||/compliance/i.test(r.title);
 case 'sop':return r.category==='Clinical protocols'||/\bSOPs?\b|_SOP/i.test(r.title);
 case 'uploads':return r.format.startsWith('Upload');
 case 'chats':return r.source==='Chats';
 default:return true
 }
}
function updateResults(){
 const t=terms(state.q);
 let hits=rowIndex.filter(({r,hay})=>match(hay,t)&&(!state.source||state.source===r.source)&&(!state.category||state.category===r.category)&&(!state.chat||r.source==='ChatGPT files'&&state.chat===r.chat)&&matchesFilter(r));
 const cmp=(a,b)=>a.localeCompare(b,'en',{numeric:true,sensitivity:'base'});
 hits.sort((a,b)=>{
  const x=a.r,y=b.r;
  switch(state.order){
   case 'az':return cmp(x.title,y.title);
   case 'za':return cmp(y.title,x.title);
   case 'old':return cmp(x.date||'9999',y.date||'9999');
   case 'new':return cmp(y.date,x.date);
   case 'source':case 'format':return cmp(x[state.order],y[state.order])||cmp(x.title,y.title);
   default:return ((x.featured||100)-(y.featured||100))||a.i-b.i
  }
 });
 filtered=hits.map(h=>h.r);
 const pages=Math.ceil(filtered.length/12),p=state.page=Math.max(1,Math.min(state.page,pages)),start=(p-1)*12;
 $('#count').textContent=(filtered.length?(start+1)+'–'+Math.min(start+12,filtered.length)+' of ':'')+filtered.length+(unlocked?' records':' preview records')+(state.chat?' • Files from chat '+state.chat:'');
 $$('#shortcuts button').forEach(b=>b.setAttribute('aria-pressed',String(state.filter===b.dataset.jump)));
 const sub=$('#subfilters');sub.innerHTML='';
 if(state.filter||state.chat)sub.innerHTML=btn((state.chat?'Chat '+state.chat:$('#shortcuts [aria-pressed=true]').textContent)+' ×','reset','data-reset','mini');
 $('#results').innerHTML=filtered.slice(start,start+12).map(r=>{
  const title=r.title.replace(/_/g,'_\u200b');
  const label=r.source==='Chat leads'?'Related Files':r.source==='Chats'?'Open Chat':r.format==='Folder'?'Open Folder':r.source==='Gmail'?'Open Email':r.source==='Archives'?'View Record':'Open File';
  const act=unlocked&&r.links?.length&&r.source!=='Chat leads'&&r.source!=='Archives'?ext(label,r.links[0].url):btn(unlocked?label:'Staff Access',unlocked?'next':'lock','data-id="'+r.id+'"','btn blush');
  return '<article class="row"><div class="row-title"><span class="token">'+icon(typeIcon(r))+esc(r.source)+(r.format==='Chat'?'':' · '+esc(r.format))+'</span><time>'+niceDate(r.date)+'</time></div>'+
  '<h3><button data-id="'+r.id+'">'+esc(title)+'</button></h3>'+(r.description?'<p>'+esc(r.description)+'</p>':'')+
  '<div class="footlinks"><span class="tag">'+esc(r.category)+'</span><div>'+(unlocked&&r.source!=='Chat leads'&&r.source!=='Archives'?btn('Details','list','data-id="'+r.id+'"','mini'):'')+act+'</div></div></article>'
 }).join('')||'<div class="empty"><h3>No matches in this view</h3><p>Try a shorter term or clear the current filters.</p>'+btn('Clear Filters','reset','data-reset')+'</div>';
 let pageButtons='';
 for(let k=Math.max(1,Math.min(p-2,pages-4));k<=Math.min(pages,Math.max(p+2,5));k++)pageButtons+='<button aria-label="Page '+k+'" data-page="'+k+'" '+(k===p?'aria-current="page"':'')+'>'+k+'</button>';
 $('#pager').innerHTML=pages<=1?'':btn('Previous','prev','data-page="'+(p-1)+'" '+(p===1?'disabled':''),'mini')+'<div class="pagenos">'+pageButtons+'</div><small>Page '+p+' of '+pages+'</small>'+btn('Next','next','data-page="'+(p+1)+'" '+(p===pages?'disabled':''),'mini')
}
function details(id){
 if(!unlocked)return promptStaff(()=>details(id));
 const r=unlocked.rows.find(x=>x.id===id);
 if(!r)return;
 const files=r.attachments||[],n=r.source==='Chats'?unlocked.rows.filter(x=>x.chat===r.chat&&x.source==='ChatGPT files').length:0;
 $('#record').innerHTML='<div class="eyebrow">'+esc(r.source)+' / '+esc(r.format)+'</div><h2 id="detail-title">'+esc(r.title)+'</h2>'+
 '<span class="tag">'+esc(r.category)+'</span><p>'+esc([niceDate(r.date),r.scope].filter(Boolean).join(' · '))+'</p><p>'+esc(r.description)+'</p>'+
 (r.folder?'<p>'+icon('folder')+' '+esc(r.folder)+'</p>':'')+
 '<div class="dialoglinks">'+r.links.map((l,i)=>ext(l.label,l.url,i?'mini':'btn blush')).join('')+
 (n?btn('Show '+n+' Saved '+(n===1?'File':'Files'),'file','data-chat="'+r.chat+'"','btn ink'):'')+'</div>'+
 (files.length?'<p>Attachments in the source message</p><ul>'+files.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'');
 dialog($('#detail'))
}
function csv(){
 if(!unlocked||!filtered.length)return message('There are no matching records to export.');
 const quote=x=>{let s=String(x||'');return '"'+(/^[\s]*[=+@-]/.test(s)?"'":'')+s.replace(/"/g,'""')+'"'};
 const data=[['Title','Date','Source','Topic','Format','Group','Folder','Description','Destination','Related links','Attachments'],...filtered.map(r=>[r.title,r.date,r.source,r.category,r.format,r.scope,r.folder,r.description,r.links[0]?.url,r.links.slice(1).map(l=>l.label+' '+l.url).join('\n'),r.attachments.join('\n')])];
 download('\uFEFF'+data.map(r=>r.map(quote).join(',')).join('\r\n'),'Amor-Policy-Library.csv','text/csv;charset=utf-8')
}
const markNo=(c,i)=>i===0?'01':i===17?'A':i===18?'B–D':String(i).padStart(2,'0');
function byId(anchor){
 const list=pool().chapters;
 return list.find(c=>c.id===anchor||c.html?.includes('id="'+anchor+'"'))||list[0]
}
function renderBook(){
 const list=pool().chapters;
 const header='<div class="topline"><div><h2>'+(unlocked?'Manual Reader':'Table of Contents')+'</h2><p>16 sections and 4 appendices • 24 source pages</p></div><div class="pdf-tools">'+
 (unlocked?btn('Source Files','file','data-id="chats-001"','mini')+btn('Download PDF','download','data-pdf','btn ink'):btn('Read Full Manual','lock','data-read','btn ink'))+'</div></div>'+
 '<div class="reader-search"><div class="find">'+icon('search')+'<input type="search" id="findtext" aria-label="Search manual" placeholder="'+(unlocked?'Search the full manual':'Search chapter headings')+'" value="'+esc(searchText)+'"></div>'+btn('Clear','reset','aria-label="Clear search" data-clearsearch','clear')+'</div><div id="hits" role="region" aria-label="Search results" hidden></div>';
 chapterText=list.map(c=>{
  const node=document.createElement('div');node.innerHTML=c.html||'';
  return {c,text:c.label+' '+c.title+' '+(node.textContent||'').replace(/\s+/g,' ')}
 });
 if(!unlocked){
  $('#workspace').innerHTML=header+'<div class="chapter-grid">'+list.slice(1).map((c,i)=>'<button data-chapter="'+c.id+'"><span class="num">'+markNo(c,i+1)+'</span><span>'+esc(c.title)+'</span>'+icon('lock')+'</button>').join('')+'</div>'
 }else{
  let which=byId(location.hash.slice(1)||currentSection);
  currentSection=which.id;
  $('#workspace').innerHTML=header+'<div class="reader"><div class="toc" role="navigation" aria-label="Chapters"><div class="eyebrow">'+icon('book')+'Contents</div>'+
  list.map((c,i)=>'<a href="#'+c.id+'" '+(currentSection===c.id?'aria-current="location"':'')+'><span>'+(i?markNo(c,i):'•')+'</span>'+esc(i?c.title:'Overview & approval')+'</a>').join('')+
  '</div><label class="chapter-select"><select id="jumpChapter" aria-label="Choose a section">'+select(list.map((c,i)=>[c.id,i?markNo(c,i)+' · '+c.title:'Overview & approval']),currentSection)+'</select></label><div id="paper"></div></div>';
  $('#jumpChapter').onchange=e=>chapter(e.target.value);
  drawChapter(which)
 }
 $('#findtext').oninput=e=>{searchText=e.target.value;findChapters()};
 if(searchText)findChapters()
}
function drawChapter(c){
 const list=pool().chapters,i=list.indexOf(c);
 $('#paper').innerHTML='<section id="'+c.id+'" class="chapter" tabindex="-1"><span class="eyebrow">'+esc(c.label)+'</span><h2>'+esc(c.title)+'</h2>'+c.html+'</section>'+
 '<div class="navigator">'+(i>0?btn('Previous','prev','data-chapter="'+list[i-1].id+'"'):'')+'<span class="muted">'+(i+1)+' / '+list.length+'</span>'+
 (i<list.length-1?btn('Next','next','data-chapter="'+list[i+1].id+'"','btn blush'):btn('Contents','list','data-contents','btn blush'))+'</div>';
 $$('.chapter h3').forEach(h=>{if(!h.childElementCount)h.innerHTML=esc(h.textContent).replace(/^(\d+\.\d+(?:\.\d+)?)\s+/,'<span class="section-no">$1</span> ')});
 $$('.chapter a[href^="https:"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer nofollow'});
 $$('.toc a').forEach(a=>{if(a.hash==='#'+c.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 const current=$('.toc [aria-current]'),toc=$('.toc');
 if(current)toc.scrollTop=Math.max(0,current.offsetTop-toc.offsetTop-toc.clientHeight/2);
 $('#jumpChapter').value=c.id;
}
function chapter(anchor,push=true){
 if(!unlocked)return promptStaff(()=>chapter(anchor));
 const which=byId(anchor);
 currentSection=which.id;
 const hash='#'+anchor;
 if(push&&location.hash!==hash)history.pushState(null,'',latest+hash);
 $('#hits').hidden=true;
 drawChapter(which);
 const target=document.getElementById(anchor)||$('.chapter');
 if(terms(searchText).length){
  const keys=terms(searchText);
  const candidates=$$('.chapter h3,.chapter p,.chapter li,.chapter td,.chapter h2');
  const focus=candidates.find(x=>match(norm(x.textContent),keys))||candidates.find(x=>norm(x.textContent).includes(keys[0]));
  if(focus&&anchor===which.id){
   const walk=document.createTreeWalker(focus,NodeFilter.SHOW_TEXT),nodes=[];
   let n;while((n=walk.nextNode()))nodes.push(n);
   const exp=new RegExp('('+keys.join('|')+')','ig');
   for(const node of nodes){
    const pieces=node.textContent.split(exp);
    if(pieces.length<2)continue;
    const f=document.createDocumentFragment();
    pieces.forEach((p,i)=>{const el=i%2?document.createElement('mark'):document.createTextNode('');el.textContent=p;f.appendChild(el)});
    node.replaceWith(f)
   }
   goTo(focus);return
  }
 }
 target.focus?.({preventScroll:true});goTo(target)
}
function findChapters(){
 const keys=terms(searchText),box=$('#hits');
 if(!keys.length){box.hidden=true;return}
 const hits=chapterText.filter(x=>match(norm(x.text),keys));
 box.hidden=false;box.scrollTop=0;
 box.innerHTML=hits.map(({c,text})=>{
  const at=Math.max(0,text.toLowerCase().indexOf(keys[0])-45);
  return '<button data-chapter="'+c.id+'"><b>'+esc(c.label+' · '+c.title)+'</b>'+(unlocked?esc((at?'…':'')+text.substring(at,at+162)+(text.length>at+162?'…':'')):'')+'</button>'
 }).join('')||'<p>'+(unlocked?'No matching chapter. Try a shorter search.':'No matching heading. Unlock the manual to search the policy text.')+'</p>'
}
function setFilter(k){
 if(k==='uploads'&&!unlocked)return promptStaff(()=>setFilter(k));
 state=fresh();state.filter=k;renderDirectory();goTo($('#workspace'))
}
function contents(){
 searchText='';
 if(!unlocked){$('#findtext').value='';findChapters();goTo($('#workspace'));return}
 $('#findtext').value='';chapter('manual-control')
}
function handleClick(e){
 const b=e.target.closest('button,a');if(!b)return;
 const d=b.dataset;
 if(b.matches('.access'))return unlocked?lock():promptStaff();
 if('access' in d)return promptStaff();
 if('read' in d)return promptStaff(()=>{searchText='';chapter('overview')});
 if('route' in d){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();return route(d.route)}
 if('close' in d)return close(b.closest('dialog'));
 if('top' in d)return top();
 if('reveal' in d){const p=$('#code');p.type=p.type==='password'?'text':'password';b.setAttribute('aria-label',p.type==='password'?'Show access code':'Hide access code');return}
 if('search' in d){goTo($('#workspace'));$('#query').focus({preventScroll:true});return}
 if('reset' in d){state=fresh();renderDirectory();goTo($('#workspace'));return}
 if('export' in d)return csv();
 if('id' in d)return details(d.id);
 if('chat' in d){
  close($('#detail'));if(isBook())history.pushState(null,'',path);
  state=fresh();state.chat=Number(d.chat);render();goTo($('#workspace'));return
 }
 if('page' in d){state.page=Number(d.page);updateResults();goTo($('.result-head'));return}
 if('pdf' in d)return getPDF();
 if('contents' in d)return contents();
 if('jump' in d){if(!isBook())return setFilter(d.jump);if(d.jump==='overview')return contents();searchText='';$('#findtext').value='';return chapter(d.jump)}
 if('chapter' in d){if(!b.closest('#hits')){searchText='';$('#findtext').value=''}return chapter(d.chapter)}
 if('clearsearch' in d){searchText='';$('#findtext').value='';findChapters();if(unlocked)drawChapter(byId(currentSection));$('#findtext').focus();return}
 if(b.matches('.reader a[href^="#"]')){e.preventDefault();searchText='';$('#findtext').value='';chapter(b.hash.slice(1))}
}
$('#unlock').onsubmit=e=>{e.preventDefault();openWith($('#code').value)};
$('#gate').addEventListener('close',()=>{if(!session)epoch++;$('#code').value='';$('#code').type='password';$('[data-reveal]').setAttribute('aria-label','Show access code');pending=null});
$('#detail').addEventListener('close',()=>{$('#record').textContent=''});
document.addEventListener('click',handleClick);
const sticky=()=>$('#mast').classList.toggle('stuck',scrollY>35);
window.addEventListener('scroll',sticky,{passive:true});
window.addEventListener('popstate',()=>{render();if(isBook()&&unlocked&&location.hash)chapter(location.hash.slice(1),false)});
window.addEventListener('pagehide',()=>{if(unlocked)lock()});
render();sticky();
if(initialKey){openWith(initialKey);initialKey=''}
})();
