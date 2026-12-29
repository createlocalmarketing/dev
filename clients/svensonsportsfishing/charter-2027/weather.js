/* The forecast is for the same Clover Pass shore point for every guest.
   Dates are matched locally in Alaska time and never included in requests. */
(() => {
  'use strict';
  const zone = 'America/Sitka';
  const day = 86400000;
  const cacheKey = 'sv-clover-pass-v2';
  const observations = 'https://api.weather.gov/stations/PAKT/observations?limit=500';
  const stationKey = 'sv-pakt-daily-v2';
  const point = 'https://api.weather.gov/points/55.4709,-131.8000';
  const iso = new Intl.DateTimeFormat('sv-SE', {timeZone:zone});
  const dated = new Intl.DateTimeFormat('en-US', {timeZone:'UTC', month:'short', day:'numeric', weekday:'short', year:'numeric'});
  const stamp = new Intl.DateTimeFormat('en-US', {timeZone:zone, month:'short', day:'numeric', hour:'numeric', minute:'2-digit',timeZoneName:'short'});
  const clock = new Intl.DateTimeFormat('en-US',{timeZone:zone,hour:'numeric',minute:'2-digit'});
  const time24 = new Intl.DateTimeFormat('en-GB',{timeZone:zone,hourCycle:'h23',hour:'2-digit',minute:'2-digit'});
  const label = date => dated.format(new Date(date + 'T12:00:00Z'));
  const shortDate = options => new Intl.DateTimeFormat('en-US',{timeZone:'UTC',...options});
  const weekday = shortDate({weekday:'short'});
  const range = shortDate({month:'short',day:'numeric',year:'numeric'});
  const tripDay = shortDate({month:'short',day:'numeric'});
  // Add calendar dates in UTC, even across Alaska daylight-saving changes.
  const shift = (date,n) => new Date(Date.parse(date)+n*day).toISOString().slice(0,10);
  const localDay = t => iso.format(new Date(t));
  const validDay = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Date.parse(d)) && new Date(d).toISOString().slice(0,10) === d;
  const latest = (time, age) => Number.isFinite(time) && time <= Date.now() + 300000 && Date.now() - time < age;
  const dialog = document.createElement('dialog');
  dialog.className = 'sv-wx';
  dialog.setAttribute('aria-labelledby','wx-title');
  dialog.setAttribute('aria-describedby','wx-date');
  dialog.innerHTML = `
    <div class="wx-head">
      <div><small>Clover Pass · Ketchikan, AK</small><h2 id="wx-title">7-day forecast</h2></div>
      <button type="button" aria-label="Close forecast" autofocus>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button>
    </div>
    <div class="wx-body">
      <div class="wx-controls">
        <div class="wx-range"></div>
        <div class="wx-ranges" role="group" aria-label="Forecast dates">
          <button type="button">Around today</button>
          <button type="button">Next 7 days</button>
        </div>
      </div>
      <div class="wx-week" role="group" aria-label="Choose a day to preview"></div>
      <p id="wx-note"></p>
      <div id="wx-data" aria-live="polite" aria-atomic="true"></div>
      <button type="button" class="wx-retry" hidden>Try again</button>
      <p class="wx-sub">Clover Pass shore forecast. Your captain checks conditions on the water before departure.</p>
      <div class="wx-source">NOAA · National Weather Service<span></span></div>
    </div>
    <div class="wx-selection" hidden>
      <div><small>Trip date</small><strong id="wx-trip-date"></strong></div>
      <button type="button" class="wx-confirm" aria-describedby="wx-trip-date">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l5 5L20 6"/></svg>Confirm date
      </button>
    </div>`;
  document.body.append(dialog);
  const get = selector => dialog.querySelector(selector);
  const data = get('#wx-data'), retry = get('.wx-retry'), note = get('#wx-note');
  const add = (parent, tag, value, cls) => {
    const el = document.createElement(tag);
    if (value) el.textContent = value;
    if (cls) el.className = cls;
    parent.append(el);
    return el;
  };
  get('.wx-head button').onclick = () => dialog.close();
  dialog.addEventListener('click',e => {if (e.target === dialog) dialog.close()});
  // The calendar already selected the trip date. Nearby forecasts are for
  // comparison only and must never override a guest's charter date.
  const selection=get('.wx-selection');
  get('.wx-confirm').onclick=()=>dialog.close('confirmed');
  let pending, memory, stationPending, stationMemory;
  const week = get('.wx-week');
  const [centered, upcoming] = dialog.querySelectorAll('.wx-ranges button');
  let view;
  dialog.addEventListener('close',()=>{ if (!dialog.open) view = null; });

  async function json(url) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    try {
      const response = await fetch(url, {signal:controller.signal, mode:'cors', credentials:'omit', redirect:'error', referrerPolicy:'no-referrer'});
      if (!response.ok) throw Error('NWS unavailable');
      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  }
  function fresh(report) {
    return latest(report?.issued,day) && Array.isArray(report.periods) && report.periods.some(usable);
  }
  function usable(p) {
    return Number.isFinite(Date.parse(p?.startTime)) && (!p.endTime || Date.parse(p.endTime) > Date.now()) &&
      Number.isFinite(p.temperature) && ['F','C'].includes(p.temperatureUnit) && typeof p.shortForecast === 'string';
  }
  async function forecast() {
    let saved = memory;
    if (!saved) {
      try { saved = JSON.parse(sessionStorage.getItem(cacheKey)); } catch {}
    }
    if (fresh(saved) && latest(saved.fetched,900000)) return saved;
    const {properties:location} = await json(point);
    // Only follow a grid resource on the NWS origin. Point allocations may change.
    if (!/^https:\/\/api\.weather\.gov\/gridpoints\/[a-zA-Z]+\/\d+,\d+\/forecast$/.test(location?.forecast)) throw Error('Missing NWS grid');
    const {properties:result} = await json(location.forecast);
    const report = {
      issued:Date.parse(result?.updateTime || result?.updated || result?.generatedAt),
      periods:result?.periods,
      fetched:Date.now()
    };
    if (!fresh(report)) throw Error('No current forecast');
    memory = report;
    try { sessionStorage.setItem(cacheKey,JSON.stringify(report)); } catch {}
    return report;
  }

  // Local SVGs keep the weather panel independent of external icon servers.
  const symbols = {
    clock:'M21.5 12a9.5 9.5 0 1 1-19 0a9.5 9.5 0 1 1 19 0M12 6v6l4 2',
    calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M7.5 3v4m9-4v4M3 10h18M9 15h.2m2.8 0h.2m2.8 0h.2',
    wind:'M3 8h10a3 3 0 1 0-3-3M2 12h17a3 3 0 1 0-3-3M5 16h9a3 3 0 1 1-3 3',
    drop:'M12 2C10 6 5 11 5 14a7 7 0 0 0 14 0c0-3-5-8-7-12Z M9 14q0 3 3 4',
    sun:'M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M6 12a6 6 0 1 0 12 0a6 6 0 1 0-12 0',
    moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
    cloud:'M6 16a4 4 0 0 1 0-8a6.5 6.5 0 0 1 12.5 0a4 4 0 0 1 0 8Z',
    rain:'M8 19l-1 2m6-2-1 3m6-3-1 2',
    snow:'M7 20h.1m5 1h.1m5-1h.1',
    fog:'M4 19h16m-12 3h8'
  };
  function graphic(parent, shape, accent='') {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    for (const key of [shape,accent].filter(Boolean)) {
      const path = document.createElementNS(svg.namespaceURI,'path');
      path.setAttribute('d',symbols[key]);
      path.setAttribute('class','wx-'+key);
      svg.append(path);
    }
    parent.append(svg);
  }
  function condition(parent,p) {
    const s = p.shortForecast;
    if (/snow|sleet|flurr/i.test(s)) graphic(parent,'cloud','snow');
    else if (/rain|shower|drizzle|storm/i.test(s)) graphic(parent,'cloud','rain');
    else if (/fog|mist|haze/i.test(s)) graphic(parent,'cloud','fog');
    else if (/sunny|clear|fair/i.test(s)) graphic(parent,p.isDaytime?'sun':'moon');
    else graphic(parent,'cloud');
  }
  const fahrenheit = (value, unit) => Math.round(unit === 'C' ? value*9/5+32 : value);
  const temp = p => p && fahrenheit(p.temperature, p.temperatureUnit)+'°';
  // Use only actual readings. Airport observations are separate from the
  // Clover Pass grid, and never fill gaps in the forecast.
  async function pastDays() {
    let saved = stationMemory;
    if (!saved) {
      try { saved = JSON.parse(sessionStorage.getItem(stationKey)); } catch {}
    }
    if (latest(saved?.fetched,900000) && saved.days) return saved.days;
    const {features} = await json(observations);
    if (!Array.isArray(features)) throw Error('Missing station data');
    const days = {};
    for (const item of features) {
      const {temperature:t,timestamp,station,textDescription} = item?.properties || {};
      const at = Date.parse(timestamp);
      if (!latest(at,7*day) || at>Date.now() || !Number.isFinite(t?.value) ||
          (station && !station.endsWith('/PAKT')) || ['X','Z'].includes(t.qualityControl)) continue;
      const unit = (t.unitCode || 'degC').split(':').pop();
      if (unit!=='degC' && unit!=='degF') continue;
      const date = localDay(at), value = fahrenheit(t.value,unit.slice(-1));
      const group = days[date] ||= {high:value,low:value,count:0};
      group.high = Math.max(group.high,value);
      group.low = Math.min(group.low,value);
      group.count++;
      // Show a real daylight observation with its time, never a guessed daily summary.
      if (typeof textDescription === 'string' && textDescription.trim()) {
        const [h,m] = time24.format(at).split(':').map(Number);
        const offset = Math.abs(h*60+m-720);
        if (offset<=120 && (!group.sample || offset<group.sample.offset)) {
          group.sample = {offset,at,value,shortForecast:textDescription.trim(),isDaytime:true};
        }
      }
    }
    if (!Object.keys(days).length) throw Error('No recent observations');
    stationMemory = {fetched:Date.now(),days};
    try { sessionStorage.setItem(stationKey,JSON.stringify(stationMemory)); } catch {}
    return days;
  }

  function dailyPeriods(report, today) {
    const days = {};
    for (const p of report.periods.filter(usable)) {
      let date = localDay(p.startTime);
      if (date < today && p.endTime && Date.parse(p.endTime)>Date.now()) date = today;
      if (date < today) continue;
      const row = days[date] ||= {};
      // Overnight and tonight can both be present just after midnight.
      if (p.isDaytime) row.day = p;
      else row.night = p;
    }
    return days;
  }
  function dailyButton(btn,date) {
    const {today,anchor,local,selected,days,history} = view;
    const past = date<today, active = date===selected, trip = !local && date===anchor;
    const obs = past ? history?.[date] : undefined;
    const {day:hi,night:lo} = days?.[date] || {};
    btn.replaceChildren();
    btn.dataset.date = date;
    btn.setAttribute('aria-pressed',String(active));
    btn.tabIndex = active ? 0 : -1;
    if (date===today) btn.setAttribute('aria-current','date');
    else btn.removeAttribute('aria-current');
    const tag = trip ? 'Trip' : date===today ? 'Today' : '';
    const name = tag || weekday.format(Date.parse(date));
    add(btn,'span',name,'wx-weekday');
    add(btn,'span',date.slice(-2).replace(/^0/,''),'wx-number');
    const status = [tag,label(date)].filter(Boolean);
    if (hi || lo || obs) {
      if (obs) {
        if (obs.sample) condition(btn,obs.sample);
        else graphic(btn,'clock');
        status.push('Observed at Ketchikan Airport');
      } else {
        condition(btn,hi || lo);
        status.push((hi || lo).shortForecast);
      }
      const values = add(btn,'span','','wx-temps');
      const high = obs ? obs.high+'°' : temp(hi);
      const low = obs ? obs.low+'°' : temp(lo);
      add(values,'b',high || '–');
      add(values,'span',low || '–');
      if (high) status.push('High '+high+'F');
      if (low) status.push('Low '+low+'F');
    } else {
      const loading = past ? view.historyLoading : view.loading && date<=shift(today,7);
      const failed = past ? view.historyError : view.error && date<=shift(today,7);
      const message = loading ? '…' : failed || past ? 'N/A' : 'Later';
      if (view.inRange) {
        graphic(btn,past ? 'clock' : 'calendar');
        add(btn,'span',message,'wx-status');
      }
      status.push(loading ? 'Loading' : message==='Later' ? 'Not issued yet' : 'No data');
    }
    btn.setAttribute('aria-label',status.join(', '));
  }

  function paintForecast(row,head) {
    const {selected,today,anchor,local} = view;
    const p = (view.night ? row.night : row.day) || row.day || row.night;
    if (row.day && row.night) {
      const switcher = add(head,'div','','wx-switch');
      switcher.setAttribute('role','group');
      switcher.setAttribute('aria-label','Forecast period');
      for (const entry of [row.day,row.night]) {
        const button = add(switcher,'button',entry.isDaytime?'Daytime':'Night');
        button.type = 'button';
        button.setAttribute('aria-pressed',String(p===entry));
        button.onclick = () => {
          view.night = !entry.isDaytime;
          detail();
          get('.wx-switch [aria-pressed=true]').focus({preventScroll:true});
        };
      }
    }
    const period = p.isDaytime?'Daytime':'Night';
    const title = !local && selected===anchor ? 'Trip forecast' : selected===today ? 'Current outlook' : 'Forecast';
    add(data,'small',title+' · '+(p.name || period));
    const sky = add(data,'div','','wx-sky');
    condition(sky,p);
    add(sky,'strong',temp(p)+'F');
    add(sky,'p',p.shortForecast,'wx-condition');
    const stats = add(data,'div','','wx-stats');
    const metric = (type,title,detail) => {
      const stat = add(stats,'div');
      graphic(stat,type);
      add(stat,'span',title);
      add(stat,'b',detail);
    };
    const pop = p.probabilityOfPrecipitation?.value;
    metric('wind','Wind',typeof p.windSpeed==='string' ? [p.windSpeed,p.windDirection].filter(Boolean).join(' ') : 'Unavailable');
    metric('drop','Precipitation',Number.isFinite(pop) && pop>=0 && pop<=100 ? pop+'% chance' : 'Unavailable');
    get('.wx-source span').textContent = 'Updated '+stamp.format(view.issued);
  }

  function detail() {
    const {selected:date,today,history,days} = view;
    data.replaceChildren();
    const head = add(data,'div','','wx-detail-head');
    add(head,'h3',label(date)).id = 'wx-date';
    get('.wx-source span').textContent = 'Alaska time';
    retry.hidden = true;
    if (date<today) {
      const obs = history?.[date];
      if (obs) {
        add(data,'small','Observed · Ketchikan Airport');
        const sky = add(data,'div','','wx-sky');
        graphic(sky,'clock');
        for (const key of ['high','low']) {
          const reading = add(sky,'div');
          add(reading,'small',key);
          add(reading,'strong',obs[key]+'°F','wx-observed');
        }
        if (obs.sample) add(data,'p',obs.sample.shortForecast+' at '+clock.format(obs.sample.at)+' · '+obs.sample.value+'°F','wx-sample');
        add(data,'p','Based on '+obs.count+(obs.count===1?' airport reading.':' airport readings.')+' Conditions at Clover Pass may have differed.');
      } else {
        add(data,'p',view.historyLoading ? 'Checking Ketchikan Airport observations…' : 'No Ketchikan Airport observations are available for this past date.');
        retry.hidden = !view.historyError;
      }
    } else if (days?.[date]) {
      paintForecast(days[date],head);
    } else if (date>shift(today,7)) {
      add(data,'small','Forecast pending');
      add(data,'p','NOAA publishes forecasts up to seven days ahead. Check back around '+label(shift(date,-6))+' for this date, or select “Next 7 days” for the current outlook.');
    } else if (view.loading) {
      add(data,'p','Checking the Clover Pass forecast…');
    } else if (view.error) {
      add(data,'p','Live forecast unavailable. Try again in a few minutes.');
      retry.hidden = false;
    } else {
      add(data,'p','The National Weather Service has no forecast for this date yet. Check again closer to departure.');
    }
  }

  function drawWeek() {
    view.dates.forEach((date,i) => dailyButton(week.children[i],date));
  }
  function choose(index,focus=false) {
    view.selected = view.dates[index];
    drawWeek();
    detail();
    if (focus) week.children[index].focus({preventScroll:true});
  }
  for (let i=0;i<7;i++) {
    const button = add(week,'button');
    button.type = 'button';
    button.setAttribute('aria-controls','wx-data');
    button.onclick = () => choose(i);
    button.onkeydown = e => {
      const index = {ArrowLeft:Math.max(0,i-1),ArrowRight:Math.min(6,i+1),Home:0,End:6}[e.key];
      if (!Number.isInteger(index)) return;
      e.preventDefault();
      choose(index,true);
    };
  }

  async function loadWeek(state,past) {
    try {
      if (past) {
        state.history = await (stationPending ||= pastDays().finally(()=>{stationPending=null;}));
      } else {
        const report = await (pending ||= forecast().finally(()=>{pending=null;}));
        state.issued = report.issued;
        state.days = dailyPeriods(report,state.today);
      }
    } catch {
      if (past) state.historyError = true;
      else state.error = true;
    }
    if (state!==view || !dialog.open) return;
    if (past) state.historyLoading = false;
    else state.loading = false;
    drawWeek();
    // A slower response from the other feed must not reset focus or the day/night choice.
    if ((state.selected<state.today)===past) detail();
  }

  function display(anchor, local, next=false, selected) {
    const today = localDay(Date.now());
    const start = next ? today : shift(anchor,-3);
    const dates = Array.from({length:7},(_,i)=>shift(start,i));
    const loading = dates[0]<=shift(today,7) && dates[6]>=today;
    const historyLoading = start<today && dates[6]>=shift(today,-7);
    view = {anchor,local,today,dates,selected:dates.includes(selected)?selected:dates[next?0:3],next,loading,historyLoading,inRange:loading || historyLoading};
    selection.hidden=local;
    get('#wx-trip-date').textContent=local?'':label(anchor);
    centered.textContent = local ? 'Around today' : 'Trip · '+tripDay.format(Date.parse(anchor));
    centered.setAttribute('aria-pressed',String(!next));
    upcoming.setAttribute('aria-pressed',String(next));
    get('.wx-range').textContent = range.formatRange ? range.formatRange(Date.parse(start),Date.parse(dates[6])) : range.format(Date.parse(start))+' – '+range.format(Date.parse(dates[6]));
    note.textContent = [view.inRange ? 'High / low in °F.' : '',historyLoading ? 'Past days use Ketchikan Airport readings.' : '',!local ? (next ? 'Your trip stays on '+tripDay.format(Date.parse(anchor))+'.' : 'Three days before and after your trip on '+tripDay.format(Date.parse(anchor))+'.') : ''].filter(Boolean).join(' ');
    drawWeek();
    detail();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    const requests = [];
    if (loading) requests.push(loadWeek(view,false));
    if (historyLoading) requests.push(loadWeek(view,true));
    return Promise.all(requests);
  }
  centered.onclick = () => display(view.anchor,view.local);
  upcoming.onclick = () => display(view.anchor,view.local,true);
  retry.onclick = () => {
    display(view.anchor,view.local,view.next,view.selected);
    get('.wx-week [aria-pressed=true]').focus({preventScroll:true});
  };
  function show(date,local=false) {
    if (validDay(date)) return display(date,local);
  }
  window.SvensonWeather = date => show(date);
  const selector = '[data-weather],a[href^="https://forecast.weather.gov/MapClick.php"]';
  document.addEventListener('click',e => {
    const trigger = e.target.closest(selector);
    if (!trigger) return;
    e.preventDefault();
    show(trigger.dataset.weather || localDay(Date.now()), !trigger.dataset.weather);
  });
  const finder = document.querySelector('#finder input[type="date"]');
  finder?.addEventListener('change',() => { if (finder.validity.valid) show(finder.value); });
  const openForecastLink = () => {
    if (location.hash==='#clover-pass-forecast') show(localDay(Date.now()),true);
  };
  window.addEventListener('hashchange',openForecastLink);
  openForecastLink();
})();
