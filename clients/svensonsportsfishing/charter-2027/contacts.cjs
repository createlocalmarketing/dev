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
