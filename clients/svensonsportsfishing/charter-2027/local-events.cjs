'use strict';
// Each span contains consecutive event dates only. For separate performances
// list the individual days so gaps between weekends never appear on the grid.
const council='https://www.ketchikanarts.org/events-performances/full-arts-calendar.html/event/2027/';
const sources=["01/08/1799460000/opening-returning-home-a-solo-exhibit-by-laurel-kvale/571337","01/16/the-monthly-grind/573438","01/22/jazz-cabaret-first-city-players/573443","02/16/sitka-music-festival-performance/573523","02/27/ketchikan-community-chorus-winter-performance/573539","05/07/1809741600/celebration-of-the-sea-art-walk/517068","05/08/ketchikan-theatre-ballet-performance/573571","05/07/ketchikan-theatre-ballet-performance/573570","05/15/the-monthly-grind/573442","06/04/1812160800/opening-artists-of-ketchikan-annual-invitational-exhibit/571499","06/19/andiamo-dance-company-performance/573580","08/06/1817604000/opening-blueberry-arts-festival-art-exhibit/571519","09/03/1820023200/opening-at-the-main-street-gallery/538102","10/01/1822438800/artober-art-walk-/579959","11/26/1827280800/winter-arts-faire/517062","12/03/1827885600/winter-art-walk/517067","03/27/youth-wearable-art-show-ketchikan-area-arts-and-humanities-council/573567","03/09/story-slam-theme-big-shoes-to-fill-/576571","04/13/story-slam-theme-better-you-than-me-/576572","07/09/1815192000/square-dance-/567141","07/30/madagascar-jr-presented-by-jr-artscool/573560"].map(key=>council+key);
const wearable='https://www.ketchikanarts.org/events/wearable-art-ketchikan/wearable-art-show/wearable-artists-info.html';
const festival='https://www.ketchikanarts.org/events/annual-blueberry-arts-festival.html';
const gallery='Main Street Gallery · 330 Main Street';
const assets=require('./shore-guides.json').photos;
const photos={
 town:['guest-trip','Ketchikan’s waterfront and cruise docks from above'],
 shops:['ketchikan-creek-street','Colorful shops on the Creek Street boardwalk'],
 port:['sv-ktn-port','Downtown Ketchikan seen from the ship’s rail'],
 creek:['sv-ktn-creek','Ketchikan Creek rushing over the rocks'],
 harbor:['sv-ktn-harbor','The Ketchikan harbor beneath snow-covered peaks'],
 plane:['sv-ktn-floatplane','A floatplane on the Ketchikan waterfront'],
 homes:['ketchikan-hillside-homes','Ketchikan homes along the wooded hillside'],
 jewelry:['ketchikan-local-jewelry','Inside a local Ketchikan jewelry shop'],
 valley:['sv-ktn-valley','The forested valley on Revillagigedo Island'],
 berry:['ketchikan-blueberry-festival','Pie contest at the Blueberry Arts Festival in Ketchikan'],
 sea:['boat-halibut','A boat passing between forested islands near Ketchikan']
};
// month, days, displayed date, program, hours in Alaska time, venue, visitor note, photo, source
const events=[
 [1,[8],'Jan 8','Returning Home','5–7 PM',gallery,'Laurel Shepard Kvale opens a solo exhibit exploring how a place can stay with you long after you leave.','homes',0],
 [1,[16],'Jan 16','The Monthly Grind','7–8:30 PM','Saxman Tribal House','Spend Saturday evening listening to live music in Saxman. Allow time for the trip south from downtown Ketchikan.','harbor',1],
 [1,[22,23],'Jan 22–23','Jazz & Cabaret','7:30–9 PM each night','Ted Ferry Civic Center','First City Players brings local singers to the stage after a week of coaching. Choose the Friday or Saturday performance.','town',2],
 [2,[4,5,6],'Feb 4–6','Wearable Art Show','Thu 7 PM · Fri 8 PM · Sat 2 & 8 PM','Ted Ferry Civic Center','Ketchikan artists turn unexpected materials into runway pieces. Saturday has the only matinee of the four shows.','plane',wearable],
 [2,[12],'Feb 12','The Secret Garden','5–7 PM',gallery,'Missed the runway? See the wearable pieces up close at the exhibit opening and meet artists and models.','shops',wearable],
 [2,[16],'Feb 16','Sitka Music Festival in Ketchikan','7–9 PM','Venue to be announced','The festival has a Tuesday concert on the Ketchikan calendar. Check the venue announcement before arranging a ride.','sea',3],
 [3,[9],'Mar 9','Story Slam · Big Shoes to Fill','7–8:30 PM','Alaska Legends Cider & Wine','Sign up at 7 PM to tell a story or come to listen. The first storyteller starts at 7:30 PM. Admission is $3.','port',17],
 [3,[27],'Mar 27','Youth Wearable Art Show','6–7:30 PM','Kayhi Auditorium','See what Ketchikan’s young designers have made for their own runway show at the high school auditorium.','homes',16],
 [4,[13],'Apr 13','Story Slam · Better You Than Me','7–8:30 PM','Alaska Legends Cider & Wine','Bring a story about a close call, or listen to other people’s tales. Signups open at 7 PM and the stories begin at 7:30 PM.','creek',18],
 [5,[7],'May 7','Celebration of the Sea Art Walk','5–8 PM','Downtown Ketchikan','Walk between galleries and shops as the waterfront celebrates the sea. Leave time for more than one stop along the way.','shops',5],
 [5,[7,8],'May 7–8','Ketchikan Theatre Ballet','7:30–8:30 PM each night','Kayhi Auditorium','Choose Saturday for the ballet if you want to spend all of Friday evening on the downtown art walk.','valley',7],
 [6,[4],'Jun 4','Artists of Ketchikan','5–7 PM',gallery,'See work by local artists at the opening reception for the annual invitational. The gallery is on Main Street downtown.','town',9],
 [6,[19],'Jun 19','Andiamo Dance Company','2–3:30 PM','Kayhi Auditorium','This Saturday matinee leaves the evening free. Check how long you have to get back to your berth after the performance.','plane',10],
 [7,[9],'Jul 9','Square dance on Creek Street','7–9 PM','Creek Street Cabaret','The Free Radicals play live while the caller teaches each dance. First-time dancers are welcome.','shops',19],
 [7,[9,10,16,17],'Jul 9–10 & 16–17','The Fish Pirate’s Daughter','Check curtain times with First City Players','Ketchikan · First City Players','The local cast gives Ketchikan history a comic twist. The producer lists two separate weekends for its 61st production.','harbor','https://firstcityplayers.org/fish-pirates-daughter'],
 [7,[30,31],'Jul 30–31','Madagascar, JR.','Fri 7:30–9 PM · Sat 2:30–4 PM','Kayhi Auditorium','Jr ArtsCool takes the stage for two performances. Choose an evening show on Friday or bring the family to the Saturday matinee.','homes',council+'07/31/madagascar-jr-presented-by-jr-artscool/573561'],
 [8,[6,7,8],'Aug 6–8','Blueberry Arts Festival','Daily program varies','Downtown Ketchikan','Browse artists’ booths, catch a live performance and look for the handmade boat race in the Sunday program.','berry',festival],
 [8,[6],'Aug 6','Blueberry art exhibit opening','5–7 PM',gallery,'Step inside the gallery on Friday evening to see festival entries by artists of all ages, across a range of materials.','town',11],
 [9,[3],'Sep 3','First Friday at Main Street Gallery','5–7 PM',gallery,'Head to 330 Main Street for the September opening. Admission to Main Street Gallery exhibits is free.','port',12],
 [10,[1],'Oct 1','ARTober Art Walk','4–8 PM','Downtown Ketchikan','Visit galleries on foot and meet local artists. With a 4 PM start, you can make a few stops before dinner.','shops',13],
 [11,[26,27,28],'Nov 26–28','Winter Arts Faire','Fri from 5 PM · Sun until 3:30 PM','Ted Ferry Civic Center','The Friday gala opens a weekend of local makers and music. Admission is free on Saturday and Sunday.','jewelry',14],
 [12,[3],'Dec 3','Winter Art Walk','5–8 PM','Downtown Ketchikan','Spend Friday evening visiting artists in downtown shops and galleries as the holiday season begins.','harbor',15]
];
const clean=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const pad=n=>String(n).padStart(2,'0');
const months=Array.from({length:12},(_,i)=>new Intl.DateTimeFormat('en-US',{month:'long',timeZone:'UTC'}).format(Date.UTC(2027,i,1)));
const image=(key,attr='loading="lazy"')=>`<img ${attr} decoding="async" src="/assets/field/${assets[photos[key][0]].slug}.webp" alt="${photos[key][1]}">`;
const icon=path=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
const cal=icon('M3 5h18v16H3ZM3 10h18M8 3v4M16 3v4M8 14h1M15 14h1M8 17h1');
const pin=icon('M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z');
const clock=icon('M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 3');
function mark(title){
 if(/Slam/.test(title))return icon('M4 4h16v13H9l-5 4ZM8 9h8M8 13h5');
 if(/Grind|Dance|Ballet|Jazz|Music|dance|Pirate|Madagascar/.test(title))return icon('M9 18V5l11-2v13M9 18a3.5 3 0 1 1 0-.01M20 16a3.5 3 0 1 1 0-.01M9 9l11-2');
 if(/Walk/.test(title))return icon('M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15M15 6v15');
 return icon('M3 4h18v16H3ZM7 14l4-4 3 3 2-2 2 3M7 8h.1');
}
const eventItems=[];
const cards=events.map(([month,days,label,title,time,place,note,picture,link],i)=>{
 const source=Number.isInteger(link)?sources[link]:link;
 const daysFull=days.map(d=>'2027-'+pad(month)+'-'+pad(d));
 if(!source?.includes('https://')||daysFull.some(d=>new Date(d).toISOString().slice(0,10)!==d))throw Error('Check date or source for '+title);
 const id='ktn-'+daysFull[0]+'-'+title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
 eventItems.push({'@type':'ListItem',position:i+1,name:title,url:'https://svenson.createlocalmarketing.com/events/#'+id});
 return `<article class="ke-card" id="${id}" data-days="${daysFull.join(' ')}"><div class="ke-picture">${image(picture)}<span>${cal}<time datetime="${daysFull[0]}">${clean(label)}, 2027</time></span></div>
 <div class="ke-info"><h3>${mark(title)}${clean(title)}</h3><div>${clock}${clean(time)}</div><div>${pin}${clean(place)}</div><p>${clean(note)}</p>
 <div class="ke-actions"><a href="#calendar-${daysFull[0]}" data-at="${daysFull[0]}" aria-label="See ${clean(title)} on the calendar">On calendar</a><a href="${source}" target="_blank" rel="noopener noreferrer" aria-label="Organizer details for ${clean(title)}">Event details</a></div></div></article>`;
}).join('');
const schema={'@context':'https://schema.org','@type':'ItemList','@id':'https://svenson.createlocalmarketing.com/events/#local-events',name:'2027 events in and around Ketchikan',numberOfItems:events.length,itemListElement:eventItems};
const calendar=`<section class="ke-events max" aria-labelledby="ke-heading">
 <div class="ke-control" id="calendar" hidden><h2 class="sv-fit-status">Ketchikan events calendar</h2><button type="button" id="ke-toggle" aria-controls="ke-month" aria-expanded="false">${cal}<span>Events calendar<small>Choose a day in 2027</small></span><b>Open calendar</b>${icon('M6 9l6 6 6-6')}</button>
 <div id="ke-month" hidden><div class="ke-picker"><div class="ke-nav"><button type="button" aria-label="Previous month" data-month-shift="-1">${icon('M15 6l-6 6 6 6')}</button><strong aria-live="polite"></strong><button type="button" aria-label="Next month" data-month-shift="1">${icon('M9 6l6 6-6 6')}</button></div>
 <div class="ke-days" role="group" aria-label="Days of the month"></div><p>Highlighted dates have events.</p></div>
 <div class="ke-agenda"><h3>Events this month</h3><div aria-live="polite"></div><a href="#local-events" id="ke-view">View listings</a></div></div></div>
 <div class="ke-head" id="local-events"><div><span class="kicker">2027 · Alaska time</span><h2 id="ke-heading">Local events</h2></div>
 <div class="ke-filters" hidden><label for="ke-filter">Month</label><select id="ke-filter"><option value="">All months</option>${months.map((month,i)=>`<option value="${pad(i+1)}">${month}</option>`).join('')}</select><button type="button" id="ke-reset">Show all</button></div></div>
 <p id="ke-status" role="status">${events.length} events. Check each organizer’s schedule before leaving the ship.</p>
 <div class="ke-grid">${cards}</div><button type="button" id="ke-more" hidden>More events</button>
 <p class="ke-sources">Selected dates from the <a href="https://www.ketchikanarts.org/events-performances/full-arts-calendar.html">Ketchikan Area Arts and Humanities Council</a> and <a href="https://firstcityplayers.org/fish-pirates-daughter">First City Players</a>. Check with the organizer for changes and ticket availability.</p>
 </section>`;
module.exports=(html,rel)=>{
 if(!rel.startsWith('events/'))return html;
 if(rel!=='events/index.html'){
   const date=rel.includes('blueberry-')?'2027-08-06':'';
   const label=date?'August 6–8, 2027 · View dates':'Open events calendar';
   return html.replace('</div><div class="frame">',`<a class="btn teal" href="/events/#calendar${date?'-'+date:''}">${label}</a></div><div class="frame">`);
 }
 const read='<section id="read" class="max section ed-shelf">';
 if(!html.includes(read))throw Error('Event guide shelf missing');
 return html.replace(read,calendar+read)
 .replace('href="#read" class="btn orange">Browse 3 articles','href="#calendar" class="btn orange">Open events calendar')
 .replace('Fit a local celebration into a day ashore. Check the organizer’s dates and the last ride back before making plans.', 'Find art walks, performances and festivals by date. All times are local to Ketchikan, including the start of each evening show.')
 .replace('<h2>Local events</h2><label>Show', '<h2>Event planning guides</h2><label>Show')
 .replaceAll('<span class="kicker">Local events</span>','<span class="kicker">Event guide</span>')
 .replace('<h3>Blueberry Arts Festival 2027</h3>','<h3>Blueberry Arts Festival</h3><time datetime="2027-08-06">August 6–8, 2027</time>')
 .replace(/<img src="\.\.\/assets\/ketchikan-creek-street.webp"[^>]*>(?=<\/div><div class="info"><span class="kicker">Event guide<\/span><h3>Blueberry)/,image('berry'))
 .replace(/<a href="(\.\.\/events\/([\w-]+)\/)" class="text-link">Read article[\s\S]*?<\/a>/g,(_,href,slug)=>{
   const [guide,extra,url]={
     'annual-calendar':['Calendar guide','View dates','#calendar'],
     'blueberry-arts-festival-2027':['Festival guide','August dates','#calendar-2027-08-06'],
     'organizer-guide':['Host guide','Contact us','/contact/']
   }[slug]||['Read article','View dates','#calendar'];
   return `<div class="sv-pair sv-compact"><a class="sv-choice" href="${href}">${guide}</a><a class="sv-choice" href="${url}">${extra}</a></div>`;
 })
 .replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(tag,json)=>{
   const data=JSON.parse(json);
   const page=data['@graph']?.find(x=>x['@type']==='CollectionPage');
   if(!page)return tag;
   if(page.mainEntity)page.hasPart=page.mainEntity;
   page.mainEntity={'@id':schema['@id']};
   return '<script type="application/ld+json">'+JSON.stringify(data)+'</script>';
 })
 .replace('</head>',`<link rel="stylesheet" href="/local-events.css?v=1"><script defer src="/local-events.js?v=1"></script><script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);
};
// Keep the carousel focused on dates and visitor decisions even when the list
// below uses many of the same local views.
module.exports.showcase=source=>source.replace('    let context=route;',`    if(route==='/events'&&first)return [first,
      ['field/ketchikan-blueberry-arts-festival-pie-contest','August 6–8, 2027','Blueberry Arts Festival','Pick a day for artist booths, music and the handmade boat race. The festival runs from Friday through Sunday.','Festival guide','/events/blueberry-arts-festival-2027/','Pie contest at Ketchikan’s Blueberry Arts Festival'],
      ['ketchikan-creek-street','May 7, 2027 · 5–8 PM','Celebration of the Sea','Plan a Friday evening at galleries and shops in downtown Ketchikan. Check the time of your last shuttle before setting out.','See May dates','#calendar-2027-05-07','The Creek Street boardwalk in downtown Ketchikan']
    ];
    let context=route;`);
