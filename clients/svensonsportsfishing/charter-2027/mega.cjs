// One responsive shell for editorial pages, listings and the booking planner.
const fs=require('node:fs');
const path=require('node:path');
const menus=require('./mega-data.cjs');
const template=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const svg=d=>'<svg aria-hidden="true" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
const arrow=svg('M9 5l7 7-7 7');
const down=svg('m6 9 6 6 6-6');
const icons={trips:'M3 12Q10 1 18 10l4-3-1 5 1 5-4-3Q10 23 3 12Zm6-4 4-4 3 4m-8 3h.1M11 8q3 4 0 8',
cruise:'m3 12 9-3 9 3-3 8-6-2-6 2-3-8ZM6 11V5h12v6M10 5V2h4v3M12 9v9M2 21l4-1m12 0 4 1',
rates:'M3 13 13 3h8v8L11 21 3 13Zm14-6h.1',
crew:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM16 4a3 3 0 0 1 0 6m1 4a5 5 0 0 1 5 5v2',
plan:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16 8l-2.5 5.5L8 16l2.5-5.5L16 8Z',
booking:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4',
marina:'M14 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm-2 2v14M8 11h8M3 14q0 6 9 7 9-1 9-7M2 16l1-3 3 2m12 0 3-2 1 3',
weather:'M7 19a5 5 0 0 1 0-10 6 6 0 0 1 11 3 3.5 3.5 0 0 1 0 7H7Z'};
const info={
 trips:['Fishing trips','/ketchikan-fishing-charters/','Compare charters','Choose a species, see how long each trip takes and decide how much time you want on the water.','Compare all trips'],
 cruise:['Cruise guests','/cruise-ship-fishing/','Make your port day count','Check your berth and all-aboard time before picking a departure from Clover Pass.','Plan a cruise stop'],
 rates:['Rates','/rates/','Price a private boat','See how the charter length and the number of anglers on each boat affect your group total.','See trip rates'],
 crew:['Our crew','/captains/','Meet the Svenson crew','Get to know the people, boats and gear behind a day of fishing in the Inside Passage.','Meet the captains'],
 plan:['Plan your visit','/trip-planning/','Before you board','Plan your day from getting to the dock to sending your catch home.','Open trip guide'],
 booking:['Book now','/book.html','Find a departure','Start with your group size. Choose your fish, date and time on the water.','Start booking'],
 directory:['Business directory','/directory/','Around Ketchikan','Find a place to eat, a room near the water or a ride from your ship.','Explore the directory'],
 deals:['Deals & offers','/deals/','Offers around town','Check the dates, terms and provider before fitting an offer into your visit.','Browse offers'],
 guides:['Travel guides','/travel-guides/','See more of the island','Choose a waterfront walk or a day in the forest to go with your time on the water.','Browse all guides'],
 events:['Events','/events/','What’s on in town','Find a local event for your visit and check the organizer’s details before heading out.','See the calendar'],
 blog:['Fishing blog','/blog/','Notes from Clover Pass','Read up on local species, planning a charter and taking your fish home.','Read all posts'],
 merch:['Sven’s Locker','/shop/','From the locker','Browse fishing shirts, warm layers and original designs for days ashore.','Visit the shop'],
 marina:['Clover Pass Marina','/contact/','Meet us at the dock','Check the marina location and tell the crew how you’re getting to Clover Pass.','Contact the crew'],
 weather:['Forecast','/plan/#weather','Weather at Clover Pass','Check the local outlook and plan for rain, wind and changing conditions on the water.','See forecast']
};
const town=['directory','deals','guides','events','blog','merch'];
const local=template.match(/<div class="localbar"[^>]*>.*?<\/div><\/div>/s)[0];
[...local.matchAll(/<a .*?>(<svg.*?<\/svg>)/gs)].forEach((m,i)=>icons[town[i]]=m[1]);
const icon=k=>icons[k].startsWith('<')?icons[k]:svg(icons[k]);
function pair(k,a='',cls=''){
 const [label,to]=info[k];
 return '<div class="svm-pair '+cls+'" data-menu="'+k+'">'+(a||'<a href="'+to+'">'+icon(k)+esc(label)+'</a>')+'<button type="button" aria-label="Open '+esc(label)+' menu" aria-expanded="false" aria-controls="svm-'+k+'" class="svm-expand"><i>'+down+'</i></button></div>';
}
const extra=['booking','marina','weather',...town];
const primary='<nav id="svm-nav" aria-label="Main navigation"><div>'+['trips','cruise','rates'].map(k=>pair(k)).join('')+'</div><div>'+pair('crew')+pair('plan')+'<span class="spacer"></span></div><div class="svm-extra">'+extra.map(k=>pair(k)).join('')+'</div></nav>';
const headers={
 trips:[[0,4],[4,6,'Short trips & comparisons','Have a tight port window? Compare the three-hour salmon tour with longer private charters.','/gilligan-salmon-tour/','See the short tour'],[6,10,'Aboard the fleet','Look at the boats and the catch, then check which species are around during your visit.','/captains/','Meet the crew']],
 plan:[[0,3],[3,6,'Booking help','Review your terms, get an answer or reach the crew before reserving a boat.','/book.html','Plan a charter'],[6,9,'Time ashore','Walk Creek Street, try a trail or find a local stop that fits the rest of your day.','/ketchikan/','Explore town']]
};
function renderPanels(out){
 return Object.entries(info).map(([k,[label,to,heading,copy,cta]])=>{
   const cards=menus[k];
   if(!cards?.length)throw Error(k+' has no cards');
   const groups=headers[k]||[[0,cards.length]];
   if(groups.at(-1)[1]!==cards.length)throw Error('Check the '+k+' menu grouping');
   let body=groups.map(([start,end,title=heading,intro=copy,link=to,button=cta],i)=>{
     const id='svm-'+k+'-group-'+i;
     const tiles=cards.slice(start,end).map(([title,desc,act,url,src,badge,alt],j)=>{
       if(!alt||!badge||!act||!title||!desc||!src.startsWith('/assets/')||!(fs.existsSync(path.join(__dirname,src))||fs.existsSync(path.join(out,src))))throw Error('Check '+title);
       const attrs=(k==='booking'&&start+j<2?' data-plan="'+j+'"':'')+(k==='weather'&&start+j===0?' data-weather=""':'');
       return '<a class="svm-tile" href="'+esc(url)+'"'+attrs+'><div class="svm-photo"><img src="'+esc(src)+'" alt="'+esc(alt)+'" loading="lazy" decoding="async" width="480" height="300"></div><div class="svm-detail"><small>'+esc(badge)+'</small><strong>'+esc(title)+'</strong><p>'+esc(desc)+'</p></div><span class="svm-action">'+esc(act)+arrow+'</span></a>';
     }).join('');
     return '<div class="svm-group" id="'+id+'"><div class="svm-intro"><div class="svm-mark">'+icon(k)+'</div><strong>'+esc(title)+'</strong><p>'+esc(intro)+'</p><a class="svm-action" href="'+link+'"'+(k==='weather'?' data-weather=""':'')+(k==='booking'?' data-plan="0"':'')+'>'+esc(button)+arrow+'</a></div><div class="svm-row"><div class="svm-track" role="group" aria-label="'+esc(title)+'">'+tiles+'</div><div class="svm-pager" hidden><button type="button" aria-label="Previous '+esc(title)+' cards">'+arrow+'</button><span aria-live="polite"></span><button type="button" aria-label="Next '+esc(title)+' cards">'+arrow+'</button></div></div></div>';
   }).join('');
   return '<div role="region" class="svm-panel" id="svm-'+k+'" aria-label="'+esc(label)+'" hidden lang="en"><div class="svm-scroll">'+body+'</div><div class="svm-bottom"><button class="svm-return" type="button">'+arrow+'Main menu</button>'+(groups.length>1?'<select aria-label="Jump to group">'+groups.map((a,i)=>'<option value="'+i+'">'+esc(a[2]||heading)+'</option>').join('')+'</select>':'')+'</div></div>';
 }).join('');
}
module.exports=function prepare(out){
 // Keep shared photo cards in one cacheable file, with real destination anchors in the static header.
 const init=fs.readFileSync(path.join(__dirname,'mega.js'),'utf8');
 fs.writeFileSync(path.join(out,'visual-menu.js'),'('+init+')('+JSON.stringify(renderPanels(out))+');');
 return function enhance(html,rel){
   if(rel==='book.html'){
     return html.replace('<span class="location">','<button type="button" class="svm-mini" aria-expanded="false" aria-controls="svm-nav" aria-label="Open site menu">'+svg('M3 6h18M3 12h18M3 18h18')+'</button>'+primary+'<span class="location">');
   }
   html=html.replace(/<nav aria-label="Main navigation">.*?<\/nav>/s,primary)
      .replace(/<a [^>]*class="btn orange main-book".*?<\/a>/s,a=>pair('booking',a,'svm-book'))
      .replace(/<button [^>]*class="weather"[^>]*>.*?<\/button>/s,b=>pair('weather',b,'svm-utility'))
      .replace(/<a [^>]*class="u-extra"[^>]*>.*?<\/a>/gs,a=>pair(a.includes('deals/')?'deals':a.includes('shop/')?'merch':'marina',a,'svm-utility'))
      .replace('class="mobile"','class="mobile" aria-controls="svm-nav"');
   if(!html.includes('class="localbar"'))html=html.replace('</header>','</header>'+local.replaceAll('href="./','href="/'));
   return html.replace(/<div class="localbar"[^>]*>.*?<\/div><\/div>/s,row=>{
     let i=0;
     return row.replace(/<a .*?<\/a>/gs,a=>pair(town[i++],a));
   });
 };
};
