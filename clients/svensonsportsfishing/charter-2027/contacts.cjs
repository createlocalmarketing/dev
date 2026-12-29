// Sources checked individually. Office phone numbers do not imply a reservation or availability.
const list={
 '108-tap-house-burger-bar':['225-1080','https://108taphouse.com/','Look for 108 Main Street. If your group is meeting after separate excursions, use the street number to distinguish the burger bar from the crab spot across Main.'],
 'alaska-car-rental-ketchikan':['225-5000','https://reservations.akcarrental.com/locations/','For town pickup, select 2828 Tongass Avenue. The airport counter is a separate location across the channel, which matters if you’re arriving by cruise ship.'],
 'alaska-legends-cider-wine':['225-8466','https://www.aklegends.com/','Use 319 Dock Street as your meeting point. If you plan to bring a bottle back on board, check your cruise line’s carry-on policy first.'],
 'baleen-brewing-co':['220-7492','https://www.baleenbrewing.org/','The taproom is at 449 Mill Street. If it’s your last stop downtown, call to check opening time before committing to the walk.'],
 'good-fortune-chinese-restaurant':['225-1818','https://www.goodfortuneketchikan.com/contact-us/','Use 4 Creek Street for directions. If you have a short break between the boardwalk and your shuttle, call ahead for the pickup time.'],
 'heen-kahidi-dining-room-cape-fox-lodge':['225-8001','https://capefoxlodge.com/heen-kahidi/','The dining room is inside Cape Fox Lodge. This number reaches the lodge. Ask for the dining room and check the best way up from Creek Street.'],
 'salmon-etc':['225-6008','https://salmonetc.com/','This Mission Street shop sells packaged seafood. If you have fish from the charter to ship, arrange that separately with a catch processor.'],
 'the-tipsy-crab':['225-7300','https://www.visitktn.com/listing/the-tipsy-crab/2065/','Find the restaurant at 109 Main Street. The visitor bureau lists takeout. Call about pickup timing if you are working around an all-aboard deadline.'],
 'ketchikan-visitors-bureau':['225-6166','https://www.visitktn.com/contact-us/','Give the staff your ship’s name and ask for the closest open information point to your berth. Use a confirmed pickup location before leaving the waterfront.']
};
module.exports=Object.fromEntries(Object.entries(list).map(([key,[n,url,note]])=>[key,{phone:'(907) '+n,url,source:url,date:'Dec 29, 2026',note}]));
Object.assign(module.exports,{
 'airport-lounge-snack-bar':{phone:'(907) 225-6455',url:'https://kgbak.us/130/Airport',source:'https://www.restaurantji.com/ak/ketchikan/airport-lounge-and-snack-bar-/',date:'Dec 29, 2026',note:'The lounge is inside the airport on Gravina Island. Check food service hours before your flight and allow time for the ferry.'},
 'downtown-shuttle':{phone:'(907) 225-8726',url:'https://www.kgbak.us/145/Transit',source:'https://kgbak.us/801/Frequently-Asked-Questions',date:'Dec 29, 2026',note:'Look for a marked Downtown Shuttle stop. Check the seasonal schedule for your port date and confirm a separate ride to the marina.'},
 'fat-stans-sports-bar-pizzeria':{phone:'(907) 247-9463',url:'https://www.facebook.com/fatstanspizza',source:'https://restaurantjump.com/fat-stans-sports-bar-pizzeria-99901/',date:'Dec 29, 2026',note:'Find the pizzeria at 330 Spruce Mill Way. If you have a ship to catch, call before you walk over to ask about carryout.'}
});
for(const [name,address] of Object.entries({'108-tap-house-burger-bar':'108 Main Street','alaska-car-rental-ketchikan':'2828 Tongass Avenue','baleen-brewing-co':'449 Mill Street','alaska-legends-cider-wine':'319 Dock Street','the-tipsy-crab':'109 Main Street','good-fortune-chinese-restaurant':'4 Creek Street','fat-stans-sports-bar-pizzeria':'330 Spruce Mill Way','salmon-etc':'Mission Street'}))module.exports[name].address=address;

// Each row cites the provider's own page or the local authority operating the service.
// A street is provided only for an identified physical location or labeled meeting point.
// Mobile dispatch and operators with multiple pickups retain area search.
const providerContacts = [
  ['budget-car-rental-ketchikan-airport','907-225-6003','1000 Airport Terminal','https://www.budget.com/en/locations/us/ak/ketchikan/ktn',
    'Budget’s KTN rental counter is inside the airport terminal on the island. Plan a vehicle ferry crossing to get into town and another to return the car.'],
  ['tongass-outfitters','907-225-5101','312 Dock Street','https://www.tongassoutfitters.com/pages/contact',
    'For the downtown outfitters shop, ask for Dock Street when you call. The same contact page lists a separate marine store on Marine Works Way with different hours.'],
  ['clover-pass-resort','907-228-2324',null,'https://ketchikanalaskafishing.com/lodges/',
    'This is the resort group’s reservations line. Ask for Clover Pass when comparing lodging options. For your Svenson boat and pickup time, use the charter confirmation.'],
  ['alaska-fishing-company-processing-shipping','406-239-1994',null,'https://alaskafishingcompany.com/faq/',
    'The company describes dockside pickup and packing for its charter guests. Ask about frozen storage until your flight or shipping to your home. Confirm outside catch acceptance before arranging a drop-off.'],
  ['signal-creek-campground','907-225-2148',null,'https://www.recreation.gov/camping/campgrounds/232141',
    'The campground sits beside Ward Lake. Check the individual site’s gravel parking space against your rig before reserving, and save the driving directions for Ward Lake Road.'],
  ['ward-lake-cabin','907-225-2148',null,'https://www.recreation.gov/camping/campgrounds/10328154',
    'Look for the cabin by the Signal Creek Campground entrance on Ward Lake Road. Save your reservation with the door code before leaving town, and bring your bedding and cookware.'],
  ['kawanti-adventures','907-228-2738',null,'https://kawanti.com/tours/wildlife/',
    'Choose Ketchikan when comparing Kawanti’s wildlife tours. For the rainforest sanctuary, check the walking difficulty and whether your departure includes the ride from your ship.'],
  ['alaska-fish-house','907-247-4055','3 Salmon Landing','https://alaskafishhouse.com/',
    'The dining room overlooks Thomas Basin. Check the restaurant’s summer or winter schedule for your month, then leave time to walk back to your berth.'],
  ['alaska-eagle-arts','907-225-8365',null,'https://alaskaeaglearts.com/shipping-information/',
    'Taking a piece home to Canada or overseas? Call the gallery to discuss shipping before you leave the boardwalk. The gallery also takes questions by phone year-round.'],
  ['fish-creek-company','907-617-0867','13 Creek Street','https://fishcreekalaska.com/pages/contact-us',
    'Use number 13 as your meeting spot on the boardwalk. If you saw a piece on the shop’s website, ask whether it’s available to see in person on your port day.'],
  ['inn-at-creek-street','907-225-0246','133 Stedman Street','https://www.creekstreet.com/policies',
    'For a car or taxi, use the Stedman Street check-in address. If you’d like a shuttle, call guest services with your arrival and departure details before you travel.'],
  ['cape-fox-lodge','907-225-8001','800 Venetia Avenue','https://capefoxlodge.com/',
    'The lodge lists airport pickup. Tell the front desk your flight number and confirm on which side of the ferry you’ll meet the shuttle.'],
  ['the-landing-hotel','907-225-5166','3434 Tongass Avenue','https://www.landinghotel.com/footer/contact-and-location',
    'The hotel faces the Inter-Island and Alaska Marine Highway ferry terminals. If you’re flying, tell your driver you need the airport ferry at a different point on Tongass Avenue.'],
  ['tongass-historical-museum','907-225-5600','629 Dock Street','https://www.ketchikan.gov/museums',
    'Head to Dock Street for the town history museum. If you’re visiting both city collections, ask the museum staff to mark the route to the Totem Heritage Center on Deermount Street.'],
  ['totem-heritage-center','907-225-5900','601 Deermount Street','https://www.ketchikan.gov/museums',
    'Use the Deermount Street entrance for the Totem Heritage Center. Call the center directly for gallery hours and photography guidance before your visit.'],
  ['bering-sea-crab-tour','888-239-3816',null,'https://alaskacrabtour.com/frequently-asked-questions/',
    'Look for the Aleutian Ballad. The operator asks guests to check in at the boat at least 15 minutes before departure. Call ahead if you need help reaching the boat.'],
  ['ketchikan-kayak-company','907-225-1258','425 Water Street','https://ketchikankayakco.com/contact/',
    'The downtown meeting point is cruise berth 3. If you’re on a four-hour tour and your ship calls at Ward Cove, confirm the separate pickup there before taking a shuttle downtown.'],
  ['sourdough-cab-company','907-225-5544',null,'https://sourdoughcab.com/',
    'Request a cab through the company’s online booking link or call its automated dispatch line. Have the pickup entrance, number of passengers and destination ready.'],
  ['ketchikan-yellow-taxi','907-225-5555',null,'https://ketchikanyellowtaxi.com/',
    'The taxi company serves Ward Cove as well as the downtown cruise docks. Name your terminal when you call and mention any fish boxes or bulky luggage.'],
  ['safeway-ketchikan','907-228-1900','2417 Tongass Avenue','https://local.safeway.com/safeway/ak/ketchikan.html',
    'For a boat lunch, look for DriveUp & Go at the Tongass Avenue store. Check the collection window before choosing pickup on an early charter morning.'],
  ['peacehealth-medical-center','907-225-5171','3100 Tongass Avenue','https://www.peacehealth.org/hospitals/peacehealth-ketchikan-medical-center',
    'For a scheduled visit, use the hospital’s parking information and ask which entrance serves your department. Give your driver that entrance along with the Tongass Avenue address.'],
  ['family-air-tours','907-247-1305','1601 Tongass Avenue','https://www.familyairtours.com/equipment-rental',
    'Equipment rentals are for Family Air customers and guests flying with another carrier to a remote Forest Service cabin. Confirm your flight and cabin before selecting gear.'],
  ['island-wings-air-service','907-225-2444','1245 Tongass Avenue','https://www.islandwings.com/',
    'The Tongass Avenue address is the physical location. If you’re arriving by cruise ship, check the operator’s cruise visitor instructions for your pickup before walking over.'],
  ['temsco-helicopters-ketchikan','907-225-5141','5411 North Tongass Highway','https://temscoair.com/tours/',
    'This number reaches the Ketchikan base. Ask whether your departure includes a cruise dock pickup or requires you to arrange a ride to North Tongass.'],
  ['chinook-shores-lodge','907-225-6700','125 Potter Road','https://chinookshores.com/the-cabins/',
    'Plan a grocery list for your entire stay. The lodge can arrange a store stop during airport pickup and advises guests against counting on a daily shuttle to town.'],
  ['ketchikan-fishing-company-processing','907-617-4526',null,'https://www.fishingchartersketchikan.com/',
    'The company lists processing and shipping with its charters. If you fished with another captain, call first to ask about outside catches and where to bring the fish.'],
  ['alaska-air-cargo','800-225-2752','1200 Airport Terminal Way','https://www.alaskacargo.com/network-locations/ketchikan',
    'The airport freight station lists cooler and freezer facilities. Call cargo services about packaging, acceptance and your flight’s cutoff before taking a box across the ferry.']
];
for (const [key,digits,street,source,note] of providerContacts) {
  module.exports[key] = {
    phone: digits.replace(/^(\d{3})-/, '($1) '), url: source, source,
    date: 'Dec 29, 2026', note,
    ...(street ? {address: street+', Ketchikan, AK'} : {})
  };
}
