'use strict';

// Each comparison uses the question a guest is likely to have on this page.
// The four trip choices and four shortcut destinations retain their original
// links, prices, availability controls and deep links into the booking preview.
const packages={
  'cruise-ship-fishing':{
    start:'Select your ship and port date, then preview the fishing times that fit your call.',
    heading:'How long can we fish in port?',
    time:'Start with your all-aboard time. Set aside both transfers and time to board the fishing boat before choosing a trip.',
    choices:[
      'Have three hours left after the rides? Gilligan’s tour spends them trolling for salmon. Use express checkout to review the short trip.',
      'With four or more hours on the boat, the captain has time to work another piece of shoreline before you head back to the pier.',
      'Ask about a four-hour bottom fishing trip if you want to feel the weight and the bite through the rod yourself.',
      'Allow six fishing hours for the two methods. Eight gives the captain more room to change grounds if your port call permits it.'
    ],
    shortcuts:['Compare what you can do in three, four or six hours.','Check separate boat totals for a large shore party.','Sort out licenses for everyone planning to fish in port.','Choose your ship and check the estimate in one view.']
  },
  'salmon-halibut-combo-charter':{
    start:'Try an eight-hour combination trip, then adjust the dates and number of anglers to preview the total.',
    heading:'Should we fish for one species or both?',
    time:'A change of grounds takes part of your day. Compare the hours available after travel to the marina and boarding.',
    choices:[
      'If you only have three hours, skip the change of tackle and stay with salmon for the entire short tour.',
      'Choose salmon alone if you’d like to keep working a productive stretch before heading in.',
      'Dedicate the boat time to bottom fishing for more practice feeling the weight touch down and picking out a bite.',
      'The six-hour trip covers both methods. We recommend eight hours to retrieve the trolling gear, make the run and set the bottom rigs.'
    ],
    shortcuts:['Weigh time spent changing gear against another pass or drift.','Price the same combo for each boat in your party.','Check license requirements and the stamp for king salmon.','Preview an eight-hour combo with your dates and party.']
  },
  'all-day-fishing-charters':{
    start:'Compare an eight-hour day with a ten-hour outing and preview the estimate for your group.',
    heading:'How should we spend a full day?',
    time:'Allow for the trip to and from Clover Pass outside your fishing hours. Check the finish against dinner and catch processing.',
    choices:[
      'For a second morning with less time available, the three-hour salmon tour leaves part of the day free on shore.',
      'A long troll lets the captain work different shorelines and circle back to a stretch that showed promise earlier.',
      'Longer bottom fishing trips leave room for another drift. Consider how often your group wants to reel a heavy rig up from depth.',
      'Six hours is the shortest combo. With eight or ten, the crew can give each method more time and still move between fishing grounds.'
    ],
    shortcuts:['Choose how to divide a full day between fishing methods.','Compare eight- and ten-hour estimates by boat size.','Plan license coverage for every day you’ll fish.','Start with eight hours and adjust the party in express checkout.']
  },
  'gilligan-salmon-tour':{
    start:'Pick a date and departure for the three-hour salmon tour and review the preview fare.',
    heading:'Would another hour change the trip?',
    time:'The three hours start on the boat. Leave room in your schedule for boarding and the trip back from Clover Pass.',
    choices:[
      'At $250 per angler in this preview, Gilligan’s private outing keeps the full three hours focused on salmon trolling.',
      'A fourth hour gives the crew more time to try a second pass. Consider six if you’d like to explore farther along the shore.',
      'For bottom fishing, start with a four-hour halibut trip. You’ll work a weighted line and wind it back up from depth.',
      'To try both the troll and a deep drop, set aside at least six hours. Eight is our recommendation for a less hurried change.'
    ],
    shortcuts:['See what longer salmon trips and deep drops add.','Compare the per-person tour fare with longer boat rates.','Allow for two rides and boarding around the three hours.','Review the license and stamp guidance for a short salmon outing.']
  },
  'ketchikan-halibut-fishing':{
    start:'Select your halibut date and group size to compare available trip lengths in the preview.',
    heading:'How much time should we give a deep drop?',
    time:'Think about how much time you’d like at depth and how many heavy retrieves your group is up for. Keep travel and boarding outside the hours you choose.',
    choices:[
      'For a window shorter than a half day, the three-hour outing targets salmon and keeps the tackle light.',
      'For a different rhythm, watch a trolling rod in its holder and take the reel when the captain calls a strike.',
      'Start with four hours to try fishing the bottom. A longer trip gives your group more chances to learn what a bite feels like.',
      'Add a salmon troll to the bottom fishing on a six-hour or longer charter. Eight hours leaves more time for the run between spots.'
    ],
    shortcuts:['Compare a dedicated deep drop with time on the troll.','Check how a second boat affects the halibut quote.','Look up licensing for the anglers taking a turn at the rod.','Set your dates with halibut selected in the planner.']
  },
  'ketchikan-fishing-charters':{
    start:'Enter the number of guests, then choose one or more fishing dates to see the boats and estimated charges.',
    heading:'Which trip fits our group?',
    time:'Count the hours your group wants to spend on the boat, then add the ride to the marina and time to board.',
    choices:[
      'A three-hour private salmon trip suits a family with another activity planned. The express option puts the fare and departure on one page.',
      'Start with four hours of trolling if everyone wants a turn watching the rods and learning what happens when a fish strikes.',
      'Pick halibut for anglers who want to hold a rod, feel the bottom and work the reel through a long retrieve.',
      'A mixed group can try both fisheries in at least six hours. The crew recommends eight to allow for the switch in gear and location.'
    ],
    shortcuts:['Look at the three-hour option for a short fishing window.','Find the boat price for your headcount and trip length.','Work backward from the time you’re due back aboard.','Check each angler’s license and king stamp needs.']
  },
  'ketchikan-salmon-fishing':{
    start:'Preview a salmon departure for your group, then change the length to compare time and price.',
    heading:'How long should a salmon trip be?',
    time:'Compare how many hours you’d like to troll. Save a separate block of time for getting to Clover Pass and boarding.',
    choices:[
      'The fastest way to try trolling is a three-hour private trip. Review the $250 per angler preview fare in express checkout.',
      'Four hours lets you settle into the rhythm of a troll. Six or more gives the crew time to search a wider stretch of water.',
      'Prefer to feel the bite directly through the line? A halibut trip trades the downrigger for a baited hook near the bottom.',
      'Keep part of the day for salmon and use the rest for halibut. Six hours is the minimum, and eight gives the crew more flexibility.'
    ],
    shortcuts:['Compare a short troll with longer salmon and combo trips.','See how salmon trip length changes the per-boat estimate.','Find out when to add a king stamp to a sport license.','Review a salmon outing without stepping through every screen.']
  }
};

// Review dates, disclosures and phone actions stay visible in their original
// locations. Short prompts explain what to have ready before making a call.
const contact={
 'policies':'Call or text about a change to your trip',
 'listing-policy':'Call or text to correct a public listing',
 'fishing-license':'Call or text with your license questions',
 'terms':'Call or text about charter terms',
 'de':'Svenson per Anruf oder SMS erreichen',
 'boats-and-gear':'Call or text about seating and equipment',
 'fish-processing-and-shipping':'Call or text to discuss a catch handoff',
 'cruise-ship-fishing':'Call or text with your ship and berth',
 'rates':'Call or text for a current boat quote',
 'salmon-halibut-combo-charter':'Call or text to compare combo lengths',
 'all-day-fishing-charters':'Call or text about a full-day departure',
 'editorial-policy':'Call or text to flag a source error',
 'gilligan-salmon-tour':'Call or text about a three-hour outing',
 'es':'Llama o envía un mensaje de texto a Svenson',
 'reviews':'Call or text to discuss a similar trip',
 'privacy':'Call or text with a privacy question',
 'ketchikan':'Call or text for directions to Clover Pass',
 'advertise':'Call or text about local advertising',
 'ketchikan-halibut-fishing':'Call or text about a bottom fishing trip',
 'accessibility-statement':'Call or text to report an access barrier',
 'trip-planning':'Call or text for help planning your fishing day',
 'captains':'Call or text to check a captain’s dates',
 'ketchikan-salmon-fishing':'Call or text to discuss salmon timing',
 'contact':'Call or text the Svenson crew',
 'shop/shipping':'Call or text with a shipping question',
 'shop/size-guide':'Call or text about clothing sizes',
 'fishing-seasons/ketchikan':'Call or text about your month of travel'
};
const checkLabel={
 '':'Charter information',plan:'Arrival and transfer guide','boats-and-gear':'Boats and equipment',deals:'Local offers guide',
 'cruise-ship-fishing':'Cruise day planning',events:'Event listings','salmon-halibut-combo-charter':'Combination trips',
 'all-day-fishing-charters':'Full-day trip details','gilligan-salmon-tour':'Three-hour tour details',reviews:'Guest review guide',
 ketchikan:'Downtown walking guide','ketchikan-halibut-fishing':'Halibut charter details','trip-planning':'Packing and pickup notes',
 blog:'Charter planning articles','inside-ketchikan':'Community and history guide',news:'Local information sources',
 captains:'Captain profiles','fishing-reports':'Fishing report sources','ketchikan-fishing-charters':'Trip comparisons',
 'ketchikan-salmon-fishing':'Salmon charter details','photos-videos':'Photo and video guide',contact:'Crew contact details'
};
const rules={
 'alaska-fishing-guide':'The fish you can identify here may have different seasons and limits. Check current emergency orders with the captain for your species, area and date. A trip or stamp guarantees neither an opening nor a catch.',
 'cruise-ship-fishing':'A port date alone can’t tell you what’s open. Check the season, emergency orders and limits with your captain for that day, species and area. Neither a charter nor a stamp guarantees you can target or catch a fish.',
 'salmon-halibut-combo-charter':'Ask about each part of the combo separately. Your captain can review seasons, emergency orders and limits for both targets in the waters you’ll fish that day. Booking a trip or buying a stamp cannot guarantee an opening or a catch.',
 'all-day-fishing-charters':'A longer day may take you to different grounds. Review the species, seasons, emergency orders and limits for each area with your captain on your fishing date. A reserved day or a stamp is no guarantee of an open fishery or a catch.',
 'gilligan-salmon-tour':'Even a short salmon trip depends on the rules for that date and area. Ask the captain which species are open and check seasonal limits and emergency orders. A trip or stamp cannot promise an opening or a catch.',
 'ketchikan-halibut-fishing':'Before the first drop, confirm the target species, area and fishing date with your captain. Seasons, limits and emergency orders can change. Buying a stamp or reserving a boat cannot guarantee that fishing is open or that you’ll catch anything.',
 'fishing-reports':'A past report describes what happened on the water. Review current seasons, limits and emergency orders with your captain for the species, area and day you plan to fish. No trip or stamp guarantees an opening or a catch.',
 'ketchikan-fishing-charters':'When comparing trips, check each target with the captain for your dates and fishing area. Review the latest seasonal limits and emergency orders. Neither a booking nor a stamp guarantees the fishery will be open or a fish will bite.',
 'ketchikan-salmon-fishing':'Ask which salmon species the crew expects to target on your day. Confirm seasons, limits and emergency orders for that area with the captain. A stamp or charter alone cannot guarantee an opening or a catch.',
 'alaska-fishing-guide/salmon-identification':'Once you know the species, ask the captain what applies in that area on that date. Check seasons, limits and emergency orders before fishing. Holding a stamp or booking a trip guarantees neither an open season nor a catch.',
 'fishing-seasons/ketchikan':'A monthly guide describes typical timing. Your captain can help you check current openings, limits and emergency orders for the species, area and exact day. A trip or stamp cannot guarantee an open fishery or a catch.',
 'blog/king-salmon-stamp':'Treat the stamp question separately from whether the fishery is open. Confirm your target, area and date with the captain against the latest seasons, limits and emergency orders. A stamp or reservation gives no assurance of an opening or a catch.'
};

const edits={
  "ketchikan-fishing-charters":[
    ["Follow the shoreline with lines out behind the boat. Watch for the rod tip to bounce as a salmon takes the lure.", "If you like watching the water while the captain works a shoreline, try trolling. When the line releases, it’s your turn to take the rod."],
    ["Drop bait to the seafloor and feel for the first tug. A good choice if you’d like a rod in your hands the whole time.", "For a hands-on trip, learn to tell the weight of a bottom rig from the pull of a fish. Expect a long wind back to the boat."],
    ["Start with a troll, then trade the downriggers for a deep drop. Allow at least six hours. We recommend eight to leave time to change grounds.", "Have a salmon angler and a halibut fan in the same party? A combo needs at least six hours. We suggest eight so both get time on the rods."],
    ["Often, yes. Start with your ship’s arrival, all-aboard time and berth. Your ride to Clover Pass, boarding and the return trip all need room around the fishing itself. Confirm the pickup with the crew before booking.", "Start with the hours between arrival and all-aboard on your ship’s schedule. Ask the crew to confirm the pickup at your berth, both rides and boarding time before choosing a charter length. A shorter trip may fit."],
    ["Each boat takes up to six passengers. Count children and guests who only want to ride along. Select up to 24 anglers. The planner divides larger parties among available boats and prices each boat by headcount.", "Seven people need two boats because each carries up to six, counting children and nonfishing guests. The planner accepts up to 24 anglers and shows how available boats divide the group. Each boat is priced for its own headcount."],
    ["The crew sets up the rods, reels, bait and tackle. Bring layers, a waterproof jacket and shoes with a good grip. Arrange your Alaska sport fishing license separately.", "The charter includes the rods, reels, bait and tackle for your fishing method. Pack layers, a waterproof shell and nonslip footwear. Handle your Alaska sport fishing license separately before you board."],
    ["Choose the column for the people on each boat. Seven anglers use the four-person tier and the three-person tier. Taxes, licenses and optional extras are separate.", "Read the rates one boat at a time. For seven anglers, add the four-person price to the three-person price. Allow separately for taxes, licenses and any optional extras."],
    ["Select any trip for a party estimate. The six- and ten-hour rates are illustrative. Both eight and ten hours are full days. Ask the crew to confirm pricing and availability before travel.", "Select a trip to estimate your group’s total. Eight and ten hours both count as a full day. The six- and ten-hour figures are examples. Ask the crew for current prices and availability before traveling."]
  ],
  "ketchikan":[
    ["Look up a lunch stop near the harbor, a room for the night or a ride to the marina.", "Pick a place to eat along your walk, check the street number and save the details for the ride back."],
    ["Compare a walk along the waterfront with a day among the spruce at Ward Lake.", "See which paths start near town and which require a ride. Check trail access before leaving the waterfront."],
    ["Find a plan for your port day or a longer Alaska stay, with room for the ride back.", "Build a short loop from your berth or choose an indoor stop if rain catches you on Creek Street."],
    ["Check who qualifies for a discount, which offers require a coupon and where to redeem them.", "Check a hotel rate or tasting coupon before paying. Some offers require a particular booking method."],
    ["Work out how to split a larger group or spend another morning on the water.", "Read how other groups approach a short fishing window, a second morning or the trip home with a catch."],
    ["Browse Svenson gear and gifts. Pick a favorite and finish your order at Sven’s Locker.", "Look through fishing shirts and other keepsakes, then use Sven’s Locker for sizes and ordering."]
  ],
  "":[
    ["Often, yes. Start with your ship’s arrival, all-aboard time and berth. Your ride to Clover Pass, boarding and the return trip all need room around the fishing itself. Confirm the pickup with the crew before booking.", "Often, yes. Send the crew your ship, berth, arrival and all-aboard time before you book. They’ll help you work out what fits after the ride to Clover Pass, boarding and the return to your ship."],
    ["Each boat takes up to six passengers. Count children and guests who only want to ride along. Select up to 24 anglers. The planner divides larger parties among available boats and prices each boat by headcount.", "We take up to six guests per boat, including children and anyone coming along for the ride. Enter up to 24 anglers in the planner to see how a larger group splits across available boats and what each boat costs."],
    ["The crew sets up the rods, reels, bait and tackle. Bring layers, a waterproof jacket and shoes with a good grip. Arrange your Alaska sport fishing license separately.", "We provide rods, reels, bait and tackle. You’ll want warm layers under a waterproof jacket and shoes that grip a wet deck. Arrange your Alaska sport fishing license separately."],
    ["Discuss what you’d like to keep with your captain before you start. For fish you can retain, dockside processing at Clover Pass can arrange packing, freezing and shipping. Get a current quote before your trip.", "Tell your captain at the start if you hope to take fish home. The processor at Clover Pass can pack, freeze and ship fish you’re allowed to keep. Ask for a current price before your charter."]
  ],
  "inside-ketchikan":[
    ["Work backward from your ship’s departure, find a way to the marina, or decide what belongs in your day bag.", "Plan the ride from your ship, a day in the rain or a family visit with time for everyone to explore."],
    ["Choose an outing that fits the time you actually have ashore. Start downtown or make a second day of it on the water.", "Compare a guided paddle, a museum visit and a flight over the fjords. Start with the hours you have between transfers."],
    ["A closer look at the decisions behind a Ketchikan charter, from splitting a family between boats to choosing a second day on the water.", "Get advice from the dock about the first turn on a salmon rod, fishing at your last port and fitting seven people into two boats."],
    ["Follow the creek to the harbor. Along the way, visit the places where families fished, processed salmon, ran stores and built a community.", "Trace the waterfront from Tlingit place names to the cannery years, the Creek Street boardwalk and modern ferry routes."],
    ["Go directly to local calendars, port notices and fisheries updates. Each guide explains what to check and who can confirm changes.", "Find the right person to ask about a berth change, a trail notice or a performance that has moved indoors."]
  ],
  "deals":[
    ["Found a lower rate elsewhere? Show the hotel the other listing for the same room and dates before booking direct.", "Before you reserve directly, show The Landing Hotel the lower published price for the same dates and room."],
    ["Call the hotel directly for a new reservation. Mention the coupon on that first call. Limited space. Online bookings and combined offers are excluded.", "Make a new reservation by phone with the hotel and mention the coupon on your first call. Space is limited. Online reservations and combined discounts are excluded."],
    ["For guests 21 and over. Show the coupon on arrival. Buy a qualifying flight and the second flight of five 3 oz pours is free, up to the price of the first.", "Guests 21 or older must present the coupon on arrival. Buy a qualifying flight to get a second flight of five 3 oz pours free, capped at the first flight’s price."],
    ["Nonprofit youth groups traveling together between Ketchikan and Hollis may qualify. Ask reservations about the group and sailing before purchasing tickets.", "Contact ferry reservations before buying tickets for a nonprofit youth group traveling together on the Ketchikan–Hollis route. Eligibility depends on the party and sailing."],
    ["Apply through ferry reservations for reduced passenger fares. Approval is required. Check vehicle and fish box charges separately.", "Request approval from ferry reservations for a reduced passenger fare. Ask separately what it costs to bring a vehicle or fish boxes."]
  ],
  "events":[
    ["The Ketchikan Area Arts and Humanities Council lists August 6–8, 2027 for the festival. Plan around the program for your particular day.", "Planning a summer visit? Find out which festival activities to check for August 6–8, 2027 and how to leave time for your return ride."],
    ["Help visitors decide whether a workshop, performance or festival fits their trip, especially when they have only a few hours ashore.", "List the venue, start and finish, audience and admission details so visitors can choose a performance or workshop."],
    [" Photo shows the local waterfront.", ""]
  ],
  "ketchikan-salmon-fishing":[
    ["A private fishing trip for two to six guests per boat. The fare is $250 per person. Prices are for this preview.", "For the three-hour option, the preview shows $250 per person with two to six guests on each private boat."],
    ["Express shows everything on one page. The guided version walks you through your group, date, trip, departure and license details.", "Use express to review the whole trip on one screen. For help choosing your group size, fishing date, trip, departure time and license options in order, use the guided steps."]
  ],
  "blog":[
    ["Seven guests split into two boats, four on one and three on the other. Here’s how to plan the split and read the quote.", "See why four plus three works on the boat quote, then decide which family members should stay together."],
    ["Six hours is the minimum for a combo charter. Eight leaves more time for the switch between grounds. Weigh the extra two hours against what you want to do back on shore.", "The captain has to bring in the lines, move and set new gear. Decide what two extra hours would mean for your group."],
    ["The Gilligan is a short salmon outing for people who want to hold a rod and still have part of the day in town.", "Find out what happens during a short troll and how much of a port day you should reserve for the ride to Clover Pass."],
    ["If your bags are already packed, a wet jacket and a box of fish can complicate the trip home. Make three decisions before you board.", "Make a plan for damp layers, an airport transfer and the person who will receive a shipment of fish."],
    ["Start with the person holding the rod. A family can have several different answers on the same salmon charter.", "Go through the family roster one angler at a time before adding stamps to a salmon trip."],
    ["The boat is moving, the rods are in their holders and nothing seems to be happening. Here’s what to look for while you wait.", "Learn to spot a change in the bend of the rod and decide who gets the first turn when a line releases."]
  ],
  "news":[
    ["Find an exhibition, demonstration or performance that fits a cruise stop or an evening in town.", "Match the date on the arts calendar to an opening reception, a matinee or the full exhibition run."],
    ["Verify a local service before depending on it for a ride, a meal or a shipment of fish.", "Check whether a move or seasonal closure affects the counter where you plan to collect an order."],
    ["Found an outdated location, conflicting time or broken link? Send enough detail for the crew to reproduce it.", "Flag an old address, changed schedule or broken link and share the public source for the correction."],
    ["Separate a sport fishing report from a management notice and identify the agency responsible for your trip.", "Identify who issued a notice and when it takes effect before changing a fishing or hunting plan."],
    ["Check the forecast for your destination, then verify access before committing your day to a trail or water activity.", "Look for active trail closures and local weather updates before arranging a ride out of town."]
  ],
  "deals/transportation":[
    ["Source pages checked December 28, 2026. Each business sets its own terms. Photos show the Ketchikan area.", "Ferry sources checked December 28, 2026. The operator sets fare conditions and approves eligibility."]
  ],
  "deals/lodging":[
    ["Source pages checked December 28, 2026. Each business sets its own terms. Photos show the Ketchikan area.", "Lodging sources checked December 28, 2026. Confirm the hotel’s terms for the room and dates you want."]
  ],
  "deals/restaurants":[
    ["Source pages checked December 28, 2026. Each business sets its own terms. Photos show the Ketchikan area.", "Dining offer checked December 28, 2026. The participating business sets the redemption terms."],
    ["The 2027 Alaska TourSaver coupons require a purchased book or app with the matching coupon and unique number. This page cannot be redeemed.", "To use this dining offer, purchase the 2027 Alaska TourSaver book or app and bring the matching coupon with its unique number. You cannot redeem this page."]
  ],
  "plan":[
    ["These are the downtown berths.", "Check whether your ship will be downtown or at Ward Cove."]
  ],
};

// Summaries on the offers index and details on the category pages need
// different next steps. The eligibility, purchase and expiry terms match.
const offerHelp={
 'Match a lower room rate':[
    'Confirm the price match terms and your room’s eligibility with the hotel.',
    'Ask the reservations desk to confirm which rates qualify and what proof to send.'
 ],
 '$100 off a stay of two nights or more':[
    'A paid TourSaver book or app is required. Keep the hotel coupon attached in print. Expires Dec 31, 2027.',
    'Use the purchased book or app for this stay. Leave the printed coupon attached. The offer expires Dec 31, 2027.'
 ],
 'Two tasting flights for the price of one':[
    'Use a paid book or app at the taproom. Leave printed coupons attached. Expires Dec 31, 2027.',
    'The tasting requires a purchased TourSaver book or app. Keep the printed coupon in the book, still attached. Expires Dec 31, 2027.'
 ],
 'Group fares for youth programs':[
    'Check the group requirements and fare conditions with ferry reservations.',
    'Ask the ferry operator to confirm your program’s eligibility and the terms for each sailing.'
 ],
 'Disability travel discount':[
    'Contact the ferry operator for eligibility and application details.',
    'Confirm the passenger discount terms and required approval with the reservations team.'
 ]
};
const compareLabel={
 'cruise-ship-fishing':'Port schedule',
 'salmon-halibut-combo-charter':'Fishing methods',
 'all-day-fishing-charters':'Time on the water',
 'gilligan-salmon-tour':'Trip lengths',
 'ketchikan-halibut-fishing':'Bottom fishing',
 'ketchikan-fishing-charters':'Party size and timing',
 'ketchikan-salmon-fishing':'Salmon trolling'
};

const shuttle={
  plan:'Check the bus timetable',
  'cruise-ship-fishing':'Separate Ward Cove connection',
  contact:'Confirm your pickup point'
};
const maps={
  plan:'An area search can cover several stops. Verify the right one before leaving.',
  'cruise-ship-fishing':'This map shows a general area. Confirm the exact meeting point for your ship.',
  'trip-planning':'An area marker is approximate. Check the meeting address before setting off.',
  contact:'Confirm the pickup location with the crew when a map shows only the area.'
};
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const originalRule='Seasons, emergency orders and limits can change. Confirm your species, area and date with the captain. A trip or stamp does not guarantee an opening or a catch.';
module.exports=function naturalCopy(html,rel){
  if(rel.startsWith('directory/')||!html.includes('<main')||html.includes('http-equiv="refresh"'))return html;
  const slug=rel.replace(/(?:^|\/)index\.html$/,'');
  const trip=packages[slug];
  if(trip){
    let choice=0,shortcut=0;
    html=html.replace('Choose your days, group, trip and time to preview checkout.',escape(trip.start))
      .replace('<span class="kicker">Which charter fits?</span>','<span class="kicker">'+compareLabel[slug]+'</span>')
      .replace('<h2 id="fit-title">Make the most of your time</h2>','<h2 id="fit-title">'+escape(trip.heading)+'</h2>')
      .replace('Choose your time on the water. Allow extra time for travel and boarding.',escape(trip.time))
      .replace(/(<div class="sv-fit-copy">[^]*?<p>)[^<]*<\/p>/g,(_,start)=>start+escape(trip.choices[choice++])+'</p>')
      .replace(/<span class="sv-short-note">[^<]*<\/span>/g,()=>'<span class="sv-short-note">'+escape(trip.shortcuts[shortcut++])+'</span>');
    if(choice!==4||shortcut!==4)throw Error('Review the charter comparison order on '+rel);
  }
  if(checkLabel[slug])html=html.replace('<p class="wf-checked">Content checked ','<p class="wf-checked">'+escape(checkLabel[slug])+' checked ');
  if(contact[slug])html=html.replace('Call or text Svenson<br>',escape(contact[slug])+'<br>');
  if(rules[slug])html=html.replace(originalRule,escape(rules[slug]));
  if(slug==='deals'||slug.startsWith('deals/')){
    html=html.replace(/(<h3>([^<]+)<\/h3><p>[^<]*<\/p><small>)(?:Confirm terms and eligibility directly with the provider\.|Paid book or app required\. Leave printed coupons attached\. Expires Dec 31, 2027\.)<\/small>/g,
      (old,start,title)=>offerHelp[title]?start+escape(offerHelp[title][slug==='deals'?0:1])+'</small>':old);
  }
  if(maps[slug]){
    html=html.replace('Area search only. Confirm the meeting point before traveling.',maps[slug])
      .replace(/<p id="hb-address">([^<]*)<\/p>/,'<address id="hb-address" style="font-style:normal;font-size:14px;line-height:1.5;margin-top:6px;color:#405f68">$1</address>');
    if(shuttle[slug])html=html.replace('<strong>The Bus • Downtown Shuttle</strong><small>Downtown</small>','<strong>The Bus • Downtown Shuttle</strong><small>Downtown · '+shuttle[slug]+'</small>');
  }
  // An answer can also appear in FAQPage or a gallery caption. Update the
  // exact text in both representations without touching links and controls.
  for(const [from,to] of edits[slug]||[]){
    html=html.replaceAll(from,()=>to);
  }
  return html;
};
