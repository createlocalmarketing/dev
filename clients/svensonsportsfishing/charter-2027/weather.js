/* Clover Pass, Ketchikan. Only the fixed forecast location goes to NWS. */
(() => {
 'use strict';
 const zone='America/Sitka',key='sv-weather-v1', now=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:zone}).format(new Date());
 const nurl='https://forecast.weather.gov/MapClick.php?lat=55.4709&lon=-131.8000';
 const label=(d)=>new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T12:00:00Z'));
 const dlg=document.createElement('dialog');dlg.className='sv-wx';dlg.setAttribute('aria-labelledby','wx-title');
 dlg.innerHTML='<div class="wx-head"><div><small>CLOVER PASS · ALASKA TIME</small><h2 id="wx-title">Charter forecast</h2></div><button type="button" aria-label="Close forecast">×</button></div><div class="wx-body"><h3></h3><p id="wx-note"></p><div aria-live="polite" id="wx-data"></div><p class="wx-sub">This is a shore forecast. Your captain checks conditions on the water before departure.</p><a href="'+nurl+'" target="_blank" rel="noopener noreferrer nofollow">National Weather Service ↗</a></div>';
 document.body.append(dlg);
 const get=sel=>dlg.querySelector(sel);
 const display=get('#wx-data');
 get('button').onclick=()=>dlg.close();
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
 let serial=0,pending;
 async function load(){
   let saved;
   try{saved=JSON.parse(sessionStorage.getItem(key))}catch{}
   if(saved?.stamp>Date.now()-1200000 && Array.isArray(saved.periods))return saved.periods;
   const json=async(url)=>{
    const result=await fetch(url,{referrerPolicy:'no-referrer',signal:AbortSignal.timeout(6500)});
    if(!result.ok)throw Error('NWS unavailable');
    return result.json()
   };
   const pt=await json('https://api.weather.gov/points/55.4709,-131.8000');
   const forecast=new URL(pt.properties.forecast);
   if(forecast.origin!=='https://api.weather.gov')throw Error('Unexpected forecast service');
   const {properties:p}=await json(forecast.href);
   if(!p.periods?.length||Date.now()-Date.parse(p.updated)>24*3600000)throw Error('Stale forecast');
   try{sessionStorage.setItem(key,JSON.stringify({periods:p.periods,stamp:Date.now()}))}catch{}
   return p.periods;
 }
 const put=(tag,t)=>{const e=document.createElement(tag);e.textContent=t;display.append(e)};
 async function show(date){
  if(!/^\d{4}-\d\d-\d\d$/.test(date)||!Number.isFinite(Date.parse(date)))return;
  const id=++serial,distance=Math.round((Date.parse(date)-Date.parse(now()))/86400000);
  const far=distance>6||distance<0;
  get('h3').textContent=label(date);
  get('#wx-note').textContent=distance>6?'Your trip is outside the forecast window. Check again the week of your charter and the night before you sail.':distance<0?'This date has passed. Choose a future charter date.':'';
  display.textContent='Checking the local forecast…';
  if(!dlg.open)dlg.showModal();
  try{
   const periods=await (pending ||= load().finally(()=>pending=null));
   if(id!==serial)return;
   const dated=periods.filter(p=>p.startTime.slice(0,10)===date);
   const p=far?periods[0]:(dated.find(x=>x.isDaytime)||dated[0]);
   display.replaceChildren();
   if(!p){put('p','The forecast isn’t available for this date yet. Check back closer to departure.');return}
   put('small',far?'CURRENT OUTLOOK · '+label(p.startTime.slice(0,10))+' · NOT YOUR TRIP DATE':'TRIP FORECAST · '+p.name);
   put('strong',p.temperature+'°'+p.temperatureUnit+' · '+p.shortForecast);
   const pop=p.probabilityOfPrecipitation?.value;
   put('p','Wind '+p.windSpeed+' '+p.windDirection+(typeof pop==='number'?' · '+pop+'% chance of precipitation':''));
  }catch{if(id===serial)display.textContent='Live forecast unavailable. Open the National Weather Service for the latest update.'}
 }
 window.SvensonWeather=show;
 document.addEventListener('click',e=>{const btn=e.target.closest('[data-weather]');if(btn){e.preventDefault();show(btn.dataset.weather||now())}});
 document.getElementById('finder')?.querySelector('input[type=date]')?.addEventListener('change',e=>show(e.target.value));
})();
