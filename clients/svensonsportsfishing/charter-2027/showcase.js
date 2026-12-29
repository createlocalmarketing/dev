/* Svenson photo stories. The original heading, photo, text and action remain the first slide. */
;(() => {
  'use strict';
  const main=document.querySelector('main');
  if(!main||location.pathname.startsWith('/dashboard')||main.querySelector('.sv-showcase'))return;
  const route=location.pathname.replace(/index\.html$/,'').replace(/\/$/,'')||'/';
  const lang=document.documentElement.lang.split('-')[0];
  const make=(tag,cls,text)=>{
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(text)el.textContent=text;
    return el;
  };
  const icon=(name)=>{
    const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('class','sv-story-icon');
    path.setAttribute('d',({
      next:'M4 12h16m-7-7 7 7-7 7',prev:'M20 12H4m7-7-7 7 7 7',
      calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7.5 3v4m9-4v4M3 10h18M8 15l2.5 2.5L16 13',
      guide:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM7.5 16.5l3-6 6-3-3 6Z',
      zoom:'M14 4h6v6M20 4l-7 7M4 14v6h6M4 20l7-7'
    })[name]);svg.append(path);return svg;
  };
  function action(label,href){
    const link=make('a','sv-story-link',label);link.href=href;return link;
  }
  // Keep keyboard order identical to the visual order. The booking destination
  // carries the selected trip into the planner, including express and cruise URLs.
  const tripOptions={
    '/ketchikan-salmon-fishing/':['Salmon trips','species=salmon','Salmon fishing'],
    '/ketchikan-halibut-fishing/':['Halibut trips','species=halibut','Halibut fishing'],
    '/salmon-halibut-combo-charter/':['Combo trips','species=combo&length=8','Salmon & halibut'],
    '/all-day-fishing-charters/':['Full days','length=8','Full-day charter'],
    '/gilligan-salmon-tour/':['Tour details','species=salmon&length=3','3-hour salmon tour'],
    '/cruise-ship-fishing/':['Cruise details','cruise=1','Cruise pickup'],
    '/rates/':['Group rates','privacy=private','Private charter'],
    '/captains/':['Our crew'], '/boats-and-gear/':['Boats & gear'],
    '/alaska-fishing-guide/':['Fishing guide'], '/fish-processing-and-shipping/':['Catch care'],
    '/ketchikan-fishing-charters/':['Our trips']
  };
  const isPlanner=a=>a.pathname==='/book.html'||a.pathname==='/book/';
  function pair(row,detail,primary,compact=false){
    row.classList.add('sv-pair');
    if(compact)row.classList.add('sv-compact');
    row.append(detail,primary);
    for(const link of [detail,primary]){
      link.classList.add('sv-choice');
      link.querySelectorAll('svg.next,svg.kp-icon').forEach(el=>el.remove());
    }
    if(!isPlanner(primary))return;
    const params=new URL(primary.href).searchParams;
    const title=primary.textContent.trim();
    const label=make('span','sv-book-label');
    const note=params.has('cruise')?'Cruise pickup':params.get('length')==='3'?'3-hour salmon tour':
      ({salmon:'Salmon fishing',halibut:'Halibut fishing',combo:'Salmon & halibut'})[params.get('species')]||
      (Number(params.get('length'))>=8?'Full-day charter':'Private charter');
    const wording=title==='Plan a charter'?'Book now':title;
    if(!compact)label.append(make('small','',note));
    label.append(make('b','',wording));
    primary.replaceChildren(icon('calendar'),label);
  }
  function photoPair(detail,title){
    const row=make('div','sv-photo-actions');
    const [short,query,trip]=tripOptions[detail.pathname]||[];
    if(short)detail.textContent=short;
    const book=action('Book now','/book.html'+(query?'?'+query:''));
    book.setAttribute('aria-label','Book now · '+(trip||'Private charter')+' · '+title);
    pair(row,detail,book,true);
    return row;
  }
  const stories={
    flight:['sv-ktn-floatplane','Flightseeing','Ketchikan floatplane tours','Ask about the takeoff point, weather policy and the time you’ll be back at the dock.','Explore floatplane tours','/directory/tours/floatplane/','A floatplane along the Ketchikan waterfront'],
    wild:['sv-ktn-eagle','Alaska wildlife','Eagle watching in Ketchikan','Bring binoculars and ask how much time the outing spends on the water. Sightings change from day to day.','Explore wildlife tours','/directory/tours/wildlife/','A bald eagle perched in tall grasses in Alaska'],
    harbor:['sv-ktn-harbor','Ketchikan harbor','Ketchikan waterfront map','Find a stop near the harbor and check where to meet before you leave the ship.','Explore the map','/directory/#harbor-map','Ketchikan fishing boats below mountains at dusk'],
    island:['sv-ktn-valley','Revillagigedo Island','Hikes near Ketchikan','Check the terrain and travel time to the trailhead before you choose a walk.','Compare local hikes','/hiking-trails/','A forested valley on Revillagigedo Island'],
    fromShip:['sv-ktn-port','Cruise guests','Fishing on a cruise stop','Work back from the all-aboard time and allow for the ride to the marina and the return transfer.','Plan a port day','/cruise-ship-fishing/','Hillside houses on the waterfront from a ship’s rail'],
    salmon:['salmon-trip','Salmon fishing','Salmon trolling from Clover Pass','Watch the rods as you troll past forested islands. Choose a short trip or spend a full day working the shoreline.','Compare salmon trips','/ketchikan-salmon-fishing/','Three anglers display salmon on the back deck'],
    halibut:['catch-halibut','Halibut fishing','Halibut fishing off Ketchikan','A baited rig takes you down to the seafloor. Learn how bottom fishing works and how much time to allow.','Explore halibut trips','/ketchikan-halibut-fishing/','An angler holds up a halibut beside the rail'],
    combo:['combo-trip','Salmon and halibut','Salmon and halibut combo trips','Plan at least six hours to troll and bottom fish. Eight hours gives the crew more time to change grounds.','See combination trips','/salmon-halibut-combo-charter/','A group with salmon and halibut at Clover Pass Marina'],
    short:['guest-catch','Gilligan’s Three-Hour Tour','Three-hour salmon fishing trips','Try three hours of salmon fishing. Check your pickup and return times separately before choosing a departure.','See the three-hour tour','/gilligan-salmon-tour/','An angler shows a salmon at the stern'],
    port:['guest-trip','Cruise guests','Cruise transfers to Clover Pass','Find your berth and all-aboard time. Allow for both transfers to Clover Pass before you pick a charter.','Check cruise timing','/cruise-ship-fishing/','Cruise ships docked beside downtown Ketchikan'],
    van:['shuttle','Clover Pass Marina','Clover Pass Marina pickup','Confirm your pickup point before leaving the ship, or find the marina if you’re heading there on your own.','Get meeting details','/contact/','The Svenson shuttle van parked in Ketchikan'],
    fishing:['hero-poster','Private charters','Private fishing trips in Ketchikan','Compare species, fishing methods and trip lengths before choosing a boat for your party.','Compare charters','/ketchikan-fishing-charters/','A charter boat leaves a long wake in the Inside Passage'],
    fleet:['salmon-trip','Boats and equipment','Fishing boats and tackle','See what the crew brings aboard and what to ask about if anyone needs a hand getting around the boat.','Explore boats and gear','/boats-and-gear/','Three anglers holding salmon beside the boat’s trolling rods'],
    crew:['boat-crew','Meet the captains','The Svenson charter captains','Meet the people who run the boats and find out who will help your party on the water.','Clover Pass Marina pickup','/captains/','A group beside their boat and a line of freshly caught fish'],
    day:['hero-poster','Eight or ten hours','Full-day fishing charters','If you’re staying in town, compare full-day trips and leave time after fishing to arrange care for your catch.','Compare full days','/all-day-fishing-charters/','A charter boat leaves a long wake in the Inside Passage'],
    licenses:['license-guide','Before departure','Alaska fishing licenses and stamps','Review fishing license options, king salmon stamps and what to confirm at the dock before you fish.','Read the license guide','/fishing-license/','Anglers at the Clover Pass Marina fish rack'],
    packing:['guest-catch','What to bring','What to wear on a fishing charter','Start with warm layers and a waterproof shell. Check the rest of your gear before you head to the marina.','Open the packing list','/trip-planning/','A guest with a salmon on deck at sunset'],
    shipping:['trip-gear','Catch care','Processing and shipping your fish','Ask a processor about packing, freezer space and shipping deadlines before deciding how to get your fish home.','Plan for your catch','/fish-processing-and-shipping/','Anglers with their catch at the marina'],
    group:['charter','Private boats','Fishing charters for large groups','Each boat takes up to six guests. Check how a larger party divides across boats and compare the rates.','Check group rates','/rates/','A charter group at the Clover Pass weigh station'],
    itinerary:['ketchikan-creek-street','Ashore in Ketchikan','Creek Street walking route','Follow the boardwalk along Creek Street and plan a route back to the waterfront that fits your schedule.','Plan a downtown walk','/things-to-do/historic-downtown/','Colorful buildings along the Creek Street boardwalk'],
    food:['ketchikan-alaska-fish-house','Food and drink','Waterfront restaurants in Ketchikan','Browse places for coffee, lunch or dinner. Check current hours with the business before heading over.','Browse local dining','/directory/food/','The Alaska Fish House on the Ketchikan waterfront'],
    forest:['ketchikan-tongass-trail','Tongass National Forest','Tongass rainforest trails','Compare paths near Ketchikan and check access, terrain and return time before choosing a trail.','Find a hiking trail','/hiking-trails/','A footpath winds through the Tongass rainforest'],
    town:['guest-trip','Getting around','Getting around Ketchikan','Compare arrival points and local travel options before setting off from the airport, ferry or cruise dock.','Plan your arrival','/plan/','The Ketchikan waterfront and cruise berths from above'],
    directory:['ketchikan-creek-street','Local directory','Ketchikan business directory','Browse dining, lodging, transportation and visitor services by neighborhood or category.','Browse the directory','/directory/','Shops along the wooden walkways of Creek Street'],
    guide:['salmon-action','Fishing guide','Alaska salmon identification','Learn how the five Pacific salmon species differ and what to ask the crew before heading out.','Explore the fishing guide','/alaska-fishing-guide/','A guest holding a salmon on the dock'],
    gallery:['trip-gear','Guest photo gallery','Svenson fishing photos and videos','Look through moments from the rail and the dock, from the first fight to the group photo.','Browse guest photos','/photos-videos/','A group with their halibut at Clover Pass Marina'],
    outdoors:['ketchikan-tongass-trail','Travel guides','Ketchikan day trips and walks','Find ideas for a rainy day, a family outing or a short stay, with time to return to the ship.','Browse travel guides','/travel-guides/','A trail beneath tall trees in the Tongass forest']
  };
  // Localized companion slides point to the relevant section of the same language guide.
  const translations={
    es:['Opciones de viaje','Anterior','Siguiente','Diapositiva','En el puerto','Si llegas en crucero','Confirma el muelle y la hora límite para volver al barco. Reserva tiempo para el traslado.','Ver los consejos','Cruceros en el puerto de Ketchikan','Antes de salir','Prepara tu equipo','Trae ropa impermeable y confirma qué licencia necesitas para pescar.','Preparar la salida','Un pescador con un salmón en el muelle'],
    fr:['Votre excursion','Précédente','Suivante','Diapositive','Au port','Arrivée en croisière','Vérifiez le quai et l’heure limite de retour à bord. Prévoyez le temps du trajet.','Prévoir le retour','Navires de croisière à Ketchikan','Avant le départ','Préparez votre sortie','Prévoyez des vêtements imperméables et vérifiez les permis nécessaires avec le capitaine.','Voir les préparatifs','Une personne tenant un saumon au quai'],
    de:['Reisehinweise','Zurück','Weiter','Bild','Im Hafen','Anreise mit dem Schiff','Prüfen Sie den Liegeplatz und die Zeit, zu der Sie wieder an Bord sein müssen. Planen Sie den Transfer mit ein.','Anreise planen','Kreuzfahrtschiffe im Hafen von Ketchikan','Vor der Abfahrt','Für die Tour packen','Nehmen Sie Regenkleidung mit und klären Sie mit dem Kapitän, welche Lizenz Sie brauchen.','Tour vorbereiten','Ein Gast mit einem Lachs am Steg'],
    ja:['旅のご案内','前へ','次へ','写真','クルーズでお越しの方へ','寄港時間を確認','停泊場所と乗船締切時刻を確認し、往復の移動時間を確保しましょう。','寄港時の注意点','ケチカン港に停泊するクルーズ船','出発前に','釣りの準備','雨具を用意し、必要なライセンスを船長に確認しましょう。','準備のポイント','桟橋でサーモンを持つ釣り人']
  };
  const labels=translations[lang]||['Trip highlights','Previous slide','Next slide','Slide'];
  const paths=[
    [/floatplane|airport|transportation|ferr(y|ies)/,['flight','harbor','van','town']],
    [/tours|wildlife|outdoors|hunting|park|hiking|trail/,['wild','island','flight','forest']],
    [/cruise|port-|guest-trip|last-port/,['short','fromShip','van','fishing','town']],
    [/combo|eight-hours/,['salmon','halibut','day']],
    [/salmon|troll|gilligan/,['guide','combo','licenses','fleet']],
    [/halibut|rockfish/,['combo','shipping','licenses']],
    [/all-day|rates|captain|boats|seven-angler|policies|gear/,['crew','fishing','group','fleet']],
    [/process|shipping|game-care/,['shipping','town','guide','van']],
    [/blog|license|fishing-report|fishing-guide|season/,['guide','licenses','salmon','halibut']],
    [/food|restaurant|dining|cafe|bar|shop|market|deal/,['itinerary','harbor','food','directory','town']],
    [/stay|transportation|airport|travel-guides|family|events|plan/,['island','town','fromShip','food','port']],
    [/outdoors|hunting|wildlife|hiking|park|safety|things-to-do|trail/,['forest','itinerary','town','outdoors']],
    [/directory|ketchikan|history|advertise|estate|news|listing/,['harbor','wild','food','forest','itinerary','town','directory']],
    [/book|account|faq|contact|accessibility/,['packing','van','licenses','group','fishing']]
  ];
  function anchor(node,id){
    if(!node.id)node.id='sv-'+id;
    return '#'+node.id;
  }
  function choose(first,band) {
    const selected=[],occupied=new Set([...main.querySelectorAll('img')].map(i=>i.src.split('/').pop().split('.')[0]));
    if(first)selected.push(first);
    if(route==='/account')occupied.add('guest-catch');
    if(translations[lang]){
      const chapters=main.querySelectorAll('.story section,.story article>h2');
      for(let i=0;i<2;i++){
        const start=4+i*5;
        const target=chapters[i+(chapters.length===4?1:0)]||main.querySelector('.story')||band.nextElementSibling;
        selected.push([i?'salmon-action':'guest-trip',...labels.slice(start,start+4),anchor(target,'guide-'+i),labels[start+4]]);
      }
      return selected;
    }
    let context=route;
    const category=main.querySelector('.dr-nav a:nth-child(2)');
    if(category&&route.startsWith('/directory/business/')){
      context=category.pathname;
      const name=category.textContent.trim();
      const business=main.querySelector('.dr-profile h1')?.textContent.trim();
      const firstPicture=/food/.test(context)?stories.harbor:/outdoors|hunting/.test(context)?stories.island:/transportation/.test(context)?stories.town:/tours/.test(context)?stories.wild:/stay/.test(context)?stories.fromShip:stories.directory;
      selected.push([firstPicture[0],'Ketchikan area guide',name,'Looking beyond '+(business||'this listing')+'? Compare other local options and confirm hours directly with each business.','Explore '+name.toLowerCase(),category.pathname,firstPicture[6]]);
      occupied.add(firstPicture[0]);
    }
    const picks=paths.find(([pattern])=>pattern.test(context))?.[1]||['fishing','outdoors','port'];
    for(const key of [...picks,...Object.keys(stories)]){
      const slide=stories[key];
      if(selected.length===3) break;
      if(!occupied.has(slide[0])&&slide[5].replace(/\/$/,'')!==route){
        selected.push(slide);occupied.add(slide[0]);
      }
    }
    return selected;
  }
  function jumpLink(band){
    const target=main.querySelector('#directory-filters,.chapter-layout,.ed-story,.gallery')||
      (band.nextElementSibling?.matches('.byline')?band.nextElementSibling.nextElementSibling:band.nextElementSibling);
    if(!target)return action('Plan a charter','/book.html');
    const label=route.startsWith('/directory')?'Browse places':route==='/photos-videos'?'Open gallery':
      route.startsWith('/blog/')?'Read the post':route.startsWith('/news/')?'Read the update':'Explore this guide';
    return action(label,anchor(target,'read'));
  }
  function addPanel(section,story){
    const [img,kicker,title,desc,cta,href,alt]=story;
    const panel=make('article','sv-panel'),copy=make('div','sv-copy');
    const eyebrow=make('span','sv-rubric kicker',kicker);eyebrow.prepend(icon('guide'));
    copy.append(eyebrow,make('h2','sv-story-title',title),make('p','',desc),action(cta,href));
    const photo=make('div','sv-still'),pic=make('img');
    pic.loading='lazy';pic.decoding='async';pic.alt=alt;pic.src='/assets/'+img+'.webp';
    photo.append(pic);panel.append(copy,photo);
    section.append(panel);return panel;
  }
  function companion(panel){
    const first=panel.querySelector('.sv-copy a');
    if(!first)return;
    const dest=first.pathname.replace(/\/$/,'');
    const subject=first.hash||first.protocol==='tel:'?route:dest;
    const next=translations[lang]
      ?first.protocol==='tel:'?[labels[7],'#sv-guide-0']:['(907) 617-7465','tel:+19076177465']
      :/^\/directory/.test(subject)?['Local offers','/deals/']
      :/deals|shop|history|things-to-do|stay|travel|hiking|outdoors|wildlife|estate|local|city|events|news|advertise|parks|safety|^\/plan/.test(subject)?['Find local places','/directory/']
      :/cruise/.test(route)&&dest==='/book.html'?['Pickup details','/contact/']
      :/gilligan/.test(subject)?['Check port times','/book.html?cruise=1']
      :/license|policies|terms|privacy|accessibility|listing-policy/.test(subject)?['Ask the crew','/contact/']
      :/book|captains|boats|reviews|photos/.test(subject)?['See rates','/rates/']
      :['Plan a charter','/book.html'];
    if(translations[lang]&&next[1].startsWith('#'))next[1]=panel.parentElement.querySelector('article.sv-panel a')?.hash;
    if(!next[1])return;
    if([route,dest].includes(next[1].replace(/\/$/,''))){
      if(translations[lang])return;
      next.splice(0,2,...(route==='/deals'||dest==='/deals'?['Travel guides','/travel-guides/']:['Compare trips','/ketchikan-fishing-charters/']));
    }
    const secondary=make('a','sv-companion',next[0]),links=make('div','sv-story-actions');
    secondary.href=next[1];first.before(links);
    if(isPlanner(secondary)){
      const option=tripOptions[first.hash?location.pathname:first.pathname];
      if(option?.[1]&&!secondary.search)secondary.search=option[1];
      pair(links,first,secondary);
    }else pair(links,secondary,first);
  }
  const ride={
    en:['Pause slideshow','Play slideshow'],es:['Pausar carrusel','Iniciar carrusel'],fr:['Suspendre le diaporama','Lire le diaporama'],de:['Diashow anhalten','Diashow starten'],ja:['スライドを停止','スライドを再生']
  }[lang]||['Pause slideshow','Play slideshow'];
  function button(title,cls){
    const b=make('button',cls);b.type='button';b.setAttribute('aria-label',title);b.title=title;return b;
  }
  function carousel(section,panels,legacy){
    const size=panels.length;
    if(size<2)return;
    section.setAttribute('aria-roledescription','carousel');
    section.setAttribute('role','region');
    if(!section.hasAttribute('aria-label'))section.setAttribute('aria-label',labels[0]);
    const controls=legacy?section.querySelector('.controls'):make('div','sv-story-controls');
    const left=legacy?controls.querySelector('[data-dir="-1"]'):button(labels[1],'sv-arrow');
    const right=legacy?controls.querySelector('[data-dir="1"]'):button(labels[2],'sv-arrow');
    const count=make('span','sv-count'),switcher=button(ride[0],'sv-playback');
    const dots=panels.map((panel,i)=>{
      const title=panel.querySelector('h1,h2')?.innerText?.trim().replace(/\s+/g,' ')||'';
      panel.setAttribute('role','group');
      panel.setAttribute('aria-roledescription','slide');
      panel.setAttribute('aria-label',(i+1)+' / '+size);
      const dot=legacy?controls.querySelector('[data-go="'+i+'"]'):button('','sv-dot');
      dot.setAttribute('aria-label',labels[3]+' '+(i+1)+' · '+title);
      if(!legacy)dot.addEventListener('click',()=>render(i));
      return dot;
    });
    if(!legacy){
      left.append(icon('prev'));right.append(icon('next'));controls.append(left,...dots,right);
      section.append(controls);
    }
    controls.prepend(count);controls.append(switcher);
    const status=make('span','sv-story-status');
    status.setAttribute('aria-live','polite');status.setAttribute('aria-atomic','true');
    section.append(status);
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let current=0,visible=false,paused=reduce.matches||!!navigator.connection?.saveData;
    let initial=true,hover=false,timeout,touch;
    const live=legacy?panels[0].parentElement:null;
    if(live)live.setAttribute('aria-live','off');
    function render(to,automatic=false){
      current=(to+size)%size;
      if(legacy)dots[current].svStep();
      panels.forEach((panel,i)=>{
        panel.classList.toggle('sv-inactive',i!==current);
        panel.inert=i!==current;
        panel.setAttribute('aria-hidden',String(i!==current));
        dots[i].setAttribute('aria-pressed',String(i===current));
      });
      count.textContent=String(current+1).padStart(2,'0')+' / '+String(size).padStart(2,'0');
      if(!automatic)status.textContent=labels[3]+' '+count.textContent+' · '+panels[current].querySelector('h1,h2').innerText.replace(/\s+/g,' ');
    }
    function schedule(){
      clearTimeout(timeout);
      switcher.title=ride[paused?1:0];switcher.setAttribute('aria-label',switcher.title);
      switcher.classList.toggle('sv-paused',paused);
      if(paused||!visible||hover||document.hidden)return;
      timeout=setTimeout(()=>{initial=false;render(current+1,true);schedule()},initial?10000:6000);
    }
    const stop=()=>{paused=true;schedule()};
    if(legacy){
      // Keep the built-in slide change handler on the dots. All user navigation
      // shares the same state for key, swipe, arrow and timer changes.
      section.ontouchstart=section.ontouchend=null;
      dots.forEach((dot,i)=>{
        const nativeClick=dot.onclick;
        dot.onclick=()=>render(i);
        dot.svStep=()=>nativeClick?.call(dot);
      });
    }
    left.onclick=()=>render(current-1);right.onclick=()=>render(current+1);
    switcher.onclick=()=>{paused=!paused;schedule()};
    section.addEventListener('focusin',event=>{if(event.target!==switcher)stop()});
    section.addEventListener('click',event=>{if(!switcher.contains(event.target))stop()},true);
    section.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;schedule()}});
    section.addEventListener('pointerleave',()=>{hover=false;schedule()});
    section.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey)return;
      e.preventDefault();stop();
      if(!controls.contains(e.target))right.focus({preventScroll:true});
      render(e.key==='Home'?0:e.key==='End'?size-1:current+(e.key==='ArrowLeft'?-1:1));
    });
    section.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
    section.addEventListener('touchend',e=>{
      if(!touch)return;
      const dx=touch.clientX-e.changedTouches[0].clientX,dy=touch.clientY-e.changedTouches[0].clientY;
      if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5){stop();render(current+Math.sign(dx))}
      touch=null;
    },{passive:true});
    reduce.addEventListener('change',()=>{if(reduce.matches)stop()});
    document.addEventListener('visibilitychange',schedule);
    const monitor=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.22});
    monitor.observe(section);render(0,true);schedule();
  }
  function hero(){
    const legacy=main.querySelector('section.hero');
    if(legacy){
      carousel(legacy,[...legacy.querySelectorAll('.slide')],true);
      return;
    }
    const band=main.querySelector('section.band'),lead=band?.querySelector('.row');
    const section=band||make('section','sv-followup'),stage=make('div','sv-stage');
    section.classList.add('sv-showcase');
    if(lead){
      const copy=lead.firstElementChild;
      const image=lead.querySelector('.frame img');
      if(image&&(!image.alt||image.alt==='Svenson Sportfishing'||image.alt==='Ketchikan, Alaska')){
        const asset=image.src.split('/').pop().split('.')[0];
        const description={es:'Un pescador muestra un salmón al atardecer',de:'Ein Gast zeigt am Abend einen Lachs an Bord'}[lang]||
          Object.values(stories).find(story=>story[0]===asset)?.[6];
        if(description)image.alt=description;
      }
      if(!copy.querySelector('a,button'))copy.append(jumpLink(band));
      lead.classList.remove('max','row');lead.classList.add('sv-panel');copy.classList.add('sv-copy');
      lead.querySelector('.frame').classList.add('sv-still');
      stage.append(lead);
    }else{
      const profile=main.querySelector('.dr-profile');
      if(profile)profile.after(section);
      else if(main.querySelector(':scope>footer'))main.querySelector(':scope>footer').before(section);
      else main.append(section);
    }
    section.append(stage);
    const panels=choose(lead,band).map(item=>item===lead?lead:addPanel(stage,item));
    panels.forEach(companion);
    carousel(section,panels,false);
  }
  main.querySelectorAll('.actions').forEach(row=>{
    const links=row.querySelectorAll(':scope > a');
    if(links.length!==2||row.children.length!==2)return;
    const [primary,detail]=links;
    pair(row,detail,primary);
  });
  hero();
  // A charter card can go straight to the correct trip. Preserve the full
  // card's original hit area for details and place booking above that layer.
  main.querySelectorAll('.card .info > a.text-link').forEach(detail=>{
    if(!tripOptions[detail.pathname]?.[1]||detail.hash)return;
    const parent=detail.parentElement;
    detail.classList.replace('text-link','sv-story-link');
    parent.append(photoPair(detail,parent.querySelector('h2,h3')?.textContent||'Charter'));
  });
  main.querySelectorAll('.wf-frame').forEach(frame=>{
    const detail=frame.querySelector('a.wf-btn');
    if(!detail)return;
    const parent=detail.parentElement;
    detail.classList.replace('wf-btn','sv-story-link');
    const local={
      '/ketchikan/':['Creek Street','Local map','/directory/#harbor-map'],
      '/hiking-trails/':['Hiking trails','Trip checklist','/trip-planning/'],
      '/directory/tours/floatplane/':['Flightseeing','More tours','/directory/tours/'],
      '/directory/tours/wildlife/':['Wildlife tours','More tours','/directory/tours/'],
      '/things-to-do/historic-downtown/':['Downtown','Local map','/directory/#harbor-map']
    }[detail.pathname];
    if(local){
      const row=make('div','sv-photo-actions');
      detail.textContent=local[0];
      pair(row,detail,action(local[1],local[2]),true);
      parent.append(row);
    }else parent.append(photoPair(detail,frame.querySelector('h3').textContent));
  });
  const subjects={
    'salmon-action':['Salmon','Back at the marina','salmon'],'trip-captain':['Halibut','A catch worth lifting','halibut'],
    'salmon':['Salmon','On the stern','salmon'],'fishing-report':['Family trip','Together at the dock','group'],
    'crew-photo':['Rockfish','A flash of orange','guide'],'charter':['Group outing','The crew at Clover Pass','crew'],
    'boat-halibut':['Inside Passage','Between the islands','day'],'fishing-line':['Boat fishing','At the rail','fleet'],
    'license-guide':['Clover Pass','At the weigh station','shipping'],'guest-catch':['Salmon','Last light on the water','salmon'],
    'boat-gear':['Fishing gear','Fish on the line','fleet'],'combo-trip':['Mixed catch','Two kinds of fishing','combo']
  };
  main.querySelectorAll('.gallery .photo').forEach(open=>{
    const img=open.querySelector('img');
    if(!img)return;
    const [tag,title,topic]=subjects[img.src.split('/').pop().split('.')[0]]||['Guest gallery','On the water','fishing'];
    const story=stories[topic],caption=make('div','sv-caption'),figure=make('article','sv-catch-card');
    const heading=make(main.querySelector('.gallery').closest('section')?.querySelector('h2')?'h3':'h2','',title);
    open.before(figure);figure.append(open,caption);
    caption.append(make('span','sv-rubric',tag),heading,make('p','',img.alt),photoPair(action(story[4],story[5]),title));
  });
  const account=document.getElementById('guest-photo');
  if(account){
    const wrap=account.firstElementChild;
    wrap.append(make('p','','Choose a charter and see how your party fits on board.'),action('See the charters','/ketchikan-fishing-charters/'));
  }
  // Keep the preview summary and marina scene useful through planner redraws.
  function finishBooking(){
    const arrival=main.querySelector('.arrival-image');
    if(arrival&&!arrival.querySelector('a')){
      const caption=make('div','sv-arrival');
      caption.append(make('strong','','Clover Pass Marina'),make('p','','Check your meeting point and leave time to reach the dock.'),action('Get directions','/contact/'));
      arrival.append(caption);
      if(arrival.nextElementSibling?.textContent==='Meet the crew at Clover Pass Marina.')arrival.nextElementSibling.hidden=true;
    }
    const cover=main.querySelector('#summary .cover');
    if(cover&&!cover.querySelector('a')){
      const pic=cover.querySelector('img');
      const trip=({ 'salmon-trip':'salmon','catch-halibut':'halibut','combo-trip':'combo'})[pic.src.split('/').pop().split('.')[0]]||'fishing';
      const item=stories[trip];
      pic.alt=item[6];
      const more=action('Trip details',item[5]);more.classList.add('sv-summary-link');
      more.setAttribute('aria-label',item[4]+' (opens in a new tab)');
      cover.append(more);
    }
    main.querySelectorAll('.sv-arrival a,.sv-summary-link,.sv-followup a').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
  }
  if(document.getElementById('planner')){
    finishBooking();
    const watch=new MutationObserver(finishBooking);
    for(const block of main.querySelectorAll('#planner,#summary'))watch.observe(block,{childList:true,subtree:true});
  }
})();
