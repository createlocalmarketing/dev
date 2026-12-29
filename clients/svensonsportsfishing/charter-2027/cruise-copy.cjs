'use strict';

// Keep cruise transfer instructions separate from the charter departure.
// Apply before the guest layout is assembled, including shared metadata.
const updates = {
  'index.html': [
    ['Use your ship’s port times to find a window for fishing, including the ride out to Clover Pass and back.',
     'Choose your Ketchikan date and ship to see which fishing trips from Clover Pass Marina fit your time ashore.'],
    ['Tell us when you can leave the ship and when you need to be back. Check how a downtown pickup, Ward Cove or a tender changes your options.',
     'Select your ship to fill in its scheduled arrival and departure. Add an earlier all-aboard time if your cruise line gives you one.'],
    ['Confirm your pickup at the berth before heading north. Guests meeting us at the marina should check the slip with the crew.',
     'Every charter leaves from Clover Pass Marina. If you need a shuttle, confirm the pickup location and time with the crew.']
  ],
  'cruise-ship-fishing/index.html': [
    ['Start with your all-aboard time. Work backward from there to leave time for the return ride, boarding and a full fishing trip.',
     'Every Svenson charter leaves from Clover Pass Marina. Choose your Ketchikan date and cruise ship to see how much time you have to fish.'],
    ['Enter the ship’s arrival, all-aboard time and berth before choosing a departure. Confirm any Ward Cove or tender transfer with the crew.',
     'Choose your date and ship to load scheduled port times. Confirm your ride to Clover Pass Marina with the crew.'],
    ['Find your pickup point', 'From your ship to Clover Pass'],
    ['Downtown, Ward Cove and tender arrivals can mean very different walks and transfers. Give the crew your ship name, date, berth and local port times. Wait for a confirmed meeting point before arranging a ride.',
     'Your cruise berth determines where you meet your driver. Whether you dock downtown, arrive at Ward Cove or take a tender ashore, you board your fishing boat at Clover Pass Marina.'],
    ['Try your actual schedule', 'Find your ship by date'],
    ['In the planner, choose cruise ship and enter the time you can leave, plus the time you must be back aboard. The sample schedule filters departures that don’t fit. Ask the crew to confirm a shorter trip if the window looks tight.',
     'Choose the day your ship visits Ketchikan, then select its name. The planner fills in the scheduled port times and allows 60 minutes after arrival and 90 minutes before sailing. If you enter an earlier all-aboard time, the charter must also finish at least 60 minutes before that deadline.']
  ],
  'plan/index.html': [
    ['Choose your arrival point first. The airport ferry, waterfront cruise berths and Ward Cove each call for a different route to Clover Pass.',
     'All Svenson charters leave from Clover Pass Marina. Plan your ride from Ketchikan’s airport ferry, downtown cruise berths or Ward Cove and back.'],
    ['Send the crew your arrival point as it appears on your ticket. A flight number, ship name or ferry terminal helps distinguish meeting spots that can all show up simply as “Ketchikan” in an itinerary.',
     'If you need a ride to Clover Pass Marina, share your flight number, cruise ship name or ferry terminal with the crew. Confirm where your driver will meet you.'],
    ['Downtown or Ward Cove?', 'Cruise transfers to Clover Pass'],
    ['Write down the berth as well as your ship name. Ask the crew to confirm a pickup point for that exact berth and work backward from all-aboard time. A late tender can change the trip that fits.',
     'Select your ship and date to check the time available for fishing. The ride to the marina depends on where your ship docks. Confirm your pickup when you know the berth and allow extra time if you take a tender.'],
    ['href="../cruise-ship-fishing/" class="text-link">Check a port window',
     'href="../cruise-ship-fishing/#booking-easy" class="text-link">Find my ship']
  ]
};

module.exports = (html,rel) => {
  for (const [from,to] of updates[rel] || []) html = html.replaceAll(from,to);
  return html;
};

// Include the marina and the server-validated call in the My Trips card.
module.exports.tripCard = function tripCard(client) {
  const end = '${n} anglers</p></div>';
  const details = '${n} anglers</p><p>Clover Pass Marina${callDetails(t)}</p></div>';
  function callDetails(t) {
    if (!t.ship) return '';
    const ship = document.createElement('span');
    ship.textContent = t.ship+' · '+t.arrival+'–'+t.departure+' AK';
    return '<br>'+ship.outerHTML;
  }
  if (client.includes('function callDetails(')) return client;
  if (!client.includes(end) || !client.includes('function trip(t){')) throw Error('Check the My Trips card template');
  return client.replace('function trip(t){', callDetails.toString()+'\nfunction trip(t){').replace(end,details);
};
