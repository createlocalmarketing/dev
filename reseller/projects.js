'use strict';

// Illustrative pilots. Choosing an example never opens a customer account.
window.CLMProjects = [
  {
    name: 'Create Local Marketing', group: 'Create Local',
    buyer: 'Agency owner or account director',
    source: 'Signed scope, approved brand guide and launch checklist',
    workflow: 'Turn a new client brief into a branded demo, assign each launch task and return edits to the original card.',
    approval: 'The account lead checks the scope. The client signs off on the demo.',
    metric: 'Days from signup to first approved draft',
    chat: 'Can I review this under my own logo?'
  },
  {
    name: 'Amor Med Spa', group: 'Local businesses',
    buyer: 'Studio owner and front desk',
    source: 'Skincare page, current product list and cleared Amor photos',
    workflow: 'Match the page to an original photo, draft a caption and let the studio lead pin a correction or choose a replacement.',
    approval: 'The studio lead checks the image and copy before the editor publishes.',
    metric: 'Time to approval and confirmed first visits',
    chat: 'Can I bring my current products to a consultation?'
  },
  {
    name: 'Utah Real Estate Directory', group: 'Utah real estate',
    buyer: 'Directory operator or brokerage',
    source: 'Verified community profiles and participating agent bios',
    workflow: 'Build a county guide, feature a local agent and offer a call with the agent the visitor selects.',
    approval: 'The editor checks attribution. The visitor approves the referral.',
    metric: 'Agent introductions per county guide visit',
    chat: 'Can I speak to an agent who covers this area?'
  },
  {
    name: 'Inside Utah Real Estate', group: 'Utah real estate',
    buyer: 'Real estate publisher',
    source: 'Dated market reports cleared for reuse',
    workflow: 'Draft a market update and a short newsletter that direct readers to the relevant neighborhood guide.',
    approval: 'The editor verifies the numbers, dates and source links.',
    metric: 'Readers who continue to a neighborhood guide',
    chat: 'Which guide covers the area I’m interested in?'
  },
  {
    name: 'Homes for Sale in Park City', group: 'Utah real estate',
    buyer: 'Park City agent or team',
    source: 'Reviewed area guides and authorized listing links',
    workflow: 'Turn recurring buyer questions into a Park City FAQ with a tour request for the featured agent.',
    approval: 'The agent checks local details and listing permissions.',
    metric: 'Tour requests and tours held',
    chat: 'Can we tour two neighborhoods on the same day?'
  },
  {
    name: 'Homes for Sale in St. George', group: 'Utah real estate',
    buyer: 'Southern Utah relocation team',
    source: 'Reviewed Washington County resources and moving guides',
    workflow: 'Draft a relocation checklist, offer a planning call and assign the follow-up to the chosen agent.',
    approval: 'The local agent verifies resources and accepts the callback.',
    metric: 'Relocation calls booked and completed',
    chat: 'Can I plan a visit before I move?'
  },
  {
    name: 'Agent website and recruiting demo', group: 'Utah real estate',
    buyer: 'Team leader recruiting Utah agents',
    source: 'A personal site template and a recruit’s approved bio and market',
    workflow: 'Show the recruit a private preview with their name, local guide, branded chat and a sample tour request assigned to them.',
    approval: 'The team leader reviews the demo. The recruit approves their public profile.',
    metric: 'Demos booked, agents joining and sites launched',
    chat: 'What would this look like for my own market?'
  },
  {
    name: 'Utah Mortgage Calculator', group: 'Utah real estate',
    buyer: 'Mortgage broker or lending team',
    source: 'Calculator instructions and lender-approved callback wording',
    workflow: 'After an estimate, offer a separate callback with a mortgage specialist. Route only contact details the visitor agrees to share.',
    approval: 'The lender reviews the wording and confirms the call outcome.',
    metric: 'Opt-in callbacks per completed estimate and calls held',
    chat: 'Could someone call me about the next step?'
  },
  {
    name: 'Svenson Sportfishing', group: 'Local businesses',
    buyer: 'Charter captain or booking manager',
    source: 'Captain-approved departure details and packing list',
    workflow: 'Draft a pre-trip guide and an inquiry reply. Give the booking team a follow-up for each requested trip date.',
    approval: 'The captain checks departure details and availability.',
    metric: 'Trip inquiries that become confirmed bookings',
    chat: 'What should we bring on board?'
  },
  {
    name: 'Quality Dental', group: 'Professional services',
    buyer: 'Dental practice manager',
    source: 'Approved first-visit instructions and public booking links',
    workflow: 'Create a new visitor FAQ and welcome email that point to the practice’s own scheduling and forms system.',
    approval: 'The dental team checks instructions and links.',
    metric: 'Confirmed visits attributed to the welcome guide',
    chat: 'Where can I find the new visitor forms?'
  },
  {
    name: 'Fuelz', group: 'Consumer brands',
    buyer: 'Product and ecommerce lead',
    source: 'Current product sheets, packaging photos and approved claims',
    workflow: 'Turn one product brief into a store description, retailer overview and launch post with the correct packaging.',
    approval: 'The product lead checks claims, imagery and availability.',
    metric: 'Purchases per product page visit',
    chat: 'Which stores carry this product?'
  },
  {
    name: 'Rugby Made', group: 'Consumer brands',
    buyer: 'Team apparel sales lead',
    source: 'Approved kit designs, size charts and production deadlines',
    workflow: 'Turn a coach’s inquiry into a kit brief and quote checklist, then send the proposed design to the team for review.',
    approval: 'Sales verifies the quote. The coach approves the artwork.',
    metric: 'Team quotes that become orders',
    chat: 'Can we get a quote for our club colors and sizes?'
  },
  {
    name: 'Dealiciously Local', group: 'Travel & guides',
    buyer: 'Dining guide operator and restaurant partners',
    source: 'Merchant-approved photos, offer dates and restrictions',
    workflow: 'Build a weekend dining roundup, flag expiring specials and return corrections to each restaurant’s offer card.',
    approval: 'Each merchant confirms its terms before publication.',
    metric: 'Claimed offers redeemed at the restaurant',
    chat: 'Can I use this deal on Saturday?'
  },
  {
    name: 'Ski Vacations Utah', group: 'Travel & guides',
    buyer: 'Travel publisher or lodging partner',
    source: 'Dated resort updates and approved lodging packages',
    workflow: 'Draft a weekend itinerary, link current package options and route requested dates to a travel planner.',
    approval: 'A travel editor verifies dates, rates and availability.',
    metric: 'Itinerary inquiries that become booked trips',
    chat: 'Is there a package for my travel dates?'
  },
  {
    name: 'Utah Savings Guide', group: 'Travel & guides',
    buyer: 'Guide publisher or local merchant network',
    source: 'Current merchant offers, eligible locations and end dates',
    workflow: 'Group offers by county, draft a local newsletter and open renewal tasks before discounts expire.',
    approval: 'The guide editor checks each offer with the merchant.',
    metric: 'Redemptions by county and merchant renewals',
    chat: 'Which offers are available near me this week?'
  },
  {
    name: 'Independent med spas', group: 'Local businesses',
    buyer: 'Independent med spa owner',
    source: 'Approved service menu, seasonal terms and cleared studio photos',
    workflow: 'Apply the spa’s branding to the approval process. Draft a monthly offer, landing page and social post.',
    approval: 'The spa director checks terms, images and booking links.',
    metric: 'Confirmed bookings attributed to each offer',
    chat: 'When does this month’s special end?'
  },
  {
    name: 'Law firms', group: 'Professional services',
    buyer: 'Managing partner or intake manager',
    source: 'Attorney-approved practice pages and public intake policies',
    workflow: 'Draft a consultation FAQ and route visitors to the firm’s secure intake page before they share case details.',
    approval: 'An attorney approves public copy and intake instructions.',
    metric: 'Consultations requested and attended',
    chat: 'Where do I request an introductory call?'
  },
  {
    name: 'Accounting firms', group: 'Professional services',
    buyer: 'Firm partner or client services manager',
    source: 'Firm-approved checklists and verified deadlines',
    workflow: 'Prepare a seasonal reminder and direct clients to the firm’s secure document portal and appointment calendar.',
    approval: 'The accountant verifies dates, portal links and copy.',
    metric: 'Appointments booked through the reminder',
    chat: 'Where do I schedule a planning meeting?'
  },
  {
    name: 'Medical offices', group: 'Professional services',
    buyer: 'Practice manager',
    source: 'Public office policies, hours and scheduling instructions',
    workflow: 'Turn recurring front desk questions into an appointment guide. Direct private questions to the patient portal.',
    approval: 'The practice manager approves the guide and scheduling links.',
    metric: 'Completed scheduling requests from the guide',
    chat: 'How can I reach the scheduling team?'
  },
  {
    name: 'Plumbing companies', group: 'Local businesses',
    buyer: 'Plumbing contractor or dispatcher',
    source: 'Current service areas, job categories and estimate process',
    workflow: 'Match an estimate inquiry to a service area and give dispatch a callback task with a due time.',
    approval: 'Dispatch verifies coverage and confirms the appointment.',
    metric: 'Estimate requests that become scheduled jobs',
    chat: 'Do you handle water heater replacements in my area?'
  },
  {
    name: 'Electrical contractors', group: 'Local businesses',
    buyer: 'Electrical contractor or estimator',
    source: 'Approved service list, job checklist and appointment windows',
    workflow: 'Group quote requests by job type, prepare a project brief and remind the estimator to follow up.',
    approval: 'The estimator checks scope and price before sending a quote.',
    metric: 'Quotes accepted and time to first response',
    chat: 'Can I request an estimate for a charger installation?'
  }
];
