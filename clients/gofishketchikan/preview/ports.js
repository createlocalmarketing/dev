(() => {
  'use strict';
  const form = document.getElementById('port-filter');
  if (!form) return;
  const section = form.closest('.gf-port');
  const list = section.querySelector('.gf-grid');
  const controls = form.elements;
  const cards = Array.from(list.children, card => ({
    card, name: card.dataset.ship, line: card.dataset.line, dates: JSON.parse(card.dataset.calls)
  }));
  const day = new Intl.DateTimeFormat('en-US', {weekday:'short', month:'short', day:'numeric', timeZone:'UTC'});
  const minutes = t => Number(t.slice(0,2))*60+Number(t.slice(3));
  const stay = ([d,a,b]) => minutes(b)-minutes(a);
  const clock = t => (Number(t.slice(0,2))%12||12)+t.slice(2)+(Number(t.slice(0,2))<12?' am':' pm');
  const label = n => Math.floor(n/60)+'h'+(n%60?' '+n%60+'m':'');
  function update(write = true) {
    const f = Object.fromEntries(new FormData(form)), search = f.q.trim().toLowerCase();
    const showing = [];
    for (const {card,name,line,dates} of cards) {
      const ok = (!f.line || f.line===line) && (name+' '+line).toLowerCase().includes(search);
      const hits = ok ? dates.filter(([d,a,b]) =>
        (!f.date || d===f.date) && (!f.month || d.slice(5,7)===f.month) &&
        minutes(b)-minutes(a)>=Number(f.hours)*60
      ) : [];
      card.hidden = !hits.length;
      if (!hits.length) continue;
      const top = hits.reduce((a,b)=>stay(a)<stay(b)?b:a);
      const [d,a,b] = top;
      const bar = card.querySelector('.gf-scale i');
      bar.style.left = minutes(a)/14.4+'%';
      bar.style.width = stay(top)/14.4+'%';
      card.querySelector('[data-days]').textContent = hits.length+(hits.length===1?' call':' calls');
      card.querySelector('[data-mins]').textContent = label(stay(top))+' in port';
      card.querySelector('[data-best]').textContent = day.format(new Date(d))+' · '+clock(a)+' – '+clock(b);
      const link = card.querySelector('.gf-link');
      link.hash = f.date || f.hours || f.month ? 'stop-'+d : '';
      showing.push({card,name,remaining:stay(top)});
    }
    showing.sort((a,b)=>b.remaining-a.remaining || a.name.localeCompare(b.name));
    for (const {card} of showing) list.append(card);
    section.querySelector('[data-count]').textContent = showing.length+(showing.length===1?' ship':' ships');
    section.querySelector('[data-empty]').hidden = !!showing.length;
    if (write) {
      const u = new URL(location.href);
      for (const [k,v] of Object.entries(f)) v ? u.searchParams.set(k,v) : u.searchParams.delete(k);
      history.replaceState(null,'',u);
    }
  }
  function sync(){
    const params = new URLSearchParams(location.search);
    for(const el of form.elements){
      if(!el.name) continue;
      el.value = params.get(el.name) || '';
      if(el.selectedIndex === -1) el.selectedIndex = 0;
    }
    if(controls.date.value)controls.month.value = controls.date.value.slice(5,7);
    update(false);
  }
  form.addEventListener('submit', ev => ev.preventDefault());
  form.addEventListener('input', ev => {
    if(ev.target.name==='date') controls.month.value=controls.date.value.slice(5,7);
    if(ev.target.name==='month') controls.date.value='';
    update();
  });
  form.addEventListener('reset',()=>setTimeout(update,0));
  window.addEventListener('pageshow',sync);
  window.addEventListener('popstate',sync);
  form.hidden = false;
  sync();
})();
