;(() => {
  'use strict';
  const grid = document.getElementById('dh-charters');
  if (!grid) return;
  const notice = document.getElementById('dh-notice');
  // Only these campaigns are public on the hub. Other ads use their own links.
  const campaigns = ['halibut250', 'halibut'];
  const targets = {
    halibut: {
      name:'Halibut', path:'/ketchikan-halibut-fishing/',
      photos:[['clover-pass-halibut-fishing-group','Anglers with their halibut at Clover Pass'],['pacific-halibut-at-charter-rail','A guest holding a Pacific halibut by the rail']],
      tip:'Drop a baited hook to the bottom and feel for the first tug.'
    },
    salmon: {
      name:'Salmon', path:'/ketchikan-salmon-fishing/',
      photos:[['ketchikan-salmon-catch-on-deck','A salmon catch on the charter deck'],['three-anglers-salmon-charter-alaska','Three anglers with salmon in Alaska']],
      tip:'Troll along the wooded shoreline and watch for a rod tip to dip.'
    },
    combo: {
      name:'Combo', path:'/salmon-halibut-combo-charter/',
      photos:[['mixed-catch-clover-pass-anglers','Anglers with a mixed catch at Clover Pass'],['salmon-halibut-combo-clover-pass-marina','Salmon and halibut on the rack at Clover Pass Marina']],
      tip:'Split your day between trolling for salmon and bottom fishing for halibut.'
    }
  };
  const currency = new Intl.NumberFormat('en-US', {style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2});
  const money = n => currency.format(n);
  function card(offer,index) {
    const target = targets[offer.species];
    const [file,alt] = target.photos[index];
    const max = offer.max ?? 6;
    const item = document.createElement('article');
    item.className = 'dh-card';
    item.dataset.campaign = offer.id;
    item.innerHTML = `
      <div class="dh-image"><img width="840" height="420" loading="lazy" decoding="async" src="/assets/field/${file}.webp" alt="${alt}">
        <span class="dh-saving"></span></div>
      <div class="dh-content">
        <span class="dh-duration"><svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg><span></span></span>
        <h3></h3>
        <p class="dh-terms"></p>
        <div class="dh-fare">
          <label>Anglers<select></select></label>
          <div aria-live="polite" aria-atomic="true"><span>Group estimate</span><strong></strong><small></small></div>
        </div>
        <p class="dh-shuttle"></p>
        <div class="sv-pair sv-compact"><a class="sv-choice" href="${target.path}">${target.name} trips</a>
          <a class="sv-choice"><svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4M8 15l3 3 5-5"/></svg>Book now</a>
        </div>
      </div>`;
    const get = selector => item.querySelector(selector);
    get('h3').textContent = offer.title;
    const count = offer.min === max ? max : `${offer.min}–${max}`;
    get('.dh-duration span').textContent = `${offer.hours} hours · ${count} anglers`;
    const tip = offer.species === 'halibut' && offer.hours === 4 ? 'Fish the seafloor with a small group on a half-day trip from Clover Pass.' : target.tip;
    get('.dh-terms').textContent = tip + (offer.extra > 0 && max > offer.min
      ? ` Save ${money(offer.base)} for ${offer.min} anglers, plus ${money(offer.extra)} for each additional angler.`
      : offer.hours >= 8 ? ' A full day gives the crew more time to try a second spot.' : '');
    const select = get('select');
    select.setAttribute('aria-label', `Anglers for ${offer.title}`);
    for (let n = offer.min; n <= max; n++) select.add(new Option(n,n));
    function refresh() {
      const anglers = Number(select.value);
      const S = window.Svenson;
      const q = {date:S.today,offer:offer.id,species:offer.species,hours:offer.hours,privacy:'private',anglers,travel:'land',payment:'deposit'};
      const v = S.quote(q,{...S.state(),offers:[offer]});
      get('.dh-saving').textContent = v.discount ? `Save ${money(v.discount)} per group` : 'Private charter';
      get('.dh-fare strong').textContent = money(v.net);
      get('.dh-fare small').textContent = v.lines.length === 1 ? 'One private boat' :
        `${v.lines.length} boats · ${v.lines.map(line=>line.anglers).join(' + ')} anglers`;
      get('.dh-shuttle').textContent = !v.freeShuttle ? 'Meet the crew at Clover Pass Marina.' :
        anglers <= 14 ? 'Request a free shuttle at booking, subject to availability.' :
        'The shuttle seats up to 14. Arrange your own ride to Clover Pass Marina.';
      get('.sv-choice:last-child').href = '/book.html?' + new URLSearchParams({offer:offer.id,anglers});
    }
    select.addEventListener('change', refresh);
    refresh();
    return item;
  }
  async function load() {
    grid.replaceChildren();
    grid.setAttribute('aria-busy', 'true');
    notice.textContent = 'Checking charter offers…';
    const results = await Promise.allSettled(campaigns.map(async (id,index) => {
      const offer = await window.findCharterOffer({id});
      return offer?.active && offer.id === id ? card(offer,index) : null;
    }));
    for (const r of results) if (r.value) grid.append(r.value);
    grid.setAttribute('aria-busy','false');
    if (results.some(r => r.status === 'rejected')) {
      notice.textContent = 'Some charter offers could not be checked. ';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = 'Try again';
      retry.addEventListener('click',load);
      notice.append(retry);
    } else {
      notice.textContent = grid.childElementCount ? '' : 'No charter specials are available right now. Call (907) 617-7465 for regular rates.';
    }
  }
  load();
  window.addEventListener('pageshow', e => { if (e.persisted) load(); });
})();
