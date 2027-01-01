(() => {
  'use strict';
  const root = document.getElementById('planner');
  if (!root) return;
  const email = 'gofishketchikan@aol.com', phone = 'tel:+12069100853';
  const booking = 'https://fareharbor.com/embeds/book/gofishketchikan/?full-items=yes';
  const call = '<a href="'+phone+'">Call Joe at (206) 910-0853</a>';
  const read = async path => {
    const r = await fetch(path);
    if (!r.ok) throw Error('Data unavailable');
    return r.json();
  };
  const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clock = t => (+t.slice(0,2)%12||12)+t.slice(2)+(+t.slice(0,2)<12?' am':' pm');
  const mins = t => +t.slice(0,2)*60 + +t.slice(-2);
  const duration = n => [n>=60?Math.floor(n/60)+'h':'',n%60?n%60+'m':''].filter(Boolean).join(' ');
  const money = n => '$'+n.toLocaleString('en-US');
  const displayDate = d => new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
  const trips = [
    ['s4','Salmon','4 hours',265,4],['s6','Salmon','6 hours',375,6],
    ['h4','Halibut','4 hours',295,4],['h6','Halibut or combo','6 hours',425,6],
    ['day','All-day fishing','8–10 hours',450,0],
    ['p2','Fish & stay','2 days · 3 nights',1150,0],
    ['p3','Fish & stay','3 days · 4 nights',1750,0],
    ['p4','Fish & stay','4 days · 5 nights',2100,0]
  ].map(([id,name,length,price,hours])=>({id,name,length,price,hours}));
  const labels = ['Arrival','Group','Trip','Review'];
  const estimateNote = '2026 reference rates in USD. Joe confirms current prices and availability. City tax, transfers, licenses, fish processing and shipping are extra.';
  function start([ships,icons]){
    const ic = k => '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
    const params = new URLSearchParams(location.search);
    const requested = params.get('ship'), date = params.get('date'), hours = Number(params.get('hours'));
    const dates = [...new Set(Object.values(ships).flatMap(s=>s.dates.map(r=>r[0])))].sort();
    const findCall = (ship,d) => (Object.hasOwn(ships,ship)?ships[ship].dates:[]).find(r=>r[0]===d);
    const selected = findCall(requested,date);
    const firstTrip = trips.find(t=>t.id===params.get('trip')) || trips.find(t=>hours && t.hours===hours);
    let mode = requested||hours===4||hours===6?'cruise':'', day = dates.includes(date)?date:'';
    let ship = selected?requested:'', deadline = '', group=4, trip=firstTrip, step=0;
    let mismatch = !!requested && !selected;
    const cruise = () => mode==='cruise';
    const stay = () => findCall(ship,day);
    const spare = t => mins(deadline||stay()[2])-mins(stay()[1])-t.hours*60;
    // The operator quotes 15–20 minutes each way by taxi. Even the shortest
    // round trip needs additional time to get off and back on the ship.
    const fits = t => !cruise() || !!(stay() && t.hours && spare(t)>30 && (!deadline||deadline<=stay()[2]));
    const known = t => t && (group===4 || (group>4 && (t.id==='day' || (group===6 && t.id.startsWith('p')))));
    const price = t => known(t)?money(t.price):'Ask for a quote';
    const schedule = () => ship+' · '+clock(stay()[1])+' – '+clock(stay()[2])+(deadline?' · All aboard '+clock(deadline):'');
    const locationText = () => cruise()?schedule():'Staying locally';
    const rateInfo = t => t.id.startsWith('p')?'Package price includes lodging based on double occupancy. Confirm your fishing dates and room arrangements with Joe.':t.id==='h4'?'Joe’s 2026 four-hour halibut price included a stamp. Confirm current requirements before paying.':t.id==='h6'?'Fishing for both species depends on weather and time on the water.':'';
    const groupText = () => group+' angler'+(group===1?'':'s');
    const tab = (k,icon,text) => '<button type="button" id="gp-'+k+'" role="tab" aria-controls="gp-'+k+'-panel" aria-selected="false" tabindex="-1">'+ic(icon)+text+'</button>';
    root.innerHTML = `<div class="gp-tabs" role="tablist" aria-label="Fishing charter">${tab('book','calendar','Book a trip')}${tab('rates','rates','Rates')}</div>
      <section class="gp-panel" id="gp-book-panel" role="tabpanel" aria-labelledby="gp-book"></section>
      <section class="gp-panel" id="gp-rates-panel" role="tabpanel" aria-labelledby="gp-rates" hidden>
      <h3>2026 charter rates</h3><p>Per angler for a group of four. Choose a rate to plan a trip.</p>
      <table><thead><tr><th scope="col">Fishing trip</th><th scope="col">Length</th><th scope="col">Per angler</th></tr></thead><tbody>
      ${trips.map(t=>`<tr><th scope="row"><button data-rate="${t.id}" aria-label="Plan ${t.name}, ${t.length}">${t.name} ${ic('next')}</button></th><td>${t.length}</td><td>${money(t.price)}</td></tr>`).join('')}
      </tbody></table><p>All-day pricing applies to four to six guests. Lodging rates assume shared rooms for pairs. Ask Joe to price other room or group arrangements. ${estimateNote}</p></section>`;
    const panel = root.querySelector('#gp-book-panel');
    const tabs = [...root.querySelectorAll('[role=tab]')];
    function switchTab(which,focus=true) {
      for (const b of tabs) {
        const on = b.id==='gp-'+which;
        b.setAttribute('aria-selected',String(on)); b.tabIndex=on?0:-1;
        document.getElementById(b.getAttribute('aria-controls')).hidden=!on;
        if (on && focus) b.focus();
      }
    }
    function choice(key,value,selected,title,note,icon,disabled=false) {
      return `<button type="button" data-${key}="${escape(value)}" class="gp-pick" aria-pressed="${selected}" ${disabled?'disabled':''}>${ic(icon)}<span><strong>${escape(title)}</strong><small>${escape(note)}</small></span></button>`;
    }
    function arrival(){
      let html = `<div class="gp-grid">${choice('mode','cruise',cruise(),'Cruise ship','Check time in port','ship')}${choice('mode','local',mode==='local','Staying locally','Choose a fishing date','stay')}</div>`;
      if (!mode) return html;
      if (!cruise()) return html+`<label>First fishing day<input id="gp-date" type="date" min="2027-01-01" max="2027-12-31" value="${day}"></label><p>Choose your preferred 2027 date. Joe will check seasonal options.</p>`;
      html+=`<label>Ketchikan port date<select id="gp-date"><option value="">Choose a 2027 port date</option>${dates.map(d=>'<option value="'+d+'" '+(d===day?'selected':'')+'>'+displayDate(d)+'</option>').join('')}</select></label>
      <p>All times are local to Ketchikan. <a href="/cruise-ships/">Compare ship schedules</a></p>`;
      if (mismatch) html+='<p role="status">We couldn’t match your ship to this date. Check the schedule and select your ship.</p>';
      if (day){
        const calls = Object.keys(ships).filter(k=>findCall(k,day));
        html+='<div class="gp-grid">'+calls.map(k=>{
          const [,a,b]=findCall(k,day);
          return choice('ship',k,k===ship,k,ships[k].line+' · '+clock(a)+' – '+clock(b),'ship');
        }).join('')+'</div>';
        if (!calls.length) html+='<p>No published port calls for this date. Pick another date or contact Joe.</p>';
      }
      if (stay()){
        const [,a,b]=stay();
        html+=`<label>All aboard, if known<input type="time" id="gp-time" value="${deadline}" min="${a}" max="${b}"></label>
        <p>Allow 15–20 minutes each way by taxi, plus time to get off and back on board.</p>`;
        if (deadline && (deadline<=a||deadline>b)) html+='<p role="alert">Enter an all-aboard time after arrival and no later than departure.</p>';
        else if (!trips.some(fits)) html+='<p role="alert">This stop doesn’t leave enough time for a four-hour charter and both transfers. Check a different port date or contact Joe.</p>';
      }
      return html;
    }
    function party(){
      return `<p>Count everyone on board, including children. The Josie Lyn takes up to six passengers.</p><div class="gp-count">${[1,2,3,4,5,6].map(n=>`<button aria-pressed="${group===n}" data-count="${n}">${n}</button>`).join('')}</div><p>${group===4?'See the published four-person rates in the next step.':'Joe will quote your group separately.'} More than six? ${call}.</p>`;
    }
    function options(){
      return `<p>${cruise()?'Time left must cover both rides and boarding. Joe will confirm whether the timing works.':'Choose a charter or a package with lodging.'}</p><div class="gp-grid">${trips.filter(t=>!cruise()||t.hours).map(t=>{
        const ok=fits(t), note=ok?(known(t)?price(t)+' per angler':price(t))+(cruise()?' · '+duration(spare(t))+' left':''):'Too little time for transfers';
        return choice('trip',t.id,t===trip&&ok,t.name+' · '+t.length,note,t.id.startsWith('p')?'stay':'fish',!ok);
      }).join('')}</div><p>${estimateNote}</p>`;
    }
    function review(){
      const details = [locationText(),displayDate(day),groupText(),trip.name+' · '+trip.length];
      const body=['Hi Joe,','Could you please confirm timing, availability and current pricing for this fishing trip?',...details,'Thank you!'].join('\n');
      return `<p>${escape(rateInfo(trip))}</p><p>Send your plan to Joe for a quote, or check live options on FareHarbor. You’ll choose your trip and date again there. This planner doesn’t reserve a spot or take payment.</p>
      <div class="gp-actions"><a class="btn orange" href="mailto:${email}?subject=Ketchikan%20charter%20inquiry&amp;body=${encodeURIComponent(body)}">${ic('mail')} Email my plan</a>
      <a class="btn" href="${booking}" target="_blank" rel="noopener">${ic('calendar')} Check FareHarbor</a>
      <a class="gp-call" href="${phone}">${ic('phone')} (206) 910-0853</a></div>`;
    }
    function ready(){
      return !!(mode && day && (!cruise() || stay() && trips.some(fits)) && (step<2||trip&&fits(trip)));
    }
    function summary(){
      const showTrip = trip && (!mode || fits(trip));
      return `<aside class="gp-recap" aria-label="Trip estimate"><h3>Your plan</h3>
        ${mode?'<p>'+ic(cruise()?'ship':'stay')+escape(cruise()?(stay()?schedule():'Cruise ship'):'Staying locally')+'</p>':''}
        ${day?'<p>'+ic('calendar')+displayDate(day)+'</p>':''}
        ${step?'<p>'+ic('team')+groupText()+'</p>':''}
        ${showTrip?'<p>'+ic('fish')+escape(trip.name+' · '+trip.length)+'</p>':''}
        <div class="gp-cost">${showTrip&&step&&known(trip)?`<strong>${price(trip)}</strong> per angler<p>${money(group*trip.price)} group total before tax</p><small>2026 reference rate · Confirm with Joe</small>`:step&&group!==4?'Ask Joe for your group rate.':'Choose your group and trip to see an estimate.'}</div></aside>`;
    }
    function render(focus){
      const title=['How are you visiting?','How many anglers?','What would you like to fish for?','Review your trip'][step];
      panel.innerHTML=`<div class="gp-main">
        <div class="gp-progress">${labels.map((s,i)=>`<button data-step="${i}" ${step===i?'aria-current="step"':''} ${i>=step?'disabled':''}>${i+1} ${s}</button>`).join('')}</div>
        <h3 tabindex="-1">${title}</h3>${[arrival,party,options,review][step]()}
        <div class="gp-nav">${step?'<button data-step="'+(step-1)+'">'+ic('back')+' Back</button>':''}
        ${step<3?`<button class="btn orange" data-next ${ready()?'':'disabled'}>${['Choose group','Choose trip','Review trip'][step]}${ic('next')}</button>`:''}</div></div>${summary()}`;
      if(focus==='top'){
        panel.querySelector('h3').focus({preventScroll:true});
        root.scrollIntoView({block:'start',behavior:'instant'});
      } else if(focus) panel.querySelector(focus)?.focus({preventScroll:true});
    }
    root.addEventListener('change',e=>{
      const el=e.target;
      if (el.id==='gp-date'){
        day=el.validity.valid?el.value:'';
        ship=''; deadline=''; mismatch=false;
      } else if(el.id==='gp-time') deadline=el.value;
      else return;
      render('#'+el.id);
    });
    root.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if (!b||b.disabled) return;
      const a=b.dataset;
      if(b.getAttribute('role')==='tab') return switchTab(b.id.slice(3));
      if(a.rate){
        trip=trips.find(t=>t.id===a.rate);
        if(cruise()&&!trip.hours){mode='local';ship='';deadline='';}
        step=0; switchTab('book',false);
      } else if(a.mode){
        if(mode!==a.mode){mode=a.mode;ship='';deadline='';mismatch=false;if(cruise()&&!dates.includes(day))day='';}
      } else if(a.ship){ship=a.ship;deadline='';mismatch=false;}
      else if(a.count)group=Number(a.count);
      else if(a.trip)trip=trips.find(t=>t.id===a.trip);
      else if(a.step!==undefined)step=Number(a.step);
      else if(a.next!==undefined && ready())step++;
      else return;
      render(a.mode||a.ship||a.trip||a.count?'[aria-pressed="true"][data-'+Object.keys(a)[0]+']':'top');
    });
    root.addEventListener('keydown',e=>{
      if(tabs.includes(e.target) && ['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
        e.preventDefault();
        switchTab(e.key==='Home'?'book':e.key==='End'?'rates':e.target===tabs[0]?'rates':'book');
      }
    });
    switchTab(location.hash==='#rates'?'rates':'book',false);
    render();
  }
  root.innerHTML='<p role="status">Loading the trip planner…</p>';
  Promise.all([read('/ports.json'),read('/icons.json')]).then(start).catch(()=>{
    root.innerHTML='<p>We couldn’t load the planner. '+call+' or <a href="'+booking+'">check FareHarbor</a>.</p>';
  });
})();
