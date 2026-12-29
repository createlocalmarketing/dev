'use strict';

// Shared with places.cjs so map cards, navigation links and structured data all
// use the same contact. A guidebook entry is explicitly identified as such.
const checked='Dec 29, 2026';
const contacts={};
function contact(id,phone,url,source=url,publisher=''){
  contacts[id]={url,source,date:checked,publisher,...(phone?{phone:phone.replace(/^(\d{3})-/,'($1) ')}:{})};
}
contact('5th-day-taxidermy','907-254-2535','https://5thdaytaxidermy.wixsite.com/website');
contact('airport-ferry','907-225-6800','https://www.borough.ketchikan.ak.us/147/Airport-Ferry','https://kgbak.us/130/Airport');
contact('alaska-travelers','907-254-2050','https://alaskatravelers.com/reservations/');
contact('annabelles-keg-chowder-house','907-225-6009','https://www.annabellesketchikan.com/contact/');
contact('cape-fox-tours','907-331-3068','https://capefoxtours.com/contact-us/');
contact('dalin-charters-guiding','907-225-8336','https://www.alaskafieldguide.com/hunt/dalin-charters-and-guiding-inc/',undefined,'Alaska Field Guide');
contact('dsantas-restaurant','907-225-2202','https://restaurantjump.com/dsantas-restaurant-99901/',undefined,'RestaurantJump');
contact('fedex-ship-center',null,'https://local.fedex.com/en-us/ak/ketchikan/ktna');
contact('fishes-and-dishes','206-972-8217','https://www.visitktn.com/listing/fishes-and-dishes/2055/',undefined,'Visitor bureau');
contact('highlander-laundromat','907-247-6771','https://www.bbb.org/us/ak/ketchikan/profile/coin-operated-washer-and-dryer/highlander-laundromat-shower-1296-22733979',undefined,'BBB');
contact('inter-island-ferry-authority','866-308-4848','https://interislandferry.com/contact/');
contact('ketchikan-mining-company','907-247-3444','https://www.loc8nearme.com/alaska/ketchikan/ketchikan-mining-co/5326345/',undefined,'Loc8NearMe');
contact('lesters-wild-game-processing','907-617-2643','https://hornandfin.com/lesters-wild-game-processing/',undefined,'Horn and Fin');
contact('petro-one-town-center',null,'https://www.petromarineservices.com/fuel-stations/petro-one-town-center-ketchikan');
contact('settlers-cove-state-recreation-site','907-247-8574','https://dnr.alaska.gov/parks/aspunits/southeast/settlerscvsrs.htm','https://dnr.alaska.gov/parks/misc/ketchikanadviseboard.htm');
contact('super-8-ketchikan','866-419-7888','https://www.wyndhamhotels.com/super-8/ketchikan-alaska/super-8-ketchikan');

// Publish complete recurring venue hours as structured data only when the
// operator gives them. Phone windows, ferry departures and meal times differ.
const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
function opens(indices,from,to) {
  return {'@type':'OpeningHoursSpecification',dayOfWeek:indices.split('').map(i=>'https://schema.org/'+days[i-1]),opens:from,closes:to};
}
const hours={
 '108-tap-house-burger-bar':['Tap house hours','Wednesday through Monday, 11 AM–9 PM. Closed Tuesday.','https://108taphouse.com/',[opens('134567','11:00','21:00')]],
 'airport-ferry':['Airport ferry departures','The first boat leaves the town side at 6:15 AM. The final return from Gravina Island leaves at 9:30 PM. Check borough notices for service changes.',contacts['airport-ferry'].url],
 'alaska-fish-house':['Seasonal dining hours','April through September, daily 10 AM–8 PM. October through March, Thursday through Monday 11 AM–8 PM.','https://alaskafishhouse.com/index.html/'],
 'alaska-legends-cider-wine':['Dock Street hours','The winery lists daily service from 9 AM to 9 PM.','https://www.aklegends.com/',[opens('1234567','09:00','21:00')]],
 'annabelles-keg-chowder-house':['Chowder house hours','Tuesday through Friday, 11 AM–8 PM. Saturday, 11 AM–10 PM. Closed Sunday and Monday.',contacts['annabelles-keg-chowder-house'].url,[opens('2345','11:00','20:00'),opens('6','11:00','22:00')]],
 'baleen-brewing-co':['Taproom hours','Baleen lists daily hours of 9 AM–8 PM on Mill Street.','https://www.baleenbrewing.org/',[opens('1234567','09:00','20:00')]],
 'fish-creek-company':['Phone availability','Call Monday through Friday, 9 AM–4 PM, or Saturday, 10 AM–4 PM. Confirm store opening times separately.','https://fishcreekalaska.com/pages/contact-us'],
 'good-fortune-chinese-restaurant':['Online orders','The ordering service lists 11 AM–8 PM daily, with delivery starting at noon. Ask the restaurant about dining room hours.','https://eatfirstordering.com/menu/1156/good-fortune-restaurant'],
 'heen-kahidi-dining-room-cape-fox-lodge':['Lunch and dinner','Lunch runs from 11 AM to 3 PM on weekdays and noon to 3 PM on weekends. Dinner starts at 4 PM and ends at 8 PM Sunday through Thursday or 9 PM Friday and Saturday.','https://capefoxlodge.com/heen-kahidi/'],
 'inter-island-ferry-authority':['Ketchikan ticket office','The terminal office opens daily from 9 AM to 3:30 PM. Use your reservation for the sailing and boarding times.',contacts['inter-island-ferry-authority'].url],
 'safeway-ketchikan':['Grocery opening time','The supermarket lists a 5 AM opening each day. Check for holiday changes and separate pharmacy and fuel hours.','https://local.safeway.com/safeway/ak/ketchikan/2417-tongass-ave.html'],
 'tongass-outfitters':['Downtown store hours','The Dock Street shop opens Monday through Saturday, 10 AM–6 PM. Closed Sunday.','https://www.tongassoutfitters.com/pages/contact',[opens('123456','10:00','18:00')]]
};
const esc=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const related=(path,label)=>'<a class="text-link" href="/'+path+'/">'+esc(label)+'</a>';
const rows=value=>Object.fromEntries(value.trim().split('\n').map(row=>{const [id,...fields]=row.split('|');return [id,fields]}));

// Unlike the short listing cards, these introductions are written for someone
// who has picked a place and is deciding how to fit it into their trip.
const profiles=rows(`
108-tap-house-burger-bar|Meet at 108 Tap House on Main Street for burgers and draft beer between Ketchikan waterfront excursions.|How much time do we have for lunch?|Count back from the next tour check-in and ask the kitchen for its current burger wait. Leave a few extra minutes if your group needs separate checks.|directory/food/cruise-port|Other places to eat near the cruise docks
5th-day-taxidermy|5th Day Taxidermy in Ketchikan prefers a text to arrange work on a specimen. Contact the studio before heading into the field.|What should I put in the first text?|Include the species, your return date and the type of mount you have in mind. Ask whether a reference photo would help the artist estimate the work.|directory/game-care/trophy-freight|Plan freight for a finished mount
airport-ferry|Ketchikan’s airport ferry carries passengers and vehicles from 4171 Tongass Avenue across Tongass Narrows to Gravina Island.|Which side should my driver meet me on?|A town pickup means riding the ferry after baggage claim. Give your driver the town terminal address and text when you board. The number here reaches airport information.|travel-guides/transport-without-car|Getting around town without a rental car
airport-lounge-snack-bar|Find coffee, sandwiches and pastries inside Ketchikan International Airport after the crossing to Gravina Island.|Can I meet someone here before a flight?|Find out which side of security serves food before setting a time. Someone dropping you at the town ferry would need to cross the channel to join you.|directory/business/airport-ferry|Check the crossing to the terminal
alaska-air-cargo|Ask Alaska Air Cargo at Ketchikan airport about cold storage, freight acceptance and cutoff times for boxed fish or a trophy.|Who collects my shipment at home?|Choose a destination cargo station with the recipient. Have them check collection hours for the arrival day and agree who will collect the box if the flight changes.|travel-guides/catch-shipping-checklist|Work through the catch shipping checklist
alaska-car-rental-ketchikan|Use Alaska Car Rental’s Tongass Avenue location for town pickup in Ketchikan. Allow for the drive back when planning a trail day.|Where can I go with half a day and a car?|Consider Ward Lake for a forest walk. Before committing to a second stop, check your counter’s return time and pick a place to refuel on the way back.|hiking-trails/ward-lake|Explore the Ward Lake walk
alaska-eagle-arts|Visit Alaska Eagle Arts in Suite 3 at 5 Creek Street to explore Alaska Native artwork on Ketchikan’s wooden boardwalk.|What can I learn about a piece before buying?|Ask the gallery who made it, which materials the artist chose and whether the work is an original or an edition. Keep any artist notes with the piece.|directory/shop/native-art|Find more Alaska Native art in town
alaska-fish-house|At 3 Salmon Landing, Alaska Fish House serves seafood overlooking Thomas Basin. Its Ketchikan dining schedule changes in October and April.|Which fish is on the menu today?|If you’re curious about local salmon, ask which species the kitchen is serving and how it’s prepared. The answer can help you choose between dishes.|alaska-fishing-guide/salmon-identification|Get to know the five Pacific salmon species
alaska-fishing-company-processing-shipping|Compare dockside catch pickup, fish packing and frozen storage with Alaska Fishing Company before flying home from Ketchikan.|What weights should I ask for in the quote?|Find out which weight sets the processing price. For a flight, request a separate estimate of the packed weight including the box and insulation.|fish-processing-and-shipping|Compare ways to get fish home
alaska-legends-cider-wine|Plan a stop at Alaska Legends Cider & Wine on Dock Street in downtown Ketchikan, with time for the ride back to your lodging.|How do we get back to North Tongass?|Arrange a designated driver or a cab before the first tasting. Pick a time to check in with dispatch if you’re heading out of downtown in the evening.|directory/transportation/taxis|Find a Ketchikan cab company
alaska-travelers|Alaska Travelers handles vacation rental reservations in Ketchikan. Match the home’s location and first available night to your arrival.|Will the rental be ready for a dawn arrival?|For arrivals between midnight and 7 AM, Alaska Travelers says access may come after 4 PM. Ask about reserving the preceding night if you need a room straight away.|directory/stay/vacation-rentals|Compare vacation rental locations
annabelles-keg-chowder-house|Find Annabelle’s on Front Street in downtown Ketchikan for chowder and seafood after a day on the water.|Which night works for a late dinner?|Saturday has the latest posted closing time. If your boat returns late, call from the dock to check the kitchen’s last order time before heading to Front Street.|directory/food/seafood|Browse other waterfront seafood options
baleen-brewing-co|Baleen Brewing Co. has a taproom at 449 Mill Street in downtown Ketchikan. Check the day’s pours before planning a group stop.|Is this a good stop for the whole group?|Check whether the taproom has food or alcohol-free options for your group that day. Arrange a nearby meal if the brewery is just one stop on your walk.|things-to-do/historic-downtown|Plan a downtown walking route
bering-sea-crab-tour|Watch the working deck of the Aleutian Ballad on the Bering Sea Crab Fishermen’s Tour, a seasonal boat excursion from Ketchikan.|Will I be fishing for my own catch?|This outing centers on observing the crew’s work. If your goal is to reel in fish, compare time at the rods and catch arrangements on a private charter.|fishing-charters|Compare fishing trips from Clover Pass
budget-car-rental-ketchikan-airport|Collect a Budget rental inside Ketchikan’s airport terminal on Gravina Island and plan the vehicle crossing to town.|How do I plan a morning car return?|Work backward from bag check. Include time to refuel in town, wait for vehicle space on the ferry, cross the channel and finish the rental paperwork.|directory/business/petro-one-town-center|Find fuel on the town side
cape-fox-lodge|Stay above downtown Ketchikan at Cape Fox Lodge, with Creek Street below and the Heen Kahidi dining room inside the lodge.|Which entrance should I use with luggage?|Ask reception where a vehicle can drop you with bags. Save the walking route from the boardwalk for a separate trip once you know the grade and access options.|travel-guides/senior-visitors|Plan a visit with shorter walks
cape-fox-tours|Cape Fox Tours hosts visits to Saxman Native Village south of Ketchikan, with opportunities to learn about Tlingit carving and dance.|Where does the visit to Saxman begin?|The operator’s contact address is in town. Check your ticket for the pickup point and ask whether the trip includes transportation both ways before traveling to Saxman.|inside-ketchikan/history/saxman-totem|Read about the poles at Saxman
chinook-shores-lodge|Chinook Shores Lodge offers waterfront cabins on Potter Road north of Ketchikan. Plan groceries, dock access and space for your catch.|Can I leave frozen fish until departure?|Tell the lodge how many days you plan to fish and when you fly. Ask how much freezer space your cabin can use and who can release a box early in the morning.|directory/stay/glamping|Compare cabin alternatives to glamping
clover-pass-resort|Clover Pass Resort offers lodging and boat rentals by the North Tongass marina where Svenson fishing trips leave Ketchikan.|Should I call the resort about my boat?|Contact the resort for a room or rental boat. For a guided fishing day, use the operator named on your reservation and find the assigned slip before unloading gear.|boats-and-gear|See Svenson’s boats and fishing gear
dalin-charters-guiding|Find a published contact for Dalin Charters & Guiding and plan what to ask about a guided hunt from Ketchikan.|What happens if weather changes our return?|Discuss spare field days, the cost of delayed transport and who will update your processor. Keep a buffer between the planned return and your flight out of town.|alaska-hunting-guide|Plan the logistics of a Southeast Alaska hunt
downtown-shuttle|Use Ketchikan’s Downtown Shuttle for stops around the city center. Check the route map and operating dates for your port call.|Does the downtown route cover Ward Cove?|Treat the cruise terminal at Ward Cove as a separate connection. Get your ship’s shuttle instructions and locate its return stop before switching to the downtown route.|travel-guides/cruise-one-day|Build a one-day port itinerary
dsantas-restaurant|Find D’Santa’s Restaurant at 316 Dock Street while exploring downtown Ketchikan. Call the listed number to confirm service on your visit.|How do I combine lunch with a museum visit?|The Tongass Historical Museum is farther along Dock Street at number 629. Check last admission first and decide which stop to make before lunch.|directory/business/tongass-historical-museum|Find the museum on Dock Street
family-air-tours|Family Air Tours in Ketchikan handles sightseeing flights and equipment rentals for eligible cabin trips. Check what can fly with you.|How should I count rental gear in my baggage?|Send one list of passengers, personal bags, food and rental items to the carrier flying you out. Confirm packed size as well as weight before collecting the gear.|directory/outdoors/equipment-rentals|Review outfitting options for a fly-in trip
fat-stans-sports-bar-pizzeria|Pick up pizza or meet for a meal at Fat Stan’s Sports Bar and Pizzeria on Spruce Mill Way near Ketchikan’s waterfront.|What’s the easiest way to split a pizza order?|Ask about pie sizes and slices per pizza, then give the group one order name. Confirm when the last pie will be ready before sending someone to collect everything.|directory/food/restaurants|Compare downtown restaurants for groups
fedex-ship-center|Use the FedEx Ship Center on North Tongass Highway for parcel drop-off or a shipment redirected for pickup in Ketchikan.|Can I collect a package while visiting?|FedEx lists Hold at Location here. Check eligibility for the tracking number, select the North Tongass address and wait for a ready-for-pickup notice before making the trip.|directory/transportation/courier|Compare local parcel and freight counters
fish-creek-company|Browse gifts, jewelry and artwork at Fish Creek Company on Ketchikan’s Creek Street boardwalk. Phone availability is published separately.|What if I want to order a gift after the cruise?|Write down the item name, artist and size before leaving the shop. If staff agree, photograph the product tag so you can identify the same piece later.|inside-ketchikan/history/creek-street|Discover the history of the boardwalk
fishes-and-dishes|Track down the Fishes and Dishes mobile seafood trailer in Ketchikan. Ask where the crew is serving and when orders close today.|What should I ask before walking from the ship?|Request a cross street or a nearby landmark and the current wait for a fresh order. If you have a short port call, check the route back from that location first.|directory/food/food-trucks|Find food truck details for Ketchikan
good-fortune-chinese-restaurant|Order Chinese food from Good Fortune on Creek Street in Ketchikan. Compare pickup timing with delivery before leaving the boardwalk.|Can a driver meet me on the boardwalk?|For a ride after pickup, agree on a street entrance with the driver and let the restaurant know who is collecting the order. Keep the boardwalk address for walking directions.|directory/transportation/taxis|Arrange a ride after your meal
heen-kahidi-dining-room-cape-fox-lodge|Plan lunch or dinner at Heen Kahidi inside Cape Fox Lodge above downtown Ketchikan. Meal service has an afternoon break.|What if we arrive between lunch and dinner?|The published schedule leaves a gap from 3 PM to 4 PM. If your tour finishes then, ask about the first dinner seating or choose a stop down the hill.|directory/food/cruise-port|See dining closer to the piers
highlander-laundromat|Use the 2703 Tongass Avenue listing for Highlander Laundromat & Shower in Ketchikan. Confirm machine size and last wash before bringing gear.|What if I need a shower as well as a wash?|Ask specifically about shower access at this address, whether you need a towel and how to pay. Pack dry clothes separately so they’re ready before the dryer finishes.|travel-guides/what-to-wear|Choose layers for another day in the rain
inn-at-creek-street|Inn at Creek Street has rooms in several downtown Ketchikan buildings. Start with check-in at 133 Stedman Street.|Where should an early driver pick me up?|Get the name and street entrance of the building where you’ll sleep. Ask the desk for the nearest vehicle pickup point and send that to your driver the night before.|inside-ketchikan/history/creek-street|Explore the neighborhood around the inn
inter-island-ferry-authority|Call Inter-Island Ferry Authority reservations to arrange a crossing from Ketchikan to Hollis on Prince of Wales Island.|Which terminal do I need for Hollis?|Use 3501 Tongass Avenue in Ketchikan. If you’re arriving by air, arrange a transfer from the airport ferry landing and include the time needed to collect bags on Gravina Island.|directory/business/airport-ferry|Locate the separate airport crossing
island-wings-air-service|Island Wings Air Service flies floatplane excursions from Ketchikan to Misty Fjords. Include the waterfront transfer in your port schedule.|How do I allow for a weather delay?|Give the operator your all-aboard time and ask when it will decide whether the flight can go ahead. Choose a downtown backup you can start on short notice.|travel-guides/rainy-day|Choose a rainy-day backup
kawanti-adventures|Explore the Alaska Rainforest Sanctuary near Ketchikan with a Kawanti Adventures guide. Bear activity depends on the season and the day.|What else can we look for on the walk?|Ask your guide about tracks, feeding signs and birds along the route. Mention your interests before the walk so the guide can point out smaller details along the way.|travel-guides/wildlife-ethics|Plan a respectful wildlife visit
ketchikan-fishing-company-processing|Ask Ketchikan Fishing Company about processing and shipping a charter catch, including pickup arrangements and charges for each angler.|Can we split the finished order among anglers?|Tell the charter team how many households need boxes and where each shipment will go. Ask how they label portions and which fees apply per box or destination.|alaska-fishing-guide/catch-care|Follow a catch from the boat to the freezer
ketchikan-kayak-company|Meet Ketchikan Kayak Co. for a guided paddle. Your cruise berth and tour length can change where you join the group.|What should I carry to the launch?|Ask about dry storage and what the guide provides for rain and spray. Bring only what you need on the water and agree on a place to leave larger bags.|things-to-do/kayaking|Compare kayaking plans for a port day
ketchikan-mining-company|Find Ketchikan Mining Co. at 30 Front Street for jewelry and gifts near the cruise docks. Check seasonal opening dates before a special trip.|Can I get a piece sized during a port call?|Give the shop your departure time before leaving an item. If it needs to follow you home, confirm the delivery address and get the shipping cost in writing.|directory/shop/jewelry|Browse other places to buy jewelry
ketchikan-visitors-bureau|Ask the Ketchikan Visitors Bureau for a downtown map, berth directions and help planning a walk between cruise excursions.|What should I mark on the map first?|Circle the return shuttle or gangway and write the boarding deadline next to it. Ask staff to mark any stairs or steep sections between there and the sights you’ve chosen.|travel-guides/accessible-cruise-day|Build a port day with fewer steps
ketchikan-yellow-taxi|Call Ketchikan Yellow Taxi for a ride from Ward Cove or the downtown berths. Ask dispatch about a private sightseeing route.|How should I price a ride with several stops?|List your stops in order and estimate the time you’d spend at each. Ask how waiting is charged and whether the driver will stay or return for a separate pickup.|directory/culture/historic-sites|Choose historic stops for a driving route
lesters-wild-game-processing|Contact Lester’s Wild Game Processing on Ridgewood Street in Ketchikan before bringing in a harvest. Check intake and turnaround for your dates.|What belongs on a cutting order?|Write down portion size, preferred cuts and how you want the remainder packed. Ask which choices change the price and arrange a collection date with the processor.|directory/game-care/game-meat-processing|Plan a game meat handoff
peacehealth-medical-center|Reach PeaceHealth Ketchikan Medical Center on Tongass Avenue for department directions and details about a scheduled hospital visit.|Where should my ride collect me afterward?|Ask the department which exit leads to the pickup area and whether it’s the same one you came through. Share the entrance name with your driver before leaving the building.|directory/transportation/shuttles|Review transportation around town
petro-one-town-center|Petro One Town Center supplies gasoline and diesel on North Tongass Highway, close to the Ketchikan side of the airport ferry.|Which address should I use for the fuel stop?|Enter 4161 North Tongass Highway for the station. Save the ferry terminal as a second destination so your navigation takes you to the pumps first.|directory/business/budget-car-rental-ketchikan-airport|Plan an airport rental return
safeway-ketchikan|Shop at Safeway on Tongass Avenue for boat lunches, bakery items and groceries in Ketchikan. Pharmacy service follows a separate schedule.|What’s practical to pack for a fishing day?|Choose food you can eat one-handed, split snacks into small portions and check cooler space with your captain before buying drinks for the whole group.|travel-guides/fishing-packing-list|Pack for a day on the boat
salmon-etc|Browse packaged Alaska seafood and kitchen gifts at Salmon Etc. on Mission Street in Ketchikan. Ask which products suit your trip home.|How do I choose a gift for a long journey?|Read the package for storage instructions before and after opening. Tell the shop how many days you’ll travel and whether you’ll have a refrigerator between stops.|directory/shop/seafood-products|Browse local seafood gifts
settlers-cove-state-recreation-site|Explore coastal camping and forest trails at Settlers Cove north of Ketchikan. The listed number reaches the Alaska State Parks district office.|Can I reserve a campsite online?|Alaska State Parks lists no online camping reservations at Settlers Cove. A picnic shelter booking is separate. Call the district to check current access and plan another place to stay if sites fill.|directory/outdoors/camping|Compare nearby camping options
signal-creek-campground|Camp by Ward Lake at Signal Creek near Ketchikan. Choose a site with room for your vehicle and any trailer before making a reservation.|Can I walk by the lake from camp?|Use the recreation area map to locate the nearest connection to the Ward Lake trail. Mark the turn back to your campsite before heading out around the shore.|hiking-trails/ward-lake|Read the Ward Lake trail guide
sourdough-cab-company|Arrange a Ketchikan pickup with Sourdough Cab Company by phone or online. Count passengers and fish boxes before requesting a vehicle.|What if the group has several boxes of fish?|Measure the packed boxes and count suitcases separately. Confirm that everyone and their luggage can ride together before arranging the trip to the airport ferry.|travel-guides/catch-shipping-checklist|Check the last steps before flying with fish
super-8-ketchikan|Book a waterfront stay at Super 8 by Wyndham Ketchikan on Sea Level Drive. Check airport shuttle arrangements and guest laundry access.|How do I connect with the hotel shuttle?|Wyndham lists a complimentary airport shuttle. Ask the hotel which side of the ferry it serves, when it runs and how to contact the driver after collecting your bags.|directory/transportation/airport-ferry|Plan the crossing from Gravina Island
temsco-helicopters-ketchikan|Contact TEMSCO’s Ketchikan base about helicopter sightseeing, cruise transfers and operating dates before choosing a flight.|What should I check before leaving the ship?|Ask when the crew makes the weather decision and where small bags can stay during the flight. Keep a phone handy for changes to the departure or meeting time.|things-to-do/flightseeing|Compare flightseeing options
the-landing-hotel|The Landing Hotel combines dining and lodging on Tongass Avenue in Ketchikan, across from the ferry terminals for longer crossings.|Which ferry should I mention when booking a ride?|Name your destination. For a flight, request the crossing to Gravina Island. For Prince of Wales Island, ask about the nearby Hollis departure and vehicle check-in.|directory/business/inter-island-ferry-authority|Look up the Hollis ferry terminal
the-tipsy-crab|Find The Tipsy Crab at 109 Main Street in downtown Ketchikan for a seafood meal or a crab boil near the waterfront.|How do we plan a shared crab order?|Ask which crab is available, how portions are measured and which sides come with the boil. Get the total for your party before adding extras or ordering a second portion.|directory/food/seafood|Compare other seafood stops
tongass-historical-museum|Visit the Tongass Historical Museum on Dock Street for stories of Ketchikan’s fishing industry, waterfront and working community.|What should I look for after a charter?|Ask which displays cover the commercial fleet. Compare the gear you saw on the water with the equipment in historical photographs and look for familiar waterfront landmarks.|inside-ketchikan/history/salmon-fishing|Explore Ketchikan’s salmon fishing history
tongass-outfitters|Select the Dock Street branch of Tongass Outfitters for outdoor clothing and rain gear before a Ketchikan hike or charter.|How can I test the fit of a rain jacket?|Try it over the warm layer you’ll wear outside. Reach forward as if holding a rod, then raise the hood and turn your head to check your view to either side.|travel-guides/what-to-wear|Choose layers for fishing and walking
totem-heritage-center|Visit the Totem Heritage Center on Deermount Street in Ketchikan to learn about historic poles and the work of Alaska Native artists.|How does the center fit with a visit to Saxman?|Allow time for the histories of individual poles in the collection. On a separate hosted visit to Saxman, ask about current carving projects and how artists learn their craft.|directory/culture/tlingit-culture|Plan a visit focused on Tlingit culture
ward-lake-cabin|Find S’igeidí Aas HíDi Cabin near the Signal Creek entrance at Ward Lake. Plan supplies for a public-use cabin stay outside Ketchikan.|What should I check before packing the car?|Review the reservation for sleeping arrangements, water supply and the distance from parking. Keep a light and your access details close at hand if you’ll arrive after dark.|directory/stay/glamping|Compare a public cabin with a hosted stay
`);

const edited=require('./search-copy.json');
function enrich(html,rel){
 if(!rel.startsWith('directory/')||!html.includes('<main'))return html;
 const route='/'+rel.replace(/index\.html$/,'');
 const id=route.match(/^\/directory\/business\/([^/]+)\/$/)?.[1];
 // Label references to third-party listings wherever places.cjs shows a URL.
 for(const item of Object.values(contacts)){
  if(!item.publisher || !html.includes(item.url))continue;
  const pattern=item.url.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  html=html.replace(new RegExp('(<a [^>]*href="'+pattern+'"[^>]*><svg[^]*?</svg>)Website</a>','g'), '$1Directory entry</a>');
 }
 html=localDirectory(html,route);
 if(!profiles[id])return category(html,route);
 const [lead,question,answer,url,label]=profiles[id];
 const desc=edited[route]?.description || lead;
 const record=contacts[id];
 if(record?.publisher) html=html.replace('Contact source checked ',esc(record.publisher)+' listing checked ');
 const times=hours[id];
 let details='';
 if(times){
   const [heading,schedule,source]=times;
   details='<div class="kp-tip kp-schedule"><h2>'+esc(heading)+'</h2><p>'+esc(schedule)+'</p><a class="kp-source" href="'+esc(source)+'" target="_blank" rel="noopener noreferrer nofollow">Schedule checked '+checked+'</a></div>';
 }
 const canonical=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
 if(!canonical||!html.includes(' Plan your stop</h2>'))throw Error('Review listing markup at '+route);
 const placeId=canonical+'#place';
 const asideNote=html.match(/<div class="kp-tip"><h2>.*?<\/h2>(<p>.*?<\/p>)<\/div>/)?.[1];
 const disclaimer='<p>Independent directory entry. Confirm hours and directions with the provider before you travel.</p>';
 const movedNote=asideNote && html.includes(disclaimer);
 if(movedNote){
    html=html.replace(disclaimer,asideNote+'<small>Independent listing. Verify times and directions directly.</small>');
 }
 return html.replace(/(<div class="dr-profile"><article>[^]*?<\/h1>\s*<p>)[^]*?<\/p>/,(_,prefix)=>prefix+esc(lead)+'</p>')
   .replace(/(<div class="kp-tip"><h2>.*?<\/svg>) Plan your stop<\/h2>(<p>.*?<\/p>)<\/div>/,(_,start,note)=>details+start+' '+esc(question)+'</h2><p>'+esc(answer)+'</p>'+(movedNote?'':note)+'<p>'+related(url,label)+'</p></div>')
   .replace(/(<meta (?:property|name)="(?:description|og:description|twitter:description)" content=")[^"]*"/g,(_,start)=>start+esc(desc)+'"')
   .replace(/<script type="application\/ld\+json">([^]*?)<\/script>/g,(_,raw)=>{
     const data=JSON.parse(raw);
     for(const obj of data['@graph']||[data]){
       if(obj['@type']==='WebPage'){
         obj.mainEntity={'@id':placeId};obj.description=desc;
       }
       if(obj['@type']==='Place'){
         obj['@id']=placeId;obj.description=lead;
         if(times?.[3])obj.openingHoursSpecification=times[3];
       }
     }
     return '<script type="application/ld+json">'+JSON.stringify(data).replaceAll('<','\\u003c')+'</script>';
   });
}
module.exports=enrich;
module.exports.contacts=contacts;

// Keep questions visible after filtering. They describe the category, never
// the current count, and leave the list and map components untouched.
function category(html,route){
 const slug=route.slice('/directory/'.length,-1);
 if(slug==='submit-a-business')return html.replace('<form id="dr-submit"','<div class="kp-tip"><h2>Is this a new listing or a correction?</h2><p>Search the <a href="/directory/">Ketchikan directory</a> for the business name first. If you find it, choose the correction option and include the existing page address, the exact change and a public source. For seasonal hours, include the dates they apply.</p><p>Download the draft and use the contact link below to share the details with Svenson for review.</p></div><form id="dr-submit"');
 if(!subjects[slug])return html;
 const [q,a,path,label]=subjects[slug];
 return html.replace('<p class="dr-disclaimer">','<div class="kp-tip kp-local-question"><h2>'+esc(q)+'</h2><p>'+esc(a)+'</p><p>'+related(path,label)+'</p></div><p class="dr-disclaimer">');
}
const subjects=rows(`
culture|Where can I learn about the people behind the art?|Start with the older poles at the Totem Heritage Center. A hosted visit to Saxman offers another perspective on carving today, while Creek Street galleries can tell you about individual artists.|inside-ketchikan/history/saxman-totem|Read about carving at Saxman
culture/galleries|How can I revisit an artist’s work after I get home?|Ask the gallery for an artist card or a link to a portfolio. If you have a specific print in mind, write down its title, dimensions and edition number.|directory/shop/local-makers|Look for work by local makers
culture/historic-sites|Can I include Saxman in a downtown walk?|Saxman lies south of the downtown sights. Schedule a separate ride or a tour that includes transport, then choose a shorter walk around the waterfront for the rest of your day.|things-to-do/historic-downtown|Explore historic downtown on foot
culture/museums|Which Ketchikan museum suits my interests?|Choose Dock Street for town life and commercial fishing. Choose the Deermount Street collection to spend time with historic totem poles. Compare each museum’s last admission if you hope to see both.|things-to-do/museums|Plan a museum afternoon
culture/performances|Does every departure include a performance?|Ask for the program on your chosen departure. Confirm the time of any dance presentation, when guests should be seated and whether the hosts welcome photos or recordings.|directory/culture/tlingit-culture|Find other ways to learn about Tlingit culture
culture/tlingit-culture|What should I know before visiting with a host?|Leave time for introductions and listen for guidance about entering spaces, photographing artwork and sharing stories. A question about the work in front of you is a useful place to begin.|directory/culture/performances|Check the program for your visit
food|Where should I eat between two excursions?|Match your meal to the next meeting point. A Dock Street lunch suits a downtown walk. For a boat leaving from Clover Pass, consider picking up provisions on the route north.|directory/food/groceries|Plan a grocery stop before the marina
food/bakeries|How early can I collect breakfast for a boat trip?|The grocery store can open before the first bakery batch is ready. Ask the counter when your order will be available, or collect items that keep well the previous evening.|travel-guides/fishing-packing-list|Check what else to bring aboard
food/bars|Where can a group meet after splitting up downtown?|Use a street and a business name in your group message. Main Street works for burgers, Spruce Mill Way for pizza and Dock Street for cider or wine. Agree on a ride before settling in.|directory/transportation/taxis|Arrange transport after an evening out
food/breweries|Can we fit a brewery visit into a waterfront walk?|Use Mill Street as the final downtown stop. Check the route to your departure point before you go in, especially if the last leg involves a shuttle back to Ward Cove.|travel-guides/cruise-one-day|Map out a day in port
food/cafes|Is the airport café convenient from downtown?|It’s on Gravina Island, across the airport ferry. Save this stop for a flight day. If you’re staying near the ship, look at the waterfront dining options first.|directory/food/cruise-port|Find a stop near the cruise docks
food/cruise-port|How close is lunch to my ship?|Find your berth on the map before choosing a restaurant. The walk from a downtown pier and a shuttle trip from Ward Cove need different return plans. Add time for the kitchen and the bill.|travel-guides/accessible-cruise-day|Plan a port route with less walking
food/food-trucks|How do I find a mobile kitchen today?|A trailer’s usual neighborhood may differ from the day’s service point. Get a landmark, confirm when the window closes and ask if there’s a sheltered place to eat nearby.|travel-guides/rainy-day|Find an indoor stop after lunch
food/groceries|Should I shop before driving to North Tongass?|If you have several nights at a cabin, ask what the kitchen already has. Buy breakfast supplies, boat lunches and the first evening’s meal together before leaving town.|directory/stay/cabins|Compare cabins and cooking arrangements
food/restaurants|How can I plan dinner around a charter return?|Ask your captain when you’re likely to be back at the dock. Add time to unload and arrange catch care before promising a downtown dinner time. Call the kitchen for its last seating.|directory/game-care/fish-cut-pack-ship|Arrange a fish handoff before dinner
food/seafood|What should I ask about the day’s seafood?|For salmon, ask which species is on the menu. For a crab boil, check how the kitchen portions it and what the price includes. Ask about the catch of the day before deciding.|alaska-fishing-guide/rockfish|Get to know Alaska rockfish
game-care|Who should I call before the trip ends?|Start with the business taking the catch or game. Confirm what it will accept, then work out storage and transport for the finished packages. A freight reservation alone leaves those first steps open.|travel-guides/catch-shipping-checklist|Review packing and transport questions
game-care/fish-cut-pack-ship|How do I compare fish processing quotes?|Ask each provider to price the same amount of fish for the same destination. Record cutting, packing, freezing and freight separately. Confirm whether the quote uses incoming or finished weight.|fish-processing-and-shipping|Review the full catch processing sequence
game-care/fish-freezing-storage|Will a lodge freezer work for my departure day?|Check whether space is limited to guests and whether it can hold your entire packed order. Match the earliest time someone can release the boxes to the ferry you need.|directory/transportation/airport-ferry|Check the first airport crossing
game-care/game-meat-processing|How should I arrange intake after a hunt?|Give the processor a likely return window and ask who to call if the weather shifts. Agree on a backup if the shop reaches capacity while you’re in the field.|alaska-hunting-guide|Plan a hunting trip around Ketchikan
game-care/taxidermists|What goes into a mount estimate?|Discuss the species, pose, approximate size and display space with the artist. Ask for separate figures for the base, packing and delivery to your home address.|directory/game-care/trophy-freight|Check freight options for bulky pieces
game-care/trophy-freight|What dimensions does a freight agent need?|Get the outside measurements and weight of the finished crate from the artist. Ask which stations can handle that size and who must be present at collection.|directory/transportation/courier|Compare shipping counters
hunting|How do I line up a guide, processor and taxidermist?|Share a single return window with all three. Decide who will contact the shops if conditions delay the trip, and keep each handoff address with your transport details.|alaska-hunting-guide|Work through hunting trip logistics
local-services|Which errands can I combine along Tongass Avenue?|Group groceries, laundry and fuel by street number. Check the last wash and any pharmacy pickup window first, then place the faster stops around those deadlines.|directory/transportation/car-rentals|Compare vehicle pickup locations
local-services/fuel|Where can I fill up before an airport car return?|Petro One is on the Ketchikan side near the crossing. Finish fueling before entering the vehicle line and save the station receipt until the rental return is complete.|directory/business/airport-ferry|Find the town-side ferry entrance
local-services/laundry|How long should I leave between a wash and my ride?|Ask the attendant about the cycle lengths for the machines you plan to use. Add a little time for a dryer to open up and for folding before your driver arrives.|directory/transportation/taxis|Book a ride with bulky bags
local-services/medical|How do I get directions for an appointment?|Use the department name from your appointment details when calling the medical center. Ask about its check-in desk, vehicle drop-off and the nearest entrance for a shorter walk.|travel-guides/senior-visitors|Plan transport and easier walking routes
local-services/pharmacy|Can I use the supermarket schedule for a pharmacy visit?|Look for the pharmacy counter’s own hours, including midday breaks. Confirm your order is ready at the Tongass Avenue location before arranging transport to the store.|directory/food/groceries|Combine the trip with grocery shopping
local-services/visitor-centers|What can the visitor bureau help me plan in person?|Bring your ship information and one or two places you want to see. Ask staff to mark the best route for your group, the nearest indoor stop and the return pickup point.|things-to-do/historic-downtown|Pick downtown sights for your map
outdoors|How far from town should I go for a forest walk?|Rainbird is a useful option to investigate if you want to stay near town. For more time in the forest, compare the drive to Ward Lake with a guided sanctuary outing.|hiking-trails/rainbird-trail|Check Rainbird trail access
outdoors/camping|Should I camp beside the lake or near the coast?|Look at Signal Creek for access to the Ward Lake trail. Settlers Cove puts you by the coast at the north end of the road. Compare how you’ll secure a site before driving out.|parks-public-lands|Explore recreation areas around town
outdoors/equipment-rentals|Can I rent gear if another carrier is flying me?|Family Air describes an option for guests heading to a remote Forest Service cabin with another carrier. Give the rental desk your destination and dates to check eligibility.|directory/tours/floatplane|Compare floatplane contacts
outdoors/fishing-rentals|What should a boat rental quote include?|Request a list of rods, tackle and electronics supplied with the boat. Ask about fuel charges, permitted operating areas and return time before comparing a rental with a guided day.|boats-and-gear|See the equipment on a guided boat
outdoors/hunting-outfitters|What should an outfitter know about our party?|Share your dates, field experience and the terrain each person can manage. Ask what changes if transport is delayed and whether the quote includes transfers back into town.|alaska-hunting-guide|Prepare questions for the guide
outdoors/public-cabins|How is a public cabin different from a hosted stay?|At Ward Lake, take responsibility for the access code, bedding and cooking equipment. For a stay with a host, ask what the cabin includes and whether pickup is available.|directory/stay/glamping|Compare levels of cabin comfort
outdoors/wildlife-viewing|How do I choose a walk for watching wildlife?|Ask about habitat and the amount of time spent quietly observing. Compare the walking distance, footing and viewing points with what your group can manage in wet weather.|travel-guides/wildlife-ethics|Learn how to give wildlife space
shop|How can I shop without carrying bags all afternoon?|Pick out gifts before a tour and ask whether the store can hold paid purchases until you return. Note the closing time and keep the collection receipt somewhere dry.|directory/shop/gift-shops|Choose a final stop for gifts
shop/gift-shops|What fits in a small cruise day bag?|Consider a print, a small keepsake or packaged seafood. Ask for the packed dimensions of fragile items and check storage instructions on food gifts before you head back aboard.|directory/shop/seafood-products|Compare packaged seafood options
shop/jewelry|What information should I keep with a jewelry purchase?|Ask for the artist or maker, materials, dimensions and ring size on your receipt. Keep a contact for any later resizing and a description of the piece for your records.|directory/shop/local-makers|Meet more local artists and makers
shop/local-makers|How can I tell where something was made?|Ask who designed the item, who made it and where the work took place. Look for an artist biography or studio card that you can give to the recipient with the gift.|directory/culture/galleries|Visit an art gallery on Creek Street
shop/native-art|What can I ask a gallery about an artist?|Start with the artist’s name and the story they’ve chosen to share. Ask about technique, materials and care for the work, and whether any background notes accompany it.|directory/culture/tlingit-culture|Learn about living Tlingit traditions
shop/seafood-products|Which package will make the trip home?|Tell staff when you’ll next have a refrigerator. Compare sealed package sizes, storage directions and the number of servings. Choose a gift that suits the recipient’s kitchen and travel plans.|alaska-fishing-guide/salmon-identification|Compare the salmon species on labels
shop/sporting-goods|How should I shop for a wet trail day?|Bring the layers and socks you plan to use so you can test fit together. Check whether a shell fits over your warm layer and leaves room to move with a pack.|hiking-trails/deer-mountain-trail|Look over the Deer Mountain route
stay|Which part of Ketchikan suits an early start?|Compare the first morning’s destination with your lodging. A room downtown suits a waterfront walk. For several mornings of fishing, check the ride to Clover Pass from a North Tongass cabin.|directory/stay/lodges|Compare downtown and fishing lodges
stay/cabins|What should I bring to the cabin?|Start with bedding, cookware and food storage. The Ward Lake cabin requires more of your own supplies. Ask Chinook Shores for its current kitchen inventory and grocery transport options.|directory/food/groceries|Plan a first-night shopping list
stay/campgrounds|How do I plan for a late arrival with a tent?|Find out how sites are assigned, when the access gate closes and where to park. If you have a late ferry, arrange an overnight alternative in town before heading north.|directory/stay/motels|Find a town backup for the first night
stay/cruise-area|Can I walk to my room with luggage?|Identify the pier first. Ask the inn for the correct check-in building, or the hillside lodge for its vehicle entrance. A short map distance can still involve steps and a climb.|travel-guides/accessible-cruise-day|Check routes from the waterfront
stay/hotels|What should I ask about an airport transfer?|Ask where the shuttle meets ferry passengers, how late it runs and whether it takes oversized luggage. For the return trip, confirm the first available departure from the hotel.|directory/transportation/airport-ferry|Compare your flight with the ferry schedule
stay/inns|Is the check-in desk in the same building as my room?|The Inn at Creek Street uses several buildings. Get directions from the Stedman Street desk to the assigned room and ask about stairs or luggage assistance before arriving.|inside-ketchikan/history/creek-street|Read about the Creek Street neighborhood
stay/lodges|Which lodge is closest to the boat I booked?|Check the marina on your confirmation first. Clover Pass Resort is at the Svenson departure marina. For Potter Road or downtown stays, price the round trip for every fishing day.|directory/business/clover-pass-resort|Find the resort at Clover Pass
stay/motels|What matters most for a one-night stay?|Match the last shuttle and front desk arrangements to your flight. If you leave early, check how to return the key and whether there’s time for laundry the night before.|directory/local-services/laundry|Check a local laundry option
stay/rv-parks|How do I choose a site for a trailer at Signal Creek?|Measure the full rig, including the tow vehicle, and compare it to the individual parking pad. Confirm the approach, turning space and utility information for that campsite.|directory/outdoors/camping|Look at other camping locations
stay/vacation-rentals|Which night should I reserve for a very early arrival?|A booking starting on your arrival date can mean waiting until afternoon for the keys. Ask the host about the preceding night and get written access instructions for an overnight arrival.|directory/business/alaska-travelers|Check Alaska Travelers’ arrival policy
tours|What should I compare besides the tour length?|Request the time from pickup to drop-off, the portion spent at the activity and the plan for a weather change. Compare the full outing with the time you have ashore.|travel-guides/cruise-one-day|Build a flexible port schedule
tours/boat|How does a commercial crab demonstration compare with angling?|On the Aleutian Ballad, the crew demonstrates work on deck. If you’d like to handle a rod, ask a charter captain how much of your time will be spent fishing.|blog/last-port-fishing|Consider fishing at your final port
tours/cruise-excursions|Can I combine two tours during one port call?|Compare the first drop-off and second meeting point on a map. Allow for the transfer, early check-in and a modest delay. Choose a flexible second stop if the timing is close.|travel-guides/cruise-one-day|Plan an afternoon around your main excursion
tours/floatplane|Which details affect a Misty Fjords flight?|Ask how much time you’ll spend in the air, whether the itinerary includes a landing and what happens if cloud cover changes the route. Confirm where your group meets the pilot.|things-to-do/flightseeing|Read the flightseeing guide
tours/guided-walking|How can I choose a comfortable rainforest walk?|Ask for the longest stretch between rest stops, the number of steps and where you can get under cover. Check whether the guide can adapt the pace for your group.|travel-guides/senior-visitors|Compare gentler ways to explore
tours/helicopter|Does the helicopter itinerary include time on the ground?|Request the flight time and any planned stops separately. Ask what footwear to bring for the proposed landing surface and how much of the booking is reserved for transfers.|things-to-do/flightseeing|Compare air tour itineraries
tours/kayak|Which pickup should I use for a guided paddle?|Tell the outfitter your ship, terminal and exact tour name. A Ward Cove pickup can differ from the downtown meeting point. Confirm the return destination as well as the launch.|things-to-do/kayaking|Prepare for a paddle in Ketchikan
tours/wildlife|What makes a good wildlife outing on a quiet day?|Look for a guide who can explain the forest, waterways and signs of animal activity. Ask what else your party can see during the month you’re visiting if bears stay out of view.|things-to-do/wildlife-tours|Explore wildlife tour choices
transportation|Which location should I give my driver?|Use the terminal, berth number or hotel entrance together with your destination. The airport crossing, the Hollis ferry and the cruise docks each have their own pickup points.|travel-guides/transport-without-car|Travel through Ketchikan without a car
transportation/airport-ferry|Do I take my rental car across Tongass Narrows?|That depends on the counter you chose. Airport rentals start on Gravina Island and need a vehicle crossing to reach town. A town pickup lets you make the first crossing on foot.|directory/transportation/car-rentals|Compare both sides of the channel
transportation/car-rentals|Is town pickup easier for cruise passengers?|A town counter keeps the airport crossing out of a short port visit. Confirm the ride from your berth, the counter’s closing time and the drop-off address before deciding on a car.|hiking-trails/ward-lake|Consider a drive to Ward Lake
transportation/courier|Should I use a parcel counter or air cargo?|Start with the delivery address and box dimensions. Ask about door delivery versus station collection, the last acceptance time and how to track the shipment once it leaves Ketchikan.|directory/game-care/trophy-freight|Check options for an oversized shipment
transportation/ferry|Which ferry reaches Prince of Wales Island?|The Inter-Island Ferry Authority sails to Hollis. The airport ferry crosses to Gravina Island. If your trip includes both, plan a separate transfer between their town terminals on Tongass Avenue.|directory/transportation/taxis|Find a ride between ferry terminals
transportation/shuttles|Will a downtown shuttle take me back to my ship?|Find the correct return stop for your berth and check service for your date. Guests at Ward Cove should get the separate terminal connection details from their cruise line.|travel-guides/transport-without-car|Compare town routes and transfers
transportation/taxis|What should I tell dispatch about a charter pickup?|Give the marina name, the pickup landmark and how many passengers are traveling. For the return, mention fish boxes and ask whether you should call again when the boat ties up.|directory/business/clover-pass-resort|Check the Clover Pass location
stay/glamping|What comes with each cabin alternative?|Neither listing promises a furnished tent. Chinook Shores has waterfront cabins and a dock. At Ward Lake, plan to bring bedding and cookware. Ask about heat, running water and the walk from parking before you choose.|directory/outdoors/public-cabins|Look inside the public cabin option
`);

// These notes are keyed by destination and the page a guest is reading.
// A single restaurant can be a Saturday dinner option on one page and a
// meeting point near the cruise docks on another. The map gets a short cue.
function localDirectory(html,route){
 const slug=route.slice('/directory/'.length,-1),profile=slug.startsWith('business/');
 const title=html.match(/<h1>([^<]+)<\/h1>/)?.[1];
 if(!title||!html.includes('id="harbor-map"'))return html;
 html=html.replace(/(<article [^>]*data-kp-id="([^"]+)"[^>]*>[^]*?<p class="kp-summary">)([^<]+)<\/p>/g,
   (_,start,key,old)=>start+(captions[key]?.[slug]?esc(captions[key][slug][0]):old)+'</p>');
 html=html.replace(/(<a class="kp-category" href="[^"]*directory\/([^"]+)\/"[^>]*>[^]*?<\/strong><span>)([^<]*)<\/span>/g,
   (_,start,key,old)=>start+(navigation[key]?esc(navigation[key][0]):old)+'</span>');
 html=html.replace(/(<a [^>]*data-location="([^"]+)"[^>]*>[^]*?<small>)([^<]+)<\/small>/g,(_,start,key,area)=>{
   const cue=captions[key]?.[slug]?.[1] || (slug==='business/'+key?'Selected place':'');
   return start+area+(cue?' · '+esc(cue):'')+'</small>';
 });
 // Address and route controls stay separate from each listing's narrative.
 // Preserve the map IDs, list elements and hidden flags used for keyboard
 // navigation, filtering, saving stops and distinguishing area searches.
 html=html.replace(/<p class="kp-street">([^]*?)<\/p>/g,'<address class="kp-street" style="font-style:normal">$1</address>')
   .replace(/<p id="hb-address">([^<]*)<\/p>/,'<address id="hb-address" style="font-style:normal;font-size:14px;line-height:1.5;margin-top:6px;color:#405f68">$1</address>')
   .replace('Area search only. Confirm the meeting point before traveling.','Approximate area. Confirm meeting point.')
   .replace('Area shown. Confirm the exact meeting point before traveling.','Confirm the meeting point with '+title+' before setting out.')
   .replace('No places match these filters. Try a shorter search or a wider area.','No matches. Try fewer filters.')
   .replace('<h3>Know a place we missed?</h3><p>Help visitors find a local business or correct a listing.</p>',profile?
       '<h3>Has something changed at '+title+'?</h3>':'<h3>Missing a local listing?</h3>')
   .replace(/(<div class="dr-note">[^]*?class="btn teal">)Suggest a listing/,(_,start)=>start+(profile?'Suggest a correction':'Add or update a listing'))
   .replace('Confirm opening hours, access and prices directly with each provider.', 'Confirm hours, access and prices.');
 return html;
}
const navigation=rows(`
culture/galleries|Find original art on the Creek Street boardwalk.
culture/historic-sites|Plan transportation to a hosted visit in Saxman.
culture/museums|Compare exhibits on town life and Alaska Native traditions.
culture/performances|Check dance and demonstration programs before booking.
culture/tlingit-culture|Learn about carving in the village and the museum.
food/bakeries|Collect morning provisions before a fishing trip.
food/bars|Meet downtown for draft beer, cider or shared pizza.
food/breweries|Check taproom hours and current pours on Mill Street.
food/cafes|Plan coffee on the airport side of the channel.
food/cruise-port|Pick a meal that fits your berth and return deadline.
food/food-trucks|Track down the seafood trailer’s latest stop.
food/groceries|Plan boat lunches and supplies for a cabin stay.
food/restaurants|Compare sit-down meals in town and by the water.
food/seafood|Find crab, chowder and fish near the docks.
game-care/fish-cut-pack-ship|Compare delivery and packing arrangements after a charter.
game-care/fish-freezing-storage|Coordinate guest freezer space with your flight home.
game-care/game-meat-processing|Arrange cutting, wrapping and pickup on Ridgewood Street.
game-care/taxidermists|Discuss the mount and delivery with a wildlife artist.
game-care/trophy-freight|Find the airport counter for a crated shipment.
local-services/fuel|Locate gasoline and diesel near the airport crossing.
local-services/laundry|Check machine sizes, showers and last wash.
local-services/medical|Find department contacts at the local hospital.
local-services/pharmacy|Compare pharmacy hours with the grocery schedule.
local-services/visitor-centers|Get a map and directions from your cruise berth.
outdoors/camping|Pick between forest trails and coastal camping.
outdoors/equipment-rentals|Check gear options for a remote cabin flight.
outdoors/fishing-rentals|Ask about rental boats and included equipment.
outdoors/hunting-outfitters|Plan guided travel and equipment for the field.
outdoors/public-cabins|Prepare for a self-equipped night at Ward Lake.
outdoors/wildlife-viewing|Find a host for a rainforest wildlife walk.
shop/gift-shops|Choose art, jewelry or a taste of Alaska.
shop/jewelry|Compare pieces on the boardwalk and Front Street.
shop/local-makers|Find out who made the work you’re taking home.
shop/native-art|Browse gallery work by Alaska Native artists.
shop/seafood-products|Pick packaged fish for the journey home.
shop/sporting-goods|Find rainwear and equipment at the downtown store.
stay/cabins|Compare a fishing cabin and a public forest stay.
stay/campgrounds|Choose a site by the water or beside the woods.
stay/cruise-area|Look at downtown check-in and luggage access.
stay/glamping|Explore two cabin options for a night under a roof.
stay/hotels|Compare lodging by the ferry and above town.
stay/inns|Find a room around the Creek Street boardwalk.
stay/lodges|Match a lodge to your fishing departure point.
stay/motels|Look into a short stay on Sea Level Drive.
stay/rv-parks|Check parking pad lengths before choosing a campsite.
stay/vacation-rentals|Browse private homes and plan around arrival times.
tours/boat|Watch a commercial crew at work on deck.
tours/cruise-excursions|Match pickup points to the ship’s arrival.
tours/floatplane|Compare fjord sightseeing and cabin transport.
tours/guided-walking|Explore the rainforest at a comfortable pace.
tours/helicopter|Plan a scenic flight from North Tongass.
tours/kayak|Find your group before a paddle on the coast.
tours/wildlife|Explore forest habitat with a local guide.
transportation/airport-ferry|Plan the crossing between town and Gravina.
transportation/car-rentals|Choose an airport or town counter.
transportation/courier|Compare parcel collection and airport cargo.
transportation/ferry|Distinguish the airport landing from the Hollis terminal.
transportation/shuttles|Check downtown service and cruise connections.
transportation/taxis|Find dispatch contacts for rides and sightseeing.
`);
const captions={
  "alaska-fish-house":{
    "business/108-tap-house-burger-bar":["Try waterfront seafood instead of a Main Street burger.", "Waterfront fish"],
    "business/airport-lounge-snack-bar":["Have a meal by Thomas Basin before crossing to the airport.", "Before the ferry"],
    "business/annabelles-keg-chowder-house":["Compare chowder on Front Street with seafood overlooking the basin.", "Basin views"],
    "business/baleen-brewing-co":["Pair a Mill Street brewery visit with a meal at Salmon Landing.", "After the taproom"],
    "business/dsantas-restaurant":["Move from the shopping district to a table by the water.", "Salmon Landing stop"],
    "business/fat-stans-sports-bar-pizzeria":["Choose seafood by the boats for the next group meal.", "Group dining"],
    "business/fishes-and-dishes":["Find a fixed waterfront address when the trailer moves.", "Fixed address"],
    "business/good-fortune-chinese-restaurant":["Continue from the boardwalk to Salmon Landing for seafood.", "Beyond the boardwalk"],
    "business/heen-kahidi-dining-room-cape-fox-lodge":["Look for a waterfront table down from the hillside lodge.", "Lower waterfront"],
    "business/safeway-ketchikan":["Consider a sit-down meal before shopping for the next day.", "Before shopping"],
    "business/the-tipsy-crab":["Compare the Main Street boil with a Thomas Basin view.", "Fish dishes"],
    "food/cruise-port":["Allow time for the walk back from 3 Salmon Landing.", "Pier walk"],
    "food":["Seafood with a view over the boats in Thomas Basin.", "Thomas Basin"],
    "food/restaurants":["Check the seasonal opening schedule before a late lunch.", "Seasonal dining"],
    "food/seafood":["Ask about today’s fish at the Salmon Landing dining room.", "Today’s catch"]
  },
  "alaska-legends-cider-wine":{
    "business/108-tap-house-burger-bar":["Follow a Main Street meal with a cider stop on Dock Street.", "After burgers"],
    "business/airport-lounge-snack-bar":["Visit the downtown winery before heading to the ferry.", "Before departure"],
    "business/fat-stans-sports-bar-pizzeria":["Meet on Dock Street for wine after splitting a pizza.", "Wine stop"],
    "food/bars":["Cider and wine among the downtown shops.", "Cider tasting"],
    "food":["Browse the winery’s selection and check bottle transport plans.", "Dock Street winery"]
  },
  "annabelles-keg-chowder-house":{
    "business/108-tap-house-burger-bar":["Switch from burgers to Front Street seafood and chowder.", "Chowder option"],
    "business/alaska-fish-house":["Compare waterfront fish with a bowl of chowder downtown.", "Front Street kitchen"],
    "business/dsantas-restaurant":["Continue from Dock Street to a meal on Front Street.", "After shopping"],
    "business/fishes-and-dishes":["Check seating here if you want chowder indoors.", "Indoor dining"],
    "business/good-fortune-chinese-restaurant":["Try a Front Street seafood stop after your boardwalk walk.", "After the boardwalk"],
    "business/heen-kahidi-dining-room-cape-fox-lodge":["Check Saturday’s later hours for dinner near the docks.", "Saturday evening"],
    "business/the-tipsy-crab":["Compare a bowl of chowder with a shared crab boil.", "Seafood bowls"],
    "food/cruise-port":["Use 326 Front Street as the meeting point after a shore tour.", "Near the piers"],
    "food":["Try chowder after a wet afternoon downtown.", "Warm lunch"],
    "food/restaurants":["Ask when the kitchen takes its final seafood order.", "Last seating"],
    "food/seafood":["Front Street chowder, with the latest posted closing on Saturday.", "Chowder hours"]
  },
  "lesters-wild-game-processing":{
    "business/5th-day-taxidermy":["Arrange your meat handoff separately from the studio appointment.", "Meat intake"],
    "business/dalin-charters-guiding":["Agree on an intake window before leaving with your guide.", "Post-hunt pickup"],
    "game-care/game-meat-processing":["Call Ridgewood Street about cuts, packing and collection.", "Cutting orders"],
    "game-care":["Check processing capacity against your return from the field.", "Processing capacity"],
    "hunting":["Ask how long a finished game order can be held.", "Collection dates"]
  },
  "alaska-air-cargo":{
    "business/5th-day-taxidermy":["Measure the completed mount’s crate before requesting freight costs.", "Crate measurements"],
    "business/airport-ferry":["Plan extra time on Gravina for a cargo counter stop.", "Gravina counter"],
    "business/alaska-car-rental-ketchikan":["Check the freight cutoff before choosing a car return time.", "Before car return"],
    "business/budget-car-rental-ketchikan-airport":["Ask which airport counter handles your box before returning the car.", "Terminal handoff"],
    "business/downtown-shuttle":["Arrange a separate trip across the channel for airport freight.", "Airport transfer"],
    "business/fedex-ship-center":["Compare parcel delivery with station pickup at your destination.", "Station pickup"],
    "business/inter-island-ferry-authority":["Leave transfer time between the Hollis terminal and airport freight.", "From Hollis"],
    "business/ketchikan-yellow-taxi":["Give dispatch the cargo address and number of boxes.", "Freight address"],
    "business/lesters-wild-game-processing":["Ask about freight acceptance for the processor’s packed order.", "Packed game"],
    "business/sourdough-cab-company":["Request a vehicle with space for your outgoing cargo.", "Box drop-off"],
    "game-care":["Cold storage questions and freight arrangements at the airport.", "Cold storage"],
    "game-care/trophy-freight":["Confirm the crate size and contents with the freight team.", "Crate acceptance"],
    "transportation/courier":["Ask about collection hours at the receiving airport.", "Receiving airport"],
    "transportation":["Find the cargo station on Airport Terminal Way.", "Cargo station"]
  },
  "alaska-fishing-company-processing-shipping":{
    "business/5th-day-taxidermy":["For fish from the same trip, arrange packing with the charter team.", "Fish packing"],
    "business/ketchikan-fishing-company-processing":["Compare how two charter operators handle dockside fish pickup.", "Dockside pickup"],
    "business/lesters-wild-game-processing":["Ask separately about packing the fishing portion of a mixed trip.", "Mixed trips"],
    "game-care/fish-cut-pack-ship":["Confirm whether catches from other boats qualify for pickup.", "Outside catches"],
    "game-care":["Choose between frozen storage for your flight and home delivery.", "Freezer or delivery"]
  },
  "inter-island-ferry-authority":{
    "business/airport-ferry":["Transfer across town for the onward ferry to Hollis.", "Onward connection"],
    "transportation/ferry":["Reserve passenger and vehicle space for Prince of Wales Island.", "Hollis sailing"],
    "transportation":["Use the 3501 Tongass terminal for the Hollis sailing.", "Ticket office"]
  },
  "alaska-car-rental-ketchikan":{
    "business/airport-ferry":["Arrange a town pickup after crossing as a foot passenger.", "After the crossing"],
    "business/alaska-air-cargo":["Check space for freight boxes in a rental from town.", "Cargo space"],
    "business/budget-car-rental-ketchikan-airport":["Compare the airport counter with a Tongass Avenue pickup.", "Town counter"],
    "business/downtown-shuttle":["Switch to a rental for trips beyond the downtown route.", "Beyond the shuttle"],
    "business/fedex-ship-center":["Plan a drive north to collect redirected parcels.", "Parcel pickup"],
    "business/inter-island-ferry-authority":["Reserve a town vehicle around your Hollis arrival time.", "After Hollis"],
    "business/ketchikan-yellow-taxi":["Consider a self-drive day if you have several outlying stops.", "Self-drive visits"],
    "business/sourdough-cab-company":["Pick up a car for repeat rides to North Tongass.", "Marina trips"],
    "transportation/car-rentals":["Choose the 2828 Tongass counter when starting in town.", "Town collection"],
    "transportation":["A town rental for exploring trailheads and waterfront roads.", "Trailhead access"]
  },
  "108-tap-house-burger-bar":{
    "business/airport-lounge-snack-bar":["Plan a Main Street meal before the airport crossing.", "Before the flight"],
    "business/alaska-fish-house":["Choose downtown burgers for anyone skipping seafood.", "Burger choice"],
    "business/alaska-legends-cider-wine":["Find a burger and draft beer after visiting Dock Street.", "After Dock Street"],
    "business/annabelles-keg-chowder-house":["Check the burger bar’s Monday hours when the chowder house closes.", "Monday lunch"],
    "business/baleen-brewing-co":["Consider a Main Street kitchen stop after the taproom.", "After the brewery"],
    "business/dsantas-restaurant":["Move from Dock Street shopping to a burger near the water.", "Shopping break"],
    "business/fat-stans-sports-bar-pizzeria":["Compare individual burger orders with a shared pizza.", "Individual orders"],
    "business/good-fortune-chinese-restaurant":["Try a Main Street lunch after a morning on Creek Street.", "From Creek Street"],
    "business/heen-kahidi-dining-room-cape-fox-lodge":["Choose a downtown table if you’re staying close to the ship.", "Near the ship"],
    "business/safeway-ketchikan":["Stop for a burger before picking up provisions.", "Before groceries"],
    "business/the-tipsy-crab":["Look across Main Street for burgers and draft pours.", "Across Main Street"],
    "food/bars":["Meet for draft beer and a burger at number 108.", "Draft beer"],
    "food/cruise-port":["Ask for the kitchen wait before heading back to your pier.", "Kitchen wait"],
    "food":["Main Street burgers with a weekly Tuesday closure.", "Tuesday closure"],
    "food/restaurants":["Compare lunch and evening hours at the downtown tap house.", "Burger hours"]
  },
  "fedex-ship-center":{
    "business/alaska-air-cargo":["Check parcel options before arranging station-to-station freight.", "Parcel delivery"],
    "business/alaska-car-rental-ketchikan":["Add a North Tongass package stop to a driving day.", "Northbound stop"],
    "business/budget-car-rental-ketchikan-airport":["Check the last collection before heading back to Gravina.", "Last collection"],
    "transportation/courier":["Arrange a parcel drop or pick up an eligible redirected package.", "Redirected packages"],
    "transportation":["Look up counter hours and final outbound pickup separately.", "Counter hours"]
  },
  "budget-car-rental-ketchikan-airport":{
    "business/alaska-air-cargo":["Compare airport vehicle pickup with the cargo collection window.", "Cargo connection"],
    "business/alaska-car-rental-ketchikan":["Consider a terminal pickup when flying into Ketchikan.", "Fly-in pickup"],
    "business/downtown-shuttle":["For trips beyond downtown, check rental availability at KTN.", "Beyond town"],
    "business/fedex-ship-center":["Allow for the vehicle crossing after a shipment drop-off.", "After shipping"],
    "transportation/car-rentals":["Airport-side counter with a ferry ride to the road system.", "Terminal rental"],
    "transportation":["Pick up a vehicle on Gravina after collecting your bags.", "Gravina counter"]
  },
  "cape-fox-tours":{
    "business/alaska-eagle-arts":["Explore carving traditions beyond the gallery with a Saxman host.", "Carving traditions"],
    "business/tongass-historical-museum":["Take the trip south to learn about village history.", "Village history"],
    "business/totem-heritage-center":["Ask about carvers working in Saxman today.", "Artists today"],
    "culture/historic-sites":["Plan transport from downtown to Saxman Native Village.", "Village transport"],
    "culture":["Learn about local traditions through a hosted village visit.", "Local hosts"],
    "culture/performances":["Confirm the dance program for the departure you choose.", "Dance program"],
    "culture/tlingit-culture":["Ask your host about carving and community life in Saxman.", "Community life"]
  },
  "tongass-historical-museum":{
    "business/alaska-eagle-arts":["Follow a boardwalk gallery visit with a look at town life.", "Town stories"],
    "business/cape-fox-tours":["Explore the fishing industry on your return from Saxman.", "Fishing industry"],
    "business/totem-heritage-center":["Visit the other city collection on Dock Street.", "Second collection"],
    "culture":["Discover commercial fishing and the history of the waterfront.", "Commercial fleet"],
    "culture/museums":["Ask about displays showing how the fleet changed over time.", "Maritime history"]
  },
  "totem-heritage-center":{
    "business/alaska-eagle-arts":["Explore the histories behind older poles on Deermount Street.", "Older poles"],
    "business/cape-fox-tours":["Spend more time with historic poles after a village visit.", "After Saxman"],
    "business/tongass-historical-museum":["Pair the town collection with a closer look at carving.", "Carving detail"],
    "culture":["Learn how artists carry carving traditions forward.", "Living traditions"],
    "culture/museums":["Leave time to read the histories of individual poles.", "Pole histories"],
    "culture/tlingit-culture":["Check gallery access and current artist demonstrations.", "Gallery programs"]
  },
  "dsantas-restaurant":{
    "business/alaska-fish-house":["Try lunch in the shopping district after a waterfront morning.", "Shopping district"],
    "business/annabelles-keg-chowder-house":["Ask about a table on nearby Dock Street.", "Dock Street stop"],
    "food/cruise-port":["Meet downtown at number 316 before the return walk.", "Pier lunch"],
    "food":["A Dock Street meal between stops at downtown shops.", "Between shops"],
    "food/restaurants":["Phone ahead for current service at this shopping district restaurant.", "Call ahead"]
  },
  "clover-pass-resort":{
    "business/alaska-fishing-company-processing-shipping":["Ask the resort about catch care at the departure marina.", "Marina handoff"],
    "business/alaska-travelers":["Compare a rental home with a stay beside the boats.", "Dockside lodging"],
    "business/cape-fox-lodge":["Sleep near the charter docks for an early start north of town.", "Early starts"],
    "business/chinook-shores-lodge":["Compare a waterfront cabin with lodging at the Svenson marina.", "Svenson departure"],
    "business/ketchikan-fishing-company-processing":["Check the handoff location for a Clover Pass catch.", "Clover Pass catch"],
    "business/settlers-cove-state-recreation-site":["Look into a room near the water on the north road.", "North road room"],
    "business/ward-lake-cabin":["Compare a self-equipped cabin with a marina stay.", "Hosted stay"],
    "game-care/fish-cut-pack-ship":["Check drop-off arrangements before leaving the marina.", "Fish drop-off"],
    "game-care":["Ask which catch services are available to overnight guests.", "Guest services"],
    "outdoors/fishing-rentals":["Find out what gear is included with a rental boat.", "Rental gear"],
    "outdoors":["Use the marina as a starting point for a day afloat.", "Day boating"],
    "stay":["Consider a room at the harbor where Svenson departs.", "Harbor rooms"],
    "stay/lodges":["Compare lodging dates against a run of early fishing mornings.", "Fishing mornings"]
  },
  "ketchikan-fishing-company-processing":{
    "business/alaska-fishing-company-processing-shipping":["Check how this charter team splits a catch between households.", "Household orders"],
    "game-care/fish-cut-pack-ship":["Ask about separate packing and shipping for each angler.", "Separate shipments"],
    "game-care":["Call before bringing in fish caught with a different captain.", "Outside fish"]
  },
  "5th-day-taxidermy":{
    "business/alaska-fishing-company-processing-shipping":["Have a separate conversation with the artist about any specimen.", "Specimen care"],
    "business/dalin-charters-guiding":["Text your planned dates before setting out with the guide.", "Field dates"],
    "business/ketchikan-fishing-company-processing":["Check the studio’s handoff instructions before arranging a mount.", "Studio intake"],
    "business/lesters-wild-game-processing":["Coordinate the artist’s appointment with the processor’s intake.", "Pickup plan"],
    "game-care":["Discuss preparation and delivery directly with a wildlife artist.", "Artist contact"],
    "game-care/taxidermists":["Start with a text describing the species and proposed mount.", "Mount options"],
    "hunting":["Contact the studio before departing for the field.", "Before departure"]
  },
  "fat-stans-sports-bar-pizzeria":{
    "business/alaska-legends-cider-wine":["Order a pizza for the group after a Dock Street stop.", "After cider"],
    "food/bars":["Sports bar and shared pies on Spruce Mill Way.", "Sports bar"],
    "food":["Ask how soon a carryout pizza will be ready.", "Carryout"],
    "food/restaurants":["Choose pie sizes for a group near the waterfront.", "Shared pies"]
  },
  "airport-lounge-snack-bar":{
    "business/alaska-legends-cider-wine":["Leave the last coffee stop for the airport terminal.", "Final coffee"],
    "business/baleen-brewing-co":["Check snack service after the trip across to Gravina.", "After the ferry"],
    "business/safeway-ketchikan":["Compare packing a lunch with buying a sandwich at KTN.", "Flight snacks"],
    "food/cafes":["Coffee and pastries for flight days on Gravina Island.", "Terminal café"],
    "food":["Look for snacks inside the airport while waiting to board.", "Departure lounge"]
  },
  "cape-fox-lodge":{
    "business/alaska-travelers":["Consider lodge dining and a downtown hillside room.", "Lodge meals"],
    "business/chinook-shores-lodge":["Move closer to Creek Street for the town portion of your stay.", "Downtown night"],
    "business/clover-pass-resort":["Trade the early marina start for a night above downtown.", "Hillside setting"],
    "business/inn-at-creek-street":["Compare boardwalk rooms with a hillside stay nearby.", "Above the creek"],
    "business/signal-creek-campground":["Consider an indoor night in town after camping by the lake.", "After camping"],
    "business/super-8-ketchikan":["Look at a lodge option with an on-site dining room.", "Dining room"],
    "business/the-landing-hotel":["Compare views above downtown with a stay near the ferry.", "Town views"],
    "stay/cruise-area":["Ask about the uphill transfer from your cruise berth.", "From the berth"],
    "stay/hotels":["Confirm the airport shuttle meeting point before you fly.", "Shuttle pickup"],
    "stay":["A hillside base for dining and downtown walks.", "Downtown walks"],
    "stay/lodges":["Stay above Creek Street and arrange transport to the fishing docks.", "Fishing transfers"]
  },
  "chinook-shores-lodge":{
    "business/alaska-travelers":["Compare a vacation home with a fishing cabin and dock access.", "Dock access"],
    "business/cape-fox-lodge":["Choose a base outside downtown on Potter Road.", "Out of town"],
    "business/clover-pass-resort":["Consider another waterfront cabin option for several fishing days.", "Fishing cabins"],
    "business/inn-at-creek-street":["Swap the downtown boardwalk for a North Tongass dock.", "Waterfront stay"],
    "game-care/fish-freezing-storage":["Ask about guest freezer capacity and early collection.", "Freezer space"],
    "game-care":["Plan storage for the catch over several days at the lodge.", "Multi-day storage"],
    "stay/cabins":["Check kitchen supplies and a grocery stop on arrival.", "Grocery stop"],
    "stay/glamping":["Waterfront lodging with a host and dock access.", "Hosted cabin"],
    "stay":["Pick a cabin away from the downtown cruise berths.", "Outside downtown"],
    "stay/lodges":["Discuss transport to town before booking a longer fishing stay.", "Transport to town"]
  },
  "ketchikan-kayak-company":{
    "business/bering-sea-crab-tour":["Take a paddle for a more active outing on the water.", "Active outing"],
    "business/temsco-helicopters-ketchikan":["Ask about a guided trip at sea level.", "Water-level view"],
    "tours/cruise-excursions":["Confirm the right pickup for downtown or Ward Cove.", "Berth pickup"],
    "tours":["Join a guided paddle during your cruise call.", "Port paddle"],
    "tours/kayak":["Check launch transfers, dry storage and clothing for the water.", "Launch transfers"]
  },
  "temsco-helicopters-ketchikan":{
    "business/bering-sea-crab-tour":["See the landscape from above after a day at sea.", "Aerial views"],
    "business/ketchikan-kayak-company":["Consider a scenic flight for another view of the coast.", "Coast flight"],
    "tours/cruise-excursions":["Find out whether your flight includes cruise pier transport.", "Pier transport"],
    "tours/helicopter":["Ask about landing time and changes to the flight route.", "Landing plans"],
    "tours":["Check sightseeing dates with the North Tongass helicopter base.", "Scenic dates"]
  },
  "family-air-tours":{
    "business/bering-sea-crab-tour":["Add an aerial view to a trip focused on the working waterfront.", "Harbor from above"],
    "business/island-wings-air-service":["Compare sightseeing with transport to a remote cabin.", "Cabin flights"],
    "business/kawanti-adventures":["Look at a flight over the forest after exploring on foot.", "Forest views"],
    "business/ketchikan-kayak-company":["Plan a flight and check gear allowances before packing.", "Gear limits"],
    "business/temsco-helicopters-ketchikan":["Compare aircraft options with a floatplane operator.", "Floatplane choice"],
    "business/ward-lake-cabin":["Ask about equipment eligibility for a future fly-in cabin stay.", "Remote stays"],
    "outdoors/equipment-rentals":["Coordinate gear hire with a confirmed remote cabin flight.", "Rental eligibility"],
    "outdoors":["Find transport and outfitting for a fly-in adventure.", "Fly-in outfitting"],
    "tours/floatplane":["Discuss passenger weights and luggage for a floatplane trip.", "Passenger details"],
    "tours":["Choose sightseeing or a flight with outdoor equipment.", "Flight options"]
  },
  "inn-at-creek-street":{
    "business/cape-fox-lodge":["Stay closer to the boardwalk with several buildings to choose from.", "Boardwalk stay"],
    "stay/cruise-area":["Confirm which entrance to use with cruise luggage.", "Pier transfer"],
    "stay":["Check in on Stedman Street for a downtown stay.", "Stedman check-in"],
    "stay/inns":["Request directions from reception to your specific room.", "Room access"]
  },
  "alaska-eagle-arts":{
    "business/cape-fox-tours":["See works by Alaska Native artists back in town.", "After Saxman"],
    "business/fish-creek-company":["Browse the gallery further along the same boardwalk.", "Gallery stop"],
    "business/ketchikan-mining-company":["Add Creek Street art to a downtown jewelry walk.", "Creek Street art"],
    "business/salmon-etc":["Choose artwork for a gift from the boardwalk.", "Artwork gifts"],
    "business/tongass-historical-museum":["Continue exploring local stories through artists’ work.", "Local stories"],
    "business/tongass-outfitters":["Find an art stop to pair with your gear shopping.", "After shopping"],
    "business/totem-heritage-center":["Ask about present-day work by Alaska Native artists.", "Artists today"],
    "culture/galleries":["Look for Suite 3 at number 5 on the boardwalk.", "Suite 3"],
    "culture":["Discover the work of Alaska Native artists on Creek Street.", "Native artwork"],
    "shop":["Ask the gallery about shipping art home.", "Art delivery"],
    "shop/local-makers":["Explore the artist and process behind a favorite piece.", "Studio techniques"],
    "shop/native-art":["Find original work and ask about edition details.", "Print editions"]
  },
  "ward-lake-cabin":{
    "business/chinook-shores-lodge":["Consider bringing your own supplies for a forest cabin stay.", "Bring supplies"],
    "outdoors":["Use the public cabin as a base for the lake trail.", "Lake trail"],
    "outdoors/public-cabins":["Save the entry code and pack cookware before arrival.", "Cabin access"],
    "stay/cabins":["Find the cabin near the Signal Creek entrance.", "Camp entrance"],
    "stay/glamping":["Choose a roof by the lake and bring your own bedding.", "Own bedding"],
    "stay":["Stay overnight in the Ward Lake recreation area.", "Overnight stay"]
  },
  "alaska-travelers":{
    "business/clover-pass-resort":["Check the drive to the marina from a private rental.", "Drive to docks"],
    "business/inn-at-creek-street":["Explore neighborhoods beyond the downtown boardwalk.", "Beyond Creek Street"],
    "business/signal-creek-campground":["Consider a rental home after your time at the campground.", "After camping"],
    "business/super-8-ketchikan":["Compare a single night in town with a longer home stay.", "Longer stays"],
    "business/the-landing-hotel":["Ask about a rental ready for your ferry arrival.", "Ferry arrivals"],
    "stay":["Choose a neighborhood that suits the first trip each morning.", "Location options"],
    "stay/vacation-rentals":["Match check-in dates to an overnight or early arrival.", "Early access"]
  },
  "island-wings-air-service":{
    "business/family-air-tours":["Compare another carrier’s Misty Fjords sightseeing schedule.", "Alternate flight"],
    "business/kawanti-adventures":["View Southeast Alaska’s forest and inlets from a floatplane.", "Inlet views"],
    "tours/floatplane":["Check the weather plan for a flight toward Misty Fjords.", "Weather plan"],
    "tours":["Match a scenic flight with your cruise departure deadline.", "Cruise timing"]
  },
  "bering-sea-crab-tour":{
    "business/family-air-tours":["See a commercial fishing deck after your sightseeing flight.", "Working deck"],
    "business/island-wings-air-service":["Add a water-based excursion to your Misty Fjords plans.", "Water excursion"],
    "business/kawanti-adventures":["Compare a working boat demonstration with a rainforest outing.", "Boat demonstration"],
    "business/ketchikan-kayak-company":["Let a crew demonstrate deck work after paddling under your own power.", "Crew at work"],
    "business/temsco-helicopters-ketchikan":["Explore fishing traditions during the water portion of a visit.", "Fishing heritage"],
    "tours/boat":["Watch the crew work aboard the Aleutian Ballad.", "Aleutian Ballad"],
    "tours/cruise-excursions":["Locate the boat and arrive in time for dockside check-in.", "Dock check-in"],
    "tours":["Commercial crabbing demonstrations on a seasonal sailing.", "Seasonal sailing"]
  },
  "kawanti-adventures":{
    "business/family-air-tours":["Explore the rainforest on foot after seeing it from above.", "Forest walk"],
    "business/island-wings-air-service":["Ask about a land-based outing through the sanctuary.", "Land excursion"],
    "outdoors":["Consider a guided forest walk for a closer look at wildlife.", "Animal signs"],
    "outdoors/wildlife-viewing":["Learn which signs of animal activity to watch for.", "Viewing tips"],
    "tours/guided-walking":["Ask about trail surfaces and rest stops with your guide.", "Walking pace"],
    "tours":["Pair rainforest interpretation with a chance to see bears.", "Bear habitat"],
    "tours/wildlife":["Check seasonal wildlife activity at the rainforest sanctuary.", "Seasonal activity"]
  },
  "ketchikan-mining-company":{
    "business/fish-creek-company":["Look for more jewelry near the docks on Front Street.", "Front Street jewelry"],
    "business/salmon-etc":["Compare a jewelry keepsake with packaged seafood gifts.", "Keepsake stop"],
    "business/tongass-outfitters":["Check Front Street for smaller gifts after buying gear.", "Smaller gifts"],
    "shop/gift-shops":["Browse keepsakes a short walk from the waterfront.", "Near the docks"],
    "shop":["Ask about seasonal service at 30 Front Street.", "Seasonal opening"],
    "shop/jewelry":["Check sizing and aftercare before leaving port.", "Resizing"]
  },
  "salmon-etc":{
    "business/fish-creek-company":["Look for edible gifts on Mission Street.", "Edible gifts"],
    "business/ketchikan-mining-company":["Take home a taste of Alaska after shopping on Front Street.", "Local flavors"],
    "shop/gift-shops":["Choose packaged seafood and gifts for the kitchen.", "Kitchen gifts"],
    "shop":["Compare package sizes for the journey back home.", "Package size"],
    "shop/seafood-products":["Ask which products travel well without refrigeration.", "Storage advice"]
  },
  "the-tipsy-crab":{
    "business/fishes-and-dishes":["Compare trailer service with takeout on Main Street.", "Takeout"],
    "food/cruise-port":["Ask about pickup at number 109 near the docks.", "Pier pickup"],
    "food":["Choose a shared crab boil in the downtown district.", "Crab boil"],
    "food/restaurants":["Check current portions and prices for your table.", "Group pricing"],
    "food/seafood":["Find out which crab is available for today’s boil.", "Crab selection"]
  },
  "ketchikan-visitors-bureau":{
    "business/highlander-laundromat":["Plan a waterfront walk around your laundry stop.", "Walking map"],
    "business/peacehealth-medical-center":["Get a map of the downtown visitor area.", "Visitor information"],
    "business/petro-one-town-center":["Ask for a walking route before leaving the waterfront.", "Town walk"],
    "local-services":["Pick up local directions for your remaining errands.", "Local directions"],
    "local-services/visitor-centers":["Find the open information point nearest your ship.", "Closest visitor desk"]
  },
  "peacehealth-medical-center":{
    "business/highlander-laundromat":["Confirm the right hospital entrance on Tongass Avenue.", "Hospital entrance"],
    "business/ketchikan-visitors-bureau":["Ask the hospital for department-specific directions.", "Department contacts"],
    "business/petro-one-town-center":["Locate the medical center before driving across town.", "Medical directions"],
    "local-services":["Arrange a drop-off for a scheduled hospital appointment.", "Appointment drop-off"],
    "local-services/medical":["Call the department for directions to its check-in desk.", "Check-in location"]
  },
  "petro-one-town-center":{
    "business/highlander-laundromat":["Refuel before continuing to the airport ferry.", "Ferry fuel"],
    "business/ketchikan-visitors-bureau":["Mark a town-side fuel stop on your driving route.", "Driving route"],
    "business/peacehealth-medical-center":["Find gasoline or diesel farther along Tongass Avenue.", "Gas and diesel"],
    "local-services/fuel":["Top off the tank before joining the vehicle queue.", "Vehicle queue"],
    "local-services":["Locate the pumps at 4161 North Tongass Highway.", "Town Center pumps"]
  },
  "airport-ferry":{
    "business/inter-island-ferry-authority":["Use a different terminal for the airport crossing.", "Flight transfer"],
    "transportation/airport-ferry":["Check the first run from town and final return from Gravina.", "First and last runs"],
    "transportation/ferry":["Cross Tongass Narrows on foot or in a vehicle.", "Vehicle crossing"],
    "transportation":["Connect with the airport from 4171 Tongass Avenue.", "Airport connection"]
  },
  "fish-creek-company":{
    "business/ketchikan-mining-company":["Compare jewelry at number 13 on the boardwalk.", "Boardwalk jewelry"],
    "business/salmon-etc":["Look for a keepsake on Creek Street after shopping for food.", "Creek Street gifts"],
    "business/tongass-outfitters":["Explore artwork and gifts after a stop for outdoor gear.", "Artwork stop"],
    "shop/gift-shops":["Ask about packing a fragile gift for the voyage.", "Fragile purchases"],
    "shop":["Look for art and jewelry near the boardwalk shops.", "Art and jewelry"],
    "shop/jewelry":["Check if a piece from the website is in store.", "In-store stock"],
    "shop/local-makers":["Ask which artists made the pieces on display.", "Local artists"]
  },
  "highlander-laundromat":{
    "business/ketchikan-visitors-bureau":["Check the last wash before setting off on a town walk.", "Last wash"],
    "business/peacehealth-medical-center":["Plan time for a wash between errands on Tongass Avenue.", "Cycle times"],
    "business/petro-one-town-center":["Refresh clothing before the next leg of a road trip.", "Road trip laundry"],
    "local-services":["Confirm machine size and payment options for a large load.", "Large machines"],
    "local-services/laundry":["Ask about showers and the final dryer cycle at number 2703.", "Shower access"]
  },
  "sourdough-cab-company":{
    "business/ketchikan-yellow-taxi":["Check another dispatch option for a large group.", "Group rides"],
    "transportation":["Request a taxi online or by automated dispatch.", "Online request"],
    "transportation/taxis":["Count bags and passengers before booking a cab.", "Baggage space"]
  },
  "signal-creek-campground":{
    "business/settlers-cove-state-recreation-site":["Try forest camping beside Ward Lake for another night.", "Forest alternative"],
    "outdoors/camping":["Check individual campsite details and vehicle limits.", "Site dimensions"],
    "outdoors":["Pitch a tent near the Ward Lake walking route.", "Lakeside trail"],
    "stay/campgrounds":["Compare gravel pad lengths before choosing a site.", "Gravel parking"],
    "stay":["Save the route into camp from Ward Lake Road.", "Camp access"],
    "stay/rv-parks":["Measure your tow vehicle and trailer together for the site.", "Trailer space"]
  },
  "dalin-charters-guiding":{
    "business/settlers-cove-state-recreation-site":["Discuss field transport with a guide based in town.", "Field transport"],
    "business/ward-lake-cabin":["Check outfitter availability for a separate guided trip.", "Guide availability"],
    "hunting":["Share your party size and dates for a written trip estimate.", "Trip quote"],
    "outdoors/hunting-outfitters":["Ask about gear, field transfers and return arrangements.", "Outfitting"],
    "outdoors":["Compare a guided hunt with your existing travel schedule.", "Guided hunt"]
  },
  "settlers-cove-state-recreation-site":{
    "business/signal-creek-campground":["Explore a coastal campsite instead of staying by the lake.", "Coast camping"],
    "outdoors/camping":["Check access at the northern end of the road.", "Road access"],
    "outdoors":["Combine shore views with a walk through the woods.", "Shore and forest"],
    "stay/campgrounds":["Contact the district about current campsite availability.", "Site availability"],
    "stay":["Consider a night near the coast beyond North Tongass.", "Coastal stay"]
  },
  "ketchikan-yellow-taxi":{
    "business/sourdough-cab-company":["Ask another dispatcher about a multi-stop sightseeing fare.", "Sightseeing fare"],
    "transportation":["Arrange a ride from downtown or the Ward Cove terminal.", "Cruise terminals"],
    "transportation/taxis":["Confirm the cost of waiting between sightseeing stops.", "Waiting charges"]
  },
  "the-landing-hotel":{
    "business/super-8-ketchikan":["Compare Sea Level Drive lodging with a room by the ferry.", "Ferry lodgings"],
    "food":["Consider a hotel meal near the long-distance ferry docks.", "Hotel meals"],
    "food/restaurants":["Check dining hours before an early sailing.", "Morning dining"],
    "stay/hotels":["Look across from the Inter-Island terminal for a room.", "Near Hollis ferry"],
    "stay":["Stay close to ferry departures for Prince of Wales Island.", "Island connection"]
  },
  "super-8-ketchikan":{
    "business/the-landing-hotel":["Check the hotel shuttle for your airport arrival.", "Airport shuttle"],
    "stay/hotels":["Ask about laundry and transport from the airport crossing.", "Guest laundry"],
    "stay":["Look for waterfront accommodations on Sea Level Drive.", "Waterfront stay"],
    "stay/motels":["Confirm late check-in after the ferry ride into town.", "Late arrival"]
  },
  "safeway-ketchikan":{
    "food/bakeries":["Check when the first bakery orders are ready.", "Bakery pickup"],
    "food/groceries":["Plan a Tongass Avenue pickup for cabin provisions.", "Cabin provisions"],
    "food":["Stock up on breakfast and lunch items before going north.", "Boat lunches"],
    "local-services":["Combine grocery collection with a separate pharmacy stop.", "Two counters"],
    "local-services/pharmacy":["Confirm counter hours and breaks before collecting a prescription.", "Pharmacy breaks"]
  },
  "baleen-brewing-co":{
    "food/breweries":["Check the current taps and Mill Street service hours.", "Tap list"],
    "food":["Meet at the downtown brewery before an evening walk.", "Brewery meetup"]
  },
  "fishes-and-dishes":{
    "food/food-trucks":["Get the trailer’s latest location and closing time.", "Trailer location"],
    "food":["Pick up a mobile kitchen meal between waterfront stops.", "Mobile lunch"],
    "food/seafood":["Look for local seafood served from a traveling kitchen.", "Seafood trailer"]
  },
  "good-fortune-chinese-restaurant":{
    "food":["Plan a Chinese takeout stop at number 4 on the boardwalk.", "Boardwalk takeout"],
    "food/restaurants":["Ask about dining in or collecting an online order.", "Online ordering"]
  },
  "heen-kahidi-dining-room-cape-fox-lodge":{
    "food":["Choose an uphill lunch stop at Cape Fox Lodge.", "Hillside dining"],
    "food/restaurants":["Compare the weekday and weekend lunch schedules.", "Lunch service"]
  },
  "downtown-shuttle":{
    "transportation":["Use the seasonal route between downtown stops.", "Town route"],
    "transportation/shuttles":["Identify the marked stop nearest your cruise berth.", "Marked stops"]
  },
  "tongass-outfitters":{
    "shop":["Find wet-weather clothing at the downtown shop.", "Outdoor clothing"],
    "shop/sporting-goods":["Check rain gear fit over a warm base layer.", "Rain gear"]
  },
};
