'use strict';
// These entries apply to the public guide pages only. The four historic park
// fragment redirects intentionally keep their original robots tags and markup.
const fs = require('node:fs');
const path = require('node:path');
const pages = Object.create(null);
const checkDate = '2026-12-29';
const rainbird = 'https://www.kgbak.us/985/Rainbird-Trail';
const trails = 'https://www.fs.usda.gov/sites/nfs/files/r10/tongass/publication/Ketchikan%20Area%20Trails%20Guide.pdf';
const history = 'inside-ketchikan/history';
const district = 'https://www.nps.gov/places/stedman-thomas-historic-district.htm';
const museums = 'https://www.ketchikan.gov/museums';
const marine = 'https://www.fisheries.noaa.gov/alaska/marine-life-viewing-guidelines/alaska-marine-mammal-viewing-guidelines-and-regulations';
const flood = 'https://www.weather.gov/media/rnk/outdoors/Flood_Safety_Camping_Hiking.pdf';
function page(route, title, description, ...sections) {
  pages[route] = {title, description, sections};
}
function source(url, label) {
  return '<a href="'+url+'">'+label+'</a>';
}
page('hiking-trails', 'Ketchikan Hiking Trails by Area and Terrain | Svenson',
  'Compare walks around Ketchikan, from the downtown waterfront to Ward Lake and Deer Mountain. Check trail closures and find the right map for each area.');
page('hiking-trails/deer-mountain-trail', 'Deer Mountain Trail in Ketchikan | Overlooks and Summit',
  'Compare Deer Mountain’s first two overlooks with the summit hike and Silvis Lakes traverse. Read the Forest Service distances before setting a return time.',
  ['How far is the first overlook on Deer Mountain?',
    'The '+source(trails+'#page=13','Forest Service map of Deer Mountain')+' marks the first overlook about a mile up the trail and a second at roughly two miles. Turning back at the first makes a two-mile round trip from the trailhead. Continuing to the next one doubles the distance you have to walk for the day.',
    'Those miles include switchbacks, stretches of narrow trail and wooden steps. If your group tends to take stairs slowly on the way down, keep track of the time spent on them during the climb. Count the descent as a separate part of your day, with its own rest stops.'],
  ['Can a cruise passenger fit in the summit?',
    'Start with the scale of the climb. The guide estimates three and a half hours one way to the summit, 2.75 miles from the trailhead. That makes 5.5 miles on foot before you count the trip across Ketchikan. The estimate leaves you at the top with the entire descent still ahead.',
    'On a short call, work backward from the gangway using the <a href="/travel-guides/cruise-one-day/">port time worksheet</a>. Deduct the ride back and time to meet your driver. If the remaining window is already tight at the first overlook, turn there even if the sky has just cleared.'],
  ['Where does the Silvis Lakes route finish?',
    'The traverse continues across the mountains to a different trailhead. The Forest Service lists 13.75 miles and one to two days for that journey. Save it for a trip with its own route plan, equipment and transport. For a shorter forest outing with little climbing, compare the <a href="/hiking-trails/ward-lake/">Ward Lake circuit</a>.']);
page('hiking-trails/ward-lake', 'Ward Lake Trail near Ketchikan | Loop and Pickup Points',
  'Plan the 1.3-mile Ward Lake loop with a map of the access points, tips for meeting a ride, and options for a shorter lakeside walk in the Tongass.',
  ['How long is the walk around Ward Lake?',
    'The '+source(trails+'#page=57','Forest Service description of Ward Lake')+' gives the loop a distance of 1.3 miles and an estimated walking time of one hour. It shows little elevation change. A family stopping to read the interpretive signs, watch the water from a bridge and eat lunch will want a longer visit.',
    'To try just a piece of the path, start from the day use area and pick a turnaround time. Find a bench or a place with a clear view across the water. Look for the line where the spruce meet their reflections, then watch how the picture changes with the first ripples. Retrace your steps to your ride.'],
  ['Is Ward Lake the same place as Ward Cove?',
    'Ward Lake is a forest recreation destination. The <a href="/inside-ketchikan/history/ward-cove/">cruise terminal at Ward Cove</a> is a separate stop. When you arrange a ride from the ship, give the driver the complete name of the lake access point. Save a photo of the sign when you get out.',
    'The guide marks Ward Lake Day Use, Signal Creek Campground and Grassy Point Picnic Area around the loop. A driver waiting at one entrance may have no view of people finishing at another. Agree on a meeting point before splitting up, especially if someone plans to stay near the picnic tables.',
    'If water covers the route, return the way you came while the path is clear. For a day when conditions rule out a lakeshore walk, keep a <a href="/travel-guides/rainy-day/">downtown museum itinerary</a> handy.']);
page('hiking-trails/rainbird-trail', 'Rainbird Trail Closure in Ketchikan | Where to Walk',
  'Check the Ketchikan Gateway Borough notice for Rainbird Trail. Compare a waterfront walk, Ward Lake and an indoor stop while the closure is posted.',
  ['Is Rainbird Trail open in Ketchikan?',
    'The '+source(rainbird,'Ketchikan Gateway Borough Rainbird Trail notice')+' lists the trail as closed indefinitely following the landslide of August 25, 2024. We checked that page on December 29, 2026. Leave Rainbird out of your plans while that closure stands.',
    'A trail can still appear on a phone map during a closure. The printed Forest Service guide that many visitors use for Ketchikan dates to February 2013, years before the slide. Its illustration explains why you may see Rainbird in a walking itinerary. It cannot tell you which ground is safe today.'],
  ['What can you walk instead of Rainbird?',
    'For a view of boats and the channel, use the public waterfront promenade downtown. Set out from your berth toward Thomas Basin and look across the harbor at the fishing fleet. Our <a href="/things-to-do/historic-downtown/">downtown walking tour</a> includes a branch toward the creek if you have time to linger.',
    'If you came for the forest, look into the <a href="/hiking-trails/ward-lake/">Ward Lake loop</a> and check lake conditions before arranging a ride. It trades a hillside perspective for spruce, bridges and views across the water. Build in enough time for travel at both ends of the outing.',
    'Heavy rain can change a second trail choice too. A visit to the <a href="/things-to-do/museums/">Tongass Historical Museum</a> gives you a chance to see the town’s past indoors without committing to transport out of the center of town. Check opening hours for your date.'],
  ['Where will a reopening be announced?',
    'Start with the borough page linked above. Look for an explicit update on public access and read which parts of the route it covers. Work on a trail can take place while visitors are still excluded. If a recent trip report conflicts with a posted restriction, respect the restriction and ask the borough for clarification.',
    'If a group has already arranged a drop-off, change the destination with the driver before leaving the dock. Send everyone the same revised meeting place and pickup time.']);
page('parks-public-lands', 'Misty Fjords and Ketchikan Parks | Choosing a Day Trip',
  'Compare Misty Fjords by air or water with a Tongass walk, a stop at Totem Bight and a beach outing at Settlers Cove. Find the right land manager for updates.',
  ['Which park can you visit with a few hours in Ketchikan?',
    'For a short outing by road, compare the time you can spend at two very different stops. At <a href="/hiking-trails/ward-lake/">Ward Lake</a> you can sit beside the water or follow a loop through spruce. At Totem Bight, leave time to read about the carvers and the community house. Ask for a round-trip ride estimate to each before picking a destination.',
    'For a longer day on foot, compare the <a href="/hiking-trails/deer-mountain-trail/">Deer Mountain overlooks</a> with the coast at Settlers Cove. If the view you have in mind is a cliff rising straight from a remote inlet, look at <a href="/things-to-do/flightseeing/">Misty Fjords flight itineraries</a>. Ask which part of the monument the pilot generally visits and what you could see if conditions call for a shorter route.',
    'Interested in how artists learned to restore and carve poles? Read about the work at Totem Bight below, then compare it with a <a href="/inside-ketchikan/history/saxman-totem/">visit to Saxman</a> south of town.']);
page(history, 'Ketchikan History | From Kichxháan to the Waterfront',
  'Explore Ketchikan through the creek, fishing fleet, canneries and shops on Stedman Street. Find oral histories and places to research a family story.',
  ['Where does a walk through Ketchikan history begin?',
    'Start at Ketchikan Creek with the Tlingit names for the water and the place around it. Follow the stream toward the harbor, then look south to Stedman Street. The '+source(district,'National Park Service history of the district')+' connects the buildings there with families who found work in the fishing industry and opened businesses of their own.',
    'If you have an old photograph of a boat or storefront, begin with the museum and oral history guides. They show how to turn a few clues from the picture into a question for a local collection.']);
page(history+'/canneries', 'The People Behind a Can of Salmon in Ketchikan | Svenson',
  'Follow a salmon can from the Ketchikan waterfront to the people who packed it. See how a grocery store and a Filipino social club connect to cannery work.',
  ['Where did cannery workers go after the season?',
    'One answer turns up in the history of a grocery store. In '+source('https://www.krbd.org/2016/04/25/tatsudas-celebrates-100th-anniversary/','KRBD’s report on Bill Tatsuda’s talk')+', he describes how his grandfather Jimmie arrived in the United States in 1904 and worked at a Ketchikan cannery. The <a href="/inside-ketchikan/history/japanese-american-community/">Tatsuda family’s store</a> later supplied groceries to neighbors who earned money on the water.',
    'A second answer lies at 337–339 Stedman Street. A Filipino social club there grew into the Filipino Community Club in 1938. For a family historian, the name of an organization may help bridge the gap between a summer crew list and the first appearance of a relative in a town directory.'],
  ['What can you learn from a salmon label?',
    'Read the small type first. Write down the wording beside each place name. A line naming a distributor gives you an address to research, but the company might have sold fish from several plants. A printed place of packing offers a much closer lead to the waterfront.',
    'If the label names a species, compare the illustration with the <a href="/alaska-fishing-guide/salmon-identification/">salmon identification guide</a>. A bright red fish might be doing the work of a trademark. Keep the written product name separate from your own reading of the artwork.']);
page(history+'/creek-street','Creek Street in Ketchikan | Boardwalk History and Salmon',
  'Read the history of Creek Street in its wooden pilings and tidal water. Find a place to pause for salmon and connect the boardwalk to the working harbor.',
  ['Can you see salmon from Creek Street?',
    'In season, yes. The '+source('https://www.visitktn.com/plan/places-to-discover/creek-street/','local visitor guide to Creek Street')+' describes salmon coming up the creek. Pick a spot on a public bridge where other people can pass. Let your eyes adjust to the reflections and watch a single patch of water for movement against the current.',
    'A shape below the surface can be hard to identify from above. Note the size, color and any clear marks you see on the tail. Compare them with the <a href="/alaska-fishing-guide/salmon-identification/">five Pacific salmon species</a> later. If the fish slips into shadow, leave the question open.'],
  ['What else is close to the boardwalk?',
    'For the story of the stream itself, start with <a href="/inside-ketchikan/history/kichxaan/">Kichxháan Héeni</a>. Then look toward the mouth of the creek and the harbor. From the shops and galleries above the water you can continue to the streets where fishing families bought groceries and found rooms for the season.',
    'A useful destination for this second part of the walk is <a href="/inside-ketchikan/history/stedman-thomas/">Stedman Street</a>. Bring a picture of the boardwalk with you. Compare the uneven line of buildings following the creek with the storefronts facing the road. Which side would a customer have approached from the water?']);
page(history+'/japanese-american-community','Japanese American Families on Stedman Street | Ketchikan',
  'Trace the Tatsuda grocery story in Ketchikan from early deliveries and credit for fishing families through wartime incarceration and the move after a fire.',
  ['How did the family build a grocery business?',
    'Bill Tatsuda credits his grandmother, Sen Seike, with recognizing a need close to home. On the long walk back from shopping in town, she carried more than her family needed. By selling the extra milk, eggs and bread to neighbors, she turned a grocery errand into a business.',
    'Credit mattered in a town where income could arrive with the fishing season. Tatsuda describes how the store extended credit to Alaska Native customers. Put the dates of a grocery bill beside a <a href="/inside-ketchikan/history/salmon-fishing/">salmon fisherman’s working year</a> and the value of waiting for payment becomes clearer. A family needed groceries throughout the months between catches.'],
  ['Why do different addresses appear in accounts of the store?',
    'The store the family came back to after the war burned in January 1947. The business moved to 339 Stedman Street and later to 633 Stedman in 1974. Those moves make the street number a useful clue when someone brings out an undated photograph.',
    'Check for the store name as well as the address. Other <a href="/inside-ketchikan/history/stedman-thomas/">neighborhood businesses</a> stood just a few doors apart. The year a relative remembers shopping there can help narrow the search for an image of the right building.']);
page(history+'/kichxaan','Kichxháan and the Creek | Tlingit Place Names in Ketchikan',
  'Learn how Ketchikan Museums names the town and creek. Follow Kichxháan Héeni toward the harbor and find the Tlingit fishing history behind a downtown walk.',
  ['Which name goes with the water on a map?',
    'Use Kichxháan Héeni to label the line of the creek. Give Kichxháan its own space on the map for the place around it. Try drawing the shoreline before adding the street names. The stream continues under bridges, past <a href="/inside-ketchikan/history/creek-street/">Creek Street</a> and out to the channel, even where buildings hide the water from view.',
    'For a family walk, have one person follow the sound of the water from the public walkway and another follow the stream on a map. At each crossing, compare which way the creek bends with where you thought it went.'],
  ['Why do some histories of Ketchikan start in 1900?',
    'That date marks the incorporation of the city. A timeline organized by city records can begin there. A history organized around fishing at the creek reaches much further back. Compare the introduction from '+source(museums,'Ketchikan Museums')+' with the <a href="/inside-ketchikan/history/mining/">steamship traffic of the 1890s</a> to see how the starting point changes the story.',
    'If you keep a travel journal, add the source of each name beside your drawing. Leaving room for the words a local speaker chooses can make the page a useful record long after the street details fade.']);
page(history+'/mining','The Gold Rush from a Ketchikan Dock | Steamship History',
  'See how gold rush traffic reached Ketchikan’s waterfront. Use a steamship date, a freight notice or a shop advertisement to follow supplies headed north.',
  ['Was Ketchikan the destination for gold seekers?',
    'For many travelers the important thing about Ketchikan was the chance to resupply on their way north. The '+source(district,'National Park Service account of early Ketchikan')+' places the steamship stop in a town already connected to the fishing trade. A passenger could spend very little time ashore and still leave money with a local merchant.',
    'Try reading a sailing notice in two directions. First find the advertised destination at the top. Then read down the list of intermediate calls. A small line naming Ketchikan can be the piece that connects a family’s journey to a particular day on this waterfront.'],
  ['Can a photograph of a ship prove a gold rush connection?',
    'A ship tied up at the wharf shows a port call. To find out what it carried, look for its name in the caption and match the date with a newspaper arrival notice. A cargo of food or tools could just as easily have gone to a <a href="/inside-ketchikan/history/canneries/">salmon cannery</a>.',
    'When writing to a <a href="/inside-ketchikan/history/museums-archives/">museum researcher</a>, include any lettering on the hull and a scan of the back of the print. Explain whether a date was written by the photographer or added decades later by someone sorting the family album.']);
page(history+'/museums-archives','Researching Ketchikan at the Museums | Photos and Records',
  'Prepare a research request for Ketchikan Museums with a sample photo inquiry, historic business names, collection details and questions about image use.',
  ['What does a useful photograph request look like?',
    'Imagine a print showing the New York Hotel and Café with an unreadable handwritten date. The <a href="/inside-ketchikan/history/stedman-thomas/">Stedman–Thomas district history</a> offers two leads, the Shimizu family and the address range 207–211 Stedman. An inquiry could be as short as the following example.',
    '“I’m trying to date a photograph of the New York Hotel and Café on Stedman Street. The sign and two neighboring storefronts are visible. Do you have dated street views showing this building when the Shimizu family operated the business? I can supply a scan of both sides of my print.”'],
  ['Who should you contact before bringing an original?',
    'Use the '+source(museums,'city museum directory')+' to check the current contact for your subject. The Tongass Historical Museum lists <a href="tel:+19072255600">907-225-5600</a>. The number for the Totem Heritage Center is <a href="tel:+19072255900">907-225-5900</a>. Ask whether staff can look at a digital copy first. That can save carrying a fragile original through a rainy port day.',
    'A family story attached to the picture deserves a record of its own. Note who first identified the people and how they knew them. The <a href="/inside-ketchikan/history/oral-histories/">oral history guide</a> explains how to keep a speaker’s recollection alongside the clues visible in the image.']);
page(history+'/oral-histories','Listening to Ketchikan’s Oral Histories | Life in the 1940s',
  'Hear how Ketchikan residents remembered Pearl Harbor and wartime meals. Try questions that help a relative describe a familiar room, street or errand.',
  ['How did people in Ketchikan hear about Pearl Harbor?',
    'Margaret Antonsen’s answer begins in a dentist’s office above the First National Bank. In '+source('https://www.krbd.org/2015/03/17/ketchikan-in-the-1940s/','KRBD’s report on the discussion')+', her memory of hearing the news places a national event inside a particular building. It also leaves a visitor with a very local question about what occupied the upstairs rooms downtown.',
    'Try asking a relative about the last thing they were doing before a piece of news arrived. Where did they sit? Who else was in the room? Give them time to describe the ordinary part of the day before asking what changed.'],
  ['What can a packet of food coloring tell you?',
    'The speakers remembered wartime food in unusually vivid detail, including powdered milk and a packet used to color margarine. A memory like that can take a family interview straight into the kitchen. Who mixed it? What did it look like before anyone opened the packet?',
    'Pair the account with a <a href="/inside-ketchikan/history/japanese-american-community/">grocer’s family history</a> to hear another perspective on the decade. Keep a note of which details came from the recorded discussion and which came from your own conversation. When sharing a clip, include the question that prompted the answer.']);
page(history+'/salmon-fishing','How Salmon Shaped the Ketchikan Waterfront | Thomas Basin',
  'Follow the fishing fleet into Thomas Basin and see how winter moorage, waterfront stores and cannery work tied the salmon season to life in Ketchikan.',
  ['Why make room for fishing boats in winter?',
    'A crew could land salmon in Ketchikan and leave town at the end of the season. Keeping a fleet through winter took protected space for boats. The '+source(district,'history of the Stedman–Thomas district')+' describes dredging and breakwater work at Thomas Basin in the early 1930s to help keep vessels here year-round.',
    'Stand at a public viewpoint over the basin. Trace the outer edge that shelters the moorage, then look inland for the first row of shops. If a boat stayed in town between seasons, its crew could keep buying provisions and arranging repairs through the quiet months.'],
  ['What part of the salmon trade can you see from shore?',
    'The most visible part changes with your position. At <a href="/inside-ketchikan/history/creek-street/">Creek Street</a>, you may see salmon themselves when fish return to the stream. At Thomas Basin, look for the working space a vessel needs, from an open deck to a place where a person can carry gear ashore.',
    'The next part of the journey is harder to see. Follow the <a href="/inside-ketchikan/history/canneries/">people who packed salmon</a> to understand how fish reached distant buyers. A photograph of a stack of shipping cases tells a different part of the story from a photograph of the catch.']);
page(history+'/saxman-totem','Saxman Native Village and Totem Park | Ketchikan, Alaska',
  'Compare a visit to Saxman Totem Park with Totem Bight and the Totem Heritage Center. Plan a ride south of Ketchikan and prepare questions for your guide.',
  ['How do Saxman, Totem Bight and the Heritage Center differ?',
    'Choose Saxman if you want to visit the village and learn about the poles there with a local host. Ask what the particular visit includes. A park admission, an interpreted walk and an invitation to watch a demonstration can mean different things when you compare tour listings.',
    'At '+source('https://dnr.alaska.gov/parks/aspunits/southeast/totembigshp.htm','Totem Bight State Historical Park')+', one thread to follow is how skilled Alaska Native carvers taught younger workers during a Civilian Conservation Corps project. The <a href="/things-to-do/museums/">Totem Heritage Center</a> offers a museum setting in Ketchikan for learning about carving and the care of historic poles.'],
  ['What is a good question to ask about one pole?',
    'Ask your guide to choose a detail they would like visitors to notice. It might be a tool mark, a change in the painted surface or a figure that is difficult to see from the path. Let the guide decide which parts of its history to share.',
    'For a group with limited time, it can be more rewarding to spend ten minutes with that one work than to hurry past every pole. Confirm the <a href="/travel-guides/transport-without-car/">return pickup point</a> before the walk so everyone knows how long they can stay.']);
page(history+'/stedman-thomas','The Stedman–Thomas Neighborhood in Ketchikan | Street Guide',
  'Find the historic addresses of the Shimizu hotel, George Ohashi’s grocery and Jimmy’s Noodle Café on a walk through Ketchikan’s Stedman–Thomas district.',
  ['Who ran the businesses along Stedman Street?',
    'The Shimizu family ran the New York Hotel and Café. A short way along the street, George Ohashi sold groceries at 223. His produce advertisements in the Ketchikan Daily News offer a possible place to look for the names and prices of foods available to customers at the time.',
    'At number 227, Jim Tanino ran Jimmy’s Noodle Café. Put those three businesses together on a sketch of the block. A new arrival could have looked for a room, a meal and supplies within a very short stretch of street. The <a href="/inside-ketchikan/history/japanese-american-community/">Tatsuda family story</a> extends that map to another grocery at 415.'],
  ['Why do some storefronts look taller than the roofs?',
    'A squared front can rise above the pitched roof behind it. The National Park Service describes the addition of these false fronts to wooden buildings in the district during the 1920s. From a public sidewalk, try comparing the outline above a shop window with the roofline visible along a side wall.',
    'Bring an older street view from a <a href="/inside-ketchikan/history/museums-archives/">local collection</a> if you can. Match the number and position of upstairs windows before deciding a modern sign marks the business you came to find.']);
page(history+'/ward-cove','Ward Cove from Pulp Mill to Cruise Terminal | Ketchikan',
  'Explore the former mill at Ward Cove, the Connell Lake water supply and the deepwater port. See why a cruise arrival here needs a separate downtown transfer.',
  ['Why was the pulp mill built at Ward Cove?',
    'The site offered room for deepwater shipping and access to timber. It also needed fresh water on an industrial scale. The '+source('https://wardcoveak.com/our-history/','port’s history of the mill')+' describes a dam at Connell Lake, about two miles north, completed in October 1953. A wooden pipe five feet across carried water to the plant.',
    'Those dimensions are worth picturing from the dock. Imagine a circle five feet across, then follow an imaginary line from the shore into the forest. The water supply already extended well beyond the grounds by the time the mill opened on July 14, 1954.'],
  ['How far is the old mill site from downtown?',
    'The port places the site about seven miles north of downtown Ketchikan. For a ship calling here, a walk along <a href="/inside-ketchikan/history/creek-street/">Creek Street</a> begins with a journey into town. Write down the downtown drop-off and the return loading point separately. A familiar storefront makes a useful meeting place if your group splits up.',
    'Heading into the forest instead? <a href="/hiking-trails/ward-lake/">Ward Lake</a> is a different destination from both the mill site and Connell Lake. Check the map against the precise name on your ride confirmation before leaving the terminal.']);
page('things-to-do','Things to Do in Ketchikan | Walks, Museums and Day Tours',
  'Choose a Ketchikan outing with time to get back to your ship. Compare downtown walks and museums with kayaking, flightseeing and wildlife tours.');
page('things-to-do/flightseeing','Ketchikan Flightseeing | Misty Fjords Trip Planning',
  'Compare scenic flight time with the full trip from your berth. Ask about Misty Fjords routes, landing time and what happens if weather changes the flight.',
  ['What does a Misty Fjords flight include?',
    'Two offerings with the same destination can give you quite different views. Ask the operator to trace the expected route on a map of <a href="/parks-public-lands/#misty-fjords-national-monument">Misty Fjords National Monument</a>. If the feature you want to see is a particular inlet, lake or waterfall, point to it and ask whether the usual flight path takes you there.',
    'If a water landing appears in the description, find out what passengers do during that interval. Ask whether everyone stays seated, whether there is a chance to step outside and how much of the advertised tour length is spent on the water.'],
  ['Can you book an excursion straight after the flight?',
    'Try a sample calculation. Suppose the itinerary allows 20 minutes for pickup, 30 minutes for check-in and boarding, an hour in the air and 20 minutes to return. That is two hours and ten minutes before any time on the water, weather delay or wait for the next vehicle.',
    'A flexible second activity works well here. A <a href="/things-to-do/historic-downtown/">walk along Ketchikan Creek</a> can shrink to a single photo stop or grow into a visit to the historic district. With a second paid tour, compare its check-in deadline against the latest return the flight operator expects.']);
page('things-to-do/historic-downtown','Ketchikan Walking Tour | Creek Street to Thomas Basin',
  'Plan a self-guided downtown walk from Ketchikan’s waterfront. Pause on Creek Street, find a historic café address and finish with a view of Thomas Basin.',
  ['What should you look for on a self-guided walk?',
    'Try following a single meal through town. Begin with a view down into <a href="/inside-ketchikan/history/creek-street/">Ketchikan Creek</a>. Salmon returning in season bring the connection between the channel and this narrow stretch of water into focus. If the stream looks empty, study the tide marks on the pilings and imagine how the view changes over a few hours.',
    'Next, find 227 Stedman Street on your map. The district history places Jimmy’s Noodle Café there. The former hotel, grocery and café addresses close by suggest how many of a visiting crew’s needs the neighborhood could meet within a block or two.'],
  ['Where is a good place to end the walk?',
    'Finish at a public viewpoint over <a href="/inside-ketchikan/history/salmon-fishing/">Thomas Basin</a>. Find the sheltered side of the harbor and pick out the places where boats tie up. Keep working floats and loading areas clear. A wide picture from shore can capture the fleet and the buildings behind it in the same frame.',
    'Before turning back, check which side of the creek you need for your next stop. For a slower afternoon, the <a href="/travel-guides/senior-visitors/">shorter outing guide</a> suggests ways to make a shared walk work for companions at different speeds.']);
page('things-to-do/kayaking','Kayaking in Ketchikan | Guided Paddles and Launch Choices',
  'Choose a guided Ketchikan kayak trip for first-time paddlers. Compare tandem seating, time on the water, changing facilities and the ride to the launch.',
  ['How much of a kayak tour is spent paddling?',
    'Take a three-hour listing as an example. If the drive takes 25 minutes each way and another 40 minutes goes to fitting gear, instruction and changing afterward, the group has about 90 minutes left for launching, paddling and coming ashore. Ask for the outfitter’s own breakdown before comparing prices.',
    'For a first trip, find out how far the group usually travels before the first pause. A guide who can describe the shoreline, rest stops and sheltered stretches gives you more to go on than a mileage figure alone. Ask where the group can shorten the paddle if someone tires early.'],
  ['Can a family of three share a tandem outing?',
    'Ask how the guide pairs an odd number of guests. If one adult expects to paddle with a child, give the outfitter the child’s age, height and experience. Check any minimums and whether the third person would paddle alone, with another guest or with a guide.',
    'People who prefer to stay ashore can plan a <a href="/things-to-do/museums/">museum visit in Ketchikan</a>. Arrange to meet once everyone is back in dry clothes. If the launch is out of town, confirm whether the <a href="/travel-guides/transport-without-car/">return vehicle</a> drops you downtown or takes you straight to the ship.']);
page('things-to-do/museums','Two Ketchikan Museums for a Day Ashore | Visitor Guide',
  'Choose between the Tongass Historical Museum and Totem Heritage Center. Find addresses, phone numbers and a short activity for each Ketchikan collection.',
  ['Which Ketchikan museum should you see first?',
    'Bring the question that made you curious on the way in. If it was a row of fishing boats or an old painted sign, try the Tongass Historical Museum. If you want to know how a carved pole survives outdoors and what happens when it needs care, start with the Totem Heritage Center.',
    'For the day’s programs and visitor access, call the historical museum at <a href="tel:+19072255600">907-225-5600</a> or the heritage center at <a href="tel:+19072255900">907-225-5900</a>. Ask when the last program ends before counting on a second stop.'],
  ['How can children explore a collection in half an hour?',
    'At the historical museum, try finding something that had to travel by boat. Have each child choose an object, read its label and draw a route from the dock to the person who used it. The <a href="/inside-ketchikan/history/canneries/">story of a salmon can</a> offers a second route leading out of town.',
    'At the heritage center, ask a staff member which work to look at together. Start with the name of the carver or community on the label. Let each person describe one detail they noticed, then listen to the interpretation. Talk about the questions you still have on the ride back.']);
page('things-to-do/wildlife-tours','A Wildlife Outing in Ketchikan | Choosing a Boat Tour',
  'Decide how to spend a Ketchikan wildlife outing. Ask about viewing positions and group size, compare fishing and wildlife trips, and plan for quiet stretches.',
  ['Can a tour promise whales or other wildlife?',
    'Treat a photograph on a booking page as an example of a past encounter. Ask the guide what the group does on a quiet day and where the boat spends most of its time. Someone interested in birds may enjoy watching the shoreline long after a companion has put the camera down.',
    'A useful follow-up is how the skipper responds when other vessels are already watching an animal. Read '+source(marine,'NOAA’s Alaska marine mammal guidance')+' before leaving Ketchikan. Look for an operator willing to wait, give animals room and move on when the area is crowded.'],
  ['How can two people share one pair of binoculars?',
    'Agree on a landmark before you start watching. A pale patch of rock or the tip of a wooded point is easier to find than a small moving shape. Describe the direction of travel from that landmark so the next person knows where to begin looking.',
    'Keep a simple list together. One person can watch while the other writes down the time and a single detail about behavior, then switch at the next stop. For a quieter outing at your own pace, compare a <a href="/hiking-trails/ward-lake/">lakeside walk at Ward Lake</a> with a scheduled boat departure.']);
page('travel-guides','Ketchikan Travel Guides | Cruise Days and Fishing Trips',
  'Plan a Ketchikan port call with guides to ground transport, accessible boarding, family fishing, packing, rainy days and shipping your catch home.');
page('travel-guides/accessible-cruise-day','An Accessible Cruise Day in Ketchikan | Boarding Guide',
  'Trace the route from your ship to a charter seat. Get questions for Ketchikan drivers and crews about mobility devices, ramps, transfer steps and seating.',
  ['Can you stay in a wheelchair for the entire transfer?',
    'Get an answer for each segment of the trip. A guest who can manage a few steps with a handrail has different options from someone who needs to remain in a power chair. Tell the driver and boat operator which applies and give the dimensions of the device in the position it will travel.',
    'A specific request might read, “I need a continuous step-free route from the vehicle to my seat. Can you confirm the narrowest opening, the surface between the parking area and the dock, and whether my chair can come aboard?” Include the date and requested departure so the crew can check the assigned boat.'],
  ['What if a companion can walk only short distances?',
    'Ask for the longest stretch without a seat, including any time standing in line at the return shuttle. The total walking distance across a day may be manageable when a single long wait is the real obstacle. Compare the options in our <a href="/travel-guides/senior-visitors/">guide to a slower port day</a>.',
    'Keep the written replies together with the booking details. If a different vehicle or vessel is assigned on arrival, show those replies to the person coordinating the trip and confirm the new arrangement before leaving the ship area.']);
page('travel-guides/catch-shipping-checklist','Getting Your Catch Home from Ketchikan | Shipping Checklist',
  'Compare a processor’s delivery quote with taking a fish box on your flight. Plan pickup, the Ketchikan airport ferry and the details to keep on your receipt.',
  ['Can you take a fish box on the flight home?',
    'Ask your airline about your actual itinerary, including any connecting carrier. Get the permitted packaging, packed weight and outside dimensions in writing. Give those limits to the processor before the box is sealed. Ask what the finished box will weigh with the container and cooling materials included.',
    'When leaving Ketchikan by air, fit the pickup around the '+source('https://www.kgbak.us/147/Airport-Ferry','borough airport ferry')+'. The town landing is at 4171 Tongass Avenue. Decide how you will move the box and your regular luggage between the vehicle, ferry and airline counter. Include the wait for the crossing in your departure plan.'],
  ['How do you compare shipping with checked baggage?',
    'Use the same finished order for both estimates. For delivery, add any holding fee and delivery surcharge to the packing quote. For a flight, add baggage charges, approved packaging and the extra trip to collect the box. Ask whether the <a href="/fish-processing-and-shipping/">processor</a> can meet your pickup time before counting on that option.',
    'With two households, label the destinations separately on the order and request a total for each. One late flight or a change of address is much easier to handle when both parties have their own order details.']);
page('travel-guides/cruise-one-day','One Day in Ketchikan on a Cruise | Fishing and Shore Time',
  'Work backward from all-aboard to fit a fishing charter into a Ketchikan cruise day. Compare Ward Cove and downtown transfers with a sample port schedule.',
  ['How does a Ward Cove arrival change the schedule?',
    'If your ship calls at <a href="/inside-ketchikan/history/ward-cove/">Ward Cove</a>, first find out whether the charter pickup is at the terminal. Riding into downtown Ketchikan to meet a driver who expects you at Ward Cove can cost you the most useful part of the morning.',
    'Using the example above, suppose your ride back will take 30 minutes and you want to reach the ship area by 3 PM. The vehicle needs to leave by 2:30 PM. Move that deadline earlier for the time it takes to unload the boat, arrange processing and get everyone to the vehicle.'],
  ['What fits after a morning fishing trip?',
    'If the ride drops you near the downtown berths, try a <a href="/things-to-do/historic-downtown/">waterfront walk</a> with an end point you can see. If the drop-off is at the terminal and another shuttle would be necessary, use the extra time to check your fish order and gather the group.',
    'Ketchikan as the last stop before home brings one more decision. Compare <a href="/blog/last-port-fishing/">fishing at the last port</a> with the date a processor can send your catch and the day someone will be available to receive it.']);
page('travel-guides/family','Fishing with Kids in Ketchikan | Family Charter Planning',
  'Plan a Ketchikan family fishing trip with a sample booking for adults and children, ideas for sharing rod time and a simple activity for the ride home.',
  ['Who books when the group includes teenagers?',
    'The initial purchaser must be at least 18. Imagine one parent traveling with a 15-year-old and a 17-year-old. The parent makes the purchase. Only the 15-year-old qualifies for the under-16 name-only option as an additional guest. Use the regular additional guest process for the 17-year-old.',
    'Keep <a href="/fishing-license/">fishing license questions</a> separate from the booking form. Make a short list of everyone who expects to fish and check the state guidance for each person. Include an adult who might take a turn after initially planning to watch.'],
  ['How do you share a rod when everyone wants the first turn?',
    'Ask the captain how turns will work before lines go out. Give the children a chance to pick the order together and agree when a turn ends. If the crew has to change the order to handle a fish, keep a note of who goes next.',
    'On the way back, ask each child to draw a fish they saw or hoped to catch. Try matching the tail and markings to the <a href="/alaska-fishing-guide/salmon-identification/">salmon guide</a>. A picture of an unexpected visitor near the boat makes a good final page in the trip log.']);
page('travel-guides/fishing-packing-list','A Ketchikan Charter Packing List | What Goes on the Boat',
  'Sort your fishing day bag by when you will use each item. Pack for a cruise pickup, protect documents and make room for a dry change after the charter.',
  ['What belongs in the bag you carry off the ship?',
    'Lay everything out in the order you will need it. Put the items your cruise line requires for reboarding beside the pickup confirmation. Add a written meeting point and a way to reach the crew. Put anything you need to show at the dock where you can reach it without setting the bag on wet boards.',
    'Next, pack the items you will use while fishing. Include prescription glasses if you need them to read a display or see a rod tip. A clean cloth in a small sealed pouch gives you a way to clear rain from the lenses without searching through spare clothes.'],
  ['What can a group share to save space?',
    'One printed itinerary, a spare charging cable that fits everyone’s devices and a common bag for damp outerwear may be enough. Have each guest keep their own identification, personal essentials and <a href="/travel-guides/what-to-wear/">dry layers</a> together. Label similar bags by name or color.',
    'Do a final test before breakfast in Ketchikan. Pick the bag up with one hand and retrieve your confirmation with the other. If a pile of loose items has to come out first, move the paperwork to a separate pocket.']);
page('travel-guides/rainy-day','A Rainy Day in Ketchikan | Museums and Short Walks',
  'Use a wet Ketchikan port day for museum time, an indoor photo hunt and a short Creek Street walk. Keep an alternative ready if a flight or boat trip changes.',
  ['How can you fill a rainy hour with children?',
    'Try a photo hunt in reverse. Give each person a subject to find in the museum, such as a fishing boat, a store sign or a wooden walkway. Sketch the outline or write down one detail that would help you recognize it outside. Check the museum’s photography policy before using a camera.',
    'If the rain eases, take those clues to the <a href="/inside-ketchikan/history/creek-street/">Creek Street boardwalk</a>. Look for a match in the way a building meets the water. If everyone would rather stay dry, compare sketches and see who can find the original picture again.'],
  ['What if your morning excursion is delayed?',
    'Find out when and where the next decision will be made. A <a href="/things-to-do/flightseeing/">flightseeing operator</a> may need the group ready at the office while a later departure is considered. Ask whether you can leave the meeting area and how much notice you will get to return.',
    'If the rest of the day opens up, call the Totem Heritage Center about programs at 601 Deermount Street. Check the ride from your current location before setting off. Save enough time at the end to collect umbrellas and wet coats and get everyone back to the same vehicle.']);
page('travel-guides/senior-visitors','Ketchikan at an Easier Pace | A Guide for Senior Visitors',
  'Enjoy a slower day in Ketchikan with a short museum outing or a charter. Compare walking stretches, seats, waiting times and a plan for meeting companions.',
  ['What does a relaxed morning ashore look like?',
    'Try building the morning around one address. At 629 Dock Street, the Tongass Historical Museum gives the group a common destination. Call ahead about the entrance, seating and restrooms. Agree on a time to meet after exploring, so a companion who enjoys reading every label can linger.',
    'If everyone feels ready for a walk afterward, choose a nearby point you can see from the start. Give the return leg the same amount of time as the outward leg. For a group using a walker or wheelchair, the <a href="/travel-guides/accessible-cruise-day/">accessible cruise day guide</a> includes a sample request for a step-free route.'],
  ['Can some companions fish while others stay in town?',
    'Yes, with a separate plan for each party. Give those heading into town the name of the marina and the charter contact. Make sure the people fishing know the address of the shore group’s destination. Pick a reunion point that still works if the museum closes before the boat gets back.',
    'When you compare <a href="/travel-guides/transport-without-car/">transport choices</a>, count minutes spent waiting outside as well as minutes traveling. A direct ride that arrives close to opening time can leave more energy for the visit than an earlier connection followed by a long wait at the door.']);
page('travel-guides/transport-without-car','Getting Around Ketchikan Without a Car | Port Transfers',
  'Map a ride between Ward Cove, downtown Ketchikan, the marina and the airport ferry. Compare a direct pickup with a bus or shuttle connection.',
  ['How do you choose between a shuttle and a direct ride?',
    'Write down every place where someone in your party has to get out of a vehicle. For a <a href="/inside-ketchikan/history/ward-cove/">Ward Cove arrival</a>, that might include a shuttle stop downtown and a second pickup for the trip to the marina. Ask how far apart those two points are and what name appears on each sign.',
    'Compare the full cost for the group. Four individual fares in each direction may be closer to the price of one vehicle than you expect. Confirm whether a driver can carry the whole party with luggage and any mobility equipment in one trip.'],
  ['Where do you go for a flight out of Ketchikan?',
    'For the public '+source('https://www.kgbak.us/147/Airport-Ferry','airport ferry')+', give your driver the town-side landing at 4171 Tongass Avenue. Check the sailing from town for your travel date. Start with the time you need at the airline desk, then allow for unloading your bags, crossing the water and reaching the terminal.',
    'If you have a <a href="/travel-guides/catch-shipping-checklist/">box of processed fish</a> to collect, give that errand its own place in the itinerary. Ask the processor to confirm the pickup address before arranging the ride.']);
page('travel-guides/visitor-safety','Weather, Terrain and Your Ketchikan Itinerary | Safety',
  'Find the right source for Ketchikan trail closures, plan a turnaround after rain and tell your shore contact what to do if a trip runs late.',
  ['What if an older trail guide conflicts with a closure?',
    'Follow posted restrictions and consult the agency responsible for that trail. A useful local example is <a href="/hiking-trails/rainbird-trail/">Rainbird Trail</a>. It appears in an older Forest Service walking guide, while the borough has posted a closure following a landslide. Check the notice itself before making plans around a map pin.',
    'Rain can change a route while you are out. The '+source(flood,'National Weather Service guidance for hikers')+' warns against crossing floodwater. If water covers a section you expected to walk, stay out of it. Choose a safe way back or seek help if the return route is cut off.'],
  ['What information should someone ashore have?',
    'Give one person a copy of your plan with the names of everyone going, your destination, the route and when to expect a call. For a walk, include the trailhead and intended turning point. For a charter, include the operator, marina and boat name if known.',
    'Agree on what to do if a check-in is missed. Write down the local contact who can confirm a return and when to call for help. Send changes before switching destinations and close the loop when everyone is back. Review the <a href="/safety-survival/">outdoor safety resources</a> while planning a longer trip.']);
page('travel-guides/what-to-wear','What to Wear on a Ketchikan Fishing Boat | Rain Layers',
  'Try your fishing layers sitting down, check sleeve and trouser coverage in the rain and dress for a cool boat ride back to the Ketchikan dock.',
  ['Do rain pants make a difference on a boat?',
    'Sit in a chair wearing your jacket and look at your knees. A shell that covers the tops of your legs while standing can leave most of your lap exposed once you sit down. Rain pants or bibs can help keep spray off the clothing you will wear for the rest of the day.',
    'Try the bottoms over the trousers you expect to wear in Ketchikan. Sit down again, bend a knee and check where the hem meets your footwear. Bring that combination to the dock if you have arranged to borrow outerwear, and ask the crew to check the fit with your flotation gear.'],
  ['How do you dress for both the ride and the fishing?',
    'Pack a warm middle layer you can remove easily when the boat stops and you start working a rod. Try turning your head with the hood up. Make sure you can see the person beside you and hear the crew speaking.',
    'For guests sharing one <a href="/travel-guides/fishing-packing-list/">charter day bag</a>, roll each dry change together with a name tag. A parent looking for a child’s socks at the end of the trip can find the right bundle without unpacking everyone else’s gear on deck.']);
page('travel-guides/wildlife-ethics','Watching Wildlife Around Ketchikan | Responsible Viewing',
  'Learn what to do when several boats find a marine mammal, how to share a sighting with children and what to record without disturbing wildlife.',
  ['What if several boats are watching the same animal?',
    'Give the skipper time to judge the situation. A quiet place to watch may already have vessels on several sides. The '+source(marine,'Alaska marine mammal guidelines from NOAA')+' advise leaving animals room to move. Another boat joining the group can close an opening an animal was using to travel.',
    'From the passenger seat, you can help by accepting a more distant view. If the captain chooses to move away, keep watching the wider area. A long lens can show a detail, while a wide picture can show the space between an animal, the shoreline and the rest of the fleet.'],
  ['How do you involve children without calling an animal closer?',
    'Try a quiet observation game. Have each child count how many times an animal surfaces or describe the direction it travels relative to a point on shore. Compare notes afterward. Two observers can see different things in the same minute, especially when a wave briefly hides the animal.',
    'Keep snacks and bait under control. Never use food or fish scraps to attract marine mammals. On a <a href="/travel-guides/family/">family fishing trip</a>, ask the crew where to put leftovers and let a child draw the encounter while the adults finish gathering gear.']);

// A card is a reason to open an article. Keep its copy independent of the
// article lead, and give each link a name that works outside the card.
const cards={
  'kichxaan':['Find the two Tlingit place names on a sketch of the stream and follow the water out to the channel.','Map the creek'],
  'canneries':['A label may name a seller hundreds of miles from the plant. Look for the people who packed the fish.','Read a salmon label'],
  'creek-street':['Pick a bridge for a view of returning salmon, then follow the tide marks beneath the shops.','Explore Creek Street'],
  'japanese-american-community':['Three street numbers help trace the Tatsudas’ business through incarceration, a return to town and a fire.','Meet the Tatsuda family'],
  'mining':['An intermediate stop on a sailing notice can tell you why gold seekers spent money in town.','Trace a steamship call'],
  'museums-archives':['See a sample inquiry about a hotel photograph and find out what to keep with a copy from the archives.','Prepare a museum request'],
  'oral-histories':['A dentist’s office and a packet of food coloring feature in residents’ memories of the 1940s.','Listen to wartime memories'],
  'salmon-fishing':['Look across Thomas Basin to see what it took to keep fishing vessels in town over winter.','Study the harbor'],
  'saxman-totem':['Compare three places to learn about carving and consider what to ask about a single pole.','Plan a Saxman visit'],
  'stedman-thomas':['Locate a hotel, a noodle café and a grocer on a map of the streets south of the creek.','Find historic storefronts'],
  'ward-cove':['A wooden pipe once carried water from Connell Lake to the industrial site where cruise passengers now arrive.','Trace the mill site'],
  'flightseeing':['Use a sample flight schedule to see where a water landing or a change in visibility affects the rest of your day.','Compare scenic flights'],
  'historic-downtown':['Take a self-guided route from the creek to a former noodle café and the sheltered boats at Thomas Basin.','Follow the downtown walk'],
  'kayaking':['Work out how much paddling a three-hour excursion allows and how an odd-sized group might share boats.','Choose a kayak trip'],
  'museums':['Start with your interests in fishing, carving or old photographs to choose a collection for a short visit.','Pick a museum'],
  'wildlife-tours':['Find out what happens on a quiet day and how a skipper handles a busy stretch of water.','Evaluate a wildlife tour'],
  'cruise-one-day':['See how much of an eight-hour port call is left after rides, check-in and a cushion for getting back.','Calculate your port time'],
  'accessible-cruise-day':['Request the measurements and boarding details that matter for a particular guest, device and vessel.','Check the accessible route'],
  'catch-shipping-checklist':['Compare delivery to your door with collecting a packed fish box before the airport ferry.','Price the trip home'],
  'family':['Walk through a parent’s booking for two teenagers, then agree on an order for turns with the rod.','Plan a family charter'],
  'fishing-packing-list':['Decide what belongs in a pocket, what needs to stay dry and which extras the group can share.','Pack your day bag'],
  'rainy-day':['Try a museum photo hunt while you wait for a break in the weather or a decision on a delayed outing.','Make a wet-weather plan'],
  'senior-visitors':['Arrange an unhurried morning at one address and a place to meet companions coming back from the water.','Plan a slower morning'],
  'transport-without-car':['Count connections and group fares before choosing a direct ride, a bus or a shuttle to the next stop.','Compare ways to get around'],
  'visitor-safety':['Resolve conflicting trail notices and give someone ashore the details they need if you miss a check-in.','Review your safety plan'],
  'what-to-wear':['A seated test shows which parts of your outfit will stay covered when the boat is underway.','Test your rain gear'],
  'wildlife-ethics':['Keep a clear path for animals and give children a quiet way to share the experience.','Watch from a distance']
};
function labelCards(block) {
  return block.replace(/<article class="card">[\s\S]*?<\/article>/g, card=>{
    const slug=card.match(/href="[^"]*\/([^"/]+)\/"/)?.[1];
    const labels=cards[slug];
    return labels ? card.replace(/<p>[^<]*<\/p>/,'<p>'+labels[0]+'</p>').replace('>Read article<','>'+labels[1]+'<') : card;
  });
}
const byline='<div class="max byline">Svenson Sportfishing <span>·</span> <time datetime="'+checkDate+'">Updated December 29, 2026</time> <a href="/editorial-policy/">Editorial policy</a> <a href="/contact/">Suggest a correction</a></div>';
const escape = value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
function expand(main,key,body) {
  if(key==='hiking-trails') {
    return main.replace('<section class="max section listing">',byline+'<section class="max section listing">')
      .replace('<h2>Find a walk</h2>','<h2>Which Ketchikan trail fits your day?</h2><p>For a short port call, look at the downtown walks. Compare the lakeshore and mountain categories if you have time for a longer outing. Check the <a href="/hiking-trails/rainbird-trail/">Rainbird closure notice</a> before relying on an older route map.</p>')
      .replace('Forest and hillside views above town. Different access points involve stairs and stream crossings.','The borough lists this route as closed after a landslide. <a href="'+rainbird+'">Read the borough notice</a>.')
      .replace('Two bridges, spruce forest and picnic spots around the lake. Check for flooding before the walk.','Allow for stops at lakeside benches on the <a href="/hiking-trails/ward-lake/">1.3-mile Ward Lake circuit</a>.')
      .replace('Overlooks break up a steep forest climb. Snow can linger on the upper mountain.','The <a href="/hiking-trails/deer-mountain-trail/">first overlook on Deer Mountain</a> offers an earlier turnaround than the summit.');
  }
  if(key==='parks-public-lands') {
    return main.replace('<h2>In this guide</h2>','<h2>In this guide</h2><a href="#choosing-a-park">Choosing a park</a>')
      .replace('<section id="tongass-national-forest">',body.replace('<section>','<section id="choosing-a-park">')+'<section id="tongass-national-forest">');
  }
  if(key===history) {
    return labelCards(main).replace('<section id="read"',byline+'<div class="max story">'+body+'</div><section id="read"');
  }
  if(['things-to-do','travel-guides'].includes(key)) return labelCards(main).replace('Content checked <time', (key==='things-to-do'?'Outings reviewed':'Travel advice reviewed')+' <time').replace('>Editorial policy</a></p>', '>Editorial policy</a> · <a href="/contact/">Send a correction</a></p>');
  if(key==='hiking-trails/rainbird-trail') {
    return main.replace('Call or text Svenson<br>','Svenson charter questions<br>').replace('Forest and hillside views above town. Different access points involve stairs and stream crossings.','The borough reports an indefinite closure after a landslide. Choose a different walk while the notice remains in effect.')
      .replace('href="'+trails+'"','href="'+rainbird+'"')
      .replace('>Open the trail guide<','>Check Rainbird status<')
      .replace(/<article>[\s\S]*?<\/article>/,'<article>'+body+'</article>');
  }
  if(key==='hiking-trails/ward-lake') {
    return main.replace('<article>','<article>'+body)
      .replace('Call or text Svenson<br>','Ask about fishing after your walk<br>')
      .replace('<h2>Plan the return</h2>','<h2>Meet back at the lake</h2>')
      .replace('<h2>Check the map</h2>','<h2>Where to check shoreline access</h2>')
      .replace('Access may have changed since publication. Check with the','For current lake conditions, picnic area access and bridge closures, contact the');
  }
  if(key==='hiking-trails/deer-mountain-trail') {
    return main.replace('<article>','<article>'+body)
      .replace('Call or text Svenson<br>','Planning a separate charter day?<br>')
      .replace('<h2>Plan the return</h2>','<h2>Before the climb</h2>')
      .replace('<h2>Check the map</h2>','<h2>Mountain maps and updates</h2>');
  }
  if(key==='travel-guides/family') {
    main=main.replace('The person booking the charter must be 18 or older. For additional anglers under 16, select the name-only option in the planner. ','');
  }
  const marker=main.includes('<section class="ed-check">')?'<section class="ed-check">':'</article>';
  return main.replace(marker,body+marker);
}
module.exports=function guideDepth(html,rel) {
  const key=rel.replace(/^\/|\/index\.html$/g,'');
  const data=pages[key];
  if(!data || html.includes('data-guide-review="'+checkDate+'"')) return html;
  const body=data.sections.map(([h,...paras])=>'<section><h2>'+h+'</h2>'+paras.map(p=>'<p>'+p+'</p>').join('')+'</section>').join('');
  const citations = new Set();
  const title=escape(data.title),desc=escape(data.description);
  html=html.replace(/<main\b[\s\S]*?<\/main>/,block=>{
    const main=expand(block,key,body).replace('<main ','<main data-guide-review="'+checkDate+'" ')
      .replace('<time datetime="2026-12-28">Updated December 28, 2026</time>','<time datetime="'+checkDate+'">Updated December 29, 2026</time>');
    if(!main.includes(data.sections[0]?.[0]||'<h2>'))throw Error('Guide layout changed for '+rel);
    for(const [,url] of main.matchAll(/<a [^>]*href="(https:\/\/[^"]+)"/g)) citations.add(url.replaceAll('&amp;','&').split('#page=')[0]);
    return main;
  });
  return html.replace(/<title>[^<]*<\/title>/,'<title>'+title+'</title>')
    .replace(/(<meta (?:property|name)="(?:og:title|twitter:title)" content=")[^"]*"/g,(_,s)=>s+title+'"')
    .replace(/(<meta (?:property|name)="(?:description|og:description|twitter:description)" content=")[^"]*"/g,(_,s)=>s+desc+'"')
    .replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(_,raw)=>{
      const schema=JSON.parse(raw);
      for(const node of schema['@graph']||[schema]) {
        const isArticle=node['@type']==='Article';
        if(!isArticle && !node['@id']?.endsWith('#page')) continue;
        node.description=data.description;
        node.dateModified=checkDate;
        if(isArticle && citations.size)node.citation=Array.from(citations);
      }
      return '<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>';
    });
};
module.exports.catalog=out=>{
  const file=path.join(out,'catalog.js');
  const rows=JSON.parse(fs.readFileSync(file,'utf8').replace(/^window\.SV_CATALOG=/,'').replace(/;\s*$/,''));
  for(const row of rows) {
    const data=pages[row.route.replace(/^\/|\/$/g,'')];
    if(!data)continue;
    row.description=data.description;
    const extra=[data.title,...data.sections.map(x=>x[0])].join(' ');
    if(!(row.terms||'').includes(extra))row.terms=((row.terms||'')+' '+extra).trim();
  }
  fs.writeFileSync(file,'window.SV_CATALOG='+JSON.stringify(rows)+';\n');
};
