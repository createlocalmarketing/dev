/* The forecast is for the same Clover Pass shore point for every guest.
   Dates are matched locally in Alaska time and never included in requests. */
(() => {
  'use strict';
  const zone = 'America/Sitka';
  const day = 86400000;
  const cacheKey = 'sv-clover-pass-v2';
  const point = 'https://api.weather.gov/points/55.4709,-131.8000';
  const iso = new Intl.DateTimeFormat('sv-SE', {timeZone:zone});
  const dated = new Intl.DateTimeFormat('en-US', {timeZone:'UTC', month:'short', day:'numeric', weekday:'short', year:'numeric'});
  const stamp = new Intl.DateTimeFormat('en-US', {timeZone:zone, month:'short', day:'numeric', hour:'numeric', minute:'2-digit',timeZoneName:'short'});
  const label = date => dated.format(new Date(date + 'T12:00:00Z'));
  const localDay = t => iso.format(new Date(t));
  const validDay = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Date.parse(d)) && new Date(d).toISOString().slice(0,10) === d;
  const latest = (time, age) => Number.isFinite(time) && time <= Date.now() + 300000 && Date.now() - time < age;
  const dialog = document.createElement('dialog');
  dialog.className = 'sv-wx';
  dialog.setAttribute('aria-labelledby','wx-title');
  dialog.setAttribute('aria-describedby','wx-date wx-note');
  dialog.innerHTML = `
    <div class="wx-head">
      <div><small>Clover Pass · Ketchikan, AK</small><h2 id="wx-title">Charter forecast</h2></div>
      <button type="button" aria-label="Close forecast" autofocus>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button>
    </div>
    <div class="wx-body">
      <h3 id="wx-date"></h3><p id="wx-note"></p>
      <div id="wx-data" aria-live="polite" aria-atomic="true"></div>
      <button type="button" class="wx-retry" hidden>Try again</button>
      <p class="wx-sub">This forecast covers the shore at Clover Pass. Your captain checks conditions on the water before departure.</p>
      <div class="wx-source">NOAA · National Weather Service<span></span></div>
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
  let serial = 0, pending, memory;

  async function json(url) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    try {
      const response = await fetch(url, {signal:controller.signal, mode:'cors', credentials:'omit', redirect:'error', referrerPolicy:'no-referrer'});
      if (!response.ok) throw Error('NWS unavailable');
      return (await response.json()).properties;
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
    const location = await json(point);
    // Only follow a grid resource on the NWS origin. Point allocations may change.
    if (!/^https:\/\/api\.weather\.gov\/gridpoints\/[a-zA-Z]+\/\d+,\d+\/forecast$/.test(location?.forecast)) throw Error('Missing NWS grid');
    const result = await json(location.forecast);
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
  function paint(periods,selected,current) {
    data.replaceChildren();
    const p = periods[selected];
    add(data,'small',current ? 'CURRENT OUTLOOK · '+(p.name || 'Clover Pass') : 'TRIP FORECAST · '+(p.name || (p.isDaytime?'Day':'Night')));
    if (periods.length > 1) {
      const switcher = add(data,'div','','wx-switch');
      switcher.setAttribute('role','group');
      switcher.setAttribute('aria-label','Forecast period');
      periods.forEach((entry,i) => {
        const button = add(switcher,'button',entry.isDaytime?'Daytime':'Night');
        button.type = 'button';
        button.setAttribute('aria-pressed',String(i===selected));
        button.onclick = () => {
          paint(periods,i,current);
          get('.wx-switch [aria-pressed=true]').focus({preventScroll:true});
        };
      });
    }
    const sky = add(data,'div','','wx-sky');
    condition(sky,p);
    add(sky,'strong',p.temperature+'°'+p.temperatureUnit);
    add(data,'p',p.shortForecast,'wx-condition');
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
    if (current) add(data,'p',label(localDay(p.startTime)),'wx-period');
  }

  async function show(date, general=false) {
    if (!validDay(date)) return;
    const token = ++serial;
    const today = localDay(Date.now());
    const distance = (Date.parse(date)-Date.parse(today))/day;
    const beyond = 'This trip is outside the forecast window. Check again around '+label(new Date(Date.parse(date)-6*day).toISOString().slice(0,10))+' and the night before departure.';
    get('#wx-title').textContent = general ? 'Local forecast' : 'Charter forecast';
    get('#wx-date').textContent = label(date);
    get('.wx-source span').textContent = 'Alaska time';
    retry.hidden = true;
    note.textContent = distance > 7 ? beyond : '';
    data.textContent = distance < 0 ? 'This date has passed. Choose a future charter date.' : 'Checking the Clover Pass forecast…';
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    if (distance < 0) return;
    try {
      const report = await (pending ||= forecast().finally(() => { pending = null; }));
      if (token!==serial || !dialog.open) return;
      const periods = report.periods.filter(usable);
      const matching = periods.filter(p => localDay(p.startTime)===date);
      const daytime = matching.findIndex(p=>p.isDaytime);
      get('.wx-source span').textContent = 'Updated '+stamp.format(new Date(report.issued));
      if (matching.length) {
        note.textContent = '';
        paint(matching,Math.max(0,daytime),general);
      } else {
        // A midnight crossover may leave only the previous evening’s overnight period.
        const current = periods.find(p=>Date.parse(p.startTime)<=Date.now() && Date.parse(p.endTime)>Date.now()) ||
          periods.find(p=>localDay(p.startTime)===today);
        note.textContent = distance > 6 ? beyond : 'The National Weather Service has no forecast for this date yet.';
        if (current) {
          if (!general) note.textContent += ' The outlook below shows current local conditions.';
          paint([current],0,true);
        } else {
          data.textContent = 'Please check again closer to your departure.';
        }
      }
    } catch {
      if (token!==serial || !dialog.open) return;
      data.textContent = 'Live forecast unavailable. Try again here in a few minutes.';
      retry.hidden = false;
      retry.onclick = () => show(date,general);
    }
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
})();
