
;(() => {
  'use strict';
  // Decorative only. All links retain their existing names, targets and focus order.
  const shapes = {
    facebook:'M13.9 22v-9h3.2l.5-3.7h-3.7V7c0-1 .3-1.8 1.9-1.8h2V2.1a23 23 0 0 0-2.9-.2c-3 0-5 1.8-5 5.2v2.2H6.5V13h3.4v9Z',
    instagram:'M8 2.5h8q5.5 0 5.5 5.5v8q0 5.5-5.5 5.5H8q-5.5 0-5.5-5.5V8q0-5.5 5.5-5.5ZM16.4 12a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 1 1 8.8 0ZM17.6 6.5h.1',
    fish:'M5.5 12C10 5 17 5 22 12c-5 7-12 7-16.5 0ZM5.5 12 2 8v8l3.5-4M16 7.7a7.2 7.2 0 0 0 0 8.6M18.4 11.5h.1M10 8 8 5l5 2',
    hook:'M14 4a2 2 0 1 1 4 0 2 2 0 1 1-4 0ZM16 6v9a6 6 0 0 1-12 0v-4l3.5 3M13.5 9h5',
    waves:'M2 7q2.5 2 5 0t5 0 5 0 5 0M2 12q2.5 2 5 0t5 0 5 0 5 0M2 17q2.5 2 5 0t5 0 5 0 5 0',
    anchor:'M9.5 5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 1 1-5 0ZM12 7.5V21M7 10h10M3 14q1 5 9 7 8-2 9-7M2 17l1-3 3 1M18 15l3-1 1 3',
    ship:'M3 18l-1-5 10-4 10 4-1 5M5 11V5h14v6M9 5V2h6v3M12 9v7M2 20q2.5 2 5 0t5 0 5 0 5 0',
    boat:'M2 13h20l-5 5H6ZM6 13l2-7h7l3 7M12 6v7M10 3h5M3 21q2 1 4 0t4 0 4 0 4 0',
    compass:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM7.5 16.5l3-6 6-3-3 6Z',
    map:'M2 6l6-3 8 3 6-3v15l-6 3-8-3-6 3zM8 3v15M16 6v15',
    pin:'M19.5 10C19.5 15 12 22 12 22S4.5 15 4.5 10a7.5 7.5 0 0 1 15 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
    phone:'M6 3h2l2 5-2 2q2 4 6 6l2-2 5 2v3q0 2-2 2C10 21 3 14 3 5Q3 3 6 3Z',
    team:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 20v-1q0-4 8-4t8 4v1M18 5a3.5 3.5 0 0 1 0 6.5M20 15q2 1 2 4',
    camera:'M3 7h4l2-3h6l2 3h4q1 0 1 1v11q0 1-1 1H3q-1 0-1-1V8q0-1 1-1ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
    star:'m12 2 3 6.4 7 1-5 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-5 7-1Z',
    clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 6v6l4 2',
    sun:'M2 17h20M7 21h10M6 17a6 6 0 0 1 12 0M12 3v4M3 7l3 3M21 7l-3 3M19.5 13h2M2.5 13h2',
    rain:'M6 15a4 4 0 1 1 0-8 6 6 0 0 1 11.5 1 3.5 3.5 0 1 1 .5 7H6ZM8 18l-1 3M13 18l-1 3M18 18l-1 3',
    calendar:'M4 5h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM8 3v4m8-4v4M3 10h18M8 15l3 3 5-5',
    tag:'M3 3h8l10 10-8 8L3 11ZM8.5 7.5a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z',
    card:'M3 5h18q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V6q0-1 1-1ZM2 10h20M6 15h4',
    rates:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM15 8h-4a2 2 0 1 0 0 4h2a2 2 0 1 1 0 4H9M12 6v2m0 8v2',
    license:'M3 5h18q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V6q0-1 1-1ZM11 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM5.5 16q3.5-5 7 0M15 10h4m-4 4h3',
    pack:'M4 21V11a8 8 0 1 1 16 0v10ZM9 4V2h6v2M8 21v-7q0-1 1-1h6q1 0 1 1v7M9 9h6M8 16h8',
    box:'M3 7l9-4 9 4v10l-9 4-9-4ZM3 7l9 4 9-4M12 11v10M7.5 5l9 4v4',
    shield:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5ZM8 12l3 3 5-6',
    help:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM9 9a3 3 0 1 1 4.5 2.6Q12 12.4 12 14m0 3h.1',
    guide:'M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1ZM12 6v14',
    list:'M10 6h11M10 12h11M10 18h11M2 5l2 2 3-3M2 11l2 2 3-3M2 17l2 2 3-3',
    page:'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6m-6 4h5',
    news:'M5 5h16v13a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V9h3M5 5v13q0 3-2 2M9 9h8M9 13h3v4H9Zm6 0h2m-2 4h2',
    shirt:'M8 3q4 6 8 0l6 3-2 5-3-1v11H7V10l-3 1-2-5Z',
    shop:'M3 9l2-6h14l2 6a3 3 0 1 1-6 0 3 3 0 1 1-6 0 3 3 0 1 1-6 0ZM4 11v10h16V11M9 21v-6h6v6M9 9l1-6m5 6-1-6',
    trail:'M2 20 10 4l8 16ZM13 10l3-5 6 15h-4M7 10l3 2 3-2',
    history:'M2 8l10-6 10 6ZM5 11v6M10 11v6M14 11v6M19 11v6M3 20h18',
    air:'M2 13l8-4V4a2 2 0 0 1 4 0v5l8 4v2l-8-1v4l2 2v2l-4-1-4 1v-2l2-2v-4l-8 1Z',
    road:'m4 11 2-6h12l2 6M4 11h16q2 0 2 2v5H2v-5q0-2 2-2ZM5 18v3m14-3v3M6 14h2m8 0h2',
    meal:'M3 3v6q0 2 3 2t3-2V3M6 3v18M19 14h-5q0-8 5-11v18',
    stay:'M2 5v15M22 20v-8q0-3-3-3h-7v6M2 15h20M9 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
    add:'M5 3h14v18H5ZM8 12h8m-4-4v8',
    person:'M14 4.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM3 8l9 2 9-2M12 10v4l-5 7m5-7 5 7',
    lock:'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3M12 14v3',
    tree:'M9 3h6v5H9ZM3 16h6v5H3Zm12 0h6v5h-6ZM12 8v4m-6 4v-4h12v4'
  };
  const svgNS='http://www.w3.org/2000/svg';
  function glyph(name) {
    const svg=document.createElementNS(svgNS,'svg'), path=document.createElementNS(svgNS,'path');
    svg.setAttribute('class','sv-glyph');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('focusable','false');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('width','20');svg.setAttribute('height','20');
    path.setAttribute('d',shapes[name] || shapes.compass);
    svg.append(path);return svg;
  }
  const destinations = {
    'gilligan-salmon-tour':'clock','ketchikan-fishing-charters':'boat','cruise-ship-fishing':'ship',rates:'rates',deals:'tag',captains:'team','boats-and-gear':'anchor','trip-planning':'pack','fishing-license':'license','fish-processing-and-shipping':'box',policies:'shield',faq:'help',contact:'pin','ketchikan-salmon-fishing':'fish','ketchikan-halibut-fishing':'hook','salmon-halibut-combo-charter':'waves','all-day-fishing-charters':'sun','photos-videos':'camera',reviews:'star','alaska-fishing-guide':'guide','fishing-seasons':'calendar',shop:'shirt',directory:'shop','travel-guides':'map','things-to-do':'compass',events:'calendar',news:'news',blog:'guide','hiking-trails':'trail','alaska-history':'history',plan:'air',advertise:'add','listing-policy':'list','editorial-policy':'page','accessibility-statement':'person',privacy:'lock',terms:'shield',sitemap:'tree'
  };
  const categories={food:'meal',stay:'stay',transportation:'road','game-care':'box',tours:'compass',outdoors:'trail',culture:'history',shop:'shop','local-services':'pin',hunting:'trail'};
  const footerIcons={'Go fishing':'hook','Plan your day':'calendar',Explore:'compass',Ketchikan:'map'};
  const stages={1:'team',2:'calendar',3:'fish',4:'clock',5:'card'};
  const themes=[
    [/accessib|barrier|mobility/,'person'],[/card|payment|deposit|checkout|due at/,'card'],
    [/price|rates|cost|quote|per angler/,'rates'],[/offer|saving|deal|discount/,'tag'],
    [/photo|gallery|video|camera/,'camera'],[/license|permit|stamp|coverage|permission/,'license'],
    [/safety|rule|polic|legal|regulation|signing/,'shield'],[/checklist|before you go|before leaving|antes de|vor der/,'list'],
    [/phone|call or text|contact/,'phone'],[/address|where to|meet|location|pickup|finding clover|downtown|at clover/,'pin'],
    [/apparel|locker|merch|design|hoodie|tee shirt/,'shirt'],[/process|shipping|catch home|taking fish|kitchen/,'box'],
    [/weather|condition|rain|wind|forecast/,'rain'],[/review|guest account/,'star'],
    [/directory|business|place|local service/,'shop'],[/trip plan|plan your trip|plan your next|explor|itinerary|itineraries|day in ketchikan/,'map'],
    [/trail|hik|walk|forest|wildlife|outdoor|loop/,'trail'],[/meal|restaurant|drink|food|eat|coffee/,'meal'],
    [/lodg|hotel|rental|stay|home|housing|property|cabin/,'stay'],[/cruise|port call|ship|crucero|kreuzfahrt|ward cove/,'ship'],
    [/airport|plane|air or sea|arrival|arriving|fly/,'air'],[/ferry|dock|marina|launch|on a boat/,'anchor'],
    [/driv|shuttle|transport|taxi|car |getting around/,'road'],[/family|families|kids|captain|crew|group|guests|people|join|axel|leif|vacca/,'team'],
    [/head(ing)? out|what to bring|wear|pack|gear|cloth|bag/,'pack'],[/booking|reserve|date|event|season|already booked/,'calendar'],
    [/history|museum|culture|art |indigenous|tlingit/,'history'],[/full day|sunrise|sunset|early start/,'sun'],
    [/time|hour|schedule|longer trip|timing|departure|long |late/,'clock'],[/ask|faq|question|help/,'help'],
    [/blog|news|notice|correction|source|update/,'news'],[/guide|map|page|read /,'guide'],
    [/charter|private boat|compare trip|fleet/,'boat'],[/combo|salmon (and|&) halibut|water/,'waves'],
    [/halibut|bottom|let.s go fishing/,'hook'],[/salmon|troll|king|fish|catch|pesca/,'fish']
  ];
  function topic(label) {
    label=label.toLowerCase();
    for(const [matches,name] of themes) if(matches.test(label))return name;
  }
  const select='main h1,main h2,main h3,.dr-groups a,.dr-cards small,footer .foot-grid strong,footer .foot-grid p,footer a:not(.logo):not(.sv-staff)';
  function enhance(el) {
    if(el.matches('.dr-groups a,.dr-cards small')) {
      const cat=el.closest('[data-cat]')?.dataset.cat.split(' ')[0] || el.pathname?.split('/').filter(Boolean).pop();
      const icon=el.querySelector('svg.ic:first-child');
      if(icon && categories[cat])icon.replaceWith(glyph(categories[cat]));
      return;
    }
    if(el.closest('footer')) {
      if(el.querySelector('svg')||el.id==='dashboard'||el.getAttribute('href')?.endsWith('dashboard.html'))return;
      const leaf=el.pathname?.split('/').filter(Boolean).shift();
      const sym=el.matches('p')?'pin':el.matches('strong')?footerIcons[el.textContent.trim()]:el.protocol==='tel:'?'phone':destinations[leaf];
      if(sym){el.classList.add('sv-foot-mark');el.prepend(glyph(sym))}
      return;
    }
    if(el.closest('#summary,.dr-cards,.finished,.special,dialog')||el.querySelector('svg'))return;
    const prev=el.previousElementSibling;
    const label=prev?.matches('.kicker,.eyeline,.eyebrow')?prev:el;
    if(label.querySelector('svg'))return;
    const stage=el.parentElement.id.match(/^stage-([1-5])$/);
    const cat=el.closest('[data-cat]')?.dataset.cat.split(' ')[0];
    const kind=(stage&&!el.matches('h3')&&stages[stage[1]]) || categories[cat] ||
      (el.closest('.sv-product')?'shirt':el.closest('.sv-benefit')?'tag':el.closest('.dr-note')?'add':el.closest('.ending')?'hook':null) ||
      topic(el.textContent)||topic(label.textContent)||'compass';
    label.classList.add(label===el?'sv-head-mark':'sv-label-mark');
    label.prepend(glyph(kind));
  }
  document.querySelectorAll(select).forEach(enhance);
  const contact=document.querySelector('footer .foot-grid > div:first-child');
  if(contact && !contact.querySelector('.sv-social')){
    const socials=document.createElement('div');
    socials.className='sv-social';
    for(const [label,href] of [
      ['Facebook','https://www.facebook.com/svensonsportfishing/'],
      ['Instagram','https://www.instagram.com/svensonsportfishing/']
    ]){
      const link=document.createElement('a');
      link.href=href;link.target='_blank';link.rel='noopener noreferrer';
      link.setAttribute('aria-label','Svenson Sportfishing on '+label+' (opens in a new tab)');
      link.title=label;
      link.append(glyph(label.toLowerCase()));socials.append(link);
    }
    contact.append(socials);
  }
  // Refresh only newly drawn planner stages, estimates and offer cards.
  const main=document.querySelector('main');
  if(main)new MutationObserver(records=>{
    for(const record of records) for(const node of record.addedNodes) {
      if(node.nodeType!==1||node.namespaceURI===svgNS)continue;
      if(node.matches(select))enhance(node);
      node.querySelectorAll(select).forEach(enhance);
    }
  }).observe(main,{childList:true,subtree:true});
})();
