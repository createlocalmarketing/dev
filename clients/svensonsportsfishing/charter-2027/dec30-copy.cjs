'use strict';

// Use one complete, reviewed search description for each route. Keep descriptions
// for embedded videos, services, photos and other works independent of the page.
const copy = {
  "accessibility-statement": "Get help using the Svenson trip planner or reading a Ketchikan directory listing. Tell the crew which page gave you trouble and how they can assist you.",
  "advertise": "Help Ketchikan visitors find your business. See which contact details, directions and current service information to include in a local listing.",
  "alaska-fishing-guide/catch-care": "Decide how to get your catch home from Alaska. Compare fish processing times, pickup arrangements and shipping options with your departure schedule.",
  "alaska-fishing-guide/rockfish": "Learn the names of three rockfish you might encounter on a bottom drop in Alaska and what to ask your fishing guide before putting a line in the water.",
  "alaska-history": "Explore Ketchikan history through Indigenous place names, waterfront canneries and the changing jobs that shaped life along Southeast Alaska’s coast.",
  "alaska-hunting-guide": "Planning a hunting trip in Southeast Alaska? Find state resources for identifying the right game management unit, permits and regional contacts.",
  "blog/first-time-trolling": "Watch the rod tips and the way the boat moves on your first salmon troll in Ketchikan. Learn what to look for while the lines are in the water.",
  "blog/king-salmon-stamp": "Who needs a king salmon stamp on a Ketchikan charter? Work through the requirements for each angler before buying fishing licenses for the family.",
  "blog/last-port-fishing": "Fishing in Ketchikan on your last cruise stop? Plan where to put wet gear, how to send your catch home and what to keep handy before you board.",
  "blog/seven-anglers-two-boats": "See how seven anglers can split between two private boats in Ketchikan, read the separate group rates and coordinate a departure for both crews.",
  "blog/six-or-eight-hours": "Compare six and eight hours on a Ketchikan salmon and halibut charter. See how the extra time helps when the crew switches between fishing grounds.",
  "blog/three-hour-salmon-trip": "Fish for salmon on Gilligan’s three-hour trip in Ketchikan. See how much time to leave for travel to the marina and what you can fit in afterward.",
  "de": "Planen Sie Ihren Angelausflug ab der Clover Pass Marina in Ketchikan. Wählen Sie eine Tour auf Lachs, Heilbutt oder eine Kombination aus beiden.",
  "deals/fishing": "Price a private Ketchikan halibut charter for your group, then compare what it costs to pack and ship the catch before deciding on a fishing deal.",
  "deals/how-to-use": "Check dates, required documents and the final price of a Ketchikan deal. Learn when to mention a coupon on the first call to get an accurate quote.",
  "deals/lodging": "Compare a direct rate match and a two-night coupon at The Landing Hotel in Ketchikan using the same room type, dates and cancellation terms.",
  "deals/shopping": "Browse Ketchikan gifts, Creek Street galleries and fishing shirts. Check with the shop before you visit, as no shopping discounts are confirmed here.",
  "deals/submit-offer": "Draft a Ketchikan special with dates, eligibility and redemption details. Download a text copy for your team while the offer stays in your browser.",
  "deals/terms": "Check the provider’s dates, eligibility rules and final price for a Ketchikan deal before you pay, change a reservation or rely on an advertised offer.",
  "deals/tours": "Compare what Ketchikan flight and paddling tours include before asking for a group rate. No tour discounts are currently confirmed on this page.",
  "deals/transportation": "Find the Inter-Island Ferry Authority fare for a trip from Ketchikan to Hollis. Ask about taking a vehicle or a box of fish on the same crossing.",
  "directory/business/108-tap-house-burger-bar": "Meet for burgers and draft beer at 108 Tap House & Burger Bar on Main Street in Ketchikan. Plan a meal between excursions along the waterfront.",
  "directory/business/5th-day-taxidermy": "Contact 5th Day Taxidermy in Ketchikan by text before heading into the field. Ask the studio how to handle your specimen and arrange a handoff.",
  "directory/business/airport-ferry": "Find the Ketchikan airport ferry at 4171 Tongass Avenue. Plan the crossing with passengers or a vehicle over Tongass Narrows to Gravina Island.",
  "directory/business/airport-lounge-snack-bar": "Looking for coffee or a bite before your flight? Find sandwiches and pastries inside Ketchikan International Airport after crossing to Gravina Island.",
  "directory/business/alaska-air-cargo": "Sending boxed fish or a trophy home from Ketchikan? Ask Alaska Air Cargo at the airport about freight acceptance, cutoff times and cold storage.",
  "directory/business/alaska-car-rental-ketchikan": "Arrange town pickup at Alaska Car Rental on Tongass Avenue in Ketchikan. Factor in the return drive when planning a day on the Ketchikan hiking trails.",
  "directory/business/alaska-eagle-arts": "Explore Alaska Native artwork at Alaska Eagle Arts on Ketchikan’s wooden boardwalk. Find the gallery in Suite 3 at 5 Creek Street during a downtown walk.",
  "directory/business/alaska-fish-house": "Plan a seafood meal overlooking Thomas Basin at Alaska Fish House, 3 Salmon Landing in Ketchikan. Check the seasonal schedule in October and April.",
  "directory/business/alaska-fishing-company-processing-shipping": "Ask Alaska Fishing Company about dockside pickup, fish packing and frozen storage in Ketchikan. Compare processing times with your flight home.",
  "directory/business/alaska-legends-cider-wine": "Find Alaska Legends Cider & Wine on Dock Street in downtown Ketchikan. Plan your afternoon visit with enough time for the ride back to your lodging.",
  "directory/business/alaska-travelers": "Find a Ketchikan vacation rental through Alaska Travelers. Match the home’s location and first available night to your flight or ferry arrival.",
  "directory/business/baleen-brewing-co": "Visit Baleen Brewing Co. at 449 Mill Street in downtown Ketchikan. Check the day’s taproom selection and ask about space before bringing a group.",
  "directory/business/bering-sea-crab-tour": "Watch the crew work the deck of the Aleutian Ballad on the Bering Sea Crab Fishermen’s Tour. Plan a seasonal boat excursion from Ketchikan, Alaska.",
  "directory/business/budget-car-rental-ketchikan-airport": "Pick up a Budget rental car inside Ketchikan International Airport on Gravina Island and allow time to take the vehicle ferry across to town.",
  "directory/business/cape-fox-lodge": "Stay at Cape Fox Lodge above downtown Ketchikan. Plan a walk along Creek Street below the lodge or a meal inside the Heen Kahidi dining room.",
  "directory/business/cape-fox-tours": "Join Cape Fox Tours for a visit to Saxman Native Village south of Ketchikan. Ask about opportunities to learn about Tlingit carving and dance.",
  "directory/business/chinook-shores-lodge": "Stay in a waterfront cabin at Chinook Shores Lodge on Potter Road north of Ketchikan. Plan groceries, dock access and storage for your fishing catch.",
  "directory/business/clover-pass-resort": "Find lodging and boat rentals at Clover Pass Resort north of Ketchikan. Check where Svenson fishing charters depart from the North Tongass marina.",
  "directory/business/dalin-charters-guiding": "Planning a guided hunt from Ketchikan? Find the published contact for Dalin Charters & Guiding and prepare questions about the trip before booking.",
  "directory/business/downtown-shuttle": "Use Ketchikan’s Downtown Shuttle to get between stops in the city center. Compare the route map and seasonal operating dates with your ship’s port call.",
  "directory/business/dsantas-restaurant": "Find D’Santa’s Restaurant at 316 Dock Street in downtown Ketchikan. Use the listed phone number to confirm meal service for the day of your visit.",
  "directory/business/family-air-tours": "Compare sightseeing flights and cabin trip equipment rentals with Family Air Tours in Ketchikan. Confirm what you can bring aboard before packing.",
  "directory/business/fat-stans-sports-bar-pizzeria": "Meet for pizza near the Ketchikan waterfront at Fat Stan’s Sports Bar and Pizzeria on Spruce Mill Way, or arrange a pickup on your way back to the dock.",
  "directory/business/fedex-ship-center": "Drop off a parcel at the FedEx Ship Center on North Tongass Highway in Ketchikan or check how to collect a shipment redirected there for pickup.",
  "directory/business/fish-creek-company": "Browse jewelry, artwork and gifts at Fish Creek Company on the Creek Street boardwalk in Ketchikan. Check phone availability before calling the shop.",
  "directory/business/fishes-and-dishes": "Find the Fishes and Dishes mobile seafood trailer in Ketchikan. Ask the crew where they’re serving today and when to place your order before service ends.",
  "directory/business/good-fortune-chinese-restaurant": "Order from Good Fortune Chinese Restaurant on Creek Street in Ketchikan. Compare delivery and pickup times before deciding when to leave the boardwalk.",
  "directory/business/heen-kahidi-dining-room-cape-fox-lodge": "Dining at Cape Fox Lodge above downtown Ketchikan? Plan lunch or dinner at Heen Kahidi around the afternoon break between the two meal services.",
  "directory/business/inn-at-creek-street": "Check in at 133 Stedman Street for the Inn at Creek Street in Ketchikan. Ask which downtown building holds your room before unloading your luggage.",
  "directory/business/inter-island-ferry-authority": "Find the Inter-Island Ferry Authority terminal on Tongass Avenue in Ketchikan. Check sailing times and vehicle space for a trip to Prince of Wales Island.",
  "directory/business/island-wings-air-service": "Fly from Ketchikan to Misty Fjords on an Island Wings Air Service floatplane excursion. Include travel to the waterfront in your cruise port schedule.",
  "directory/business/kawanti-adventures": "Explore the Alaska Rainforest Sanctuary near Ketchikan on a guided walk with Kawanti Adventures. Bear activity varies with the season and the day.",
  "directory/business/ketchikan-fishing-company-processing": "Ask Ketchikan Fishing Company how to arrange catch pickup after your fishing charter. Compare processing and shipping charges for each angler’s share.",
  "directory/business/ketchikan-kayak-company": "Joining a guided paddle with Ketchikan Kayak Co.? Confirm where to meet your group based on the length of the tour and your ship’s assigned berth.",
  "directory/business/ketchikan-visitors-bureau": "Pick up a downtown map from the Ketchikan Visitors Bureau. Get directions from your cruise berth and plan a walk in the time between excursions.",
  "directory/business/ketchikan-yellow-taxi": "Book a ride from Ward Cove or the downtown cruise berths with Ketchikan Yellow Taxi. Ask dispatch about arranging a private sightseeing route.",
  "directory/business/peacehealth-medical-center": "Find PeaceHealth Ketchikan Medical Center on Tongass Avenue. Contact the hospital for directions to the right department before a scheduled visit.",
  "directory/business/petro-one-town-center": "Find gasoline and diesel at Petro One Town Center on North Tongass Highway. Plan a fuel stop near the Ketchikan end of the airport ferry crossing.",
  "directory/business/safeway-ketchikan": "Pick up lunch for the boat, bakery items and groceries at Safeway on Tongass Avenue in Ketchikan. Check the pharmacy’s separate hours for prescriptions.",
  "directory/business/salmon-etc": "Shop for packaged Alaska seafood and kitchen gifts at Salmon Etc. on Mission Street in Ketchikan. Ask which items travel well on your journey home.",
  "directory/business/signal-creek-campground": "Camp beside Ward Lake at Signal Creek near Ketchikan. Check the space for your vehicle and trailer before deciding which campsite to reserve.",
  "directory/business/sourdough-cab-company": "Arrange a Ketchikan ride with Sourdough Cab Company by phone or online. Tell dispatch how many passengers and fish boxes need space in the vehicle.",
  "directory/business/super-8-ketchikan": "Stay on the waterfront at Super 8 by Wyndham Ketchikan on Sea Level Drive. Confirm airport shuttle arrangements and guest laundry access before arrival.",
  "directory/business/temsco-helicopters-ketchikan": "Explore helicopter sightseeing with TEMSCO in Ketchikan. Ask the local base about flight dates and transfers from your cruise ship before booking.",
  "directory/business/the-landing-hotel": "Stay and dine at The Landing Hotel on Tongass Avenue in Ketchikan. Check the location across from the ferry terminals when planning a longer crossing.",
  "directory/business/the-tipsy-crab": "Stop for a crab boil or a seafood meal at The Tipsy Crab on Main Street in downtown Ketchikan. Find the restaurant at number 109 near the waterfront.",
  "directory/business/tongass-outfitters": "Find the Dock Street branch of Tongass Outfitters in Ketchikan. Pick up outdoor layers and rain gear before a day on the trails or a fishing charter.",
  "directory/business/totem-heritage-center": "Visit the Totem Heritage Center on Deermount Street in Ketchikan. Learn about the historic poles in its collection and the work of Alaska Native artists.",
  "directory/business/ward-lake-cabin": "Find S’igeidí Aas HíDi Cabin near the Signal Creek entrance at Ward Lake. Plan what to bring for a public-use cabin stay outside Ketchikan, Alaska.",
  "directory/culture/galleries": "Plan a gallery visit on Ketchikan’s Creek Street boardwalk. Find Alaska Eagle Arts at number 5 and ask about the artists behind the work on display.",
  "directory/culture/historic-sites": "Visit Saxman Native Village with a local host south of Ketchikan. Check the meeting point in town and coordinate transport before setting out.",
  "directory/culture": "Build a day around Ketchikan’s museums, galleries and historic sites. Check tour times and ask about photography before attending a performance.",
  "directory/culture/museums": "Compare museums in Ketchikan by what you want to see, from local history on Dock Street to the collection of historic poles on Deermount Street.",
  "directory/culture/performances": "Interested in a performance at Saxman Native Village? Ask Cape Fox Tours what’s scheduled for the day you plan to visit from Ketchikan, Alaska.",
  "directory/culture/tlingit-culture": "Learn about Tlingit culture in Ketchikan through a hosted visit to Saxman Native Village or the stories behind the poles at the Totem Heritage Center.",
  "directory/food/bakeries": "Pick up baked goods before a morning on the water in Ketchikan. Check the bakery counter’s opening time on Tongass Avenue against your departure.",
  "directory/food/breweries": "Find Baleen Brewing on Mill Street in Ketchikan. Ask about seasonal taproom hours and the day’s beers before fitting a brewery stop into your plans.",
  "directory/food/cruise-port": "Compare chowder on Front Street and burgers on Main Street near the Ketchikan cruise docks. Allow time to walk back to your berth or shuttle stop.",
  "directory/food/food-trucks": "Looking for a food truck in Ketchikan? Check the Fishes and Dishes seafood trailer’s current location and pickup time before walking over for lunch.",
  "directory/food/groceries": "Stock up on groceries, snacks and lunch for the boat in Ketchikan. Find a stop on Tongass Avenue before heading north to the marina for your trip.",
  "directory/food": "Find places to eat in Ketchikan, from quick lunches near the cruise docks to dinner after a charter. Check kitchen hours if you plan to fish late.",
  "directory/food/restaurants": "Choose a Ketchikan restaurant for your group. Compare chowder on Front Street, pizza near the waterfront and dinner overlooking Creek Street.",
  "directory/food/seafood": "Explore Ketchikan seafood spots from Salmon Landing to the cruise docks. Choose between a waterfront meal, Front Street chowder and a Main Street crab boil.",
  "directory/game-care/fish-cut-pack-ship": "Find fish processors in Ketchikan that can pack and ship your catch. Ask about outside fish, prices by weight and drop-off times before your flight.",
  "directory/game-care/fish-freezing-storage": "Staying at Chinook Shores near Ketchikan? Ask how much freezer space you can use for your catch and plan storage around the length of your stay.",
  "directory/game-care/game-meat-processing": "Arrange game meat processing in Ketchikan before returning from the field. Check intake times and handoff instructions with the shop on Ridgewood Street.",
  "directory/game-care": "Compare fish and game care in Ketchikan. Check who accepts outside catches, when to drop off your fish and which packaging and shipping options fit.",
  "directory/game-care/taxidermists": "Contact a Ketchikan taxidermist before bringing in a specimen. Arrange the handoff and ask for a separate shipping estimate for the finished mount.",
  "directory/game-care/trophy-freight": "Shipping a trophy from Ketchikan by air? Confirm freight acceptance, packing needs and documentation with the airport counter before scheduling drop-off.",
  "directory/local-services/fuel": "Find fuel on the Ketchikan side of the airport ferry. Fill up on North Tongass Highway before joining the vehicle line to return a rental car.",
  "directory/local-services/laundry": "Locate laundry services on Tongass Avenue in Ketchikan. Leave enough time for both washing and drying your clothes before the next morning’s charter.",
  "directory/local-services/medical": "Find directions to the Ketchikan medical center on Tongass Avenue. Check which hospital entrance serves your department before your appointment.",
  "directory/local-services/pharmacy": "Picking up a prescription in Ketchikan? Check the Safeway pharmacy counter’s schedule separately from the grocery store hours on Tongass Avenue.",
  "directory/shop/native-art": "Find Alaska Native art on the Creek Street boardwalk in Ketchikan. Ask about the artist’s community, the materials used and how the piece was made.",
  "directory/stay/cruise-area": "Compare lodging near Ketchikan’s cruise port, from Creek Street rooms to a lodge above downtown. Confirm the right entrance for your transfer.",
  "directory/stay/inns": "Staying at the Inn at Creek Street in downtown Ketchikan? Check which building handles guest arrivals before giving your driver a drop-off address.",
  "directory/tours/cruise-excursions": "Compare Ketchikan cruise excursions by pickup point and return time. Choose a working crab boat tour, a guided kayak trip or a flight over the islands.",
  "directory/tours/floatplane": "Explore floatplane tours from Ketchikan. Compare flightseeing options and ask how weather changes might affect the next excursion on your schedule.",
  "directory/tours/helicopter": "Plan a Ketchikan helicopter tour for a view of Southeast Alaska from the air. Check pickup arrangements and the flight window against your time in port.",
  "directory/tours": "Explore Ketchikan tours by air, on foot and on the water. Ask whether the advertised excursion length includes travel from your ship’s berth.",
  "directory/tours/wildlife": "Join a guided forest walk to look for wildlife near Ketchikan. Learn what to ask about seasonal activity before choosing an excursion for your visit.",
  "directory/transportation/airport-ferry": "Plan the airport ferry crossing from Tongass Avenue in Ketchikan to Gravina Island. Consider whether to walk aboard or take a vehicle across.",
  "directory/transportation/ferry": "Ketchikan’s airport ferry and the Prince of Wales Island ferry use different terminals on Tongass Avenue. Check your destination before arranging a ride.",
  "directory/transportation": "Compare transportation in Ketchikan. Choose the pickup point that matches your route, from the downtown cruise berths to Ward Cove or the airport ferry.",
  "editorial-policy": "See how Svenson identifies sources and dates for Ketchikan guides, regulations and merchant offers. Find the right contact to report an error.",
  "es": "Sal de Clover Pass Marina en Ketchikan, Alaska, para pescar salmón, fletán o ambas especies. Elige la duración de tu excursión según el tiempo disponible.",
  "events/blueberry-arts-festival-2027": "Plan a day at Ketchikan’s Blueberry Arts Festival, scheduled for August 6–8, 2027. Check the arts council’s program for the date you’ll be in town.",
  "events/organizer-guide": "Help Ketchikan visitors decide whether your workshop, performance or festival fits a short cruise stop. Share event details they can use to plan.",
  "fr": "Au départ de Clover Pass Marina à Ketchikan, choisissez une sortie de pêche privée au saumon, au flétan du Pacifique ou aux deux selon votre temps en escale.",
  "ja": "アラスカ州ケチカンのクローバーパス・マリーナから出港する貸切釣り船です。サーモンを狙う3時間のコースと、サーモンとオヒョウの両方を狙う6時間以上のコースを比較できます。クルーズ船でお越しの方は、接岸場所や最終乗船時刻を確認し、桟橋からマリーナまでの往復時間を含めて計画しましょう。",
  "listing-policy": "Learn which Ketchikan businesses and public services qualify for a directory listing, what visitors need to know and how to request a correction or removal.",
  "news/arts-culture": "Find exhibitions, artist demonstrations and performances in Ketchikan. Match the program to an evening in town or a few hours ashore on a cruise.",
  "news/business-community": "Check Ketchikan business and community updates before arranging a ride, reserving a table or sending home a box of fish after your fishing charter.",
  "news/corrections": "Report an outdated Ketchikan address, conflicting start time or broken link. Share the page and source details the Svenson crew needs to check a correction.",
  "news/fishing-hunting": "Distinguish an Alaska sport fishing report from a management notice. Find the agency responsible for current fishing or hunting information near Ketchikan.",
  "news/outdoors": "Check the forecast and access notices for your Ketchikan destination before setting out. Plan around changing conditions on the trail and the water.",
  "real-estate": "Look up a Ketchikan parcel, compare rental terms and verify a real estate professional. This guide links to local resources and contains no live listings.",
  "safety-guide": "Pack for the weather in Ketchikan with separate advice for a day on a fishing boat and an afternoon on the trail. Choose layers to suit your plans.",
  "shop": "Browse four Alaska designs on Svenson Sportfishing T-shirts, long sleeves and hoodies. Choose your preferred style, size and color at Sven’s Locker.",
  "shop/shipping": "Check shipping estimates and sizing for made-to-order apparel from Sven’s Locker. See how to report an order issue separately from your fishing charter.",
  "shop/size-guide": "Measure the chest and length of a favorite shirt or hoodie. Compare it with the exact Sven’s Locker style you want before choosing a size online.",
  "sitemap": "Browse the Svenson Sportfishing site by subject. Find Ketchikan fishing trips and rates, local businesses, visitor guides and events in one place.",
  "terms": "Explore the Svenson charter planner with sample data. See why the preview cannot reserve a fishing boat, accept a payment or issue an Alaska license.",
  "directory/food/bars": "Choose a bar in downtown Ketchikan for a stop with friends. Compare a burger on Main Street, cider on Dock Street and pizza on Spruce Mill Way.",
  "directory/food/cafes": "Find coffee and a snack at the café in Ketchikan’s airport terminal. Check which side of the ferry crossing you need to be on before making plans.",
  "directory/local-services": "Fit errands into your time ashore in Ketchikan. Locate laundry, fuel, medical care, a pharmacy and visitor information before heading back to the ship.",
  "directory/local-services/visitor-centers": "Make the most of a stop at the Ketchikan Visitors Bureau. Bring your cruise berth and sailing time to get help planning a walk through downtown.",
  "directory/outdoors": "Explore Ketchikan’s outdoor options, from fishing rentals to overnight stays near Ward Lake. Plan trail access and transportation back to town.",
  "directory/outdoors/camping": "Camping near Ketchikan? Compare a forest campsite at Ward Lake with a coastal stay at the north end of the road before choosing a campsite for the night.",
  "directory/outdoors/equipment-rentals": "Ask Family Air Tours about renting equipment for a cabin trip from Ketchikan. Check equipment availability and where to collect and return your gear.",
  "directory/outdoors/fishing-rentals": "Plan a fishing boat rental at Clover Pass Resort near Ketchikan. Find out which boats are available and what fishing gear comes with the rental.",
  "directory/outdoors/hunting-outfitters": "Find a Ketchikan hunting outfitter and prepare questions about trip dates, transport into the field and which equipment to pack for your visit.",
  "directory/outdoors/public-cabins": "Plan an overnight stay in a public cabin at Ward Lake near Ketchikan. Check the access directions and supplies listed with your cabin reservation.",
  "directory/outdoors/wildlife-viewing": "Explore the rainforest near Ketchikan on foot with a guide. Ask which wildlife to look for during the month of your trip and what conditions to expect.",
  "directory/shop": "Find Ketchikan shops for local artwork, seafood gifts and outdoor clothing. Check whether a bulky purchase can be packed for travel or shipped home.",
  "directory/shop/gift-shops": "Compare Ketchikan gift shops for a small souvenir that fits in your luggage. Browse art on Creek Street, jewelry on Front Street and seafood gifts.",
  "directory/shop/jewelry": "Explore Ketchikan jewelry shops along Creek Street and near the cruise docks on Front Street. Know which details to keep with a piece you buy.",
  "directory/shop/local-makers": "Explore the work of local makers on Ketchikan’s Creek Street. Ask who created a piece and where it was produced while you browse the galleries.",
  "directory/shop/seafood-products": "Choose a packaged seafood gift in Ketchikan. Ask how it should be stored and whether the package will suit the time you’ll spend traveling home.",
  "directory/shop/sporting-goods": "Fill gaps in your rain gear before a fishing trip or forest walk in Ketchikan. Find outdoor clothing at a sporting goods shop on Dock Street.",
  "directory/tours/boat": "Step aboard a crab boat to see the working side of Ketchikan’s fishing fleet. Compare the excursion’s sailing time with your ship’s port schedule.",
  "directory/tours/guided-walking": "Consider a guided walk through the Alaska Rainforest Sanctuary near Ketchikan. Ask about trail surfaces and walking distance before you book.",
  "directory/tours/kayak": "Plan a guided kayak trip in Ketchikan. Confirm where to check in, how to reach the launch site and which pickup point works for your cruise berth.",
  "directory/transportation/car-rentals": "Compare rental car pickup in Ketchikan. Collect a vehicle at the airport and take it on the ferry, or start your drive from Tongass Avenue in town.",
  "directory/transportation/courier": "Sending a parcel or arranging air freight in Ketchikan? Compare a cargo handoff at the airport with a package drop-off on North Tongass Highway.",
  "directory/transportation/shuttles": "Check the route of Ketchikan’s Downtown Shuttle before leaving your cruise ship. Find out whether a separate transfer from Ward Cove is needed.",
  "directory/transportation/taxis": "Plan a taxi from your Ketchikan cruise berth to the marina. Confirm your pickup spot, group size and luggage count with dispatch before you ride."
};

const titles = {
  "accessibility-statement": "Accessibility help for Ketchikan visitors | Svenson",
  "de": "Private Angeltouren in Ketchikan | Svenson Sportfishing",
  "deals/businesses": "Share a Ketchikan business offer | Svenson Sportfishing",
  "deals/fishing": "Ketchikan halibut charter deals | Svenson Sportfishing",
  "deals/lodging": "Ketchikan lodging deals and hotel rate matches | Svenson",
  "deals/shopping": "Ketchikan shopping and gift deals | Svenson Sportfishing",
  "deals/submit-offer": "Draft a Ketchikan discount offer | Svenson Sportfishing",
  "deals/terms": "Ketchikan local offer terms and eligibility | Svenson",
  "deals/tours": "Ketchikan flight and kayak tour deals | Svenson Sportfishing",
  "directory/business/108-tap-house-burger-bar": "108 Tap House & Burger Bar in Ketchikan, AK | Svenson",
  "directory/business/airport-ferry": "Ketchikan Airport Ferry to Gravina Island | Svenson",
  "directory/business/airport-lounge-snack-bar": "Airport Lounge & Snack Bar in Ketchikan, AK | Svenson",
  "directory/business/annabelles-keg-chowder-house": "Annabelle’s Famous Keg & Chowder House, Ketchikan | Svenson",
  "directory/business/downtown-shuttle": "The Bus • Ketchikan Downtown Shuttle route | Svenson",
  "directory/business/ketchikan-fishing-company-processing": "Ketchikan Fishing Company catch processing | Svenson",
  "directory/business/ketchikan-kayak-company": "Ketchikan Kayak Co. guided tours | Svenson Sportfishing",
  "directory/business/ketchikan-mining-company": "Ketchikan Mining Co. jewelry on Front Street | Svenson",
  "directory/business/ketchikan-visitors-bureau": "Ketchikan Visitors Bureau maps and directions | Svenson",
  "directory/business/ketchikan-yellow-taxi": "Ketchikan Yellow Taxi and cruise port pickups | Svenson",
  "directory/business/safeway-ketchikan": "Safeway Ketchikan groceries and pharmacy | Svenson",
  "directory/business/salmon-etc": "Salmon Etc. packaged seafood in Ketchikan | Svenson",
  "directory/business/tongass-historical-museum": "Tongass Historical Museum in Ketchikan, Alaska | Svenson",
  "directory/culture/galleries": "Ketchikan galleries on Creek Street | Svenson Sportfishing",
  "directory/culture/museums": "Ketchikan museums and local history | Svenson Sportfishing",
  "directory/culture/performances": "Ketchikan performances at Saxman Village | Svenson",
  "directory/food/bakeries": "Ketchikan bakeries for an early boat trip | Svenson",
  "directory/food/bars": "Ketchikan bars and waterfront food | Svenson Sportfishing",
  "directory/food/breweries": "Ketchikan breweries and taprooms | Svenson Sportfishing",
  "directory/food/cafes": "Ketchikan cafés and airport coffee | Svenson Sportfishing",
  "directory/food/food-trucks": "Ketchikan food trucks and mobile seafood stops | Svenson",
  "directory/food/groceries": "Ketchikan groceries for a day on the water | Svenson",
  "directory/food": "Food and drink near Ketchikan’s cruise docks | Svenson",
  "directory/food/restaurants": "Ketchikan restaurants for lunch and dinner | Svenson",
  "directory/food/seafood": "Ketchikan seafood restaurants and crab boils | Svenson",
  "directory/game-care/fish-cut-pack-ship": "Fish processing and shipping in Ketchikan | Svenson",
  "directory/game-care/taxidermists": "Taxidermists and trophy care in Ketchikan | Svenson",
  "directory/local-services/fuel": "Fuel near the Ketchikan airport ferry | Svenson Sportfishing",
  "directory/local-services/laundry": "Laundry services in Ketchikan, Alaska | Svenson Sportfishing",
  "directory/local-services/medical": "Medical care on Tongass Avenue in Ketchikan | Svenson",
  "directory/local-services/pharmacy": "Ketchikan pharmacy and prescription pickup | Svenson",
  "directory/outdoors/camping": "Camping near Ward Lake and the Ketchikan coast | Svenson",
  "directory/outdoors/public-cabins": "Public cabins near Ward Lake in Ketchikan | Svenson",
  "directory/shop/gift-shops": "Ketchikan gift shops near the cruise docks | Svenson",
  "directory/shop": "Shopping in Ketchikan for local gifts | Svenson Sportfishing",
  "directory/shop/jewelry": "Ketchikan jewelry shops near Creek Street | Svenson",
  "directory/shop/local-makers": "Ketchikan local makers and artists | Svenson Sportfishing",
  "directory/stay/cabins": "Ketchikan cabins by the coast and Ward Lake | Svenson",
  "directory/stay/glamping": "Ketchikan cabin alternatives to glamping | Svenson",
  "directory/stay": "Ketchikan lodging for charter fishing trips | Svenson",
  "directory/stay/inns": "Ketchikan inns and Creek Street stays | Svenson Sportfishing",
  "directory/stay/rv-parks": "Ketchikan RV parks and Signal Creek camping | Svenson",
  "directory/stay/vacation-rentals": "Ketchikan vacation rentals and Alaska Travelers | Svenson",
  "directory/submit-a-business": "Suggest a business for the Ketchikan directory | Svenson",
  "directory/tours/boat": "Ketchikan crab boat tours for cruise guests | Svenson",
  "directory/tours/guided-walking": "Guided rainforest walks near Ketchikan, Alaska | Svenson",
  "directory/tours/kayak": "Guided kayak tours and launch sites in Ketchikan | Svenson",
  "directory/transportation/airport-ferry": "Airport ferry crossings in Ketchikan, Alaska | Svenson",
  "directory/transportation/car-rentals": "Ketchikan car rentals at the airport or in town | Svenson",
  "directory/transportation/courier": "Ketchikan courier and air freight services | Svenson",
  "directory/transportation/shuttles": "Downtown shuttles in Ketchikan | Svenson Sportfishing",
  "directory/transportation/taxis": "Ketchikan taxis and cruise berth pickups | Svenson",
  "editorial-policy": "How we research our Ketchikan travel guides | Svenson",
  "es": "Pesca privada en Ketchikan, Alaska | Svenson Sportfishing",
  "events/annual-calendar": "Ketchikan annual events calendar and planning | Svenson",
  "events/organizer-guide": "Sharing a Ketchikan event with cruise visitors | Svenson",
  "ja": "アラスカ・ケチカンの貸切釣り船でサーモンとオヒョウを狙うツアー | Svenson Sportfishing",
  "news/visitor-notices": "Ketchikan port updates and visitor notices | Svenson",
  "privacy": "Ketchikan charter planner preview privacy | Svenson",
  "safety-guide": "What to pack for a day outdoors in Ketchikan | Svenson",
  "shop/size-guide": "Sven’s Locker fishing apparel size guide | Svenson",
  "sitemap": "Ketchikan fishing and travel site map | Svenson Sportfishing",
  "terms": "Terms for using the Ketchikan charter preview | Svenson",
  "contact": "Contact the Ketchikan fishing crew | Svenson Sportfishing",
  "directory/business/heen-kahidi-dining-room-cape-fox-lodge": "Heen Kahidi at Cape Fox Lodge in Ketchikan | Svenson",
  "directory/hunting": "Ketchikan hunting guides and field services | Svenson",
  "directory/stay/campgrounds": "Ketchikan campgrounds on the coast and lake | Svenson",
  "directory/stay/motels": "Ketchikan motels on Sea Level Drive | Svenson Sportfishing",
  "inside-ketchikan/history": "Ketchikan history from Kichxháan to the docks | Svenson",
  "reviews": "Ketchikan fishing charter reviews by guests | Svenson",
  "shop": "Sven’s Locker apparel for Ketchikan anglers | Svenson",
  "things-to-do": "Things to do in Ketchikan on a day ashore | Svenson",
  "travel-guides": "Ketchikan travel guides for cruise visitors | Svenson"
};

function decode(text) {
  const named = {amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:'\u00a0'};
  return text.replace(/&(amp|quot|apos|lt|gt|nbsp|#\d+|#x[\da-f]+);/gi, (s,k) => {
    if(k[0] !== '#') return named[k.toLowerCase()] ?? s;
    return String.fromCodePoint(k[1]==='x'||k[1]==='X' ? parseInt(k.slice(2),16) : +k.slice(1));
  });
}
function encode(text) {
  return text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}

const pageTypes=new Set(['WebPage','CollectionPage','FAQPage','AboutPage','ContactPage','Article','BlogPosting']);
module.exports = function updateMetadata(html, key) {
  const revisedTitle = Object.hasOwn(titles,key) ? titles[key] : '';
  if (revisedTitle) {
    const content = encode(revisedTitle);
    if (Array.from(revisedTitle).length < 50 || Array.from(revisedTitle).length > 60)
      throw new Error('Review page title for /'+key);
    html = html.replace(/<title>[^<]+<\/title>/,()=>'<title>'+content+'</title>')
      .replace(/(<meta (?:property|name)="(?:og:title|twitter:title)" content=")[^"]*"/g,
        (_,prefix)=>prefix+content+'"');
  }
  const source = html.match(/<meta name="description" content="([^"]+)"[^>]*>/);
  if (!source) throw new Error('No page description for /'+key);
  const value = Object.hasOwn(copy,key) ? copy[key] : decode(source[1]);
  const length = Array.from(value).length;
  if (length < 140 || length > 160 || value.trim()!==value)
    throw new Error('Review description on /'+key+' ('+length+' characters)');
  const attr = encode(value);
  html=html.replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*"/g,
    (_,open)=>open+attr+'"');
  if (!/<meta (?:name|property)="twitter:description"/.test(html)) {
    html=html.replace('</head>',()=>'<meta name="twitter:description" content="'+attr+'"></head>');
  }
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (tag,raw)=>{
    const doc=JSON.parse(raw);
    let changed=false;
    for (const item of doc['@graph'] || [].concat(doc)) {
      const type=item['@type'];
      if (!pageTypes.has(type) && !(type==='Place' && key.startsWith('directory/business/'))) continue;
      if (revisedTitle && item.name && ['WebPage','CollectionPage','ContactPage','AboutPage'].includes(type)) {
        const pageName = revisedTitle.replace(/ \| Svenson(?: Sportfishing)?$/,'');
        if (item.name!==pageName) {
          item.name=pageName;
          changed=true;
        }
      }
      if (item.description && item.description!==value) {
        item.description=value;
        changed=true;
      }
    }
    return changed ? '<script type="application/ld+json">'+JSON.stringify(doc).replaceAll('<','\\u003c')+'</script>' : tag;
  });
};

