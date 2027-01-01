'use strict';
// Port calls only. No charter departure, transfer allowance or availability is inferred.
const ships = require('./ports.json');
const base='cruise-ships';
const source='https://claalaska.com/wp-content/uploads/2026/10/KTN-Ketchikan-2027.pdf';
const e = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const route = name => base+'/'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const day = new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'});
const date = d => day.format(new Date(d));
const months=['April','May','June','July','August','September','October'];
const clock = t => {const [h,m]=t.split(':');return (+h%12||12)+':'+m+(+h<12?' am':' pm')};
const mins = t => +t.slice(0,2)*60+ +t.slice(3);
const time = n => [(n>=60?Math.floor(n/60)+'h':''),(n%60?n%60+'m':'')].filter(Boolean).join(' ')||'0m';
const length = ([d,a,b]) => mins(b)-mins(a);
const longest = calls => [...calls].sort((a,b)=>length(b)-length(a)||a[0].localeCompare(b[0]))[0];
const names=Object.keys(ships).sort((a,b)=>a.localeCompare(b));
const calls=Object.values(ships).flatMap(s=>s.dates);
const paths={
 right:'M3 12h17m-6-6 6 6-6 6',back:'M21 12H4m6-6-6 6 6 6',
 calendar:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4',
 call:'M6 3h3l2 5-3 2q2 4 6 6l2-3 5 2v3q0 3-4 3C10 20 4 14 3 7Q3 3 6 3Z',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
 reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7',
 clock:'M21 12A9 9 0 1 1 3 12a9 9 0 1 1 18 0ZM12 7v5l4 2',
 ship:'M5 12V5h14v7M10 5V2h4v3M2 13l10-4 10 4-3 5M2 13l3 5M12 9v8M2 20q2 2 5 0 2 2 5 0 2 2 5 0 2 2 5 0'
};
const ic=k=>'<svg class="ic" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
function filter(){
 const select=(k,label,first,opts)=>'<label>'+label+'<select name="'+k+'"><option value="">'+first+'</option>'+opts.map(([v,t])=>'<option value="'+e(v)+'">'+e(t)+'</option>').join('')+'</select></label>';
 const operators=[...new Set(names.map(n=>ships[n].line))].sort();
 return `<form class="gf-filters" id="port-filter" role="search" aria-label="Find a ship" hidden>
 <label><span>${ic('search')} Ship name</span><input name="q" type="search" placeholder="Search ships" maxlength="70"></label>
 ${select('line','Cruise line','All lines',operators.map(v=>[v,v]))}
 ${select('month','Month','All months',months.map((v,i)=>[String(i+4).padStart(2,'0'),v]))}
 <label>Port date<input type="date" name="date" min="2027-04-01" max="2027-10-31"></label>
 ${select('hours','Time in port','Any length',[[6,'6+ hours'],[8,'8+ hours'],[10,'10+ hours'],[12,'12+ hours']])}
 <button type="reset">${ic('reset')} Reset</button></form>`;
}
function card(name){
 const {line,dates}=ships[name],top=longest(dates),[d,a,b]=top;
 const clean=e(name),link='/'+route(name)+'/';
 return `<article class="gf-ship" data-ship="${clean}" data-line="${e(line)}" data-calls="${e(JSON.stringify(dates))}">
  <div class="gf-label">${ic('ship')}${e(line)}</div><h3>${clean}</h3>
  <div class="gf-stay"><span data-days>${dates.length} ${dates.length===1?'call':'calls'}</span><strong data-mins>${time(length(top))} in port</strong></div>
  <div class="gf-scale" aria-hidden="true"><i style="left:${mins(a)/14.4}%;width:${length(top)/14.4}%"></i></div>
  <p data-best>${date(d)} · ${clock(a)} – ${clock(b)}</p>
  <a class="gf-link" href="${link}" aria-label="See ${clean} port dates">See port dates ${ic('right')}</a></article>`;
}
function sourceLine(name){
 return `<p class="gf-source">${name?e(name)+' · ':''}Alaska local time · <a href="${source}">CLAA Ketchikan schedule, October 2, 2026</a> · <a href="tel:+12069100853">${ic('call')} Captain Joe Bowen (206) 910-0853</a></p>`;
}
function directory(){
 return {slug:base,h1:'Find your Ketchikan cruise ship',title:'2027 Ketchikan Cruise Calendar | Go Fish Charters',
 description:'Compare Ketchikan arrival times and time ashore for '+names.length+' Alaska cruise ships. Pick a 2027 port date and ask Captain Joe about a private fishing trip.',
 body:`<section class="max gf-port" id="ship-picker"><div class="gf-label">${ic('calendar')} 2027 · ${calls.length} port calls</div>
 <h2>How long will you be ashore?</h2>
 <p>Start with the longest stop for each ship. The teal bar marks its time in Ketchikan on a 24-hour clock. Open the ship’s calendar for every visit and compare a four-hour trip with a six-hour trip.</p>
 ${filter()}
 <div class="gf-index"><strong role="status" data-count>${names.length} ships</strong><span>Midnight to midnight · Alaska time</span></div>
 <div class="gf-grid">${[...names].sort((a,b)=>length(longest(ships[b].dates))-length(longest(ships[a].dates))).map(card).join('')}</div>
 <p hidden data-empty>No ship matches this search. Clear the port date or reset the filters to see the fleet.</p>${sourceLine()}</section>`};
}
function request(name,d,m,h){
 const spare=m-h*60;
 if(spare<=0)return '<span class="gf-miss">No time for travel</span>';
 // Joe estimates at least 15 minutes in the taxi each way. Match the booking form.
 if(spare<=30)return `<div class="gf-ask"><span>Only ${time(spare)} left</span><a class="gf-link" href="tel:+12069100853">${ic('call')}Call Joe</a></div>`;
 const href='/book.html?'+new URLSearchParams({date:d,ship:name,hours:h});
 return `<div class="gf-ask"><span>${time(spare)} left</span><a class="btn orange" href="${e(href)}" aria-label="Request ${h} hours on ${date(d)} for ${e(name)}">${ic('calendar')}Request ${h} hr</a></div>`;
}
function row(name,call){
 const [d,a,b]=call,m=length(call);
 return `<tr id="stop-${d}"><th scope="row"><time datetime="${d}">${date(d)}</time></th>
 <td data-title="Ship in port">${clock(a)} – ${clock(b)}</td><td data-title="Stay"><strong>${time(m)}</strong></td>
 <td data-title="4-hour trip">${request(name,d,m,4)}</td><td data-title="6-hour trip">${request(name,d,m,6)}</td></tr>`;
}
function profile(name){
 const {line,dates,tip}=ships[name],top=longest(dates),d=top[0],n=e(name);
 const title=name+' Port Times & Fishing | Ketchikan 2027';
 const desc=dates.length>1?'Compare '+name+'’s '+dates.length+' Ketchikan calls in 2027, including '+time(length(top))+' in port on '+date(d)+', for a salmon or halibut charter with Joe Bowen.':
 'Check the '+name+' stop in Ketchikan on '+date(d)+', 2027, from '+clock(top[1])+' to '+clock(top[2])+', and plan a private fishing trip from Knudson Cove.';
 const spare=length(top)-240,extra=spare>0?time(spare):'no time';
 const analysis=spare<=30?
  `Even the longest ${n} call leaves ${extra} outside a four-hour outing on ${date(d)}, too little for travel both ways.`:
  `The ${clock(top[1])} to ${clock(top[2])} stop on ${date(d)} leaves ${n} guests ${extra} beyond a four-hour charter for transfers and boarding.`;
 return {slug:route(name),title,h1:name+' in Ketchikan',description:desc,body:`<section class="max gf-port gf-detail">
 <a class="gf-link" href="/${base}/#ship-picker">${ic('back')} Compare cruise ships</a>
 <div class="gf-note"><div><div class="gf-label">${ic('ship')} ${e(line)} · 2027</div><h2>${n} fishing plans</h2>
 <p>${e(tip)}</p></div><aside><div class="gf-label">${ic('clock')} ${dates.length>1?'Longest stop':'Port stop'}</div>
 <strong>${time(length(top))}</strong><a class="gf-link" href="#stop-${d}">${date(d)} ${ic('right')}</a></aside></div>
 <h2 id="calls">${n} port dates</h2>
 <p>${analysis}</p>
 <table class="gf-stops"><caption>${n} · Ketchikan, Alaska · 2027</caption><thead><tr><th scope="col">Port date</th><th scope="col">Ship in port</th><th scope="col">Stay</th><th scope="col">After 4 hours</th><th scope="col">After 6 hours</th></tr></thead><tbody>${dates.map(c=>row(name,c)).join('')}</tbody></table>
 <p class="gf-confirm">Before reserving, give Joe your ${n} all-aboard deadline so he can check the pickup and return times.</p>
 ${sourceLine(name)}</section>`};
}
exports.pages=()=>[directory(),...names.map(profile)];
