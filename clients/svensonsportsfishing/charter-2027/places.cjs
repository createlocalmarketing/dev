/* Build-time local field guide. Listing facts stay in the source listing or contacts.
   These prompts are questions for visitors, never claims about availability. */
const fs = require('node:fs'), path = require('node:path'), contacts = require('./contacts.cjs');
const keyed = rows => Object.fromEntries(rows.trim().split('\n').map(s=>s.split('|')));
const tips=keyed(`
108-tap-house-burger-bar|Stopping for a burger between tours? Ask for the current kitchen wait before you take a table on Main Street. Set a time to leave for your next meeting point.
5th-day-taxidermy|Before leaving the field, ask the taxidermist how they want your specimen prepared. Agree on a handoff location and get the return shipping quote separately.
airport-ferry|Budget for two waits on a round trip. Check the sailing to Gravina Island against your airline’s bag cutoff and the return sailing against any ride you’ve booked in town.
airport-lounge-snack-bar|This is a terminal stop. If your party is split across the ferry, agree on a meeting point and check which side of security serves food before heading through.
alaska-air-cargo|For a boxed catch, ask which freight counter takes it, when it must arrive and who can collect it at the other end. Confirm the box dimensions before packing.
alaska-car-rental-ketchikan|This pickup is on the town side. If you’re flying in, plan how you’ll get from the airport ferry to the rental counter with your bags.
alaska-eagle-arts|Look for Suite 3 at number 5 on the boardwalk. If you find a piece you like, ask about the artist, the process and how to carry it home.
alaska-fish-house|Use Salmon Landing as your meeting point. If you have a charter after lunch, check how much time you have for the ride north to Clover Pass before ordering.
alaska-fishing-company-processing-shipping|Ask for a quote using your expected weight. Separate cutting, vacuum packing, freezing and freight so you can compare delivery with checking a box on your flight.
alaska-legends-cider-wine|If one person is driving back up North Tongass, arrange a ride for the group before settling in on Dock Street.
alaska-travelers|Ask for the neighborhood before booking. Compare the first morning’s drive to Clover Pass and the final day’s trip back to the airport ferry.
annabelles-keg-chowder-house|Coming back from a wet day on the water? Ask about a table for your whole boat and whether chowder is still being served when you expect to arrive.
baleen-brewing-co|Confirm the Mill Street opening time for your specific port day. If your group also needs lunch, check what food is available before choosing a meeting spot.
bering-sea-crab-tour|Compare the crab boat demonstration with a hands-on fishing charter before booking. Ask which berth to meet at and when passengers step ashore.
budget-car-rental-ketchikan-airport|Plan a vehicle crossing in both directions if you’ll be driving on the Ketchikan side. Check the return cutoff and ferry schedule before choosing a flight.
cape-fox-lodge|If you plan to reach the lodge from Creek Street with luggage, ask the front desk which hillside entrance to use and how to get there from your berth.
cape-fox-tours|Ask which demonstrations are planned for your visit to Saxman. Follow your host’s guidance about when you may take photographs.
chinook-shores-lodge|Tell the lodge how many days you’ll fish. Ask how much freezer space your cabin can use and how early you can collect boxes on departure day.
clover-pass-resort|If you’re fishing with Svenson, check your confirmation for the meeting point at the marina. Ask the resort about catch drop-off hours before leaving the dock.
dalin-charters-guiding|Send your target dates and group size. Request a written breakdown of transport, field gear and arrangements for bringing meat back to town.
downtown-shuttle|Find the stop nearest your berth, then check the last return trip. If your ship docks at Ward Cove, confirm that connection separately.
dsantas-restaurant|Meeting separate groups after shopping? Share the exact Dock Street address and check the table wait for the last people to arrive.
family-air-tours|Tell the operator whether you want a sightseeing flight or transport with equipment. Confirm the weight allowance and where rented gear must be returned.
fat-stans-sports-bar-pizzeria|For a group pizza order, check pie sizes and pickup timing. Share the unit number on Spruce Mill Way with whoever is collecting the order.
fedex-ship-center|Ask for the final outbound collection for your ZIP code. A counter can still be open after the last departure for your destination.
fish-creek-company|Keep number 13 as your boardwalk meeting spot. If a gift is too bulky for your cabin bag, ask the shop about packing or shipping before buying.
fishes-and-dishes|Check the trailer’s most recent location and service time for today. Save that exact pickup point before walking over from the docks.
good-fortune-chinese-restaurant|Number 4 makes a useful lunch meeting point for a group exploring Creek Street separately. Ask how long a shared order will take before your return walk.
heen-kahidi-dining-room-cape-fox-lodge|Use the lodge entrance when arranging your ride. Ask the front desk which meal service fits your charter return time.
highlander-laundromat|Count backward from your ride to the marina for both a wash and a dry cycle. Ask about oversized loads before bringing bulky outerwear.
inn-at-creek-street|Get the front desk address and the address of your particular room. Ask where a driver can meet you for an early charter pickup.
inter-island-ferry-authority|For Prince of Wales Island, check your sailing direction, vehicle reservation and check-in deadline together. Use the correct terminal on Tongass Avenue.
island-wings-air-service|Ask how a weather delay at Misty Fjords affects your return to town. Give the operator your ship’s all-aboard time before choosing a departure.
kawanti-adventures|Ask which sections of the sanctuary walk have steps or uneven footing and how much of the visit is under cover in the rain.
ketchikan-fishing-company-processing|If you fished with another captain, confirm whether the team accepts outside catches and where the handoff takes place before bringing your fish over.
ketchikan-kayak-company|Confirm whether you check in on Water Street or at the launch. Ask what to wear under the provided gear and where you can leave a day bag.
ketchikan-mining-company|For jewelry, ask about sizing, materials and care. Keep the store contact with your receipt in case you need an adjustment after the cruise.
ketchikan-visitors-bureau|Bring your ship name, berth and all-aboard time. Ask staff to mark a walking route and a meeting point for the ride back on a town map.
ketchikan-yellow-taxi|For a sightseeing ride, tell dispatch which stops matter most and the latest time you can return. Confirm how waiting time is billed.
lesters-wild-game-processing|Ask which cuts the processor accepts, how they want each package labeled and how long the finished order can be held for pickup.
peacehealth-medical-center|For a scheduled visit, confirm the department entrance and check-in location before arranging your driver’s drop-off on Tongass Avenue.
petro-one-town-center|If you’re returning a rental car across the ferry, allow time to refuel on the town side and keep your receipt with the rental agreement.
safeway-ketchikan|Picking up lunch for the boat? Check with your captain about food, drinks and cooler space first. Allow extra time for a separate pharmacy stop.
salmon-etc|Compare package sizes and storage instructions. If you’re buying seafood for the flight home, ask which products travel without refrigeration.
settlers-cove-state-recreation-site|Plan your return ride from the north end of the road before setting out. Check which campsite access routes are open for your dates.
signal-creek-campground|Match your vehicle and trailer length to the specific site. Keep your site number and reservation handy when leaving town for Ward Lake.
sourdough-cab-company|Give dispatch your berth or hotel entrance, the number of anglers and the number of fish boxes. Confirm a return pickup point as well.
super-8-ketchikan|For a late arrival on Sea Level Drive, tell the hotel your expected ferry crossing and check how to collect your room key.
temsco-helicopters-ketchikan|Ask when the weather decision is made and where to meet the pickup. Check the operator’s bag policy before carrying gear off the ship.
the-landing-hotel|Coordinate the town-side ferry arrival with check-in. If you leave before breakfast, ask about early bag collection and transport back to the terminal.
the-tipsy-crab|Ask what is included in today’s crab boil, how it is portioned and the price for your group before ordering on Main Street.
tongass-historical-museum|Interested in the fleet after a charter? Ask which exhibits cover commercial fishing and how much time to allow before the last admission.
tongass-outfitters|Bring the layers you’ll wear on the boat when trying on rain gear. Check that you can reach forward and bend comfortably in the jacket.
totem-heritage-center|Leave time to read the histories of individual poles. Ask staff about current demonstrations and photography guidance in the gallery.
ward-lake-cabin|Save the access directions before leaving town. Check the reservation for the walking distance from parking, the sleeping setup and the water supply.
`);
const intros=keyed(`
galleries|Look for Alaska Eagle Arts at 5 Creek Street and ask about the artists behind the work.
historic-sites|Plan a visit to Saxman Native Village with a local host. Check the meeting point in Ketchikan when arranging transport.
museums|Explore town history on Dock Street or spend time with the historic poles on Deermount Street.
performances|Ask Cape Fox Tours which performances are scheduled for your particular visit to Saxman.
tlingit-culture|Visit Saxman with a host or learn the stories of the poles at the Totem Heritage Center.
bakeries|Picking up baked goods for the boat? Check the bakery counter’s opening time on Tongass Avenue.
bars|Choose between a burger on Main Street, cider on Dock Street or pizza on Spruce Mill Way.
breweries|Stop on Mill Street for Baleen Brewing. Ask about seasonal hours and the day’s tap list.
cafes|Plan a coffee stop at the airport terminal while you wait for a flight.
cruise-port|Start at your berth. Pick a waterfront table or head into town, keeping time for the walk back.
food-trucks|Find the Fishes and Dishes trailer by checking its pickup location for today.
groceries|Pick up lunch and snacks on Tongass Avenue before heading north to the marina.
restaurants|Meet for chowder on Front Street, pizza near the waterfront or dinner above Creek Street.
seafood|Compare a table at Salmon Landing, Front Street chowder and a Main Street crab boil.
fish-cut-pack-ship|Ask about outside catches, processing by weight and the last drop-off before your flight.
fish-freezing-storage|Staying at Chinook Shores? Ask how much freezer space is available during your stay.
game-meat-processing|Coordinate intake on Ridgewood Street before bringing your game back to town.
taxidermists|Set up a specimen handoff in advance and ask for a separate quote for shipping the finished mount.
trophy-freight|Confirm freight acceptance, packing and documentation with the airport counter before arranging a drop-off.
fuel|Refuel on the town side before getting in line for the vehicle ferry.
laundry|Plan for both a wash and a dry cycle on Tongass Avenue before your next day on the water.
medical|Find the medical center on Tongass Avenue and confirm the entrance for your appointment.
pharmacy|Check the Safeway pharmacy counter’s own schedule before collecting a prescription.
visitor-centers|Take your berth and sailing time to the downtown visitor bureau for help planning a walk.
camping|Compare a forest campsite by Ward Lake with a coastal stay at the north end of the road.
equipment-rentals|Contact Family Air Tours about equipment availability and where to collect and return it.
fishing-rentals|Ask Clover Pass Resort about boat availability and what gear comes with a rental.
hunting-outfitters|Talk through your dates, field transport and gear with a Ketchikan outfitter.
public-cabins|Check the Ward Lake cabin reservation for access directions and the supplies you’ll need overnight.
wildlife-viewing|Explore the rainforest on foot. Ask the guide what to look for during your month of travel.
gift-shops|Browse Creek Street art, Front Street jewelry and seafood gifts for the trip home.
jewelry|Try the boardwalk on Creek Street or start near the cruise docks on Front Street.
local-makers|Explore Creek Street and ask who made a piece and where it was produced.
native-art|Find Alaska Eagle Arts on the boardwalk and ask about each artist’s community and materials.
seafood-products|Choose gifts for the kitchen and check storage instructions for the journey home.
sporting-goods|Fill gaps in your rain gear before heading out on the water or into the forest.
cabins|Compare a waterfront lodge stay with a public-use cabin in the woods by Ward Lake.
campgrounds|Pick the coast at Settlers Cove or a forest site at Signal Creek. Check access for your vehicle.
cruise-area|Stay on Creek Street or above downtown. Ask for the exact entrance when booking your transfer.
glamping|Looking for a roof instead of a tent? These are cabin alternatives. Check bedding and utilities with each host.
hotels|Choose a hillside stay above downtown, a waterfront room or a base near the airport ferry.
inns|Find a room on Creek Street and check which building handles your arrival.
lodges|Compare the hillside above downtown with a stay closer to the docks in North Tongass.
motels|Look at Sea Level Drive for an overnight stop between a flight and your charter.
rv-parks|Considering Signal Creek? Check individual campsite dimensions and utility information before bringing an RV.
vacation-rentals|Compare homes by neighborhood, then check the drive to Clover Pass for an early departure.
boat|See the working side of the fleet aboard a crab boat. Check the sailing time against your port schedule.
cruise-excursions|Get on a crab boat, paddle a kayak or fly above the islands. Compare pickup points and return times.
floatplane|Compare flightseeing plans and ask about weather changes before scheduling another excursion.
guided-walking|Ask about the trail surface and walking distance at the Alaska Rainforest Sanctuary.
helicopter|Check pickup and flight windows for a view of Southeast Alaska from the air.
kayak|Plan a paddle from Ketchikan and confirm the trip’s launch and check-in points.
wildlife|Look for wildlife on a guided forest walk. What you see varies with the season and the day.
airport-ferry|Check the crossing between the Tongass Avenue terminal and the airport on Gravina Island.
car-rentals|Choose an airport pickup with a vehicle ferry crossing or collect a car in town on Tongass Avenue.
courier|Compare an airport freight handoff with a North Tongass parcel drop-off.
ferry|Going to the airport or Prince of Wales Island? The two crossings use different terminals on Tongass Avenue.
shuttles|Find the downtown shuttle and check whether you also need a transfer from Ward Cove.
taxis|Share your pickup location, party size and luggage count with dispatch before a ride to the marina.
`);
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const plain=s=>s.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&#x27;',"'").replaceAll('&quot;','"').trim();
const paths={
 camera:'M3 6h4l2-3h6l2 3h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v5 M12 7.5v.2',
 site:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20 M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z',
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16M15 5v16',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 save:'M5 3h14v18l-7-5-7 5z',
 call:'M4 3H9L11 9 8 11Q9 14 13 16L15 13 21 15V20C21 24 1 19 3 4Z',
 open:'M5 19 19 5M6 5H19V18',arrow:'M4 12H20M13 5L20 12 13 19',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 3'
};
const icon=key=>`<svg class="kp-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
const records={};
const businessDir=path.join(__dirname,'directory/business');
for (const id of fs.readdirSync(businessDir)) {
  if (!fs.existsSync(path.join(businessDir,id,'index.html')))continue;
  const src=fs.readFileSync(path.join(businessDir,id,'index.html'),'utf8').split('class="dr-profile"')[1].split('</aside>')[0];
  const grab=re=>plain(src.match(re)?.[1]||'');
  const info=contacts[id]||{};
  const title=grab(/<h1>(.*?)<\/h1>/s), area=grab(/<aside><h2>(.*?)<\/h2>/s), street=info.address&&!/\b(Ketchikan|Saxman)\b/i.test(info.address)?info.address+', Ketchikan, AK':info.address||grab(/<aside>.*?<p>(.*?)<\/p>/s);
  const url=info.url||grab(/class="dr-links"><a href="([^"]+)"/), phone=info.phone||grab(/href="tel:([^"]+)"/).replace(/^\+1-907-/,'(907) ');
  const precise=/^\d+\s/.test(street);
  const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(precise?street:title+', '+street);
  records[id]={title,area,street,precise,map,url,phone,info,previous:grab(/<aside>.*?<p>(.*?)<\/p>/s)};
}
const external=(href,label,css='')=>`<a class="${css}" href="${escape(href)}" target="_blank" rel="noopener noreferrer nofollow">${label}</a>`;
function phoneLink(b,css=''){
  if(!b.phone)return '';
  const number=b.phone.replace(/\D/g,'');
  return `<a class="${css}" href="tel:+${number.length===10?'1':''}${number}" aria-label="Call ${escape(b.title)} at ${escape(b.phone)}">${icon('call')}<b class="kp-number">${escape(b.phone)}</b><b class="kp-dial">Call</b></a>`;
}
function webLink(b,css=''){
  const label=/visitktn.com|alaskafieldguide/.test(b.url)?'Visitor guide':/recreation.gov|reserveamerica/.test(b.url)?'Reservations':'Website';
  return external(b.url,icon('site')+label,css);
}
const source=b=>b.info.source&&b.info.date?external(b.info.source,'Contact source checked '+escape(b.info.date)+icon('open'),'kp-source'):'';
const save=id=>`<button type="button" data-kp-save="${id}" aria-pressed="false" aria-label="Save ${escape(records[id].title)}" hidden>${icon('save')}<b>Save</b></button>`;
const day=`<button type="button" class="kp-day" data-kp-day hidden>${icon('map')} My Ketchikan day <b data-kp-count>0</b></button>`;
const dialog=`<dialog id="kp-day" aria-labelledby="kp-title"><div><button type="button" data-kp-close aria-label="Close my day">×</button><span class="kicker">Ketchikan • Alaska</span><h2 id="kp-title">My Ketchikan day</h2><p id="kp-policy">Saved on this device. Move stops into the order you’ll visit them and copy your plan to share.</p><ol id="kp-list"></ol><button type="button" class="btn teal" id="kp-copy">Copy my day</button><textarea readonly id="kp-text" aria-label="Copy your day" hidden></textarea><p id="kp-status" role="status"></p></div></dialog>`;
const plans=[
 ['Creek Street','A boardwalk stroll','Start at the gallery at number 5, browse jewelry at 13 and head back to number 4 for lunch.','creek-street','Creek Street boardwalk','alaska-eagle-arts fish-creek-company good-fortune-chinese-restaurant'],
 ['Downtown','A taste of the port','Get a walking map at the waterfront, explore fishing history on Dock Street and finish with seafood at Salmon Landing.','alaska-fish-house','Waterfront dining in Ketchikan','ketchikan-visitors-bureau tongass-historical-museum alaska-fish-house'],
 ['Overnight • By car','A night at Ward Lake','Pick up provisions on Tongass Avenue, then head out to the woods. Reserve a Signal Creek site before you leave town.','tongass-trail','A trail in the Tongass National Forest','safeway-ketchikan signal-creek-campground']
];
const planCards=`<div class="kp-plans" id="day-ideas"><div class="kp-header"><h2>Three ways to spend a day</h2>${day}</div><div class="kp-routes">${plans.map(([label,title,desc,img,alt,ids])=>`<article><div class="kp-photo"><img src="/assets/ketchikan-${img}.webp" loading="lazy" width="640" height="427" alt="${alt}"><strong>${label}</strong></div><div class="kp-itin"><h3>${title}</h3><p>${desc}</p><ol>${ids.split(' ').map(id=>`<li><a href="/directory/business/${id}/">${escape(records[id].title)}</a></li>`).join('')}</ol><button type="button" class="kp-add" data-kp-add="${ids}" hidden>${icon('save')} Save ${ids.split(' ').length} stops</button></div></article>`).join('')}</div></div>`;
const cards=/<article (data-cat="[^"]*"[^>]*)><a href="([^"]*?directory\/business\/([^"/]+)\/)">(<small>.*?<\/small>)<h3>(.*?)<\/h3><p>(.*?)<\/p><span>.*?<\/span><\/a><\/article>/gs;
// Context photos illustrate the district or activity, never a substitute for a venue photo.
const scenes={
 binocularsView:['sv-ktn-binoculars','A passenger looking out from a ship’s deck through binoculars'],
 eagleView:['sv-ktn-eagle','A bald eagle perched in tall grass in Alaska'],
 portView:['sv-ktn-port','Downtown Ketchikan as seen from a ship’s rail'],
 floatplaneView:['sv-ktn-floatplane','Floatplane crossing the Ketchikan waterfront'],
 valleyView:['sv-ktn-valley','Forested valley on Revillagigedo Island'],
 harborView:['sv-ktn-harbor','Fishing boats under snowy peaks in Ketchikan harbor'],
 creekView:['sv-ktn-creek','Whitewater over rocks in Ketchikan Creek'],

 shuttle:['ketchikan-downtown-shuttle','Bus on a downtown Ketchikan street'],
 lodging:['ketchikan-ketch-inn','Waterfront lodging at the Ketch Inn'],
 homes:['ketchikan-hillside-homes','Homes on a wooded hillside in Ketchikan'],
 museum:['ketchikan-historical-museum','Tongass Historical Museum from the street'],
 jewelry:['ketchikan-local-jewelry','Display cases in a Ketchikan jewelry shop'],
 festival:['ketchikan-blueberry-festival','A crowd at the Ketchikan Blueberry Festival'],
 walk:['ketchikan-rainforest-tour','A group walking a path through the rainforest'],
 creek:['ketchikan-creek-street','Shops on the Creek Street boardwalk'],
 town:['guest-trip','Ketchikan waterfront and cruise berths from above'],
 meal:['ketchikan-alaska-fish-house','Entrance to Alaska Fish House on the Ketchikan waterfront'],
 trail:['ketchikan-tongass-trail','Walking trail in Tongass National Forest'],
 forest:['boat-halibut','Forested islands and a boat in the channel near Ketchikan'],
 water:['boat-salmon','A boat turning in the waters outside Ketchikan'],
 boat:['hero-poster','A charter boat and its wake in Southeast Alaska'],
 van:['shuttle','Svenson charter shuttle at the marina'],
 catch:['combo-trip','Anglers with their catch at Clover Pass Marina'],
 salmon:['salmon-action','An angler holds a salmon at the dock'],
 history:['fishing-report','An older photograph of anglers on the dock in Ketchikan'],
 gear:['boat-gear','An angler handling a rod on a Svenson charter']
};
const groups={
 food:['meal','Chowder, crab boils and craft beer.'],stay:['lodging','From Creek Street to lakeside cabins.'],
 transportation:['shuttle','Ferries, shuttles and island rides.'],'game-care':['catch','Packing, freezer space and freight.'],
 tours:['floatplaneView','Rainforest walks, flights and boat trips.'],outdoors:['trail','Campsites and forest trails.'],
 culture:['festival','Town history, galleries and Tlingit culture.'],shop:['jewelry','Boardwalk finds and outdoor gear.'],
 'local-services':['harborView','Errands, fuel and visitor information.'],hunting:['valleyView','Field transport and guide services.']
};
const byScene={
 meal:'cruise-port restaurants',town:'local-makers historic-sites cafes medical visitor-centers cruise-area airport-ferry courier floatplane game-meat-processing',
 creek:'galleries native-art inns bars food-trucks laundry',jewelry:'jewelry',festival:'bakeries',
 shuttle:'shuttles fuel breweries groceries',van:'taxis cruise-excursions',
 trail:'camping campgrounds public-cabins glamping rv-parks taxidermists',walk:'wildlife-viewing guided-walking',
 museum:'museums tlingit-culture',forest:'helicopter hunting-outfitters ferry wildlife',
 gear:'sporting-goods fishing-rentals',salmon:'seafood-products fish-cut-pack-ship seafood',
 lodging:'cabins hotels lodges fish-freezing-storage',homes:'vacation-rentals',
 water:'kayak equipment-rentals',boat:'boat',catch:'trophy-freight'
};
const imageLabels={
 portView:'From the ship',binocularsView:'Cruise day',floatplaneView:'Ketchikan',creekView:'Ketchikan Creek',eagleView:'Alaska wildlife',valleyView:'Island valley',harborView:'Harbor',
 shuttle:'Downtown',lodging:'Ketch Inn',homes:'Hillside homes',museum:'Tongass Museum',jewelry:'Local jewelry',
 festival:'Blueberry Festival',walk:'Rainforest',creek:'Creek Street',town:'Waterfront',meal:'Alaska Fish House',
 trail:'Tongass trail',forest:'Island waters',water:'Inside Passage',boat:'Charter boat',van:'Svenson shuttle',
 catch:'Clover Pass',salmon:'Local catch',gear:'On the water',history:'Dockside'
};
const cardScene={floatplane:'floatplaneView',wildlife:'eagleView','wildlife-viewing':'eagleView',helicopter:'valleyView','public-cabins':'valleyView','hunting-outfitters':'valleyView','cruise-area':'portView','cruise-port':'portView','cruise-excursions':'binocularsView','visitor-centers':'portView','fishing-rentals':'harborView',fuel:'harborView',ferry:'harborView','airport-ferry':'floatplaneView',camping:'creekView',campgrounds:'valleyView','equipment-rentals':'harborView','gift-shops':'creek','performances':'town','car-rentals':'shuttle','pharmacy':'shuttle',motels:'town'};
// Keep verified photos separate from editorial views of the area. Only the
// former describe a business. The same selection follows each place everywhere.
const listingPhoto={'alaska-fish-house':'meal','tongass-historical-museum':'museum','downtown-shuttle':'shuttle'};
const localViews=keyed(`
108-tap-house-burger-bar|portView
5th-day-taxidermy|valleyView
airport-lounge-snack-bar|floatplaneView
alaska-air-cargo|town
alaska-car-rental-ketchikan|harborView
alaska-eagle-arts|creek
alaska-fishing-company-processing-shipping|salmon
alaska-legends-cider-wine|harborView
alaska-travelers|homes
annabelles-keg-chowder-house|shuttle
baleen-brewing-co|creekView
bering-sea-crab-tour|harborView
budget-car-rental-ketchikan-airport|floatplaneView
cape-fox-lodge|portView
cape-fox-tours|walk
chinook-shores-lodge|forest
clover-pass-resort|catch
dsantas-restaurant|creek
dalin-charters-guiding|forest
family-air-tours|floatplaneView
fat-stans-sports-bar-pizzeria|town
fedex-ship-center|water
fish-creek-company|creekView
fishes-and-dishes|festival
good-fortune-chinese-restaurant|creek
heen-kahidi-dining-room-cape-fox-lodge|portView
highlander-laundromat|shuttle
inn-at-creek-street|creek
inter-island-ferry-authority|boat
island-wings-air-service|valleyView
kawanti-adventures|eagleView
airport-ferry|forest
ketchikan-fishing-company-processing|history
ketchikan-kayak-company|water
ketchikan-mining-company|jewelry
ketchikan-visitors-bureau|binocularsView
ketchikan-yellow-taxi|portView
lesters-wild-game-processing|trail
peacehealth-medical-center|town
petro-one-town-center|harborView
safeway-ketchikan|homes
salmon-etc|salmon
settlers-cove-state-recreation-site|walk
signal-creek-campground|valleyView
sourdough-cab-company|creek
super-8-ketchikan|town
ward-lake-cabin|trail
temsco-helicopters-ketchikan|forest
the-landing-hotel|harborView
the-tipsy-crab|portView
totem-heritage-center|creekView
tongass-outfitters|gear
`);
const locationNames={portView:'Downtown Ketchikan',floatplaneView:'Ketchikan floatplane',town:'Ketchikan waterfront',
  valleyView:'Revillagigedo Island',harborView:'Ketchikan harbor',catch:'Clover Pass Marina',shuttle:'Downtown Ketchikan',
  forest:'Ketchikan waters',history:'From the Svenson archive',jewelry:'Local jewelry display',boat:'Svenson on the water',binocularsView:'A day on the ship'};
function placePicture(key,href){
  const match=listingPhoto[key], sceneKey=match||localViews[key]||'town';
  const [image,alt]=scenes[sceneKey];
  const caption=match?records[key].title:locationNames[sceneKey]||imageLabels[sceneKey];
  const photo=`<img src="/assets/${image}.webp" alt="${escape(alt)}" width="640" height="360" decoding="async"${href?' loading="lazy"':''}>`;
  const content=href?`<a href="${href}" tabindex="-1" aria-label="View ${escape(records[key].title)}">${photo}</a>`:photo;
  return `<figure class="kp-view" data-scene="${sceneKey}">${content}<figcaption>${icon('camera')}${escape(caption)}</figcaption>${href?save(key):''}</figure>`;
}
function listingCard(attrs,href,key,label,name,desc){
  const b=records[key];
  if(b.info.address&&b.street!==b.previous)attrs=attrs.replace('data-terms="','data-terms="'+escape(b.street)+' ').replace(escape(b.previous)+'"','"');
  const address=b.precise?b.street.split(', Ketchikan')[0]+' · '+b.area:b.area;
  const contactClass='kp-contact sv-choice';
  return `<article ${attrs} class="kp-place" data-kp-id="${key}">
    ${placePicture(key,href)}
    <div class="kp-copy">
      <div class="kp-head">${label}</div>
      <h3><a href="${href}">${name}</a></h3>
      <p class="kp-street">${external(b.map,icon('pin')+'<b>'+escape(address)+'</b><u>Map</u>','kp-map')}</p>
      <p class="kp-summary">${desc}</p>
      <div class="kp-actions sv-pair sv-compact">
        ${phoneLink(b,contactClass)||webLink(b,contactClass)}
        <a class="kp-details sv-choice" href="${href}" aria-label="View details for ${name}">${icon('info')}View details</a>
      </div>
    </div>
  </article>`;
}
function scene(key,parent){
 return scenes[cardScene[key]||Object.keys(byScene).find(name=>byScene[name].split(' ').includes(key))||groups[key]?.[0]||groups[parent]?.[0]||'town'];
}
function photographic(html,parent,child){
  if(parent){
    const lead=child==='vacation-rentals'?'stay':child==='bakeries'?'cafes':parent==='culture'&&!child?'museums':child||parent;
    const [image,alt]=scene(lead,parent);
    html=html.replace(/(<section class="band">.*?<div class="frame"><img src=")[^"]+" alt="[^"]*"/s,'$1/assets/'+image+'.webp" alt="'+escape(alt)+'"');
  }
  return html.replace(/<nav class="dr-groups"[^>]*>.*?<\/nav>/s,nav=>nav.replace(/<a href="([^"]+\/([^/]+)\/)">(<svg.*?<\/svg>)([^<]+)<svg.*?<\/svg><\/a>/gs,(_,href,key,mark,label)=>{
    const chosen=scene(key,parent);
    const [image,alt]=chosen;
    const caption=parent?'<small class="kp-context">'+imageLabels[Object.keys(scenes).find(name=>scenes[name]===chosen)]+'</small>':'';
    const desc=groups[key]?.[1]||intros[key]||'';
    return `<a class="kp-category" href="${href}"><img loading="lazy" decoding="async" width="360" height="200" src="/assets/${image}.webp" alt="${escape(alt)}">${caption}<strong>${mark}${label}</strong><span>${escape(desc)}</span><b>Explore ${icon('arrow')}</b></a>`;
  }));
}

module.exports=function places(html,rel){
  if(!html.includes('class="max dr-main"')||rel.includes('submit-a-business'))return html;
  const segments=rel.split('/').filter(x=>x&&x!=='index.html'&&x!=='directory');
  const profile=segments[0]==='business',home=!segments.length;
  const id=segments[1];
  const count=(html.match(/<article data-cat=/g)||[]).length;
  html=html.replace(cards,(_,attrs,href,key,label,name,desc)=>listingCard(attrs,href,key,label,name,desc));
  if(count!==(html.match(/class="kp-place"/g)||[]).length) throw Error('Unformatted business card on '+rel);
  if(profile){
    const b=records[id];
    if(b.info.source)html=html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(raw,txt)=>{
      const node=JSON.parse(txt);
      if(node['@type']!=='Place')return raw;
      node.address=b.street;
      node.url=b.url;
      if(b.phone)node.telephone='+'+(b.phone.replace(/\D/g,'').length===10?'1':'')+b.phone.replace(/\D/g,'');
      return '<script type="application/ld+json">'+JSON.stringify(node).replaceAll('<','\\u003c')+'</script>';
    });
    const mapcopy=b.precise?'Open street address in Maps':'Search for this place in Maps';
    const aside=`<aside>${placePicture(id)}<h2>${icon('pin')}${escape(b.area)}</h2><p>${escape(b.street)}</p>${external(b.map,mapcopy+icon('open'),'text-link')}${b.precise?'':'<p class="kp-caution">Area shown. Confirm the exact meeting point before traveling.</p>'}`;
    html=html.replace(/(<nav class="dr-nav".*?)<\/nav>/s,'$1'+day+'</nav>')
      .replace(/<div class="dr-links">.*?<\/article>/s,`<div class="dr-links kp-direct"><div class="sv-pair sv-compact">${phoneLink(b,'sv-choice')}${webLink(b,'sv-choice')}</div>${save(id)}</div>${source(b)}<div class="kp-tip"><h2>${icon('map')} Plan your stop</h2><p>${escape(b.info.note||tips[id])}</p></div></article>`)
      .replace(/(<div class="dr-profile">.*?)<aside>.*?(?=<div>)/s,'$1'+aside);
  }else{
    html=photographic(html,segments[0],id);
    if(intros[id])html=html.replace(/(<section class="band">.*?<\/h1><p>).*?<\/p>/s,'$1'+escape(intros[id])+'</p>');
    html=html.replace(/(<section class="band">.*?<\/h1><p>.*?)<\/p>/s,`$1</p><a href="#directory-filters" class="btn orange">Browse ${count} ${count===1?'place':'places'} ${icon('arrow')}</a>`);
    const sort=count>1?`<label class="kp-sort">Sort by<select id="kp-sort"><option value="name">Name A–Z</option><option value="area">Neighborhood</option><option value="saved">Saved first</option></select></label>`:'';
    const before=home?`<div class="kp-header"><h2>Find a stop in Ketchikan</h2>${day}</div>`:'';
    if (!home) html=html.replace(/(<nav class="dr-nav".*?)<\/nav>/s,'$1'+day+'</nav>');
    html=html.replace('<form id="directory-filters"',before+'<form id="directory-filters"').replace('<button type="reset">Clear filters',sort+'<button type="reset">Clear filters')
      .replace('<div class="dr-count"><h2>Places to explore</h2>',(home?planCards:'')+'<div class="dr-count" id="kp-results"><h2>'+(count===1?'Local listing':'Places to explore')+'</h2>')
      .replace('<div class="dr-count"><h2>Cabin alternatives','<div class="dr-count" id="kp-results"><h2>Cabin alternatives')
      .replace('<div class="dr-cards">',`<div class="dr-cards kp-n${Math.min(count,3)}">`);
    if(home)html=html.replace('<nav class="dr-groups"',`<div class="kp-shortcuts"><a href="#kp-results">Skip to all listings ${icon('arrow')}</a><a href="#day-ideas">Day plans</a><a href="/directory/food/cruise-port/">Lunch near the docks</a><a href="/directory/game-care/fish-cut-pack-ship/">Ship your catch</a></div><nav class="dr-groups"`);
  }
  const data=Object.fromEntries(Object.entries(records).map(([slug,b])=>[slug,[b.title,b.street,b.map]]));
  return html.replace('</body>',dialog+`<script type="application/json" id="kp-records">${JSON.stringify(data).replaceAll('<','\\u003c')}</script></body>`);
};
