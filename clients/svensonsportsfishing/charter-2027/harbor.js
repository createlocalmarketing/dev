(() => {
  const map = document.querySelector('#harbor-map');
  if (!map) return;
  const find = selector => map.querySelector(selector);
  const list = find('ul');
  const rows = new Map(Array.from(list.querySelectorAll('a[data-location]'), row => [row.dataset.location,row]));
  const selected = () => list.querySelector('[aria-current]');
  const initial = selected();
  const profile = find('.hb-profile');
  const currentPage = location.pathname.replace(/index\.html$/,'');
  const route = find('.hb-route'), call = find('.hb-call');
  function reveal(row) {
    const listBox = list.getBoundingClientRect(), box = row.getBoundingClientRect();
    if (box.top < listBox.top) list.scrollTop += box.top-listBox.top;
    else if (box.bottom > listBox.bottom) list.scrollTop += box.bottom-listBox.bottom;
  }
  function show(row) {
    if (!row || row.parentElement.hidden) return;
    const previous = selected();
    if (previous === row) { reveal(row); return; }
    previous.removeAttribute('aria-current');
    previous.tabIndex = -1;
    row.setAttribute('aria-current','location');
    row.tabIndex = 0;
    const {street,precise,phone,profile:href,location:slug} = row.dataset;
    const title = row.querySelector('strong').textContent;
    const query = new URL(row.href).searchParams.get('query');
    const frame = find('iframe');
    // A fresh frame keeps map selections out of the visitor's Back history.
    const next = frame.cloneNode(false);
    next.title = 'Map for '+title;
    next.src = 'https://www.google.com/maps?q='+encodeURIComponent(query)+'&output=embed';
    frame.replaceWith(next);
    find('#hb-name').textContent = title;
    find('#hb-address').textContent = street;
    find('#hb-caution').hidden = precise==='1';
    find('.hb-open').href = row.href;
    route.hidden = precise!=='1';
    if (!route.hidden) route.href = 'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(query);
    else route.removeAttribute('href');
    call.hidden = !phone;
    if (phone) call.href = 'tel:'+phone;
    else call.removeAttribute('href');
    call.querySelector('span').textContent = phone.replace(/^\+1(...)(...)(....)$/,'($1) $2-$3');
    profile.href = href;
    profile.hidden = href === currentPage;
    profile.querySelector('span').textContent = slug === 'marina' ? 'Contact the crew' : 'View listing';
    reveal(row);
  }
  const normalClick = event => !event.ctrlKey && !event.shiftKey && !event.altKey && !event.metaKey && event.button===0;
  for(const row of rows.values()) {
    row.tabIndex = row === initial ? 0 : -1;
    row.addEventListener('click',e=>{
      if (!normalClick(e)) return;
      e.preventDefault();
      show(row);
    });
  }
  list.addEventListener('keydown',e=>{
    const row = e.target.closest('[data-location]');
    if (!row || !['ArrowDown','ArrowUp','Home','End',' '].includes(e.key)) return;
    e.preventDefault();
    const options = [...list.querySelectorAll('li:not([hidden]) a')];
    const index = options.indexOf(row);
    const position = {Home:0,End:options.length-1,ArrowDown:Math.min(index+1,options.length-1),ArrowUp:Math.max(index-1,0),' ':index};
    const next = options[position[e.key]];
    next.focus({preventScroll:true});
    show(next);
  });
  // Directory cards retain their independent Google Maps fallback without JS.
  for (const card of document.querySelectorAll('[data-kp-id]')) {
    const row = rows.get(card.dataset.kpId);
    const link = card.querySelector('.kp-actions a[href^="https://www.google.com/maps/search/"]');
    if (!row || !link) continue;
    link.addEventListener('click',e=>{
      if (!normalClick(e)) return;
      e.preventDefault();
      show(row);
      row.focus({preventScroll:true});
      map.scrollIntoView({block:'start'});
    });
  }
  const results = document.querySelector('#directory-results');
  if (!results) return;
  function sync() {
    const cards = [...results.querySelectorAll('[data-kp-id]')];
    let count=0,first=null;
    for(const [index,card] of cards.entries()) {
      const row = rows.get(card.dataset.kpId);
      if(!row) continue;
      const li = row.parentElement;
      if(list.children[index]!==li) list.insertBefore(li,list.children[index]||null);
      li.hidden = card.hidden;
      if (!card.hidden) { count++; first ||= row; }
    }
    find('#hb-count').textContent = String(count);
    map.hidden = count===0;
    if(first && selected().parentElement.hidden) show(first);
    else if(first) reveal(selected());
  }
  new MutationObserver(sync).observe(results,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
  sync();
})();
