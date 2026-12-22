(() => {
'use strict';
const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
const base=new URL('.',document.currentScript.src), path=base.pathname, latest=path+'latest/';
let initialKey=location.hash.startsWith('#open=')?location.hash.slice(6):'';
if(initialKey) history.replaceState(null,'',location.pathname);
let unlocked=null, session=null, pending=null, timer, currentSection='overview';
const icons={
 iv:'M12 2v3 M6 5h12v11H6z M6 10h12M12 16v3q0 3 3 3h2M9 8h2',
 pen:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4 M13 21h8',
 print:'M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v7H6zM18 11h1',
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
const viewNow=()=>location.pathname.replace(/index\.html$/,'').slice(path.length).split('/')[0]||'directory';
const targetPath=v=>v==='directory'?path:path+v+'/';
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
  const logKey=await deriveLogKey(decode(text+'='));
  if(stamp!==epoch)return;
  session=key;logSession=logKey;unlocked=result;const after=pending;pending=null;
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
 clearPrivate();epoch++;session=null;unlocked=null;pending=null;state=fresh();searchText='';currentSection='overview';filtered=[];rowIndex=[];chapterText=[];$('#record').textContent='';$('#code').value='';
 if($('#detail').open)close($('#detail'));history.replaceState(null,'',targetPath(viewNow()));render();top();message('Staff library locked.')
}
function route(view){
 if($('#detail').open)close($('#detail'));
 const dest=targetPath(view);
 if(location.pathname!==dest||location.hash)history.pushState(null,'',dest);
 if(view==='latest'){currentSection='overview';searchText=''}else state=fresh();
 render();if(isLogs())goTo($('#logdesk'));else top()
}
function render(){
 const view=viewNow(), extra=volumes[view];const book=isBook();const title=extra?extra[1]:book?'Policies & Procedures Manual':'Policy Library';
 document.documentElement.dataset.view=view;
 document.title=title+' | Amor Med Spa';
 $('#here').textContent=book?'Latest Manual':title;$('#title').textContent=title;
 $('#accessState').textContent=unlocked?'Unlocked':'Preview';
 $('.access').innerHTML=icon('lock')+(unlocked?'Lock Library':'Staff Access');
 $$('[data-route]').forEach(e=>{
  e.href=targetPath(e.dataset.route);
  if(e.dataset.route===view)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current')
 });
 $('#shortcuts').hidden=false;
 $('.edition').textContent=(extra?extra[0].toUpperCase():'BINDER 01')+'   /   2027 EDITION';
 $('.cover-title').innerHTML=extra?esc(extra[2])+'<br><em>'+esc(extra[3])+'</em>':'Policies &amp; Procedures<br><em>Manual</em>';
 $('.cover-note').textContent=extra?'Amor Med Spa & Aesthetics':'Clinical governance   •   Patient safety';
 if(extra)return showVolume(view,extra);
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
 if(buttonForVolume(b,d,e))return;
 if('close' in d)return close(b.closest('dialog'));
 if('top' in d)return top();
 if('reveal' in d){const p=$('#code');p.type=p.type==='password'?'text':'password';b.setAttribute('aria-label',p.type==='password'?'Show access code':'Hide access code');return}
 if('search' in d){goTo($('#workspace'));$('#query').focus({preventScroll:true});return}
 if('reset' in d){state=fresh();renderDirectory();goTo($('#workspace'));return}
 if('export' in d)return csv();
 if('id' in d)return details(d.id);
 if('chat' in d){
  close($('#detail'));if(viewNow()!=='directory')history.pushState(null,'',path);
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
let logSession=null, selectedForm='cleaning', savedDraft=null, openedEntry=null, signedList=[], editMode='entry';
let viewToken=0;
const isLogs=()=>viewNow()==='compliance-logs';
const routeLink=(id,label,ico,cls='btn')=>'<a data-route="'+id+'" href="'+targetPath(id)+'" class="'+cls+'">'+icon(ico)+esc(label)+'</a>';
function clearPrivate(){
 logSession=null;viewToken++;savedDraft=null;openedEntry=null;signedList=[];editMode='entry';

 const f=$('#entryform');if(f)f.reset()
}
function groupSources(view){
 return '<section id="originals"><div class="topline"><div><h2>Source Documents</h2><p>Open the files in their original accounts.</p></div></div><div class="document-list">'+sources[view].map(r=>{
  const actions=r.ids.map((id,i)=>{
   const title=r.formats[i]==='Chat'?'Conversation':r.formats[i];
   const entry=unlocked?.rows.find(x=>x.id===id);
   return entry?ext(title,entry.links[0].url,i?'mini':'btn blush'):btn(title,'lock','data-id="'+id+'"',i?'mini':'btn blush')
  }).join('');
  return '<article class="row"><span class="token">'+icon('folder')+esc(volumes[view][0])+'</span><h3>'+esc(r.title)+'</h3><p>'+esc(r.description)+'</p><div class="dialoglinks">'+actions+'</div></article>'
 }).join('')+'</section>'
}
function binderLink(view,label,cls='mini'){
 const id=view==='staff-training'?'library-002':'library-035';
 const r=unlocked?.rows.find(x=>x.id===id);
 return r?ext(label,r.links[0].url,cls):btn(label,'lock','data-id="'+id+'"',cls)
}
const staffPages=[[3,'Staff roster & credential tracker'],[4,'Credential verification'],[5,'Personnel file checklist'],[6,'New hire orientation'],[7,'Role-specific onboarding'],[8,'Policy acknowledgment'],[9,'Training & renewal schedule'],[10,'Education & certification'],[11,'Training attendance signatures'],[12,'Nonablative training verification'],[13,'Education & experience log'],[14,'Clinical competency sign-off'],[15,'Chemical exfoliation experience'],[16,'Treatment privileges'],[17,'Emergency drill signatures'],[18,'90-day & annual reviews'],[19,'Return to practice'],[20,'Annual file audit']];
function showVolume(view,v){
 const logs=isLogs(),staff=view==='staff-training';
 $('#eyebrow').textContent=v[0]+'   /   2027 Edition';
 $('#subtitle').textContent=v[4];$('#summary').textContent=v[5];
 $('#actions').innerHTML=logs?btn('Fill Out a Log','pen','data-entry','btn blush')+btn('Saved Logs','folder','data-history'):
 staff?btn('Find a Form','list','data-scroll="workspace"')+binderLink(view,'Open Binder PDF','btn blush'):
 btn('View Documents','folder','data-scroll="originals"','btn blush')+routeLink(v[6],v[6]==='staff-training'?'Staff Sign-Offs':'Compliance Logs','check');
 $('#shortcuts').innerHTML='';$('#shortcuts').hidden=true;
 if(logs){
  $('#workspace').innerHTML='<section id="logdesk"></section><section class="printbar"><div><span class="eyebrow">Binder 04 &nbsp; / &nbsp; 139 pages</span><h2>Printable compliance logs</h2><p>Includes the monitoring plan, monthly schedules and reusable forms.</p></div><div class="dialoglinks">'+binderLink(view,'Open Binder PDF','btn blush')+'</div></section>'+groupSources(view);
  drawLog()
 }else if(staff){
  $('#workspace').innerHTML='<div class="topline"><div><h2>Individual staff forms</h2><p>Use the page numbers below to find each form in the staff binder.</p></div>'+routeLink('compliance-logs','Fill Out a Log','pen','btn ink')+'</div><div class="staffgrid">'+staffPages.map(([page,t])=>'<div><b>'+page+'</b>'+esc(t)+'</div>').join('')+'</div>'+groupSources(view)
 }else $('#workspace').innerHTML=groupSources(view);

}
function buttonForVolume(b,d,e){
 if('scroll' in d){goTo(document.getElementById(d.scroll));return true}

 if(isLogs())return logAction(b,d,e);
 return false
}
const deriveLogKey=async raw=>{
 const root=await crypto.subtle.importKey('raw',raw,'HKDF',false,['deriveKey']);
 const enc=new TextEncoder();
 return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:enc.encode('amor/2027/local'),info:enc.encode('compliance/v1')},root,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
};
const logPrefix='amor:compliance:v1:';
const makeId=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),c=>c.toString(16).padStart(2,'0')).join('');
const logAlgo=(id,iv)=>({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(logPrefix+id)});
const encode64=buf=>{let raw='';for(let c of new Uint8Array(buf))raw+=String.fromCharCode(c);return btoa(raw)};
async function storeRecord(item){
 const key=logSession,id=item.id,iv=crypto.getRandomValues(new Uint8Array(12));
 const sealed=await crypto.subtle.encrypt(logAlgo(id,iv),key,new TextEncoder().encode(JSON.stringify(item)));
 if(!key||key!==logSession)throw Error('locked');
 const val=encode64(iv)+'.'+encode64(sealed);
 localStorage.setItem(logPrefix+id,val);
 if(localStorage.getItem(logPrefix+id)!==val)throw Error('storage')
}
async function readRecord(id,val,key){
 const [iv,payload]=val.split('.');
 const bytes=await crypto.subtle.decrypt(logAlgo(id,decode(iv)),key,decode(payload));
 const entry=JSON.parse(new TextDecoder().decode(bytes));
 if(entry.id!==id||!/^[a-f0-9]{32}$/.test(id)||!logSpecs.some(s=>s.id===entry.type))throw Error('record');return entry
}
function entriesOnDevice(){
 return Object.keys(localStorage).filter(k=>k.startsWith(logPrefix)).map(k=>[k.slice(logPrefix.length),localStorage.getItem(k)])
}
const activeSpec=()=>logSpecs.find(r=>r.id===selectedForm);
function logField(name,label,type,value='',required=true){
 const common=' name="'+name+'" '+(required?'required ':'')+'autocomplete="off"';
 let control;
 if(type==='check')control='<select'+common+'>'+select([['','Choose status'],['OK','OK / Complete'],['Issue','Issue / Incomplete'],['N/A','N/A']],value)+'</select>';
 else if(type==='notes')control='<textarea rows="3" maxlength="1600"'+common+'>'+esc(value)+'</textarea>';
 else control='<input type="'+type+'" maxlength="180" '+(type==='number'?'step="any" ':'')+common+'value="'+esc(value)+'">';
 return '<label class="'+(type==='notes'?'wide':'')+'">'+esc(label)+(required?'':' <small>(optional)</small>')+control+'</label>'
}
function keepFields(){
 const f=$('#entryform');if(f)savedDraft={...Object.fromEntries(new FormData(f)),type:selectedForm}
}
function localClock(){
 const d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString()
}
function printPage(spec,date){
 const d=new Date(date+'T12:00:00'), m=d.getMonth();
 if(spec.page>=116)return spec.page;if(d.getFullYear()!==2027)return spec.page;
 return spec.page<=12?spec.page+m*9+(spec.page<=6&&d.getDate()>16?3:0):spec.page===112?112+Math.floor(m/3):spec.page
}
const saveNote='<p class="store-note">Entries are encrypted in this browser only. Export a backup before clearing browser data or changing devices. Keep patient information and confidential incidents out of these forms.</p>';
function drawLog(){
 const host=$('#logdesk');if(!host)return;
 if(editMode==='history'&&session)return listLogs();
 if(editMode==='receipt'&&openedEntry&&session)return receipt();
 editMode='entry';const r=activeSpec(), values=savedDraft?.type===r.id?savedDraft:{}, now=localClock();
 const groups=Array.from(new Set(logSpecs.map(r=>r.group)));
 host.innerHTML='<div class="topline"><div><span class="eyebrow">Binder 04 &nbsp; / &nbsp; Online forms</span><h2>New log entry</h2></div>'+btn('Saved Logs','folder','data-history','mini')+'</div>'+
 '<div class="freqs" role="group" aria-label="Log frequency">'+groups.map(g=>btn(g,'clock','data-freq="'+g+'" aria-pressed="'+(g===r.group)+'"','mini')).join('')+'</div>'+
 '<div class="log-select"><label>Choose a log<select id="form-type">'+select(logSpecs.filter(x=>x.group===r.group).map(x=>[x.id,x.title]),r.id)+'</select></label><span id="sheet-ref">'+binderLink('compliance-logs','Binder PDF · p. '+printPage(r,values.day||now.slice(0,10)))+'</span></div>'+
 "<form id='entryform' autocomplete='off'>"+(!session?'<p class="entry-notice">Fill out the form below. Staff access is required to save or reopen logs.</p>':'')+'<div class="log-card"><div class="log-title"><span class="eyebrow">'+esc(r.group)+'</span><h3>'+esc(r.title)+'</h3></div><div class="fields">'+
 logField('day','Date performed','date',values.day||now.slice(0,10))+logField('time','Time performed','time',values.time||now.slice(11,16))+
 r.fields.map(([label,type],i)=>logField('item'+i,label,type,values['item'+i],type==='check'||i===0||/^(AM|PM) temperature|Approved range|Lot number|^Quantity$/.test(label))).join('')+
 logField('notes','Exceptions, N/A reasons or corrective action reference','notes',values.notes,false)+'</div>'+
 '<div class="sign"><h3>Staff sign-off</h3><div class="fields">'+logField('signed','Full name as typed signature','text',values.signed)+logField('initials','Initials','text',values.initials)+'</div><label class="assert"><input type="checkbox" name="confirm" required '+(values.confirm?'checked':'')+'>I completed this check and confirm the information above.</label></div></div>'+
 saveNote+'<p class="problem" role="alert"></p><div class="dialoglinks"><button class="btn blush" type="submit">'+icon('pen')+'Sign &amp; Save Log</button>'+btn('Print Entry','print','data-print')+'</div></form>';
 const f=$('#entryform');
 f.oninput=e=>{if(e.target.name!=='confirm')f.elements.confirm.checked=false;keepFields();f.querySelector('.problem').textContent=''};
 f.elements.day.onchange=()=>{$('#sheet-ref').innerHTML=binderLink('compliance-logs','Binder PDF · p. '+printPage(r,f.elements.day.value))};
 $('#form-type').onchange=e=>{const v=e.target.value;if(!changeSpec(v))e.target.value=selectedForm};
 f.onsubmit=e=>{e.preventDefault();keepFields();if(!session)return promptStaff(()=>{const form=$('#entryform');if(form?.checkValidity())submitLog(form,activeSpec())});submitLog(f,r)}
}
function changeSpec(id){
 if(selectedForm!==id&&savedDraft&&!window.confirm('Discard this unsaved entry and switch forms?'))return false;
 if(selectedForm!==id)savedDraft=null;selectedForm=id;drawLog();return true
}
function failForm(f,msg){const p=f.querySelector('.problem');p.textContent=msg;p.scrollIntoView({block:'center'})}
async function submitLog(f,r){
 const v=Object.fromEntries(new FormData(f));
 for(const field of f.querySelectorAll('input[required]'))if(!field.value.trim())return failForm(f,'Enter a value for '+field.parentElement.textContent.trim()+'.');
 if(r.fields.some(([,t],i)=>t==='check'&&['Issue','N/A'].includes(v['item'+i]))&&!v.notes.trim())return failForm(f,'Describe the issue or give the reason for N/A in the notes field.');
 const item={id:makeId(),type:r.id,data:v,stamp:new Date().toISOString()};
 await saveAndShow(item,f)
}
async function saveAndShow(item,f){
 const b=f.querySelector('[type=submit]');if(b.disabled)return;b.disabled=true;
 try{await storeRecord(item);if(!logSession)return;openedEntry=item;savedDraft=null;editMode='receipt';if(isLogs()){drawLog();goTo($('#logdesk'))}}
 catch{failForm(f,'This entry could not be saved. Check browser storage permissions or print a copy.')}
 finally{b.disabled=false}
}
function dateStamp(iso){return new Date(iso).toLocaleString('en-US',{dateStyle:'medium',timeStyle:'short'})}
function summaryHTML(item){
 const v=item.data, spec=logSpecs.find(s=>s.id===item.type);
 const pairs=[['Date performed',v.day],['Time performed',v.time],...spec.fields.map(([name],i)=>[name,v['item'+i]]),['Notes / corrective action',v.notes],['Signed by',v.signed],['Initials',v.initials],['Signed on',item.stamp?dateStamp(item.stamp):'Unsaved entry']];
 if(item.review)pairs.push(['Reviewed by',item.review.name],['Review notes',item.review.notes],['Reviewed on',dateStamp(item.review.stamp)]);
 return '<article class="log-card summary-card"><div class="log-title"><span class="eyebrow">Amor Med Spa &amp; Aesthetics &nbsp; / &nbsp; '+esc(spec.group)+'</span><h3>'+esc(spec.title)+'</h3></div><dl>'+pairs.map(([k,val])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(val||'—')+'</dd></div>').join('')+'</dl></article>'
}
function receipt(){
 const r=openedEntry;
 $('#logdesk').innerHTML='<div class="topline"><h2>Saved on this device</h2>'+btn('Saved Logs','folder','data-history','mini')+'</div>'+summaryHTML(r)+'<div class="dialoglinks">'+btn('New Entry','pen','data-entry','btn blush')+btn('Print / Save PDF','print','data-print')+'</div>'+
 (r.review?'':'<details class="review"><summary>Add reviewer sign-off</summary><form id="reviewform" autocomplete="off"><div class="fields">'+logField('reviewer','Reviewer’s typed signature','text')+logField('comments','Review notes','notes','',false)+'</div><label class="assert"><input required type="checkbox">I reviewed this entry.</label><p class="problem" role="alert"></p><button type="submit" class="btn ink">Sign Review</button></form></details>')+saveNote;
 if(!r.review)$('#reviewform').onsubmit=async e=>{
  e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f));
  if(!v.reviewer.trim())return failForm(f,'Enter the reviewer’s name.');
  try{const prev=await readRecord(r.id,localStorage.getItem(logPrefix+r.id),logSession);if(prev.review)return failForm(f,'Already reviewed. Open Saved Logs to refresh.')}
  catch{return failForm(f,'The saved record could not be read.')}
  await saveAndShow({...r,review:{name:v.reviewer,notes:v.comments,stamp:new Date().toISOString()}},f)
 }
}
async function listLogs(){
 const host=$('#logdesk'), key=logSession,stamp=++viewToken;
 host.innerHTML='<div class="topline"><h2>Saved logs</h2>'+btn(savedDraft?'Resume Entry':'New Entry','pen','data-entry','btn blush')+'</div>'+saveNote+
 '<div class="dialoglinks">'+btn('Export Encrypted Backup','download','data-backup','mini')+btn('Import Backup','upload','data-restore','mini')+'<input hidden type="file" accept=".json" id="importfile"></div><label class="logquery">Search saved entries<input type="search" id="logsearch" placeholder="Name, log, date or initials"></label><div id="savedrows" role="status">Reading saved logs…</div>';
 $('#importfile').onchange=e=>restoreLogs(e.target.files[0],key);
 const box=$('#savedrows');
 try{
  const list=await Promise.allSettled(entriesOnDevice().map(([id,data])=>readRecord(id,data,key)));
  if(key!==logSession||stamp!==viewToken||!box.isConnected)return;
  signedList=list.filter(x=>x.status==='fulfilled').map(x=>x.value).sort((a,b)=>b.stamp.localeCompare(a.stamp));
  const draw=()=>{
   const q=terms($('#logsearch').value);
   box.innerHTML=(list.length!==signedList.length?'<p>Some entries could not be opened with this code.</p>':'')+(signedList.map((x,i)=>{
    const v=x.data,r=logSpecs.find(r=>r.id===x.type);
    if(!match(norm([r.title,v.day,v.signed,v.initials,r.group].join(' ')),q))return '';
    return '<button type="button" class="savedline" data-receipt="'+i+'"><span><b>'+esc(r.title)+'</b><small>'+esc(v.day+' · '+v.time+' · '+v.signed+' ('+v.initials+')')+'</small></span><span class="tag">'+(x.review?'Reviewed':'Signed')+'</span>'+icon('next')+'</button>'
   }).join('')||'<p class="empty">'+(signedList.length?'No matching logs.':'No saved entries in this browser yet.')+'</p>')
  };$('#logsearch').oninput=draw;draw()
 }catch{box.textContent='Could not read this browser’s saved entries.'}
}
async function restoreLogs(file,key){
 if(!file||!key)return;
 try{
  const list=JSON.parse(await file.text());
  if(!Array.isArray(list)||!list.length)throw Error('empty');
  let n=0;
  for(const [id,val] of list)await readRecord(id,val,key);
  if(logSession!==key)return;
  for(const [id,val] of list)if(!localStorage.getItem(logPrefix+id)){localStorage.setItem(logPrefix+id,val);n++}
  if(editMode==='history'&&isLogs())listLogs();
  message(n+' new entries imported. Existing entries kept.')
 }catch{message('Import interrupted. Check the backup, access code and available storage.')}
}
function openDesk(mode){
 if(mode==='history'&&!session)return promptStaff(()=>openDesk('history'));
 editMode=mode;drawLog();goTo($('#logdesk'))
}
function logAction(b,d,e){
 if('freq' in d){if(activeSpec().group!==d.freq)changeSpec(logSpecs.find(r=>r.group===d.freq).id);return true}
 if('entry' in d){openDesk('entry');return true}
 if('history' in d){openDesk('history');return true}
 if('receipt' in d){openedEntry=signedList[Number(d.receipt)];openDesk('receipt');return true}
 if('print' in d){
  const f=$('#entryform'),paper=document.createElement('section');paper.id='logprint';paper.innerHTML=summaryHTML(f?{type:selectedForm,data:Object.fromEntries(new FormData(f))}:openedEntry);
  document.body.appendChild(paper);window.print();paper.remove();return true
 }
 if('backup' in d&&session){
  const entries=entriesOnDevice();if(!entries.length){message('There are no saved logs to export.');return true}
  download(JSON.stringify(entries),'Amor-Encrypted-Logs-'+localClock().slice(0,10)+'.json','application/json');return true
 }
 if('restore' in d&&session){$('#importfile').click();return true}
 return false
}

$('#unlock').onsubmit=e=>{e.preventDefault();openWith($('#code').value)};
$('#gate').addEventListener('close',()=>{if(!session)epoch++;$('#code').value='';$('#code').type='password';$('[data-reveal]').setAttribute('aria-label','Show access code');pending=null});
$('#detail').addEventListener('close',()=>{$('#record').textContent=''});
document.addEventListener('click',handleClick);
const sticky=()=>$('#mast').classList.toggle('stuck',scrollY>35);
window.addEventListener('scroll',sticky,{passive:true});
window.addEventListener('popstate',()=>{render();if(isBook()&&unlocked&&location.hash)chapter(location.hash.slice(1),false)});
window.addEventListener('pagehide',()=>{if(unlocked)lock();else clearPrivate()});
render();sticky();
if(initialKey){openWith(initialKey);initialKey=''}
})();
