'use strict';
// Short answers to the decisions that differ from one itinerary to the next.
// Only link to a charter estimate, never to a purported confirmed departure.
const rates=require('./engine.js').seed().rates;
const prices=(s,h,i,n=1)=>'$'+(rates[s][h][i]*n).toLocaleString('en-US');
const destinations={
 'trip-planning':['en','English','Read this guide in'],
 es:['es','Español','Esta guía en otros idiomas'],
 fr:['fr','Français','Lire le guide dans une autre langue'],
 de:['de','Deutsch','Weitere Sprachen'],
 ja:['ja','日本語','他の言語で読む']
};
const reg='https://www.adfg.alaska.gov/sf/EONR/index.cfm?ADFG=area.list&amp;AreaID=6';
const report='https://www.adfg.alaska.gov/sf/FishingReports/index.cfm?ADFG=R1.ReportDetail&amp;area_key=6';
const sections={};
const write=(route,...rows)=>sections[route]=rows;
write('rates',
 ['How much would seven guests pay for an eight-hour combination trip?',
 'Start with the column for four to six guests. Four people at '+prices('combo',8,3)+' each come to '+prices('combo',8,3,4)+'. On the second boat, three at '+prices('combo',8,2)+' come to '+prices('combo',8,2,3)+'. Together that’s $'+(4*rates.combo[8][3]+3*rates.combo[8][2]).toLocaleString('en-US')+' in this sample, before taxes, licenses or optional services. Compare the [boats and equipment](/boats-and-gear/) and [meet the captains](/captains/) before deciding who rides together.',
 'For a look at the space around the rail, [watch the charter film](/photos-videos/#fishing-ketchikan). The crew can confirm the boats available for your date.']);
write('faq',
 ['Who can book a fishing trip for a family?',
 'The person making the purchase must be at least 18 when booking. Enter that person first. The under-16 option is available only for additional guests. A 16- or 17-year-old can join the party as an additional guest, but cannot be the purchaser.',
 'For a child who wants to see what the trip looks like, [show them the boat](/photos-videos/#fishing-ketchikan) and [read about a first turn with a salmon rod](/blog/first-time-trolling/). If you’re traveling with more than six people, [decide on the two groups](/blog/seven-anglers-two-boats/) before you request a departure.']);
write('blog/first-time-trolling',
 ['What can you learn before you take the rod?',
 'Ask someone to point out the fishing line, the downrigger cable and the point where the two meet. From your seat those lines can look like a single strand. Watch the next time the crew resets the gear. Which part goes back into the water first? Which rod tip bends as the line comes tight?',
 'Now face the stern while the boat turns. Pick a landmark on shore and see how long it stays behind you. The outside rod travels farther around that curve than the inside rod. Ask the skipper what the turn does to the lures down below. You have a way to follow the action even if somebody else has the rod.'],
 ['After the net comes aboard',
 'Try identifying the fish before the captain tells you the answer. Where are the spots? What does the tail look like? Compare your observations with the [salmon identification guide](/alaska-fishing-guide/salmon-identification/). The [local fishing report]('+report+') can also help you learn which names you might hear on the boat.']);
write('blog/king-salmon-stamp',
 ['What should I send the organizer?',
 'Use a short list with a row for each person. Put the fishing day at the top. For each angler, record whether the license covers the whole outing, whether the king salmon question is settled and who will follow up. Keep any document numbers off the group text.',
 'Take a party split between a morning salmon charter and an afternoon in town. One person intends to come aboard just to watch. Another wants to fish but has no plans to target kings. Ask the crew about those roles separately. Don’t copy one angler’s choices to the entire booking.',
 'A change in target is a reason to revisit the list. Read [Ketchikan fishing orders]('+reg+') for the day in question and compare them with your [license checklist](/fishing-license/).']);
write('blog/last-port-fishing',
 ['If you have thirty spare minutes, where should they go?',
 'Put them at the end of the day. On a last call, even a small errand can have a hard deadline. You might need to return borrowed rain gear, find the shuttle queue or meet someone who stayed in town. Choose one place to reunite and agree on a time when the group will head back without another stop.',
 'A split party needs two return plans. Write down the ship’s name and berth for the person taking a [walk on Creek Street](/inside-ketchikan/history/creek-street/). Leave the fishing group’s pickup instructions with the people actually meeting the driver. Compare the two clocks again if the ship announces a berth change.',
 'For a late itinerary change, make one call to the crew with the new departure details. Then check [fish processing and delivery options](/fish-processing-and-shipping/) to see which of the day’s errands can wait until after sailing.']);
write('blog/seven-anglers-two-boats',
 ['Who goes on the boat with three?',
 'Try putting the two cousins and their adult on the smaller boat. Now look at the four names left over. Does that group include the adult who agreed to help the beginner? If someone needs to switch, move a pair together and run the count again.',
 'Send each group a separate note with a contact name, the pickup point and its own tally of guests. If everyone is bringing a bag, find out how much dry storage each boat has. Share one list of [questions for the crew](/contact/) so the two organizers get the same answers.'],
 ['At the dock',
 'Pick one person on each boat to write down the catch and the name on each processing order. The [Alaska fishing report]('+report+') gives useful background for the season. Confirm that day’s actual retention rules with each skipper before discussing how to divide the fish.']);
write('blog/six-or-eight-hours',
 ['Which two hours are you giving up?',
 'Make two columns on the same sheet. In the six-hour column, write the one thing you would most like to do ashore afterwards. In the eight-hour column, write the part of fishing that you would hate to cut short. For some groups it’s a second chance at halibut. For others it’s another pass along a shoreline where a fish just came off the hook.',
 'For four people, compare '+prices('combo',6,3,4)+' for six hours with '+prices('combo',8,3,4)+' for eight in the [sample price table](/rates/). That difference buys time for the whole party. A longer charter still leaves the division of time between species open.',
 'Read the [bottom fishing guide](/alaska-fishing-guide/rockfish/) before making your choice. It explains why identifying a fish and deciding how to release it are part of the time you spend at a spot.']);
write('blog/three-hour-salmon-trip',
 ['What if one person wants a longer day?',
 'Ask each person for the part they would remember most. If the answer is a first chance to reel in a salmon, the short trip has a clear purpose. If the answer is learning to fish the bottom, adding another hour of salmon trolling won’t solve that difference. Look at the [combination trip](/salmon-halibut-combo-charter/) together before agreeing on a start time.',
 'A family with plans ashore can run the clock in reverse. Start with the time everyone needs to be standing at the ship. Take out the time it will take to get back from the marina, then subtract the fishing block. The time left on the clock is the latest possible departure from the dock, even if a later start appears in a search.',
 'See our [last-port checklist](/blog/last-port-fishing/) for ideas on keeping wet clothes and fish orders from eating up the last hour.']);
write('blog/two-mornings-or-one-full-day',
 ['Where will the first morning’s catch go?',
 'If you plan on taking fish home after a second outing, ask the processor how to keep the orders together. Will the first batch be boxed before you return? Can you pick up one shipment with both dates clearly labeled? Set that up on day one and save the receipt.',
 'Then choose a place to stay with room to hang wet gear. Ask about early departures and the route to Clover Pass before you commit to [a cabin or glamping stay](/directory/stay/glamping/).']);
write('alaska-fishing-guide/rockfish',
 ['Which rules should you look up for a bottom fish?',
 'Begin with a place and a date. Write down the section of water where the captain plans to fish. Find that location in the Southeast Alaska regulations, then open the Ketchikan orders above. Read the heading on each order for the species or group it covers. Check the effective dates in the body as well. The date a notice appeared online can be different from the day a change takes effect.',
 'Next, put the fish name beside the rule. A guest asking about “a red one” and a skipper talking about a yelloweye may mean the same fish. Using the full name helps everyone read the same entry. A third person asking about lingcod needs a separate check.'],
 ['A question to ask at the rail',
 'If a rockfish comes up while we’re trying for halibut, who needs to move out of the way? Have the crew walk through where the angler will stand, who will take the leader and where the release device is kept. A guest who wants to take a picture can put the camera away if the crew needs the space.',
 'For a different identification exercise, look at [the five Pacific salmon](/alaska-fishing-guide/salmon-identification/) before a mixed day on the boat.']);
write('alaska-fishing-guide/salmon-identification',
 ['What does a useful identification photo show?',
 'Try the whole side of the fish with the tail in the frame. If the crew has time with a retained catch, a second view of distinctive markings may help you remember the differences. At home, label the pictures with the species the captain identified and the trip date. For fish caught near the bottom, switch to our [rockfish and lingcod notes](/alaska-fishing-guide/rockfish/).']);
write('alaska-fishing-guide/catch-care',
 ['Can two households share one processing order?',
 'Give the counter two destinations before anyone starts filling out labels. Ask whether each household needs a separate ticket, which fees apply per box and which apply to the weight of the fish. Two small shipments can come out very differently from one large pickup. Confirm what identification and harvest information the processor needs from each angler.',
 'Take a picture of your own receipt, including any promised pickup window. Compare it with your ferry or flight departure that evening. For handling and transport rules, follow the [Alaska Department of Fish and Game salmon guide](https://newsrelease.adfg.alaska.gov/static/fishing/PDFs/sport/AKSalmonFishingGuide.pdf#page=3) and check current instructions with the department.']);
write('alaska-history',
 ['Where can I see this history on a short walk?',
 'Follow the [Creek Street history walk](/inside-ketchikan/history/creek-street/) and pick a single building to trace through the years. Look for the date on a historic photograph, the name over the door and the way the creek meets the boardwalk. Those details can help you place the photograph even when the storefront has changed.']);
write('alaska-hunting-guide',
 ['Does a hunting notice cover the whole island?',
 'Read the geographic description alongside the unit map. An island name in a headline can be much broader than the boundary in the notice. Write down the unit, the species and the dates you intend to discuss with the agency. Separate questions about a season from permission to cross a parcel. See [where to follow fishing and hunting notices](/news/fishing-hunting/) when a date changes.']);
write('fish-processing-and-shipping',
 ['What goes on a processing estimate?',
 'Ask for one example using the same amount of fish for both options. First price a pickup at the counter. Then price a shipment to your ZIP code. Ask which weight the counter uses to calculate the cutting fee, what the smallest billable amount is and how much an extra box costs. A quote by the pound is hard to compare until you know whether it refers to the fish brought in or the finished product.',
 'Write a name next to each order while everyone is still at the marina. For a group heading to different states, decide who will receive each box and whether those households want the same portion sizes. The [catch care guide](/alaska-fishing-guide/catch-care/) covers the handoff at the counter.'],
 ['If you’re leaving on a ship',
 'An afternoon at the dock gives you a chance to ask about dispatch dates. It doesn’t tell you when a parcel will arrive. Give the processor the first day somebody will be home and ask which shipping day works for that address. Get a number for the person who can look up the order once you have sailed.',
 'For state guidance, check the [Alaska salmon fishing guide](https://newsrelease.adfg.alaska.gov/static/fishing/PDFs/sport/AKSalmonFishingGuide.pdf#page=3) before arranging transport. For a final stop before disembarkation, [plan the last day in port](/blog/last-port-fishing/) around the actual return to the ship.']);
write('fishing-seasons/ketchikan',
 ['What does a report from the same week last year tell me?',
 'Read the date and the place together. Look at which species the author mentions, how the fish were being caught and whether the report describes salt water or a stream. A note about fish entering a creek answers a different question from a report about trolling along a stretch of coast.',
 'Now try the same exercise with the [latest Ketchikan report]('+report+'). Circle anything that changes your choice between a short salmon trip and a day with time for bottom fishing. Keep the [guide to recognizing salmon](/alaska-fishing-guide/salmon-identification/) handy if local names are unfamiliar.',
 'If the report for your travel week has yet to appear, ask the captain what a change of target would mean for the hours you booked. A family with a fixed sailing time may prefer to keep the departure and change its expectations for the day.']);
write('safety-guide',
 ['Who has the details if the plan changes?',
 'A useful message to someone staying in town gives a route, names, the return you agreed on and a way to contact the organizer. A photo of a trail sign alone leaves out where you intend to turn around. A photo of a charter boat alone leaves out who is aboard and when it is due back.',
 'Work through the [National Park Service trip planning guide](https://www.nps.gov/subjects/healthandsafety/trip-planning-guide.htm) before the group splits up. For a boat outing, put the operator’s contact and the marina name in the message. For a walk, add the entrance you plan to use and where your ride expects to find you.'],
 ['Keep the return trip in view',
 'Separate an appointment with a driver from a deadline to be aboard ship. A driver may need a different pickup point if a street closes. Someone waiting at the wrong entrance may have the right time and no way to find you. Bring the meeting instructions with you.',
 'Use the [Ward Lake route notes](/hiking-trails/ward-lake/) to talk through a walk with the group. If your plan involves [Deer Mountain](/hiking-trails/deer-mountain-trail/), read the route description separately and confirm conditions with the Forest Service. Our [communication and equipment resources](/safety-survival/) cover questions to raise before leaving town. Take a minute to check that each person can locate the written plan.']);
write('safety-survival',
 ['Can somebody else explain your route?',
 'Give the plan to a person who has never been to the departure point and ask them to describe it back to you. Where exactly would they expect you to leave the road? Is the name you used for a dock the one on the sign? Can they tell a scheduled stop from an alternate pickup?',
 'For a practical example, compare the access information for [Rainbird Trail](/hiking-trails/rainbird-trail/) with the [Ward Lake guide](/hiking-trails/ward-lake/). Check the land manager’s latest notice before relying on either route. Use the [NPS trip planning resources](https://www.nps.gov/subjects/healthandsafety/trip-planning-guide.htm) to record what you decide and who will hold the plan.']);
write('deals/businesses',
 ['How would a visitor describe your price at the counter?',
 'Give a coworker only the proposed listing. Ask what they would charge two adults arriving on a Friday and what they would charge if the same people arrived on a Saturday. If the answers depend on where they booked, put that restriction in the first line.',
 'For a business taking reservations by phone, add the exact words a visitor should use when calling. For a ticket desk, specify the entrance and the hours when a person can validate an offer. Write down the public link a staff member can use to resolve a discrepancy. Send ordinary changes to your address or opening hours through the [directory suggestion form](/directory/submit-a-business/).']);
write('deals/fishing',
 ['Where does the saving show up?',
 'Compare the final amount for the same number of people, hours and boats. A lower starting rate may belong to the largest group on a boat. Try the [charter calculator](/rates/) with the actual headcount before calling. If an offer concerns processing, ask which services are covered and whether the benefit applies to each angler, each box or a single group ticket. Keep that amount separate from your estimate for time on the water.',
 'A short visit can make collection difficult. Read [how to arrange shipment](/fish-processing-and-shipping/) before counting a counter pickup as a saving.']);
write('deals/how-to-use',
 ['Can one coupon cover the family?',
 'Take a group of five looking at a two-for-one offer. Ask the seller how many people may use a single coupon, which ticket would be free and what happens with the fifth guest. A program may restrict the number of coupons at a table or on a reservation. Confirm whether anyone needs to buy a membership first.',
 'Write the regular total and the discounted total side by side. Include any fee you would pay just to obtain the coupon. If you already bought a pass for another part of your Alaska trip, keep a note of which benefits you have used. The person with the app may be boarding a different bus just as you reach the ticket booth. Check who needs the original pass before part of the group goes off on a different excursion.']);
write('deals/lodging',
 ['What happens when a two-night stay becomes one?',
 'Before counting the second night as a saving, ask the hotel to price the first night alone. Ask what it would charge if a ferry change forced you to shorten the stay after check-in. Compare that answer with the cancellation deadline on a direct reservation. For a different overnight plan, [explore local glamping options](/directory/stay/glamping/).']);
write('deals/restaurants',
 ['Is the tasting at the same place as dinner?',
 'Check both addresses with the person organizing your evening. Ask which part of the bill receives the discount, whether food is served during that window and whether everyone in your party can enter the space. Plan the ride back before deciding how late to stay.']);
write('deals/shopping',
 ['How do you compare two versions of the same print?',
 'Write down the artist, the size of the printed area and what comes with the piece. One gallery may be quoting a framed work ready to hang. Another may be selling an unframed print that fits inside a tube. Ask whether the numbered edition, the mat and the certificate travel together. A lower price on the wall can disappear once you add a frame at home.',
 'For a gift headed directly to someone else, ask for separate totals for packing, insurance and delivery. Take the gallery’s public contact details and the title from the receipt. That gives the recipient a useful reference if they need to follow up.'],
 ['Make one pass through town',
 'Save the shop name and street number at the first stop. Check the closing time before you continue down the [Creek Street boardwalk](/inside-ketchikan/history/creek-street/). A return walk for a purchase works best when you already know where the shuttle leaves and how much time you have to get there.',
 'Looking for a fishing shirt? See the [Sven’s Locker size guide](/shop/size-guide/) before ordering from the ship.']);
write('deals/submit-offer',
 ['What should the person reviewing the draft be able to check?',
 'Include a link that opens without a staff login. Open it on a phone and look for the benefit, end date, participating location and booking method. If a visitor has to select a date to see the price, explain which dates qualify. If staff need to see a specific card, use the name printed on it.',
 'Test the last eligible day. Can a customer book that afternoon for an outing next week? Can someone with a reservation made last month use the deal tomorrow? State separately when guests must reserve and when the service must take place.'],
 ['When a promotion changes',
 'Keep the earlier draft and write the date of the change on the replacement. Include the address of the offer already displayed, the line to remove and the new terms. Let the reviewer know if the old offer should disappear before the replacement is ready.',
 'If your business also has a new phone number, prepare a [listing update](/directory/submit-a-business/) so visitors who come from the directory can reach the same desk. Add the name of the desk responsible for keeping the terms current. Use public business details only. Leave names of customers and reservation records out of both drafts.']);
write('deals/terms',
 ['Which date controls the offer?',
 'A statement such as “through September” could refer to the last day to reserve, travel or present a voucher. Ask the provider to give the final qualifying day for each step. Save the answer with the original source link. For a trip spanning two dates, check whether the whole stay has to fall inside the window.',
 'If your party needs to move to another sailing or room, find out whether a new reservation would lose the original benefit. Check the change cost against the amount saved. Request a new total from the provider before giving up the first arrangement.',
 'Please [report a correction](/news/corrections/) if our summary names an expired offer or links to a previous season’s conditions. Include the page you visited and where the current terms appear. If you see different dates on a printed voucher and the seller’s website, quote both dates with the year.']);
write('deals/tours',
 ['How many minutes will you spend on the activity?',
 'A two-hour block from the pier could include a shuttle, a check-in line, time to fit gear and the ride back. Ask the operator to break that block into pieces. For [flightseeing](/things-to-do/flightseeing/), find out how much time is planned in the air and whether the quoted duration includes a stop. For a paddle, ask how much is spent on the water after instruction.',
 'Request the price for the actual group. Count anyone who needs transportation but plans to wait at the departure point. For a bigger party, find out whether the quoted fee books the entire departure or covers one person on a shared tour. One operator may include a ride for the whole family while another has seats only for participants. An [accessible trip planning checklist](/travel-guides/senior-visitors/) can help you describe the boarding arrangements your group needs.']);
write('deals/transportation',
 ['Are you pricing the crossing or the whole journey?',
 'Put the time and location of the next pickup beside the ferry arrival. Ask whether the driver can take your bags and what happens if the sailing changes. Add the ride at each end to the passenger quote. A fare reduction on the water matters less if it leaves you needing an unexpected overnight stay. Price the trip back to Ketchikan as well, especially when your return falls on a different day of the week.']);
write('events/annual-calendar',
 ['Which part of a festival fits a port call?',
 'A weekend on the calendar looks like one block. Draw a line through everything before the gangway opens and after you need to be back. Check the remaining events against the venue address. An afternoon start may still be too late if you want to see the whole show.',
 'Consider a Saturday with a market in the morning and a concert after dinner. Find the market’s entrance and check when the vendors expect to finish. Find out whether the concert is ticketed separately. A ticket covering the evening may be of little value to a guest sailing at five.'],
 ['Keeping a date for later',
 'Write down the program title, organizer and the year beside any date you save. An artist’s announcement may stay online long after a touring show has closed. Reopen the organizer’s calendar a few days before you leave and look for a venue change or a second performance.',
 'Follow [local arts notices](/news/arts-culture/) for program questions. If your group is presenting an event, see the [organizer’s checklist](/events/organizer-guide/) for the details that help us tell one performance from another.',
 'For the August weekend, start with [Blueberry Arts Festival plans](/events/blueberry-arts-festival-2027/).']);
write('events/blueberry-arts-festival-2027',
 ['Should I save Friday, Saturday or Sunday?',
 'Begin with the reason you want to attend. A family hoping to see a particular contest should look for its registration and start time. A visitor interested in local art may need the hours for a vendor area. Somebody coming for music needs the performance schedule and stage location. Those are three different lines to look for when the program appears.',
 'Check the [Arts Council’s August 2027 calendar](https://www.ketchikanarts.org/events-performances/full-arts-calendar.html/calendar/2027/8) before making a special trip. If you are deciding between an early charter and an afternoon ashore, wait for the activity times before choosing which one to put first.'],
 ['Meeting up with friends',
 'Decide on a landmark away from any moving queue. Send the name of the street as well as a picture of the spot. Give your group a time for leaving even if you plan to arrive separately. Save the address of the shuttle stop you will use afterwards.',
 'Visit [Ketchikan community updates](/news/business-community/) for help checking changes to a shop or service during a busy weekend.']);
write('events/organizer-guide',
 ['What would you put on the ticket?',
 'Give every performance its own date, place and time. For a weekend workshop, explain whether a Saturday ticket also covers Sunday. For a show with a break, include the expected end of the second half. Cruise visitors may decide between two performances using just that detail.',
 'Identify one public contact who can answer questions about companion seating, step-free access or an age limit. Explain whether someone who needs a specific seat should call ahead. A general label such as family-friendly gives fewer clues than a description of the room, the sound level and the length of the program.'],
 ['How to report a move or cancellation',
 'Quote the original date and title first. Say whether the performance is moving, being postponed without a new date or coming off the calendar. Provide the replacement address or date once it is public. Link to your own notice with the ticket instructions that apply.',
 'Send a [calendar correction](/news/corrections/) with the page that needs the change. If you’re also promoting a special price, put the eligibility rules and redemption steps in the [offer draft](/deals/submit-offer/). It keeps the door time clear for people who already have tickets.']);
write('news/arts-culture',
 ['Which listing should I use for a particular show?',
 'Look at the line immediately under the production name. A month-long exhibition may have a two-hour reception. A play may have a matinee and an evening performance at the same address. A listing for a visiting musician might be the workshop where they teach, even if the concert is the reason you know their name.',
 'Open the date you intend to attend and match the room name and performer with the ticket. Look for a separate note about doors closing or late entry. In a small venue a seat number may tell you less about the entrance than the name of the room. Ask the box office where to meet your companion if one of you arrives first.'],
 ['For gallery visits',
 'Write down the name of the exhibition as well as the gallery. If the artist is doing a talk, check whether you need to reserve a place even when the exhibit is free to visit. A public opening may run outside the hours shown in the [local directory](/directory/).',
 'Compare your date with the [annual calendar](/events/annual-calendar/). Artists and presenters can use the [event information guide](/events/organizer-guide/) to describe opening receptions, class times and performance dates separately.',
 'If the only date available is the one printed on a poster, look for a more recent announcement before taking a taxi across town.']);
write('news/business-community',
 ['Is a change seasonal, temporary or permanent?',
 'A note saying “back in May” needs a year. Look at the date on the original post and the location named in it. Some businesses have a counter downtown as well as a workshop elsewhere. The public door at one address may be closed while orders are still going out from the other.',
 'On a short visit, ask a precise question. Can I collect an order already paid for at this address at four on Thursday? That gives the person answering a chance to explain an earlier cutoff, a different entrance or the last pickup of the day.'],
 ['When a local business moves',
 'Compare the new address with any appointment already on your calendar. Follow the directions from the point where you will actually arrive. A map saved from an old message may still lead to the former storefront. Give your driver the street address and public business name together.',
 'If you run the business, use the [listing update form](/directory/submit-a-business/) to identify the old location and the effective date of the move. Include a public announcement if you have one. For a temporary closure, give the return date only if you have announced it.',
 'For schedule changes tied to a festival or performance, the [organizer guide](/events/organizer-guide/) explains how to distinguish an event venue from an office address.']);
write('news/corrections',
 ['Is the problem in a map, an article or a price?',
 'A map pin can be on the right building and still point to a door visitors cannot use. Tell us the entrance name, a nearby cross street and whether you were following a walking route or driving. If the pin represents an area, a link to the provider’s arrival instructions is particularly useful.',
 'For a story, identify the paragraph and the date of the source. If the issue concerns a photo, name the caption and describe what you recognize in the scene. A reference from a museum, artist or business can help settle which building or event is pictured.',
 'For a price, specify the currency, number of people, service and date. Leave the customer’s personal quote out of the report. A public price list or the terms printed on a current offer are better references.'],
 ['What to do about a time-sensitive issue',
 'If a mistake might affect a departure today, reach the operator directly. The person dispatching a driver or boat can resolve a meeting point while an editorial correction is still under review.',
 'See the [listing policy](/listing-policy/) for business changes and the [editorial policy](/editorial-policy/) for source questions. For example, a festival date may appear on the [Arts Council calendar](https://www.ketchikanarts.org/events-performances/full-arts-calendar.html/calendar/2027/8) before it reaches an older visitor brochure. An updated link to a different department is useful even when the old one still opens.']);
write('news/fishing-hunting',
 ['How do I read an order with several dates?',
 'Start by copying its number and title. Put the issue date on one line and the effective period on another. Check whether an end time appears alongside the last date. Next, read the area description. A town named in the heading can be a convenient reference point for waters with more precise boundaries in the body of the order.',
 'For a charter, take those notes to the skipper along with the day and species you originally planned. Ask which part of the notice relates to the boat’s intended route. The [Ketchikan season guide](/fishing-seasons/ketchikan/) can help you frame the question.'],
 ['For a land trip',
 'Keep a separate record of the hunt identifier, game management unit and permit information. If the agency supplies a map, compare the boundary description with the access route you expect to use. Carry any unresolved questions to the agency office that issued the notice.',
 'The [Alaska hunting guide](/alaska-hunting-guide/) links to the places to start. If a travel change is likely, check [outdoor notices](/news/outdoors/) for the route as well. A posted date for access work and an opening date for a season can be easy to confuse when both are on the same calendar.',
 'If you find a broken agency link here, include its title when [reporting it](/news/corrections/).']);
write('news/outdoors',
 ['Which stretch of trail does the alert cover?',
 'Read for a named entrance, a junction or a bridge. A notice may refer to the parking area, the path that connects to a trail or the entire route. Match those details to the starting point in your directions. If you cannot place the closure, ask the land manager before setting out. The [Tongass National Forest](https://www.fs.usda.gov/r10/tongass) is a starting point for current forest notices.',
 'Use the notes for [Rainbird Trail](/hiking-trails/rainbird-trail/) to see why an old walking map can be misleading. The [Deer Mountain guide](/hiking-trails/deer-mountain-trail/) raises a different question about the elevation and length of the day you have in mind. A report from town alone can leave a lot of that walk out of view.'],
 ['Two conversations before changing plans',
 'First, call the person responsible for the outing. For a [flightseeing tour](/things-to-do/flightseeing/), ask where you should wait for a decision and how the operator will contact you. Then reach the person arranging your return. A delayed departure may mean a change of pickup even if the activity still goes ahead.',
 'If you opt for a walk instead, let the person holding your plan know the new route, expected return and who is going. Read the [trip preparation guide](/safety-survival/) for ways to keep that information available when your phone has no signal.']);
write('news/visitor-notices',
 ['What do I tell the driver after a berth change?',
 'Read the new instructions all the way to the end. A notice may name the pier where the ship ties up and a different place where independent tours meet. Write both names down. Call the driver with your ship name, the sign you can see and the number of people waiting together. Ask which side of the road they expect you to be on.',
 'If some of the party stayed aboard, arrange a time to check in with them. A friend following an earlier text could arrive at yesterday’s meeting point. One current group message with the old meeting instructions marked as replaced can spare everyone a second trip.'],
 ['Where to look for a second change',
 'Check the onboard announcement for the ship’s deadline. Ask the charter crew what the new transfer leaves for fishing. If the length changes, request the new trip details before you accept them.',
 'Read the [guide for older visitors](/travel-guides/senior-visitors/) if the new arrangements include a longer walk or a different vehicle. Check [community notices](/news/business-community/) for a shop you planned to visit after the charter. Keep any shopping optional until the return ride is settled.']);
write('shop',
 ['Which design works for the whole crew?',
 'Start with the scene each person wants to remember. For someone who spent the day talking about the fish under the boat, compare Underwater Battle with King Salmon. For a family that spent as much time looking for eagles as watching rods, put Alaska Wildlife beside Classic Angler. Use the style buttons above to see the same garment across the designs that offer it.',
 'Make a list with one line per person. Put the design first, then the garment, the color shown at the store and the size from that item’s chart. Check the list against the basket before you pay. Two shirts with similar names can be different cuts.'],
 ['Sending a gift after the trip',
 'Find a shirt the recipient wears often and compare the measurements using our [fit notes](/shop/size-guide/). If the person is still traveling, ask which address will work once the package is on its way. The [shipping and order guide](/shop/shipping/) explains where to follow up.',
 'A product link opens the seller’s page. Review that page for current stock and the final amount. Your charter party size and the date you chose for fishing have no effect on the number of garments in the store basket.']);
write('shop/size-guide',
 ['How do I compare a flat width with the chart?',
 'Imagine a shirt that measures twenty inches across the front when laid flat. If the seller shows a garment width, compare the twenty-inch measurement directly. If the seller gives a full garment circumference, the same shirt measures roughly forty inches around. A chart based on the wearer’s body uses another method. Follow its measuring instructions before choosing a row.',
 'Look at length separately. Two shirts can be equally wide through the body and finish at very different places on the hip. Compare the shoulder seam and hem with a shirt you like to wear under a jacket. For long sleeves, check where the chart starts the measurement. The center of the back and the shoulder seam give different numbers.'],
 ['Buying for someone else',
 'Ask the recipient to measure a favorite garment of the same kind. A person who usually wears a loose sweatshirt over several layers may prefer a closer fit for a tee. Save each measurement with its unit and garment type. Return to [the designs](/shop/) and match the item name exactly.',
 'If the measurements fall between two rows or you cannot find a chart, send the seller the product link and ask how that particular item is cut. Wait for an answer before ordering a garment made to order. Read [how the store handles a sizing mistake](/shop/shipping/) before buying a surprise gift.']);
write('shop/shipping',
 ['Can I send a shirt to the place where I’m staying?',
 'Ask the front desk whether it can receive a parcel in your name, what address to use and how long staff will hold it. Compare the last day of your stay with the seller’s delivery estimate. If you’ll be on the way home by then, an address where someone can accept the package after the trip may work better.',
 'Look at the order confirmation as soon as it arrives. Check the apartment or suite number, postal code and the name the recipient uses at that address. Contact the seller promptly about mistakes. Once production or delivery is under way, options for making a change may be limited.'],
 ['What to keep until the order arrives',
 'Save the item description and the confirmation that shows your size and color. For a group order, check the contents against each line in the confirmation before you distribute the shirts. Keep the packaging while you work out any discrepancy.',
 'If you need help, open the [store contact page](https://svenslocker.com/contact) from your own device. Give the seller the order reference, the affected item and a short description of what arrived. Keep payment details out of pictures of the parcel. The [apparel page](/shop/) can help you find the name of a design if you have only the product image in front of you.']);
write('advertise',
 ['Is the visitor looking for a place, a price or a date?',
 'A restaurant that serves lunch near the dock belongs in the business directory. A weekday lunch for two at a special price needs its own terms. A ticketed dinner with a visiting chef needs a calendar entry with a start and finish. Pick the one that describes what you want people to find first.',
 'For a business, include the name people see on the door. If your mailing address differs from the visitor entrance, label both. Tell us what to say to a guest looking for an accessible entrance, a waiting area or a pickup point. Add a public phone number answered by someone familiar with the location.',
 'For an event, use the [organizer’s checklist](/events/organizer-guide/). For a discount, start with [examples for local businesses](/deals/businesses/). An existing business can point to the same listing in both places.'],
 ['Before discussing placement',
 'Prepare a short description of who the service is for. Think about the last question a guest asked before deciding to visit. Was there room for a suitcase? Could the whole party arrive together? Did the last departure leave before their ferry came in? A specific answer helps the next person decide.',
 'Bring a link to a page you control and the contact details of the person who can approve a factual change. Use your own words and identify the owner of any proposed photographs. Keep images of guests out of a proposal unless you have permission to share them.',
 'Call [Svenson Sportfishing](/contact/) to ask about availability, cost, placement and timing. A downloaded draft reserves no space. You can also request a factual correction through the [listing process](/listing-policy/) without preparing an advertising proposal.']);
write('listing-policy',
 ['How can visitors tell what a listing covers?',
 'Check the public name against the provider’s own site. Look for the neighborhood, the kind of service offered and the contact used for visitor questions. A single business may appear under dining, downtown services and places to stop near a cruise berth. Follow the name to the main profile for its contact details.',
 'A pin can indicate a neighborhood or a point of arrival. Read the label beside the map. For a transfer, ask which exit the driver uses. For a tour, distinguish the ticket desk from the place where the boat or vehicle leaves. A postal address may be unsuitable for either purpose.',
 'Hours can refer to a shop, a kitchen, an ordering window or a phone desk. A place that takes early calls may open its door much later. Tell the provider the day you intend to come and what service you need.'],
 ['If you represent a listed organization',
 'For a change of name, give the previous name and the public page showing the change. For a seasonal reopening, include the year, first day of service and any exceptions for weekends. For a permanent closure, identify which location closed and whether another branch remains open.',
 'If you see the same operation under two names, include both links in a [directory correction](/directory/submit-a-business/). Tell us whether they share a customer entrance, a booking line or only an owner. That distinction matters for businesses with a storefront and a separate tour desk.',
 'The [community notices guide](/news/business-community/) describes how to check a short-term change. For event dates or promotional prices, use the program organizer or seller as the source and include the public terms with your request.']);
write('editorial-policy',
 ['How should I interpret a date on a guide?',
 'A date beside a byline tells you when that piece was updated. An event has its own dates. A regulation can have an effective time. A price quoted for a past season may be part of an example. Find the date attached to the particular decision you are about to make.',
 'Consider a visitor using an old trail account. A landmark described in a booklet can help explain why people know the route. The current access notice from the land manager is the place to check before setting out. The [outdoors desk](/news/outdoors/) lists the questions to ask when a map and a notice differ.',
 'For first-person experiences, look for the credit beside the item. A quoted guest describes a particular outing. A sample itinerary is a way to compare choices. Neither predicts a catch or the timing of a future port call.'],
 ['How to point out a conflict',
 'Tell us which two statements appear to disagree. Include where you saw them and, if possible, the public page of the organization responsible for the information. A local notice can change one part of a schedule while leaving the rest intact. Naming the place, date and activity helps narrow the correction.',
 'For an image, describe the part that needs attention. The name of a boat, the location in the background or the species in a caption can each require a different reference. For a translated page, include the language you were reading.',
 'Use the [corrections guide](/news/corrections/) for an article and the [business listing policy](/listing-policy/) for directory entries. If the issue involves an upcoming charter, reach the crew directly so you can settle the details before departure.']);
write('accessibility-statement',
 ['What can I do if I cannot finish a task?',
 'For help planning a charter, [call the crew](/contact/). Tell us the date you have in mind, how many people are traveling and which part of the site is getting in the way. If a calendar is hard to operate, describe the window when you can fish. If you are comparing prices, ask for the amount for each boat and the total for your party.',
 'You can also open the [rate table](/rates/) to compare the available durations without changing the calculator. The [trip planning guide](/trip-planning/) collects pickup and packing information in one place. The [site map](/sitemap/) offers direct links when a menu or search control is difficult to use.'],
 ['Reporting a barrier',
 'Include the name of the page or its address, what you were trying to do and the last step that worked. For a keyboard issue, tell us which link or control had focus and where you expected to move next. For a video, give the title and approximate time of the passage you could not follow.',
 'A device, browser, zoom level or screen reader name may help us reproduce a problem. Share as much of that as you are comfortable providing. A report can be useful without any technical details. Leave guest records and payment information out of screenshots.',
 'The [Web Content Accessibility Guidelines](https://www.w3.org/TR/WCAG22/) describe useful ways to discuss text contrast, keyboard operation, captions and other barriers. We welcome reports about individual tasks even if you do not know the name of a guideline.'],
 ['Access on the day of travel',
 'For questions about boarding, describe the transfer or step you need help with before choosing a boat. For a visit ashore, the [guide for older travelers](/travel-guides/senior-visitors/) includes questions about distances, seating and transportation. The operator at each stop can talk through the arrangements available on your particular day.']);
write('policies',
 ['What should the person organizing a group confirm?',
 'Put each boat and departure on a separate line. Next to it, write the number of passengers, the quoted amount and the contact responsible for changes. Ask which part of the price would change if a guest dropped out or another household joined. Moving from six passengers to seven can mean coordinating a second boat.',
 'The initial purchaser must be 18 or older at booking. Only an additional guest can use the under-16 selection. If another adult will handle paperwork for a young guest, agree on that before distributing the guest forms.',
 'For a multi-day request, ask how the terms apply to each date if conditions change one morning. Keep the operator’s reply with the dated itinerary. The [two-day comparison](/blog/two-mornings-or-one-full-day/) covers other differences between booking separate mornings and one longer outing. For a ship itinerary, include any revised all-aboard time in the same conversation.']);
write('privacy',
 ['What information belongs in a public suggestion?',
 'A storefront name, its public telephone line and the web page showing a change are usually enough to describe a listing correction. A visitor’s receipt may also show a name, a card reference or an order number. Leave the receipt out. If the problem is a posted price, use the public menu or rate page instead.',
 'For an event, share the program page and the organizer’s public box office contact. Avoid copying a volunteer’s private number from a group message. For an accessibility report, describe the control you could not operate and the part of the page where you found it.'],
 ['Using a borrowed device',
 'Use fictional details throughout the booking demonstration. Close the preview and review downloaded drafts before handing the device back. Removing a file from the downloads list and deleting a saved copy can be separate actions. If a draft went into a shared folder, check the destination as well.',
 'Before opening a store or a map, look at the destination. A question about a merchandise order goes to [Sven’s Locker](/shop/shipping/). A question about a state license belongs with the agency linked from the [license guide](/fishing-license/). Each provider can explain what it needs for its own service.'],
 ['Questions for Svenson',
 'Use the [crew contact page](/contact/) to identify the page or feature you are asking about. Start with a general description. You do not need to send a date of birth, a password, a license image or a payment card to ask how a demonstration field works.']);
write('terms',
 ['What can I rely on while planning?',
 'Use the [trip comparison](/ketchikan-fishing-charters/) to decide which type of fishing interests your party and how much of the day you can set aside. A sample total shows how the group size, boats and duration affect the estimate. Contact the operator to settle a specific departure, the amount due and what happens if your plans change.',
 'When comparing arrangements for a group, keep the date of the quote and the names of the services it covers. A ride to the dock, a processing order and a night in a hotel may involve several providers. Ask each one which changes it can make and which expenses are due separately.',
 'Guests arranging a charter on someone else’s behalf should check the passenger count with the group. The first purchaser must be at least 18 years old. An under-16 guest may be entered only as an additional participant.'],
 ['Using a guide on the day',
 'A walking time or suggested order of stops is a starting point. Conditions at a pier, the entrance to a trail or the location of a meeting can change. Consult the person running that activity for instructions on the day. Check the [visitor notices guide](/news/visitor-notices/) when a ship changes its schedule.',
 'A photograph illustrates a particular scene. A species pictured in a guide may be outside the rules for your date or fishing area. Find the applicable agency notice and discuss it with the skipper.',
 'If a page has left you uncertain about the service described, [ask Svenson](/contact/) before purchasing anything. When reporting an error, identify the passage and the source that gave you a different answer. For questions about saved forms or use of a shared computer, see [privacy information](/privacy/).']);
write('real-estate',
 ['What would a weekday at this address look like?',
 'Choose one routine errand and trace the entire round trip. Start at the entrance you would actually use. Find the nearest place to park, the way to the road and the stop you would use if someone else took the car. Try the same exercise with groceries, a suitcase or a child in tow.',
 'For an address involving a water crossing, put the outbound and return schedules on the same page. Ask where deliveries are left and who arranges maintenance when the owner is away. Bring those questions to a visit so you can compare the answers with what you see.',
 'Reference links updated <time datetime="2026-12-29">December 29, 2026</time> by Svenson Sportfishing. [Editorial policy](/editorial-policy/). Check current information with the responsible office. If an agency moves a resource or changes its name, [send the updated source](/news/corrections/) with the old link so the right reference can be corrected.']);
write('sitemap',
 ['Where should I start if my plans change?',
 'For a different berth, go to [port and visitor notices](/news/visitor-notices/). For a closed route, try [outdoor updates](/news/outdoors/). For new business hours, see [local service changes](/news/business-community/). If you have another day ashore, compare [flightseeing](/things-to-do/flightseeing/), [a glamping stay](/directory/stay/glamping/) and [Alaska hunting resources](/alaska-hunting-guide/).']);
write('de',
 ['Wie viel Zeit bleibt wirklich zum Angeln?',
 'Nehmen Sie die Uhrzeit, zu der alle wieder an Bord sein müssen, als Ausgangspunkt. Ziehen Sie die Zeit für den Weg vom Treffpunkt zurück zum Schiff und für die Fahrt vom Hafen Clover Pass ab. Rechnen Sie auch die Hinfahrt und das Einsteigen ins Angelboot ein. Bei einem Anlauf in Ward Cove kann der Treffpunkt ein anderer sein als an den Anlegern in der Innenstadt von Ketchikan.',
 'Für einen kurzen Aufenthalt kommt die [dreistündige Lachstour](/gilligan-salmon-tour/) infrage. Wenn Sie sowohl Lachs als auch Heilbutt angeln möchten, brauchen Sie mindestens sechs Stunden auf dem Boot. Mit acht Stunden bleibt mehr Spielraum für einen Wechsel des Fangplatzes. Besprechen Sie vor der Abfahrt, welche Fischart für Ihre Gruppe Vorrang hat.'],
 ['Was kostet die Fahrt für sieben Personen?',
 'Auf einem Boot fahren höchstens sechs Gäste mit. Bei sieben Gästen verteilt der Preisrechner die Gruppe auf zwei Boote. Lesen Sie in der [Preistabelle](/rates/) zuerst den Betrag für vier Personen pro Kopf ab und multiplizieren Sie ihn mit vier. Rechnen Sie dann dreimal den Preis für eine Dreiergruppe hinzu. Fragen Sie nach Steuern, Lizenzen und möglichen Zusatzkosten.',
 'Wer die Buchung vornimmt, muss am Buchungstag mindestens 18 Jahre alt sein. Die Auswahl für Kinder unter 16 Jahren steht nur für weitere Gäste zur Verfügung. Zählen Sie alle Mitreisenden mit, auch wenn jemand nur zuschauen möchte.'],
 ['Nach der Rückkehr zum Steg',
 'Klären Sie vorab, wer den Fisch verarbeiten lassen möchte. Fragen Sie den Betrieb, wann eine Abholung möglich ist, wie die Portionen verpackt werden und ob ein Versand an Ihren Wohnort infrage kommt. Geben Sie bei getrennten Bestellungen jeweils einen Namen und ein Reisedatum an.',
 'Die verlinkten Detailseiten sind auf Englisch. Halten Sie bei der [Kontaktaufnahme](/contact/) den Schiffsnamen, das Datum und die gewünschte Dauer bereit. Wer in Ketchikan übernachtet, kann stattdessen die Adresse der Unterkunft und den frühesten Zeitpunkt für die Abfahrt angeben.']);
write('es',
 ['¿Cuánto tiempo queda para pescar?',
 'Empieza por la hora a la que todos deben estar de vuelta a bordo. Resta el trayecto desde Clover Pass, el tiempo para bajar del barco de pesca y el margen que necesitas para llegar a la pasarela. Haz la misma cuenta para la ida. Un atraque en Ward Cove y otro en el centro de Ketchikan pueden tener puntos de encuentro distintos.',
 'Si solo dispones de unas horas, mira la [salida de tres horas para pescar salmón](/gilligan-salmon-tour/). Para combinar salmón y fletán hacen falta al menos seis horas de excursión. Con ocho horas hay más margen para cambiar de zona y preparar el equipo de fondo. Comenta con el capitán qué especie te interesa más por si hay que dedicar más tiempo a una de las dos.'],
 ['¿Cómo se calcula el precio para siete personas?',
 'En cada embarcación caben hasta seis pasajeros. Para siete, el simulador reparte al grupo entre una embarcación de cuatro y otra de tres. En la [tabla de tarifas](/rates/), multiplica por cuatro el precio por persona del primer barco. Después suma tres veces la tarifa individual para un grupo de tres. Pide un desglose de los impuestos y las licencias antes de decidir.',
 'La persona que realiza la compra debe tener al menos 18 años al hacer la reserva. La opción para menores de 16 años se aplica únicamente a los acompañantes. Cuenta también a quienes quieran subir para mirar sin pescar.'],
 ['Al regresar al muelle',
 'Si quieres llevarte pescado, pregunta por el corte, la congelación y el embalaje. Averigua si estará listo antes de tu vuelo o si la empresa puede enviarlo a tu domicilio. Para dos familias que vuelven a ciudades distintas, conviene acordar el reparto antes de entregar la captura.',
 'Las páginas de detalle están en inglés. Para [consultar al equipo](/contact/), ten a mano el nombre del crucero, la fecha y el número de personas. Si pasas la noche en tierra, añade la dirección de tu alojamiento y la hora a la que puedes salir.']);
write('fr',
 ['Comment lire le tarif pour deux bateaux ?',
 'Dans le [tableau des prix](/rates/), repérez la ligne qui correspond à la durée choisie. Pour le premier bateau, prenez le prix individuel indiqué pour quatre à six personnes et multipliez-le par quatre. Pour le second, multipliez par trois le prix prévu pour un groupe de trois. Additionnez les deux montants, puis demandez le détail des taxes, des permis et des éventuels suppléments.',
 'La personne qui effectue l’achat doit avoir au moins 18 ans au moment de la réservation. Seuls les passagers supplémentaires peuvent être inscrits dans la catégorie des moins de 16 ans.'],
 ['Que faire de la prise au retour ?',
 'Avant de quitter le ponton, convenez du partage entre les familles. Demandez à l’entreprise qui prépare le poisson quel sera le délai de congélation et à quelle heure vous pourrez récupérer le colis. Pour un envoi, vérifiez que votre adresse est desservie et que quelqu’un pourra recevoir le paquet.',
 'Les liens détaillés sont en anglais. Pour [joindre l’équipage](/contact/), préparez le nom du navire, la date d’escale et la durée souhaitée. Si vous logez à Ketchikan, indiquez plutôt votre point de départ en ville.']);
write('ja',
 ['家族で申し込むときの年齢条件は？',
 '最初に登録する購入者は、予約時点で18歳以上である必要があります。16歳未満の区分は、2人目以降の同行者にのみ選択できます。見学だけの方も乗船人数に含めてください。'],
 ['料金表の見方',
 '7名で8時間のコースを選ぶ場合は、[料金表](/rates/)の該当する行で、4〜6名用の1人分の料金を4倍し、3名用の1人分の料金を3倍して合計します。税金やライセンス代などは別途ご確認ください。'],
 ['釣った魚を持ち帰るには？',
 '加工業者に、切り分け方や冷凍にかかる時間、受け取りの時間を確認しましょう。発送を希望する場合は、自宅まで配送できるかどうかも事前にお尋ねください。リンク先の詳細ページは英語です。[お問い合わせ](/contact/)の際には、寄港日と船名、ご希望のコースをお伝えください。']);
const linkify=text=>text.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>');
function render(html,rel){
 const route=rel.replace(/(?:^|\/)index\.html$/,'');
 if (route==='dashboard'||route==='dashboard/review')return html.replace('</title>','</title><meta name="description" content="'+(route==='dashboard'?'Private workspace for Svenson charter schedules and guest coordination.':'Internal page and launch review for the Svenson charter preview.')+'">');
 if(!html.includes('og:image')||!html.includes('</main>'))return html;
 let body='';
 if(destinations[route]){
   const labels=destinations[route];
   body='<nav class="coast-languages" aria-label="'+labels[2]+'">'+Object.entries(destinations).filter(([id])=>id!==route)
   .map(([id,[lang,label]])=>'<a lang="'+lang+'" hreflang="'+lang+'" href="/'+id+'/">'+label+'</a>').join('')+'</nav>';
 }
 const rows=sections[route];
 if(rows)body+='<section class="coast-notes">'+rows.map(([h,...paras])=>'<h2>'+h+'</h2>'+paras.map(p=>'<p>'+linkify(p)+'</p>').join('')).join('')+'</section>';
 if(body){
   const point=html.match(/<(?:section|div) class="(?:max follow-links|ed-related|max ed-related|sv-links max|wf-zone max)[^"]*"/)?.[0]||'</main>';
   html=html.replace(point,()=>body+point);
 }
 if(route==='shop/shipping')html=html.replace(/email <a href="mailto:svenslocker@gmail\.com"[^>]*>[^<]+<\/a>/,'contact the seller through <a href="https://svenslocker.com/contact">Sven’s Locker</a>');
 if(route==='photos-videos'&&!html.includes('id="fishing-ketchikan"'))html=html.replace('<dialog class="sv-film-dialog"','<dialog id="fishing-ketchikan" class="sv-film-dialog"');
 return html.replace(/(data-rate="(salmon|halibut|combo)\/(\d+)\/(\d)">)—/g,(_,prefix,s,h,i)=>prefix+prices(s,h,i));
}
module.exports=render;
