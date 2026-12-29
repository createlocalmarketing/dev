'use strict';
// Server-render the ten offer guides. Keep published benefit terms, expiry dates,
// source URLs and the draft form in the original offers data.
const { photos } = require('./shore-guides.json');
const esc = value => String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const imageUrl = id => '/assets/field/' + photos[id].slug + '.webp';
const categories = {
  '':'All deals', fishing:'Fishing', lodging:'Lodging', restaurants:'Restaurants & drinks',
  transportation:'Transportation', tours:'Tours', shopping:'Shopping'
};
const guides = {
  'how-to-use':'How to use a deal', terms:'Offer terms', businesses:'For local businesses',
  'submit-offer':'Draft an offer', directory:'Ketchikan directory'
};
const icons = {
  '':'M2 12 12 2h9v9L11 21ZM16 7h.5',
  fishing:'M5 12Q12 2 22 12 12 22 5 12ZM5 12 1 8v8ZM15 8q-3 4 0 8M17 11h.2',
  lodging:'M3 19v-15m0 10h18v5M3 9h5a2 2 0 0 1 2 2v3M10 8h8a3 3 0 0 1 3 3v3M3 17h18',
  restaurants:'M3 3v6q0 2 2 2h3q2 0 2-2V3M6.5 3v18M20 21V3q-6 3-5 11h5',
  transportation:'M4 17V5Q4 3 12 3t8 2v12H4ZM4 11h16M7 14h1m8 0h1M6 17v3m12-3v3',
  tours:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM7.5 16.5l3-6 6-3-3 6Z',
  shopping:'M4 7h16l1 14H3ZM8 10V6a4 4 0 1 1 8 0v4',
  'how-to-use':'M8 3h8v4H8ZM8 5H5v16h14V5h-3M8 13l3 3 5-5',
  terms:'M5 3h9l5 5v13H5ZM14 3v5h5M9 12h6m-6 4h6',
  businesses:'M5 3h14l3 6H2ZM4 12v9h16v-9M9 21v-6h6v6M2 9q2 6 5 0 2 6 5 0 2 6 5 0 3 6 5 0',
  'submit-offer':'M14 6l4 4M4 16 17 3l4 4L8 20l-5 1ZM14 21h7',
  directory:'M12 22Q4 14 4 10a8 8 0 0 1 16 0q0 4-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0'
};
const icon = key => '<svg class="sv-story-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="'+icons[key]+'"/></svg>';
const all = ['All deals','/deals/'];
const terms = ['Offer terms','/deals/terms/'];
const how = ['How to redeem','/deals/how-to-use/'];
const draft = ['Draft an offer','/deals/submit-offer/'];
const special = ['Preview $250 off','/book.html?offer=halibut250&anglers=2'];
const listing = (label,id) => [label,'/directory/business/'+id+'/'];
const directory = (label,path) => [label,'/directory/'+path+'/'];
const pages = {
  fishing:{
    slides:[
      ['catch-halibut','Clover Pass Marina · Preview','Ketchikan fishing deals','See how a private halibut charter is priced for your group. Then compare the cost of getting your catch packed and shipped home.',['Compare rates','/rates/'],['See the special','#charter-offers']],
      ['boat-crew','Private boats','Bringing seven anglers?','Compare the price of a boat for four with the price of a second boat for three. The group discount comes off the combined charter once.',['Meet the crew','/captains/'],['Price seven anglers','/book.html?offer=halibut250&anglers=7']],
      ['combo-trip','Back at the dock','Plan for the trip home','Ask when the processor can take your catch and how long freezing will take. Give them your flight time before deciding how to ship it.',['Packing guide','/fish-processing-and-shipping/'],['Compare processors','#compare']]
    ],
    heading:'Where to take your catch', intro:'Call ahead for a quote. The charter estimate leaves processing, storage and shipping to you.',
    cards:[
      ['license-guide','Cutting and packing','Alaska Fishing Company','Ask whether the processor accepts catch from your boat and how fillet size, packaging and box weight affect the quote.',directory('More processors','game-care/fish-cut-pack-ship'),listing('Company details','alaska-fishing-company-processing-shipping')],
      ['trip-gear','Freezing and pickup','Ketchikan Fishing Company','Give the processor your return time and departure date. Compare collecting a frozen box in town with shipping it to your home.',directory('Freezer options','game-care/fish-freezing-storage'),listing('Company details','ketchikan-fishing-company-processing')]
    ]
  },
  lodging:{
    slides:[
      ['ketchikan-creek-street','Room rates · Ketchikan','Ketchikan lodging deals','Compare a direct rate match with a two-night coupon at The Landing Hotel. Check the same room, dates and cancellation terms for each quote.',['Coupon guide','/deals/how-to-use/'],['Compare offers','#local-offers']],
      ['sv-ktn-creek','Staying downtown','A room near Creek Street','Weigh the convenience of a walk into town against the cost of an early ride to Clover Pass Marina. Ask your inn about pickup before you book.',directory('Browse inns','stay/inns'),listing('Inn at Creek Street','inn-at-creek-street')],
      ['sv-ktn-harbor','The morning of your trip','Make the early boat','Check the earliest checkout, where you can leave luggage and whether a ride runs in time for your charter.',['Marina details','/contact/'],directory('Find a shuttle','transportation/shuttles')]
    ],
    offers:['Compare two ways to book at The Landing Hotel',['sv-ktn-port','sv-ktn-floatplane']],
    heading:'Compare other places to stay', intro:'These are nearby lodging options. Ask each property for its current price and availability.',
    cards:[
      ['ketchikan-historical-museum','Downtown walks','Inn at Creek Street','Ask which building your room is in and how to walk to the Tongass Historical Museum or the Creek Street boardwalk.',directory('Downtown stays','stay/cruise-area'),listing('View the inn','inn-at-creek-street')],
      ['guest-trip','Above the waterfront','Cape Fox Lodge','Check the route from the lodge to your pickup point and whether breakfast fits before a morning departure.',directory('More lodges','stay/lodges'),listing('View the lodge','cape-fox-lodge')]
    ]
  },
  restaurants:{
    slides:[
      ['ketchikan-alaska-fish-house','Dining after a charter','Ketchikan restaurant & drink deals','Check the terms of a brewery tasting offer, then choose a spot for dinner near the docks. Call ahead if your group is coming straight from the boat.',directory('Where to eat','food'),['See the coupon','#local-offers']],
      ['sv-ktn-port','Cruise stop','Dinner before all-aboard','Check when the kitchen takes its last order and how long it takes to get back to your berth. Leave room for a line at the door.',['Cruise planning','/cruise-ship-fishing/'],directory('Near the pier','food/cruise-port')],
      ['ketchikan-blueberry-festival','Eating in town','Make a day of it','Look up what is happening in town on your visit. A busy festival day is a good reason to check seating for a group before walking over.',directory('Quick bites','food/food-trucks'),['Explore events','/events/']]
    ],
    offers:['A tasting flight for two at Baleen Brewing Co.',['sv-ktn-harbor']],
    heading:'Dinner near the docks', intro:'These restaurant listings are separate from the brewery coupon. Check current menus and kitchen hours directly.',
    cards:[
      ['guest-trip','Salmon Landing','Alaska Fish House','Coming off the water with a group? Ask about seating and the seafood on the menu before heading to Salmon Landing.',directory('More seafood','food/seafood'),listing('Find Fish House','alaska-fish-house')],
      ['ketchikan-creek-street','Front Street','Annabelle’s Keg & Chowder House','Check the chowder and seafood options, then allow time for the walk back to the waterfront before boarding.',directory('More restaurants','food/restaurants'),listing('Find Annabelle’s','annabelles-keg-chowder-house')]
    ]
  },
  transportation:{
    slides:[
      ['sv-ktn-port','Ketchikan to Hollis','Ketchikan transportation deals','Check which Inter-Island Ferry Authority passenger fare fits your trip to Hollis. Ask separately about a vehicle or a box of fish.',directory('Ferry directory','transportation/ferry'),['Compare fares','#local-offers']],
      ['ketchikan-downtown-shuttle','Around town','Connect your rides','Share your arrival time, luggage count and marina check-in with a driver. Confirm where to meet for the return ride.',['Marina contact','/contact/'],directory('Find a shuttle','transportation/shuttles')],
      ['sv-ktn-floatplane','Flying into Ketchikan','Pick up a rental car','Find out which side of the airport ferry your rental counter is on. Compare the pickup and return windows against your flights.',directory('Airport ferry','transportation/airport-ferry'),['Compare rentals','#compare']]
    ],
    offers:['Inter-Island Ferry passenger programs',['sv-ktn-binoculars','guest-trip']],
    heading:'Renting a car in Ketchikan', intro:'Compare the full rental cost with two transfers to Clover Pass. Contact these counters for current rates.',
    cards:[
      ['ketchikan-creek-street','Tongass Avenue','Alaska Car Rental','Ask how to get to the counter and whether you can return the keys after your charter if the office has closed.',directory('Local taxis','transportation/taxis'),listing('Rental details','alaska-car-rental-ketchikan')],
      ['sv-ktn-harbor','Airport terminal','Budget Car Rental','Check pickup hours for your flight and leave time to return the car before checking a box of fish.',directory('Other rentals','transportation/car-rentals'),listing('Airport counter','budget-car-rental-ketchikan-airport')]
    ]
  },
  tours:{
    slides:[
      ['sv-ktn-floatplane','Ketchikan excursions','Ketchikan tour deals','Compare what a flight or a paddle includes before you ask for a group rate. There are no confirmed tour discounts here today.',directory('All tours','tours'),['Compare operators','#compare']],
      ['sv-ktn-eagle','Watching wildlife','Leave time to look','Ask how long you will be on the water and whether the operator lends binoculars. Choose a route you would enjoy even on a quiet wildlife day.',directory('Boat tours','tours/boat'),directory('Wildlife tours','tours/wildlife')],
      ['ketchikan-tongass-trail','On foot','A walk between outings','If your schedule has a gap, compare a guided walk with a trail you can reach and return from comfortably. Check the route before you set off.',directory('Guided walks','tours/guided-walking'),['Hiking guide','/hiking-trails/']]
    ],
    heading:'Compare a paddle with a flight', intro:'Ask for a quote that includes gear and transportation. For a cruise stop, share your all-aboard time before reserving.',
    cards:[
      ['boat-halibut','On the water','Ketchikan Kayak Company','Ask how much time is spent paddling and whether the price includes outerwear, instruction and a ride to the launch.',directory('Kayak trips','tours/kayak'),listing('Kayak operator','ketchikan-kayak-company')],
      ['sv-ktn-valley','Flightseeing','Family Air Tours','Compare time in the air with total time away from the dock. Ask what happens to the fare if the weather changes.',directory('More flights','tours/floatplane'),listing('Flight details','family-air-tours')],
      ['guest-trip','Cruise connection','Island Wings Air Service','Give the operator your ship and berth. Confirm the meeting point and planned return before choosing your departure.',directory('Cruise tours','tours/cruise-excursions'),listing('Contact Island Wings','island-wings-air-service')]
    ]
  },
  shopping:{
    slides:[
      ['ketchikan-local-jewelry','Gifts and keepsakes','Ketchikan shopping deals','Find a gallery on Creek Street, compare local gifts or browse fishing shirts. There are no confirmed shopping discounts here today.',directory('Shop directory','shop'),['Explore local shops','#compare']],
      ['ketchikan-creek-street','A walk through town','Along the boardwalk','Ask shops which pieces were made locally and whether they can pack fragile purchases for your trip home.',directory('Gift shops','shop/gift-shops'),directory('Local makers','shop/local-makers')],
      ['salmon-trip','Sven’s Locker','Bring home a fishing shirt','Browse salmon designs and other fishing apparel. Check the size guide and delivery options before you order.',directory('Outdoor shops','shop/sporting-goods'),['Sven’s Locker','/shop/']]
    ],
    heading:'Two stops on Creek Street', intro:'Ask the shop for a shipping estimate and a delivery date before comparing the price with carrying a purchase home.',
    cards:[
      ['sv-ktn-creek','Local gifts','Fish Creek Company','Start with the shop listing to plan a stop for gifts. Ask what is in stock and whether the shop can ship several items together.',directory('Browse gifts','shop/gift-shops'),listing('Shop details','fish-creek-company')],
      ['sv-ktn-eagle','Alaska Native art','Alaska Eagle Arts','Ask about the artist and the materials behind a piece. Check packing options if you plan to carry it aboard.',directory('More galleries','culture/galleries'),listing('Gallery details','alaska-eagle-arts')]
    ]
  },
  'how-to-use':{
    slides:[
      ['sv-ktn-binoculars','Visitor guide','How to use a Ketchikan deal','Check the dates, find out what to bring and compare the final price with a direct quote. Some coupons must be mentioned on the first call.',all,['See the steps','#compare']],
      ['sv-ktn-floatplane','Before you reserve','Compare the same stay','Use the same room type, dates and guest count for both quotes. Include taxes, cancellation fees and the price of any coupon book.',terms,['Lodging deals','/deals/lodging/']],
      ['sv-ktn-port','Before you sail','Check your eligibility','Some ferry programs require approval before you buy. Confirm which passengers qualify and get a separate quote for your vehicle.',directory('Ferry contacts','transportation/ferry'),['Fare programs','/deals/transportation/']]
    ],
    heading:'From first call to confirmation',intro:'Use this checklist before buying directly from a local provider.',
    cards:[
      ['guest-trip','Step 1 · Dates','Match your travel window','Check the expiry date, excluded dates and minimum stay. Ask whether the offer applies on the day you reserve or on the day you visit.',terms,['Compare deals','/deals/']],
      ['ketchikan-creek-street','Step 2 · Proof','Bring the right coupon','For TourSaver, check your edition and unique number. Leave a printed coupon attached or have the app ready. Ask the provider when to show it.',['Offer rules','/deals/terms/'],['Dining example','/deals/restaurants/']],
      ['sv-ktn-harbor','Step 3 · Receipt','Keep the final quote','Look for the discount before paying. Save the confirmation and the business phone number in case your ship is late or plans change.',['Cruise guide','/cruise-ship-fishing/'],['Find a business','/directory/']]
    ]
  },
  terms:{
    slides:[
      ['sv-ktn-harbor','Ketchikan · Offer guide','Local offer terms','The provider sets the dates, eligibility and final price for each deal. Check the source before paying or changing a reservation.',how,['Read the terms','#compare']],
      ['ketchikan-local-jewelry','Business listings','Check who honors the deal','A directory listing alone does not guarantee a discount or a partnership. Ask the business which offer it accepts and where to redeem it.',['Listing policy','/listing-policy/'],['Business directory','/directory/']],
      ['trip-gear','Charter pricing','Read the estimate','A private group special depends on your trip length and party size. Licenses, stamps and fish processing are priced separately.',['License guide','/license-guide/'],['Charter examples','/deals/fishing/']]
    ],
    heading:'Which terms apply?',intro:'A booking preview, a direct fare and a paid coupon each work differently.',
    cards:[
      ['guest-trip','Direct programs','Ask before buying','Confirm any age or group rules, the travel dates and approval steps with the provider. Ask who handles changes and missed departures.',directory('Ferry contacts','transportation/ferry'),['Fare examples','/deals/transportation/']],
      ['ketchikan-creek-street','TourSaver','Check the edition','Check whether the exact coupon is included before buying the book or app. Compare its cost with your savings and ask whether other discounts can be combined.',how,['Lodging examples','/deals/lodging/']],
      ['boat-salmon','Svenson estimates','Confirm with the crew','The planner previews a price only. It does not hold a boat, take payment or redeem a coupon. Contact the crew for a current quote.',['Charter policies','/policies/'],['Contact Svenson','/contact/']]
    ]
  },
  businesses:{
    slides:[
      ['ketchikan-creek-street','Ketchikan business owners','Share a Ketchikan offer','Help guests fit your special into a port call or an overnight stay. Write down the benefit, the dates and the exact steps a customer needs to take.',['See the checklist','#compare'],draft],
      ['guest-trip','Cruise arrivals','Can visitors make it back?','Give cruise guests a time to arrive, a meeting point and an estimate of how long the visit takes. Include any cutoff for a same-day reservation.',['Visitor guide','/cruise-ship-fishing/'],['View local deals','/deals/']],
      ['ketchikan-alaska-fish-house','Before you share','Test it at the counter','Have a teammate read the offer as a customer would. Make sure staff can identify an eligible guest and explain the discount in one sentence.',terms,draft]
    ],
    heading:'A checklist for local businesses',intro:'Prepare one public offer at a time. Keep personal contact details and customer information out of the draft.',
    cards:[
      ['ketchikan-local-jewelry','Step 1 · Value','Explain the savings','Include the usual price and the benefit, start and end dates, minimum purchase and whether a paid pass or advance booking is required.',how,['See a coupon','/deals/restaurants/']],
      ['ketchikan-downtown-shuttle','Step 2 · Source','Make it easy to verify','Link directly to the terms on your business website. Explain how to redeem the offer, which dates are excluded and who can answer questions.',terms,['Listing policy','/listing-policy/']],
      ['sv-ktn-port','Step 3 · Review','Keep a copy for staff','Preview the dates and exclusions, then download a text copy to share with your team. The draft tool does not send or publish anything.',all,draft]
    ]
  },
  'submit-offer':{
    slides:[
      ['ketchikan-creek-street','Ketchikan businesses · Preview','Draft a local offer','Write the terms for a Ketchikan special and download a text copy for your team. The draft stays in your browser until you download it.',['Writing guide','/deals/businesses/'],['Start a draft','#draft']],
      ['ketchikan-local-jewelry','Redemption details','What should a guest show?','Specify whether staff should look for a coupon, check a reservation or apply the offer at the register. Include the last day to use it.',how,['Enter terms','#draft']],
      ['sv-ktn-port','Before downloading','Verify the public link','Use the page that shows your full offer and dates. Open it as a visitor and check that the terms match the copy you give to staff.',terms,['Preview your offer','#draft']]
    ]
  }
};

function pair([label,url],[primary,href],compact=false){
  const external = href.startsWith('https://') ? ' rel="noopener noreferrer nofollow" target="_blank"' : '';
  return '<div class="sv-pair'+(compact?' sv-compact':'')+'"><a class="sv-choice" href="'+esc(url)+'">'+esc(label)+'</a><a class="sv-choice" href="'+esc(href)+'"'+external+'>'+esc(primary)+'</a></div>';
}
function image(id,lead=false){
  const photo=photos[id];
  return '<img src="'+imageUrl(id)+'" alt="'+esc(photo.alt)+'" width="'+photo.width+'" height="'+photo.height+'" decoding="async" '+(lead?'fetchpriority="high"':'loading="lazy"')+'>';
}
function rubric(key,text){
  return '<span class="sv-rubric kicker">'+icon(key)+esc(text)+'</span>';
}
function banner(key,page){
  const slides=page.slides.map(([id,tag,title,body,left,right],index)=>{
    const heading=index?'h2':'h1';
    return '<div class="sv-panel'+(index?' sv-inactive" aria-hidden="true" inert':'"')+'><div class="sv-copy">'+rubric(key,tag)+'<'+heading+'>'+esc(title)+'</'+heading+'><p>'+esc(body)+'</p>'+pair(left,right)+'</div><div class="sv-still">'+image(id,index===0)+'</div></div>';
  });
  return '<section class="band sv-showcase dp-showcase" aria-label="'+esc(page.slides[0][2])+'"><div class="sv-stage">'+slides.join('')+'</div></section>';
}
function links(key,help=false){
  const choices = Object.entries(help?guides:categories).filter(([id])=>!help||id!==key);
  return '<nav class="max dp-nav'+(help?' dp-help':'')+'" aria-label="'+(help?'Offer help':'Deal categories')+'">'+choices.map(([id,title])=>{
    const url=id==='directory'?'/directory/':'/deals/'+(id?id+'/':'');
    return '<a href="'+url+'"'+(id===key?' aria-current="page"':'')+'>'+icon(id)+esc(title)+'</a>';
  }).join('')+'</nav>';
}
function card(key,[id,tag,title,body,left,right],note='',attrs=''){
  return '<article class="dp-card"'+attrs+'><div class="dp-picture">'+image(id)+'</div><div class="dp-body">'+rubric(key,tag)+'<h3>'+esc(title)+'</h3><p>'+esc(body)+'</p>'+(note?'<small>'+esc(note)+'</small>':'')+pair(left,right,true)+'</div></article>';
}
function offerCards(html,key,page){
  if(key==='fishing'){
    return '<section id="charter-offers" class="dp-section max"><div class="dp-feature"><div class="dp-picture">'+image('boat-halibut')+'</div><div class="dp-body">'+rubric('fishing','Illustrative offer · Booking preview')+
      '<h2>$250 off a full day of halibut fishing</h2><p>Choose one 8-hour private halibut trip for 2–24 anglers. The $250 comes off the entire booking once, even if your group needs several boats.</p><p>Groups of 2–14 can request a free shuttle, subject to availability. Larger groups arrange their own ride.</p><small>Preview only. No boat is reserved or payment taken. Contact Svenson to confirm pricing.</small>'+
      pair(['Halibut trips','/ketchikan-halibut-fishing/'],special)+'</div></div></section>';
  }
  if(!page.offers)return '';
  const [heading,pictures]=page.offers;
  const benefits=[...html.matchAll(/<article class="sv-benefit"([^>]*)>([\s\S]*?)<\/article>/g)];
  if(benefits.length!==pictures.length)throw Error('Check source offer count for '+key);
  const entries=benefits.map(([,attrs,markup],i)=>{
    const value=tag=>markup.match(new RegExp('<'+tag+'>(.*?)</'+tag+'>'))[1].replace(/&amp;/g,'&');
    const links=[...markup.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)/g)].map(([,url,label])=>[label,url]);
    const badge=attrs.includes('data-kind="coupon"')?'2027 TourSaver':'Direct';
    return card('',[pictures[i],badge+' · '+value('strong'),value('h3'),value('p'),links[1],links[0]],value('small'),attrs);
  });
  const note=key==='transportation'?'Ask ferry reservations to confirm your sailing and passenger eligibility before purchasing tickets.':'The 2027 Alaska TourSaver coupons require a purchased book or app with the matching coupon and unique number. This page cannot be redeemed.';
  return '<section id="local-offers" class="max dp-section">'+rubric(key,'Ketchikan · '+categories[key])+'<h2>'+esc(heading)+'</h2><p>'+esc(note)+'</p><p class="sv-status" aria-live="polite"></p><div class="dp-grid dp-offers">'+entries.join('')+'</div><p class="dp-source">Source pages checked December 28, 2026. Each business sets its own terms. Photos show the Ketchikan area.</p></section>';
}
function guide(html,key,page){
  if(key==='submit-offer'){
    const form=html.match(/<section class="sv-block max" id="draft">[\s\S]*?<\/section>/)?.[0];
    if(!form)throw Error('Check offer draft form');
    return form.replace('<span class="kicker">Preview only</span>',rubric(key,'Preview only'));
  }
  return '<section id="compare" class="max dp-section">'+rubric(key,categories[key]?'Ketchikan directory':'Offer guide')+'<h2>'+esc(page.heading)+'</h2><p>'+esc(page.intro)+'</p><div class="dp-grid">'+page.cards.map(row=>card(key,row)).join('')+'</div></section>';
}
function metadata(html,page){
  const [id,,title,description]=page.slides[0], photo=photos[id];
  const base=html.match(/<link rel="canonical" href="([^"]+)"/)[1];
  const url=new URL(imageUrl(id),base).href;
  const meta={description,'og:title':title,'og:description':description,'og:image':url,'og:image:width':photo.width,'og:image:height':photo.height,'og:image:alt':photo.alt};
  return html.replace(/<title>[^<]+<\/title>/,'<title>'+esc(title)+' | Svenson Sportfishing</title>')
    .replace(/(<meta (?:name|property)="([^"]+)" content=")[^"]*"/g,(tag,start,name)=>Object.hasOwn(meta,name)?start+esc(meta[name])+'"':tag)
    .replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(tag,body)=>{
      const data=JSON.parse(body), web=data['@graph']?.find(item=>item['@type']==='WebPage');
      if(!web)return tag;
      Object.assign(web,{name:title,description,primaryImageOfPage:{'@type':'ImageObject',url,width:photo.width,height:photo.height,caption:photo.alt}});
      if(page.cards)web.mainEntity={'@type':'ItemList',name:page.heading,itemListElement:page.cards.map((row,i)=>({
        '@type':'ListItem',position:i+1,name:row[2],url:new URL(row[5][1],base).href
      }))};
      return '<script type="application/ld+json">'+JSON.stringify(data)+'</script>';
    });
}
module.exports=function dealsPage(html,rel){
  const key=/^deals\/([a-z-]+)\/index\.html$/.exec(rel)?.[1];
  if(!Object.hasOwn(pages,key)||html.includes('dp-showcase'))return html;
  const page=pages[key];
  const oldBody=/<section class="band">[\s\S]*?<\/main>/;
  if(!oldBody.test(html))throw Error('Check deal page template for '+key);
  const content=banner(key,page)+links(key)+offerCards(html,key,page)+guide(html,key,page)+links(key,true);
  return metadata(html.replace(oldBody,()=>content+'</main>'),page)
    .replace('</head>','<link rel="stylesheet" href="/deals-pages.css?v=1"></head>');
};
// Bind the same controls, swipe, motion preferences and keyboard handling used
// by ordinary hero slides to the page-specific, server-rendered panels.
module.exports.showcase=function applyToShowcase(source){
  const start="main.querySelector('.sv-showcase'))return;", hero='  function hero(){';
  if(!source.includes(start)||!source.includes(hero))throw Error('Check showcase carousel adapter');
  return source.replace(start,"main.querySelector('.sv-showcase:not(.dp-showcase)'))return;")
    .replace(hero,hero+"\n    const ready=main.querySelector('.dp-showcase');\n    if(ready){carousel(ready,[...ready.querySelectorAll('.sv-panel')],false);return;}");
};
