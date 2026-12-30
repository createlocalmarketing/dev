'use strict';
// Each paragraph belongs to one existing visitor question. Keep factual claims
// in the listing itself so opening times and vendor terms have a single source.
const notes = {
  'culture/galleries': 'If you remember a wall of prints but have forgotten the name, describe the piece to the staff at 5 Creek Street. A red boat in the foreground or a distinctive border can narrow the search. Ask permission before taking a reference photo inside the gallery.',
  'food/groceries': 'Pack a separate bag for the ride to Clover Pass. Set aside the food you want on the boat before the rest of the groceries disappear into a cabin fridge. A lunch you can open with one hand is handy when a rod starts bouncing halfway through a sandwich.',
  'shop/native-art': 'A signature can be difficult to read once a piece is framed. Ask the gallery to write the artist’s preferred spelling and the title on your receipt. For a gift, tuck the gallery’s notes in the package so the recipient can read the artist’s own account of the work.',
  'local-services/pharmacy': 'If another traveler is making the pickup, call the pharmacy together before that person leaves the dock. Ask what the counter needs from each of you. Have the driver confirm the return meeting spot so nobody is waiting at a different supermarket entrance.',
  'tours/guided-walking': 'A loop and an out-and-back trail can cover the same distance but give a tired walker different choices. Find out where a shorter walk could end and whether the return ride meets everyone at a single trailhead.',
  'transportation/ferry': 'Keep the Hollis sailing confirmation handy when arranging a ride from the airport crossing. Read the terminal name to the driver and mention any bicycles or fish boxes. A party traveling with a vehicle should check the space reserved for it on the island sailing.',
  'outdoors/wildlife-viewing': 'Binoculars help on an open shoreline. In dense woods, a pause beside a creek can be more rewarding than another mile of trail. Ask a guide which part of the route gives everyone a clear place to stop and listen.',
  'culture/performances': 'When you compare a carving visit with a longer cultural program, ask how the time is divided. A traveler who wants to hear the introduction in full should choose a start that leaves room for the ride to Saxman.',
  'outdoors/camping': 'Think about the first morning as well as the campsite. Someone planning a lakeside breakfast and a walk can leave the car parked longer. A party leaving for a fishing charter will want room to load a cooler and wet gear before departure.',
  'stay/hotels': 'One person can ride ahead with the bags if the hotel will hold them before check-in. Ask for the luggage desk location and agree on a place to meet the rest of the party after they come across on the ferry.',
  'food/bakeries': 'For a mixed order, have the sweet rolls packed apart from the savory items. Splitting breakfast into small bags at the counter makes it easier to pass out portions as people arrive at the marina.',
  'culture/historic-sites': 'Choose one detail to follow on your downtown stroll. Look at how the buildings meet the creek, then stand back on a bridge and trace the boardwalk along the bank. That change of viewpoint makes the waterfront layout easier to understand.',
  'food/restaurants': 'If the reservation includes visitors who spent the afternoon ashore, put the table under the name of someone already in town. That person can speak to the host if the fishing party’s ride is running behind.',
  'stay/campgrounds': 'Pack the tent and groundsheet where you can reach them first. Keep a dry change of clothes in a separate bag, especially when a late arrival means setting up in the rain.',
  'stay/cabins': 'Picture cooking the first breakfast. If the plan calls for coffee and oatmeal, check for a kettle, mugs and spoons. A cabin with a stove can still leave you looking for the pan you normally reach for at home.',
  'tours/wildlife': 'For photographers, the useful question is how long the group can spend in one place. A fixed viewing stop gives you time to study a stretch of river. A moving tour offers a wider range of scenery.',
  'culture': 'Let the questions from one stop shape the next. After seeing a carving up close, take a note about the tool marks or paint that caught your eye. A host can help explain the techniques used on the work they show you.',
  'shop/local-makers': 'A maker who sells several versions of a design may be able to tell you how the finish or color varies from piece to piece. Ask to see the exact item that will go in the box, particularly when ordering a pair.',
  'game-care/game-meat-processing': 'Decide who will collect each order if your party goes home on different flights. Before anyone leaves town, have the shop confirm how it identifies the separate packages and who can sign for each pickup.',
  'shop': 'If you’re sending something home, check the shipping quote before you pay for the item. A frame or oversized gift box can change the parcel dimensions considerably. Keep the store’s contact details with your tracking number.',
  'transportation/courier': 'Write the recipient’s local phone number beside the delivery address. For a station pickup, make sure the name on the shipment matches the person who will actually arrive at the counter.',
  'local-services': 'On a shared errand run, give each person one stop and pick a rendezvous point. Someone collecting laundry can text the driver when the dryers finish while another traveler gets lunch for the drive north.',
  'business/tongass-historical-museum': 'If a waterfront photograph catches your eye, note the year and where the photographer stood. On your walk back, try lining up the same hillside with the buildings along the water.',
  'food/seafood': 'A whole crab and a plate of picked meat can be hard to compare by weight. For a shared lunch, find out how many diners the kitchen expects each platter to serve.',
  'business/alaska-travelers': 'Give the host both the calendar date and the hour your flight or ferry arrives. A landing just after midnight can be easy to place on the wrong night when you’re comparing the itinerary with the reservation.',
  'game-care/fish-cut-pack-ship': 'Choose the number of portions you usually cook for one meal. Have the processor explain the available package sizes and whether dividing the order between two households changes the total.',
  'business/ward-lake-cabin': 'Plan one trip from the car for the things you need to open up and get settled. A second load can bring in the food and bedding once you have a dry place to put them.',
  'business/alaska-fish-house': 'If two people are curious about different preparations, ask which dishes lend themselves to sharing. A small taste of each can make it easier to decide what you’d like to cook with your own catch back home.',
  'stay/lodges': 'Ask the lodge to point out the route from your room to the float. If a member of your party needs a shorter walk, mention it when requesting a room and confirm where the boat will meet you.',
  'shop/gift-shops': 'Take a quick measurement of the flat space inside your bag. A print with a protective backing board can be several inches wider than the artwork itself, especially at the corners.',
  'stay/glamping': 'Decide how much of the evening you want to spend setting up. If arriving with just a suitcase matters most, price the bedding and equipment you would need to hire or bring along with each stay.',
  'food/bars': 'For friends heading back to a ship, choose a meeting point everyone can recognize from the street. Share a photo of the entrance with anyone coming from the opposite end of the waterfront.',
  'transportation/car-rentals': 'Count the seats you need with all the luggage aboard. A vehicle that fits four adults for a sightseeing drive may leave little room for their bags and a packed fish box on departure day.'
};
if (new Set(Object.values(notes)).size !== Object.keys(notes).length) throw Error('Repeated directory paragraph');
// For the charter FAQ and the combo video chapter, update the visible label
// and its existing JSON-LD string in one operation. Other keys apply only to
// prose specific to the listed route. Leave source names and legal names intact.
const revisions = {
  'ketchikan-fishing-charters': [
    ['Can we fish while our cruise ship is in port?', 'How much time in port do we need for a charter?'],
    ['How many people can fish together?', 'How does a group of seven split between boats?'],
    ['Do I need my own rods and tackle?', 'Which fishing supplies does the charter include?'],
    ['Seven guests travel on two private boats, four on one and three on the other.', 'For a party of seven, four guests take one private boat and three take the second.']
  ],
  'deals': [
    ['<h3>$100 off a stay of two nights or more</h3>', '<h3>Save $100 when you book at least two nights by phone</h3>'],
    ['<h3>Two tasting flights for the price of one</h3>', '<h3>Bring a coupon for a second five-pour tasting flight</h3>'],
    ['<h3>Match a lower room rate</h3>', '<h3>How to request a hotel price match</h3>'],
    ['<h3>Group fares for youth programs</h3>', '<h3>Ferry fares for nonprofit youth groups</h3>']
  ],
  'deals/restaurants': [
    ['Show the coupon on arrival. Buy a qualifying flight and the second flight of five 3 oz pours is free, up to the price of the first.', 'Present your coupon when you arrive. Buy an eligible flight and get five more 3 oz pours free, up to the price of your first flight.']
  ],
  'deals/lodging': [
    ['The 2027 Alaska TourSaver coupons require a purchased book or app with the matching coupon and unique number.', 'For a 2027 Alaska TourSaver stay, have the matching coupon and unique number ready in your purchased book or app.']
  ],
  'deals/fishing': [['Plan for the trip home','Shipping the catch after a halibut trip']],
  'travel-guides/transport-without-car': [
    ['Write down your exact pickup point and the time you need to be back.', 'Record the precise spot where your driver will meet you and the latest time you can return.']
  ],
  'travel-guides/rainy-day': [
    ['Start with the Tongass Historical Museum at 629 Dock Street.', 'For a dry start downtown, head to 629 Dock Street to visit the Tongass Historical Museum.']
  ],
  'hiking-trails/ward-lake': [
    ['See pages 56–57 of the February 2013 Forest Service trail guide for a route description.', 'The Forest Service describes the Ward Lake route on pages 56–57 of its February 2013 trail guide.']
  ],
  'events/annual-calendar': [
    ['The Ketchikan Area Arts and Humanities Council lists August 6–8 for the 2027 Blueberry Arts Festival.', 'The 2027 Blueberry Arts Festival runs August 6–8, according to the Ketchikan Area Arts and Humanities Council.']
  ],
  '': [
    ['Arrange your Alaska sport fishing license separately.', 'Plan separately for the Alaska sport fishing license.'],
    ['They’ll help you work out what fits after the ride to Clover Pass, boarding and the return to your ship.', 'The crew can work out how much fishing time remains once you allow for boarding and both rides to and from the marina.'],
    ['Choose your Ketchikan date and ship to see which fishing trips from Clover Pass Marina fit your time ashore.', 'Pick your ship and port date to compare fishing times with the hours you have ashore in Ketchikan.'],
    ['Allow at least six hours. We recommend eight to leave time to change grounds.', 'The two methods take six hours at a minimum. Eight gives the skipper more room to move.'],
    ['Six hours is the minimum. We recommend eight so you have time to change grounds.', 'Book six hours or more for this pairing. We suggest eight to allow for the run between spots.'],
    ['If you want time for both methods, allow at least six hours. The crew recommends eight.', 'Combining both fisheries takes at least six hours, and our crew prefers eight.'],
    ['Prefer to talk it through?', 'Want help choosing your first charter?']
  ],
  'all-day-fishing-charters': [
    ['Six hours is the shortest combo.', 'A combined trip starts at six hours.']
  ],
  'salmon-halibut-combo-charter': [
    ['Why we recommend eight', 'What two extra hours give the crew']
  ],
  'directory/local-services/laundry': [
    ['Plan for both a wash and a dry cycle on Tongass Avenue before your next day on the water.', 'Leave enough time on Tongass Avenue to dry your clothes after the wash before heading out on the water again.']
  ],
  'directory/culture/galleries': [
    ['Look for Alaska Eagle Arts at 5 Creek Street and ask about the artists behind the work.', 'At 5 Creek Street, the staff at Alaska Eagle Arts can tell you about the artists whose work catches your eye.']
  ],
  'things-to-do/historic-downtown': [
    ['For local collections, check the Tongass Historical Museum on Dock Street.', 'On Dock Street, step into the Tongass Historical Museum to explore local collections.']
  ],
  'contact': [
    ['include the ship’s name and the time you need to be back aboard.', 'include your ship’s name and all-aboard time.']
  ],
  'gilligan-salmon-tour': [
    ['Count everyone coming aboard.', 'Include every guest in the headcount.']
  ],
  'ketchikan': [
    ['<h2>A day in Ketchikan</h2>','<h2>What to do after Creek Street</h2>'],
    ['<h3>Where to eat & stay</h3>','<h3>Lunch stops along your walk</h3>'],
    ['<h3>Make time for town</h3>','<h3>Walks from the cruise berths</h3>'],
    ['<h3>Notes from Clover Pass</h3>','<h3>How anglers plan a port call</h3>']
  ]
};
module.exports = function improvePage(html, key) {
  for(const [before,after] of revisions[key] || [])html=html.replaceAll(before,()=>after);
  const tip = key.startsWith('directory/') && notes[key.slice('directory/'.length)];
  if (tip && !html.includes(tip)) {
    const before = html;
    html = html.replace(/(<div class="kp-tip(?: kp-local-question)?">\s*<h2\b[^>]*>[\s\S]*?<\/h2>\s*<p>[\s\S]*?<\/p>)/, '$1<p>'+tip+'</p>');
    if (html===before) throw Error('Missing local question for '+key);
  }
  if (key==='blog/king-salmon-stamp') {
    html=html.replace('between a morning salmon charter and an afternoon in town','between a <a href="/ketchikan-salmon-fishing/">morning salmon charter</a> and an afternoon in town');
  }
  if (key==='blog/last-port-fishing') {
    html=html.replace('Leave the fishing group’s pickup instructions with','Leave the <a href="/cruise-ship-fishing/">cruise fishing pickup instructions</a> with');
  }
  // The phone header hides all closed navs. Exempt only the in-article guide switcher.
  if (html.includes('class="coast-languages"') && !html.includes('id="guide-switcher-layout"')) {
    html=html.replace('</head>','<style id="guide-switcher-layout">body main nav.coast-languages{display:flex;flex-wrap:wrap;gap:10px 22px}body main nav.coast-languages a{display:inline-flex;align-items:center;min-height:44px}</style></head>');
  }
  // site.js replaces the initial viewer dimensions with each selected shot's
  // real width and height before calling showModal(). No placeholder image.
  html=html.replace(/(<dialog\b[^>]*\bid="viewer"[^>]*>[\s\S]*?<figure>)<img alt="">/,'$1<img alt="" width="1200" height="800">');
  if(key.startsWith('directory/business/')){
    // Keep the original link and its source-specific check date together.
    html=html.replace(/(<a class="kp-source"[^>]*>)([^<]*?checked )Dec 29, 2026(?=<)/g,
      '$1<span>$2<time datetime="2026-12-29">Dec 29, 2026</time></span>');
    if(html.includes('<aside><figure class="coast-photo"')&&!html.includes('id="profile-photo-position"')){
      // Move the existing, captioned figure at the same breakpoint as directory-ui.css.
      // Run as soon as the profile is parsed. Desktop and no-script users retain the aside.
      const placement=[
        '<script id="profile-photo-position">(()=>{',
        'const root=document.currentScript.closest(".dr-profile");',
        'if(!root)return;',
        'const side=root.querySelector(":scope > aside"),intro=root.querySelector(":scope > article > p");',
        'const photo=side?.querySelector(":scope > figure.coast-photo");',
        'if(!photo||!intro)return;',
        'const phone=matchMedia("(max-width:780px)");',
        'function place(){if(phone.matches)intro.after(photo);else if(photo.parentElement!==side)side.prepend(photo)}',
        'place();phone.addEventListener("change",place);',
        '})();</script>'
      ].join('');
      html=html.replace(/(<aside><figure class="coast-photo"[\s\S]*?<\/aside>)/,(_,aside)=>aside+placement)
        .replace('</head>','<style>main .dr-profile>article>.coast-photo{margin:18px auto}</style></head>');
    }
  }
  return html;
};

