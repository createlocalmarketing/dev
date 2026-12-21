const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const nav=$('nav'),shade=$('#shade'),toggle=$('#toggle'),dialog=$('dialog')
$('header').insertAdjacentHTML('beforeend',"<section aria-label=\"Services\" class=\"mega\" hidden=\"\" id=\"menu-services\"><div class=\"mt wrap\"><h2><a class=\"\" href=\"med-spa-services/\">Med Spa Services </a></h2><button aria-label=\"Close menu\" data-close=\"\">×</button></div><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\"><section class=\"group\"><div class=\"row\"><h3>Laser &amp; Light</h3><a class=\"\" href=\"med-spa-services/laser-light-treatments/\">Laser &amp; Light Treatments </a></div><div class=\"tiles\"><a class=\"tile\" href=\"med-spa-services/laser-light-treatments/bbl/\" title=\"Explore BBL photofacials\"><figure><img alt=\"Light treatment on the forehead with eye protection\" loading=\"lazy\" src=\"media/forehead-light-treatment-st-george.webp\" title=\"Light treatment on the forehead with eye protection\"/></figure><section><small>Color &amp; redness</small><strong>BBL Photofacial</strong><p>Ask about visible redness and brown spots after sun exposure.</p></section><span class=\"card-action\">Explore BBL Photofacials </span></a><a class=\"tile\" href=\"med-spa-services/laser-light-treatments/moxi/\" title=\"MOXI laser &amp; recovery\"><figure><i aria-label=\"Photo needed for MOXI laser · AM-006\" class=\"shot-gap photo-gap\" data-shot=\"AM-006\" id=\"shot-AM-006\" role=\"img\">MOXI laser</i></figure><section><small>Uneven texture</small><strong>MOXI Laser</strong><p>Explore fractional laser treatment and recovery time.</p></section><span class=\"card-action\">MOXI Laser &amp; Recovery </span></a><a class=\"tile\" href=\"med-spa-services/laser-hair-removal/\" title=\"Laser hair removal plans\"><figure><i aria-label=\"Photo needed for Laser hair removal · AM-007\" class=\"shot-gap photo-gap\" data-shot=\"AM-007\" id=\"shot-AM-007\" role=\"img\">Laser hair removal</i></figure><section><small>Hair reduction</small><strong>Laser Hair Removal</strong><p>Compare areas, technology and monthly plans.</p></section><span class=\"card-action\">Laser Hair Removal Plans </span></a><a class=\"tile\" href=\"med-spa-services/tattoo-removal/\" title=\"Explore tattoo removal\"><figure><i aria-label=\"Photo needed for Laser tattoo removal · AM-008\" class=\"shot-gap photo-gap\" data-shot=\"AM-008\" id=\"shot-AM-008\" role=\"img\">Laser tattoo removal</i></figure><section><small>Pico consultations</small><strong>Laser Tattoo Removal</strong><p>Discuss old brow pigment, a cover-up or body ink.</p></section><span class=\"card-action\">Explore Tattoo Removal </span></a></div></section><section class=\"group\"><div class=\"row\"><h3>Facials &amp; Skin Treatments</h3><a class=\"\" href=\"med-spa-services/skincare-aesthetic-treatments/\">Facials &amp; Skin Treatments </a></div><div class=\"tiles\"><a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/amor-facial/\" title=\"Explore the Amor Facial\"><figure><i aria-label=\"Photo needed for The Amor Facial · AM-009\" class=\"shot-gap photo-gap\" data-shot=\"AM-009\" id=\"shot-AM-009\" role=\"img\">The Amor Facial</i></figure><section><small>Signature facial</small><strong>The Amor Facial</strong><p>Double cleanse, massage and a mask chosen for your skin.</p></section><span class=\"card-action\">Explore the Amor Facial </span></a><a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/hydrafacial/\" title=\"Compare HydraFacials\"><figure><img alt=\"HydraFacial handpiece applying a peel across the cheek\" decoding=\"async\" loading=\"lazy\" src=\"media/hydrafacial-peel-handpiece.webp\" title=\"HydraFacial handpiece applying a peel across the cheek\"/></figure><section><small>30 • 45 • 60 minutes</small><strong>HydraFacial</strong><p>Compare Signature, Deluxe and Platinum visits.</p></section><span class=\"card-action\">Compare HydraFacials </span></a><a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/microneedling/\" title=\"SkinPen pricing &amp; visits\"><figure><img alt=\"SkinPen Precision Elite microneedling handpiece shown by Crown Aesthetics\" decoding=\"async\" loading=\"lazy\" src=\"media/skinpen-precision-elite-handpiece.webp\" title=\"SkinPen Precision Elite microneedling handpiece shown by Crown Aesthetics\"/></figure><section><small>SkinPen</small><strong>SkinPen Microneedling</strong><p>Discuss acne scars, texture and time for healing.</p></section><span class=\"card-action\">SkinPen Pricing &amp; Visits </span></a><a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/chemical-peels/\" title=\"Compare chemical peels\"><figure><img alt=\"Peel application on the forehead at Amor\" decoding=\"async\" loading=\"lazy\" src=\"media/facial-mask-st-george.webp\" title=\"Peel application on the forehead at Amor\"/></figure><section><small>Chemical exfoliation</small><strong>Chemical Peels</strong><p>Compare formulas, peeling time and cost.</p></section><span class=\"card-action\">Compare Chemical Peels </span></a></div></section><section class=\"group\"><div class=\"row\"><h3>Plan Your Treatment</h3><a class=\"\" href=\"book/\">Book an Appointment </a></div><div class=\"tiles\"><a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/dermaplaning/\" title=\"Explore dermaplaning\"><figure><i aria-label=\"Photo needed for Dermaplaning · AM-014\" class=\"shot-gap photo-gap\" data-shot=\"AM-014\" id=\"shot-AM-014\" role=\"img\">Dermaplaning</i></figure><section><small>Surface exfoliation</small><strong>Dermaplaning</strong><p>Ask about fine facial hair and a smoother makeup base.</p></section><span class=\"card-action\">Explore Dermaplaning </span></a><a class=\"tile\" href=\"health-and-beauty-news/bbl-vs-moxi/\" title=\"Compare BBL &amp; MOXI\"><figure><i aria-label=\"Photo needed for BBL vs. MOXI · AM-015\" class=\"shot-gap photo-gap\" data-shot=\"AM-015\" id=\"shot-AM-015\" role=\"img\">BBL vs. MOXI</i></figure><section><small>Laser guide</small><strong>BBL vs. MOXI</strong><p>Compare the two devices by concern and recovery.</p></section><span class=\"card-action\">Compare BBL &amp; MOXI </span></a><a class=\"tile\" href=\"health-and-beauty-news/hydrafacial-vs-amor-facial/\" title=\"HydraFacial vs. Amor Facial\"><figure><i aria-label=\"Photo needed for HydraFacial vs. Amor Facial · AM-016\" class=\"shot-gap photo-gap\" data-shot=\"AM-016\" id=\"shot-AM-016\" role=\"img\">HydraFacial vs. Amor Facial</i></figure><section><small>Facial guide</small><strong>HydraFacial vs. Amor Facial</strong><p>Choose massage or device-assisted cleansing.</p></section><span class=\"card-action\">HydraFacial vs. Amor Facial </span></a></div></section></div></div><div class=\"row wrap rail\"><span>11 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section><section aria-label=\"Injectables\" class=\"mega\" hidden=\"\" id=\"menu-injectables\"><div class=\"mt wrap\"><h2><a class=\"\" href=\"injectables/\">Cosmetic Injectables</a></h2><button aria-label=\"Close menu\" data-close=\"\">×</button></div><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\"><section class=\"group inj-families\"><div class=\"row\"><h3>Choose an Injectable</h3><a href=\"injectables/\">Explore All Injectables</a></div><div class=\"inj-grid\"><div><a class=\"tile\" href=\"injectables/neurotoxins/\"><figure><img alt=\"A woman indicating lines between her brows during an injection consultation\" decoding=\"async\" loading=\"lazy\" src=\"media/botox-consultation-amor.webp\" title=\"A woman indicating lines between her brows during an injection consultation\"/></figure><section><small>Expression Lines</small><strong>Neurotoxins</strong><p>Compare four wrinkle relaxers by treatment area and cost per visit.</p></section><span class=\"card-action\">Compare Neurotoxins</span></a><div aria-label=\"Neurotoxins Brands\" class=\"inj-links\" role=\"group\"><b>Brands</b><a href=\"injectables/neurotoxins/botox/\">Botox Cosmetic</a><a href=\"injectables/neurotoxins/daxxify/\">Daxxify</a><a href=\"injectables/neurotoxins/dysport/\">Dysport</a><a href=\"injectables/neurotoxins/xeomin/\">Xeomin</a></div><div aria-label=\"Neurotoxins Treatment Areas\" class=\"inj-links\" role=\"group\"><b>Treatment Areas</b><a href=\"injectables/neurotoxins/crows-feet/\">Crow’s Feet</a><a href=\"injectables/neurotoxins/forehead-lines/\">Forehead Lines</a><a href=\"injectables/neurotoxins/frown-lines/\">Frown Lines</a><a href=\"injectables/neurotoxins/lip-flip/\">Lip Flip</a><a href=\"injectables/neurotoxins/masseter-botox/\">Masseter Botox</a><a href=\"injectables/neurotoxins/neck-bands/\">Neck Bands</a></div></div><div><a class=\"tile\" href=\"injectables/dermal-fillers/\"><figure><img alt=\"Close view of a gloved hand gently blotting the lips\" decoding=\"async\" loading=\"lazy\" src=\"media/lip-care-amor.webp\" title=\"Close view of a gloved hand gently blotting the lips\"/></figure><section><small>Shape &amp; Volume</small><strong>Dermal Fillers</strong><p>Start with the feature you want to define, from lips to the jawline.</p></section><span class=\"card-action\">Compare Dermal Fillers</span></a><div aria-label=\"Dermal Fillers Brands\" class=\"inj-links\" role=\"group\"><b>Brands</b><a href=\"injectables/dermal-fillers/juvederm/\">Juvéderm</a><a href=\"injectables/dermal-fillers/rha/\">RHA Collection</a><a href=\"injectables/dermal-fillers/restylane/\">Restylane</a><a href=\"injectables/dermal-fillers/revanesse/\">Revanesse</a></div><div aria-label=\"Dermal Fillers Treatment Areas\" class=\"inj-links\" role=\"group\"><b>Treatment Areas</b><a href=\"injectables/dermal-fillers/cheek-filler/\">Cheek Filler</a><a href=\"injectables/dermal-fillers/chin-filler/\">Chin Filler</a><a href=\"injectables/dermal-fillers/facial-balancing/\">Facial Balancing</a><a href=\"injectables/dermal-fillers/jawline-filler/\">Jawline Filler</a><a href=\"injectables/dermal-fillers/lip-filler/\">Lip Filler</a><a href=\"injectables/dermal-fillers/under-eye-filler/\">Under-Eye Filler</a></div></div><div><a class=\"tile\" href=\"injectables/biostimulators/\"><figure><img alt=\"An injector in black gloves holding a syringe beside a treatment chair at Amor Med Spa\" decoding=\"async\" loading=\"lazy\" src=\"media/amor-injector-in-treatment-room.webp\" title=\"An injector in black gloves holding a syringe beside a treatment chair at Amor Med Spa\"/></figure><section><small>Collagen Support</small><strong>Biostimulators</strong><p>Ask how Sculptra and Radiesse differ in timing and visit plans.</p></section><span class=\"card-action\">Compare Biostimulators</span></a><div aria-label=\"Biostimulators Brands\" class=\"inj-links\" role=\"group\"><b>Brands</b><a href=\"injectables/biostimulators/radiesse/\">Radiesse</a><a href=\"injectables/biostimulators/sculptra/\">Sculptra</a></div><div aria-label=\"Plan an injectable visit\" class=\"inj-links\" role=\"group\"><b>Before Your Visit</b><a href=\"about/team/iris-wright/\">Your Injector</a><a href=\"payment-plans/#treatment-costs\">Treatment Costs</a><a href=\"payment-plans/\">Payment Plans</a><a href=\"about/reviews/\">Patient Reviews</a><a href=\"contact/\">Hours &amp; Directions</a><a href=\"book/\">Book a Consult</a></div></div></div></section><section class=\"group inj-planning\"><div class=\"row\"><h3>Plan Your Consultation</h3><a href=\"about/team/iris-wright/\">Meet Iris Wright, RN</a></div><div class=\"tiles\"><a class=\"tile\" href=\"injectables/dermal-fillers/lip-filler/\"><figure><i aria-label=\"Photo needed for Dermal fillers • lip shape consultation · AM-002\" class=\"shot-gap photo-gap\" data-shot=\"AM-002\" id=\"shot-AM-002\" role=\"img\">Dermal fillers • lip shape consultation</i></figure><section><small>Lip Shape</small><strong>Lip Filler</strong><p>Talk through the difference between lip definition and added fullness.</p></section><span class=\"card-action\">Explore Lip Filler</span></a><a class=\"tile\" href=\"injectables/biostimulators/sculptra/\"><figure><i aria-label=\"Photo needed for Sculptra consultation with Iris · AM-004\" class=\"shot-gap photo-gap\" data-shot=\"AM-004\" id=\"shot-AM-004\" role=\"img\">Sculptra consultation with Iris</i></figure><section><small>Treatment Planning</small><strong>Sculptra</strong><p>Discuss the number of visits, timing and total cost of a Sculptra plan.</p></section><span class=\"card-action\">Explore Sculptra</span></a></div></section></div></div><div class=\"row wrap rail\"><span>26 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section><section aria-label=\"Skin Care\" class=\"mega\" hidden=\"\" id=\"menu-skin\"><div class=\"mt wrap\"><h2><a class=\"\" href=\"skin-care/\">Skin Care in St. George </a></h2><button aria-label=\"Close menu\" data-close=\"\">×</button></div><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\"><section class=\"group\"><div class=\"row\"><h3>At the Spa</h3><a class=\"\" href=\"skin-care/skin-care-treatments/\">Skin Care Treatments </a></div><div class=\"tiles\"><a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/amor-facial/\" title=\"Explore the Amor Facial\"><figure><i aria-label=\"Photo needed for The Amor Facial · AM-017\" class=\"shot-gap photo-gap\" data-shot=\"AM-017\" id=\"shot-AM-017\" role=\"img\">The Amor Facial</i></figure><section><small>Signature facial</small><strong>The Amor Facial</strong><p>Double cleanse, massage and a mask chosen for your skin.</p></section><span class=\"card-action\">Explore the Amor Facial </span></a><a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/hydrafacial/\" title=\"Compare HydraFacials\"><figure><img alt=\"HydraFacial treatment on the upper cheek\" decoding=\"async\" loading=\"lazy\" src=\"media/hydrafacial-forehead.webp\" title=\"HydraFacial treatment on the upper cheek\"/></figure><section><small>30 • 45 • 60 minutes</small><strong>HydraFacial</strong><p>Compare Signature, Deluxe and Platinum visits.</p></section><span class=\"card-action\">Compare HydraFacials </span></a><a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/dermaplaning/\" title=\"Explore dermaplaning\"><figure><img alt=\"DermaplanePro 10R dermaplaning blade\" decoding=\"async\" loading=\"lazy\" src=\"media/dermaplaning-blade.webp\" title=\"DermaplanePro 10R dermaplaning blade\"/></figure><section><small>Surface exfoliation</small><strong>Dermaplaning</strong><p>Ask about fine facial hair and a smoother makeup base.</p></section><span class=\"card-action\">Explore Dermaplaning </span></a><a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/microneedling/\" title=\"SkinPen pricing &amp; visits\"><figure><img alt=\"SkinPen Precision Elite handpiece on its charging base\" decoding=\"async\" loading=\"lazy\" src=\"media/skinpen-dock.webp\" title=\"SkinPen Precision Elite handpiece on its charging base\"/></figure><section><small>SkinPen</small><strong>SkinPen Microneedling</strong><p>Discuss acne scars, texture and time for healing.</p></section><span class=\"card-action\">SkinPen Pricing &amp; Visits </span></a></div></section><section class=\"group\"><div class=\"row\"><h3>Skin Health Revival</h3><a class=\"\" href=\"skin-care/skin-care-programs/\">Skin Care Programs </a></div><div class=\"tiles\"><a class=\"tile\" href=\"skin-care/skin-care-programs/skin-care-consultation/\" title=\"Plan a skin consultation\"><figure><img alt=\"Two Amor team members with tablets meeting a guest in the spa.\" decoding=\"async\" loading=\"lazy\" src=\"media/skin-consultation-st-george-amor.webp\" title=\"Two Amor team members with tablets meeting a guest in the spa.\"/></figure><section><small>First appointment</small><strong>Skin Care Consultation</strong><p>Bring product photos and review your current routine.</p></section><span class=\"card-action\">Plan a Skin Consultation </span></a><a class=\"tile\" href=\"skin-care/skin-care-programs/custom-skin-care-programs/\" title=\"Explore Skin Health Revival\"><figure><img alt=\"ZO Skin Health peptide products arranged with an applicator\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-peptide-products.webp\" title=\"ZO Skin Health peptide products arranged with an applicator\"/></figure><section><small>Three phases</small><strong>Custom Skin Care Programs</strong><p>Restore comfort, target a concern and plan maintenance.</p></section><span class=\"card-action\">Explore Skin Health Revival </span></a><a class=\"tile\" href=\"skin-care/skin-care-programs/skin-care-packages/\" title=\"Compare skin care packages\"><figure><i aria-label=\"Photo needed for Skin care packages · AM-023\" class=\"shot-gap photo-gap\" data-shot=\"AM-023\" id=\"shot-AM-023\" role=\"img\">Skin care packages</i></figure><section><small>Planning a series</small><strong>Skin Care Packages</strong><p>Compare the cost of visits, home care and upgrades.</p></section><span class=\"card-action\">Compare Skin Care Packages </span></a><a class=\"tile\" href=\"health-and-beauty-news/skin-care-routine-review/\" title=\"Read the guide\"><figure><img alt=\"Silhouettes of ZO Skin Health jars, tubes and bottles\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-product-lineup.webp\" title=\"Silhouettes of ZO Skin Health jars, tubes and bottles\"/></figure><section><small>At home</small><strong>A Skin Care Shelf Audit</strong><p>Sort your products before your next skin consultation.</p></section><span class=\"card-action\">Explore a Skin Care Shelf Audit</span></a></div></section><section class=\"group\"><div class=\"row\"><h3>At Home</h3><a class=\"\" href=\"skin-care/skin-care-products/\">Medical-Grade Skin Care </a></div><div class=\"tiles\"><a class=\"tile\" href=\"skin-care/skin-care-products/zo-vitamin-c/\" title=\"Explore vitamin C\"><figure><img alt=\"ZO 10% Vitamin C Self-Activating tube with silver pump\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-vitamin-c-tube.webp\" title=\"ZO 10% Vitamin C Self-Activating tube with silver pump\"/></figure><section><small>ZO Skin Health</small><strong>ZO 10% Vitamin C</strong><p>Compare this 10% formula with your current serum.</p></section><span class=\"card-action\">Explore Vitamin C </span></a><a class=\"tile\" href=\"skin-care/skin-care-products/zo-calming-toner/\" title=\"Explore toner\"><figure><img alt=\"ZO Calming Toner bottle with a silver cap\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-toner-studio.webp\" title=\"ZO Calming Toner bottle with a silver cap\"/></figure><section><small>ZO Skin Health</small><strong>ZO Calming Toner</strong><p>Review cleansing and toning for skin that feels tight.</p></section><span class=\"card-action\">Explore Toner </span></a><a class=\"tile\" href=\"skin-care/skin-care-products/zo-brightalive/\" title=\"Explore Brightalive\"><figure><img alt=\"Blue bottle of ZO Brightalive Skin Brightener\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-brightalive-studio.webp\" title=\"Blue bottle of ZO Brightalive Skin Brightener\"/></figure><section><small>ZO Skin Health</small><strong>ZO Brightalive</strong><p>Explore a non-retinol brightener for uneven tone.</p></section><span class=\"card-action\">Explore Brightalive </span></a><a class=\"tile\" href=\"skin-care/skin-care-products/zo-broad-spectrum-spf-50/\" title=\"Explore SPF 50\"><figure><img alt=\"ZO Broad-Spectrum Sunscreen SPF 50 tube beside a swatch of sunscreen\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-broad-spectrum-swatch.webp\" title=\"ZO Broad-Spectrum Sunscreen SPF 50 tube beside a swatch of sunscreen\"/></figure><section><small>ZO Skin Health</small><strong>ZO Broad-Spectrum SPF 50</strong><p>Check the finish of this mineral SPF in daylight.</p></section><span class=\"card-action\">Explore SPF 50 </span></a></div></section></div></div><div class=\"row wrap rail\"><span>12 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section><section aria-label=\"Permanent Makeup\" class=\"mega\" hidden=\"\" id=\"menu-pmu\"><div class=\"mt wrap\"><h2><a class=\"\" href=\"permanent-makeup/\">Permanent Makeup </a></h2><button aria-label=\"Close menu\" data-close=\"\">×</button></div><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\"><section class=\"group\"><div class=\"row\"><h3>Brows &amp; Lash Lines</h3><a class=\"\" href=\"permanent-makeup/eyebrows/\">Eyebrow Tattoos </a></div><div class=\"tiles\"><a class=\"tile\" href=\"permanent-makeup/eyebrows/nano-brows/\" title=\"Explore nano brows\"><figure><img alt=\"Close-up of a cartridge tip for an Ink Lovers permanent makeup machine\" decoding=\"async\" loading=\"lazy\" src=\"media/ink-lovers-pmu-machine-cartridge-detail.jpg\" title=\"Close-up of a cartridge tip for an Ink Lovers permanent makeup machine\"/></figure><section><small>Machine strokes</small><strong>Nano Brows</strong><p>Explore individually spaced hair-like strokes.</p></section><span class=\"card-action\">Explore Nano Brows </span></a><a class=\"tile\" href=\"permanent-makeup/eyebrows/powder-brows/\" title=\"Explore powder brows\"><figure><img alt=\"Ink Lovers brow portfolio showing a defined upper arch and darker tail\" loading=\"lazy\" src=\"media/brow-shading-ink-lovers-portfolio.webp\" title=\"Ink Lovers brow portfolio showing a defined upper arch and darker tail\"/></figure><section><small>Shaded finish</small><strong>Powder Brows</strong><p>Discuss a soft front or a more defined brow.</p></section><span class=\"card-action\">Explore Powder Brows </span></a><a class=\"tile\" href=\"permanent-makeup/eyebrows/microblading/\" title=\"Explore microblading\"><figure><img alt=\"Ink Lovers manual microblading tool\" decoding=\"async\" loading=\"lazy\" src=\"media/ink-lovers-microblading-hand-tool.webp\" title=\"Ink Lovers manual microblading tool\"/></figure><section><small>Manual strokes</small><strong>Microblading</strong><p>Compare hand-tool work with machine brows.</p></section><span class=\"card-action\">Explore Microblading </span></a><a class=\"tile\" href=\"permanent-makeup/eyeliner/\" title=\"Compare eyeliner options\"><figure><img alt=\"Ink Lovers eyeliner artist Monica Kirby\" decoding=\"async\" loading=\"lazy\" src=\"media/monica-kirby-eyeliner-artist-ink-lovers.webp\" title=\"Ink Lovers eyeliner artist Monica Kirby\"/></figure><section><small>Lash definition</small><strong>Permanent Eyeliner</strong><p>Compare upper, lower and winged options.</p></section><span class=\"card-action\">Compare Eyeliner Options </span></a></div></section><section class=\"group\"><div class=\"row\"><h3>Color &amp; Correction</h3><a class=\"\" href=\"permanent-makeup/\">Permanent Makeup </a></div><div class=\"tiles\"><a class=\"tile\" href=\"permanent-makeup/lips/lip-blushing/\" title=\"Explore lip blushing\"><figure><img alt=\"Two views of the same lips with soft natural and brighter pink tones\" decoding=\"async\" loading=\"lazy\" src=\"media/permanent-lip-color-ink-lovers-utah.webp\" title=\"Two views of the same lips with soft natural and brighter pink tones\"/></figure><section><small>Lip color</small><strong>Lip Blushing</strong><p>Plan a tint around your natural lip tone.</p></section><span class=\"card-action\">Explore Lip Blushing </span></a><a class=\"tile\" href=\"permanent-makeup/paramedical-tattooing/scar-camouflage/\" title=\"Explore scar camouflage\"><figure><i aria-label=\"Photo needed for Scar camouflage · AM-034\" class=\"shot-gap photo-gap\" data-shot=\"AM-034\" id=\"shot-AM-034\" role=\"img\">Scar camouflage</i></figure><section><small>Healed scars</small><strong>Scar Camouflage</strong><p>Discuss contrast, skin tone and color matching.</p></section><span class=\"card-action\">Explore Scar Camouflage </span></a><a class=\"tile\" href=\"permanent-makeup/paramedical-tattooing/3d-areola-restoration/\" title=\"Explore restoration\"><figure><i aria-label=\"Photo needed for 3D areola restoration · AM-035\" class=\"shot-gap photo-gap\" data-shot=\"AM-035\" id=\"shot-AM-035\" role=\"img\">3D areola restoration</i></figure><section><small>Restorative artistry</small><strong>3D Areola Restoration</strong><p>Ask about surgical clearance and artist availability.</p></section><span class=\"card-action\">Explore Restoration </span></a><a class=\"tile\" href=\"med-spa-services/tattoo-removal/\" title=\"Explore tattoo removal\"><figure><img alt=\"Comparison of brow pigment from the Ink Lovers tattoo removal gallery\" decoding=\"async\" loading=\"lazy\" src=\"media/laser-brow-tattoo-removal-ink-lovers.webp\" title=\"Comparison of brow pigment from the Ink Lovers tattoo removal gallery\"/></figure><section><small>Pico consultations</small><strong>Laser Tattoo Removal</strong><p>Discuss old brow pigment, a cover-up or body ink.</p></section><span class=\"card-action\">Explore Tattoo Removal </span></a></div></section></div></div><div class=\"row wrap rail\"><span>8 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section><section aria-label=\"Piercings\" class=\"mega\" hidden=\"\" id=\"menu-pierce\"><div class=\"mt wrap\"><h2><a class=\"\" href=\"piercings/\">Piercings </a></h2><button aria-label=\"Close menu\" data-close=\"\">×</button></div><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\"><section class=\"group\"><div class=\"row\"><h3>Plan a Studio Visit</h3><a class=\"\" href=\"piercings/\">Piercings </a></div><div class=\"tiles\"><a class=\"tile\" href=\"piercings/ear-piercings/\" title=\"Explore ear piercings\"><figure><i aria-label=\"Photo needed for Ear piercings · AM-037\" class=\"shot-gap photo-gap\" data-shot=\"AM-037\" id=\"shot-AM-037\" role=\"img\">Ear piercings</i></figure><section><small>Lobes &amp; cartilage</small><strong>Ear Piercings</strong><p>Compare placement options and lobe pricing.</p></section><span class=\"card-action\">Explore Ear Piercings </span></a><a class=\"tile\" href=\"piercings/facial-piercings/\" title=\"Explore nose piercings\"><figure><i aria-label=\"Photo needed for Nose &amp; facial piercings · AM-038\" class=\"shot-gap photo-gap\" data-shot=\"AM-038\" id=\"shot-AM-038\" role=\"img\">Nose &amp; facial piercings</i></figure><section><small>Facial jewelry</small><strong>Nose &amp; Facial Piercings</strong><p>Plan nostril placement and starter jewelry.</p></section><span class=\"card-action\">Explore Nose Piercings </span></a><a class=\"tile\" href=\"piercings/body-piercings/\" title=\"Ask about placement\"><figure><i aria-label=\"Photo needed for Body piercing inquiries · AM-039\" class=\"shot-gap photo-gap\" data-shot=\"AM-039\" id=\"shot-AM-039\" role=\"img\">Body piercing inquiries</i></figure><section><small>Studio inquiries</small><strong>Body Piercing Inquiries</strong><p>Confirm the placement and artist before traveling.</p></section><span class=\"card-action\">Ask about Placement </span></a></div></section></div></div><div class=\"row wrap rail\"><span>3 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section><section aria-label=\"Training\" class=\"mega\" hidden=\"\" id=\"menu-training\"><div class=\"mt wrap\"><h2><a class=\"\" href=\"training/\">Aesthetics Training </a></h2><button aria-label=\"Close menu\" data-close=\"\">×</button></div><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\"><section class=\"group\"><div class=\"row\"><h3>Education in St. George</h3><a class=\"\" href=\"training/\">Aesthetics Training </a></div><div class=\"tiles\"><a class=\"tile\" href=\"training/laser-and-skin-training/\" title=\"Explore laser courses\"><figure><i aria-label=\"Photo needed for Laser &amp; skin training · AM-040\" class=\"shot-gap photo-gap\" data-shot=\"AM-040\" id=\"shot-AM-040\" role=\"img\">Laser &amp; skin training</i></figure><section><small>Device education</small><strong>Laser &amp; Skin Training</strong><p>Ask about supervised practice with Mary Love.</p></section><span class=\"card-action\">Explore Laser Courses </span></a><a class=\"tile\" href=\"training/permanent-makeup-training/\" title=\"Explore PMU courses\"><figure><img alt=\"Amber Foster holding a cosmetic tattoo tool at Ink Lovers Academy\" decoding=\"async\" loading=\"lazy\" src=\"media/amber-foster-ink-lovers-academy.webp\" title=\"Amber Foster holding a cosmetic tattoo tool at Ink Lovers Academy\"/></figure><section><small>Ink Lovers Academy</small><strong>Permanent Makeup Training</strong><p>Explore brows, lips and eyeliner education.</p></section><span class=\"card-action\">Explore PMU Courses </span></a><a class=\"tile person\" href=\"about/team/mary-love/\" title=\"Meet Mary\"><figure><i aria-label=\"Photo needed for Mary Love · AM-042\" class=\"shot-gap photo-gap\" data-shot=\"AM-042\" id=\"shot-AM-042\" role=\"img\">Mary Love</i></figure><section><small>Owner &amp; master aesthetician</small><strong>Mary Love</strong><p>Laser education, tattoo removal and skin programs.</p></section><span class=\"card-action\">Meet Mary </span></a></div></section></div></div><div class=\"row wrap rail\"><span>3 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section><section aria-label=\"Health &amp; Beauty\" class=\"mega\" hidden=\"\" id=\"menu-news\"><div class=\"mt wrap\"><h2><a class=\"\" href=\"health-and-beauty-news/\">Health &amp; Beauty News </a></h2><button aria-label=\"Close menu\" data-close=\"\">×</button></div><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\"><section class=\"group\"><div class=\"row\"><h3>Guides &amp; Comparisons</h3><a class=\"\" href=\"health-and-beauty-news/\">Health &amp; Beauty News </a></div><div class=\"tiles\"><a class=\"tile\" href=\"health-and-beauty-news/bbl-vs-moxi/\" title=\"Compare BBL &amp; MOXI\"><figure><i aria-label=\"Photo needed for BBL vs. MOXI · AM-043\" class=\"shot-gap photo-gap\" data-shot=\"AM-043\" id=\"shot-AM-043\" role=\"img\">BBL vs. MOXI</i></figure><section><small>Laser guide</small><strong>BBL vs. MOXI</strong><p>Compare the two devices by concern and recovery.</p></section><span class=\"card-action\">Compare BBL &amp; MOXI </span></a><a class=\"tile\" href=\"health-and-beauty-news/hydrafacial-vs-amor-facial/\" title=\"HydraFacial vs. Amor Facial\"><figure><i aria-label=\"Photo needed for HydraFacial vs. Amor Facial · AM-044\" class=\"shot-gap photo-gap\" data-shot=\"AM-044\" id=\"shot-AM-044\" role=\"img\">HydraFacial vs. Amor Facial</i></figure><section><small>Facial guide</small><strong>HydraFacial vs. Amor Facial</strong><p>Choose massage or device-assisted cleansing.</p></section><span class=\"card-action\">HydraFacial vs. Amor Facial </span></a><a class=\"tile\" href=\"health-and-beauty-news/skin-care-routine-review/\" title=\"Read the guide\"><figure><img alt=\"Open jar of blue exfoliating polish at Amor\" decoding=\"async\" loading=\"lazy\" src=\"media/exfoliating-polish-amor.webp\" title=\"Open jar of blue exfoliating polish at Amor\"/></figure><section><small>At home</small><strong>A Skin Care Shelf Audit</strong><p>Sort your products before your next skin consultation.</p></section><span class=\"card-action\">Explore a Skin Care Shelf Audit</span></a><a class=\"tile\" href=\"health-and-beauty-news/social/\" title=\"Follow Amor\"><figure><i aria-label=\"Photo needed for Amor on social media · AM-046\" class=\"shot-gap photo-gap\" data-shot=\"AM-046\" id=\"shot-AM-046\" role=\"img\">Amor on social media</i></figure><section><small>Instagram &amp; Facebook</small><strong>Amor on Social Media</strong><p>See our studio channels and recent updates.</p></section><span class=\"card-action\">Follow Amor </span></a></div></section></div></div><div class=\"row wrap rail\"><span>4 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section><section aria-label=\"Shop\" class=\"mega\" hidden=\"\" id=\"menu-shop\"><div class=\"mt wrap\"><h2><a class=\"\" href=\"shop/\">Shop Amor </a></h2><button aria-label=\"Close menu\" data-close=\"\">×</button></div><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\"><section class=\"group\"><div class=\"row\"><h3>Amor Specials</h3><a class=\"\" href=\"special-offers/\">Med Spa Specials &amp; Discounts </a></div><div class=\"tiles\"><a class=\"tile\" href=\"special-offers/\" title=\"See Amor specials\"><figure><i aria-label=\"Photo needed for Med spa specials &amp; discounts · AM-047\" class=\"shot-gap photo-gap\" data-shot=\"AM-047\" id=\"shot-AM-047\" role=\"img\">Med spa specials &amp; discounts</i></figure><section><small>Save at Amor</small><strong>Med Spa Specials &amp; Discounts</strong><p>Compare gift card bonuses, product savings and member benefits.</p></section><span class=\"card-action\">See Amor Specials </span></a><a class=\"tile\" href=\"events/\" title=\"Explore St. George events\"><figure><img alt=\"White vendor tents across the lawn at Vernon Worthen Park.\" decoding=\"async\" loading=\"lazy\" src=\"media/vernon-worthen-park-st-george.webp\" title=\"White vendor tents across the lawn at Vernon Worthen Park.\"/></figure><section><small>In town &amp; at Amor</small><strong>St. George Events &amp; Activities</strong><p>Find local shows, family outings and seasonal appointments at Amor.</p></section><span class=\"card-action\">Explore St. George Events</span></a><a class=\"tile\" href=\"events/cashmere-veil-facial/\" title=\"Explore Cashmere Veil\"><figure><i aria-label=\"Photo needed for Cashmere Veil Facial · AM-049\" class=\"shot-gap photo-gap\" data-shot=\"AM-049\" id=\"shot-AM-049\" role=\"img\">Cashmere Veil Facial</i></figure><section><small>December • 50 minutes</small><strong>Cashmere Veil Facial</strong><p>A winter mask, warm towels and the Amor Ritual massage.</p></section><span class=\"card-action\">Explore Cashmere Veil </span></a></div></section><section class=\"group\"><div class=\"row\"><h3>Retail &amp; Rewards</h3><a class=\"\" href=\"shop/\">Shop Amor </a></div><div class=\"tiles\"><a class=\"tile\" href=\"skin-care/skin-care-products/\" title=\"Shop skin care\"><figure><img alt=\"ZO Skin Health holiday collection displayed against deep blue boxes\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-holiday-collection.webp\" title=\"ZO Skin Health holiday collection displayed against deep blue boxes\"/></figure><section><small>At reception</small><strong>Medical-Grade Skin Care</strong><p>Browse ZO Skin Health and check availability.</p></section><span class=\"card-action\">Shop Skin Care </span></a><a class=\"tile\" href=\"gift-cards/\" title=\"Shop gift cards\"><figure><i aria-label=\"Photo needed for Amor gift cards · AM-051\" class=\"shot-gap photo-gap\" data-shot=\"AM-051\" id=\"shot-AM-051\" role=\"img\">Amor gift cards</i></figure><section><small>Digital delivery</small><strong>Amor Gift Cards</strong><p>Choose a gift amount and send it online.</p></section><span class=\"card-action\">Shop Gift Cards </span></a><a class=\"tile\" href=\"memberships/\" title=\"Compare Amor memberships\"><figure><i aria-label=\"Photo needed for Med spa memberships · AM-052\" class=\"shot-gap photo-gap\" data-shot=\"AM-052\" id=\"shot-AM-052\" role=\"img\">Med spa memberships</i></figure><section><small>Monthly savings</small><strong>Med Spa Memberships</strong><p>Compare Essentials, Glow and VIP benefits.</p></section><span class=\"card-action\">Compare Amor Memberships </span></a><a class=\"tile\" href=\"skin-care/skin-care-app/\" title=\"Explore Amor rewards\"><figure><i aria-label=\"Photo needed for Amor rewards app · AM-053\" class=\"shot-gap photo-gap\" data-shot=\"AM-053\" id=\"shot-AM-053\" role=\"img\">Amor rewards app</i></figure><section><small>RepeatMD</small><strong>Amor Rewards App</strong><p>Find rewards, current offers and digital gift cards.</p></section><span class=\"card-action\">Explore Amor Rewards </span></a></div></section><section class=\"group\"><div class=\"row\"><h3>ZO Skin Health</h3><a class=\"\" href=\"skin-care/skin-care-products/\">Medical-Grade Skin Care </a></div><div class=\"tiles\"><a class=\"tile\" href=\"skin-care/skin-care-products/zo-vitamin-c/\" title=\"Explore vitamin C\"><figure><img alt=\"Travel-size ZO 10% Vitamin C Self-Activating on a silver display\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-vitamin-c-travel.webp\" title=\"Travel-size ZO 10% Vitamin C Self-Activating on a silver display\"/></figure><section><small>ZO Skin Health</small><strong>ZO 10% Vitamin C</strong><p>Compare this 10% formula with your current serum.</p></section><span class=\"card-action\">Explore Vitamin C </span></a><a class=\"tile\" href=\"skin-care/skin-care-products/zo-calming-toner/\" title=\"Explore toner\"><figure><img alt=\"Travel-size ZO Calming Toner on a white display\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-toner-travel.webp\" title=\"Travel-size ZO Calming Toner on a white display\"/></figure><section><small>ZO Skin Health</small><strong>ZO Calming Toner</strong><p>Review cleansing and toning for skin that feels tight.</p></section><span class=\"card-action\">Explore Toner </span></a><a class=\"tile\" href=\"skin-care/skin-care-products/zo-brightalive/\" title=\"Explore Brightalive\"><figure><img alt=\"Travel-size ZO Brightalive Skin Brightener on a white plinth\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-brightalive-travel.webp\" title=\"Travel-size ZO Brightalive Skin Brightener on a white plinth\"/></figure><section><small>ZO Skin Health</small><strong>ZO Brightalive</strong><p>Explore a non-retinol brightener for uneven tone.</p></section><span class=\"card-action\">Explore Brightalive </span></a><a class=\"tile\" href=\"skin-care/skin-care-products/zo-broad-spectrum-spf-50/\" title=\"Explore SPF 50\"><figure><img alt=\"ZO Broad-Spectrum Sunscreen SPF 50 on a towel by the pool\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-broad-spectrum-spf-50-poolside.webp\" title=\"ZO Broad-Spectrum Sunscreen SPF 50 on a towel by the pool\"/></figure><section><small>ZO Skin Health</small><strong>ZO Broad-Spectrum SPF 50</strong><p>Check the finish of this mineral SPF in daylight.</p></section><span class=\"card-action\">Explore SPF 50 </span></a></div></section></div></div><div class=\"row wrap rail\"><span>11 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section><section aria-label=\"About\" class=\"mega\" hidden=\"\" id=\"menu-about\"><div class=\"mt wrap\"><h2><a class=\"\" href=\"about/\">About Amor Med Spa </a></h2><button aria-label=\"Close menu\" data-close=\"\">×</button></div><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\"><section class=\"group\"><div class=\"row\"><h3>Our Community</h3><a class=\"\" href=\"our-friends/\">Our Friends in St. George </a></div><div class=\"tiles\"><a class=\"tile\" href=\"our-friends/\" title=\"Explore local favorites\"><figure><i aria-label=\"Photo needed for Our Friends in St. George · AM-058\" class=\"shot-gap photo-gap\" data-shot=\"AM-058\" id=\"shot-AM-058\" role=\"img\">Our Friends in St. George</i></figure><section><small>Southern Utah</small><strong>Our Friends in St. George</strong><p>Shop local, plan a night out or connect with a real estate professional.</p></section><span class=\"card-action\">Explore Local Favorites </span></a><a class=\"tile\" href=\"special-offers/\" title=\"See Amor specials\"><figure><i aria-label=\"Photo needed for Med spa specials &amp; discounts · AM-059\" class=\"shot-gap photo-gap\" data-shot=\"AM-059\" id=\"shot-AM-059\" role=\"img\">Med spa specials &amp; discounts</i></figure><section><small>Save at Amor</small><strong>Med Spa Specials &amp; Discounts</strong><p>Compare gift card bonuses, product savings and member benefits.</p></section><span class=\"card-action\">See Amor Specials </span></a><a class=\"tile\" href=\"events/\" title=\"Explore St. George events\"><figure><img alt=\"A vendor and shopper at the Downtown Farmers Market in St. George.\" decoding=\"async\" loading=\"lazy\" src=\"media/farmers-market-st-george-vendors.webp\" title=\"A vendor and shopper at the Downtown Farmers Market in St. George.\"/></figure><section><small>In town &amp; at Amor</small><strong>St. George Events &amp; Activities</strong><p>Find local shows, family outings and seasonal appointments at Amor.</p></section><span class=\"card-action\">Explore St. George Events</span></a><a class=\"tile\" href=\"about/featured-customers/\" title=\"Read patient stories\"><figure><i aria-label=\"Photo needed for Patient stories · AM-061\" class=\"shot-gap photo-gap\" data-shot=\"AM-061\" id=\"shot-AM-061\" role=\"img\">Patient stories</i></figure><section><small>Guest stories</small><strong>Patient Stories</strong><p>Read six stories about laser visits, injectables, skin care and permanent makeup.</p></section><span class=\"card-action\">Read Patient Stories</span></a></div></section><section class=\"group\"><div class=\"row\"><h3>Our Practice</h3><a class=\"\" href=\"about/\">About Amor Med Spa </a></div><div class=\"tiles\"><a class=\"tile\" href=\"about/team/\" title=\"Find a provider\"><figure><i aria-label=\"Photo needed for Meet the Amor team · AM-062\" class=\"shot-gap photo-gap\" data-shot=\"AM-062\" id=\"shot-AM-062\" role=\"img\">Meet the Amor team</i></figure><section><small>Provider directory</small><strong>Meet the Amor Team</strong><p>Find a provider by treatment or specialty.</p></section><span class=\"card-action\">Find a Provider </span></a><a class=\"tile\" href=\"contact/\" title=\"Plan your visit\"><figure><i aria-label=\"Photo needed for Visit Amor in St. George · AM-063\" class=\"shot-gap photo-gap\" data-shot=\"AM-063\" id=\"shot-AM-063\" role=\"img\">Visit Amor in St. George</i></figure><section><small>Downtown St. George</small><strong>Visit Amor in St. George</strong><p>Get directions, office hours and holiday closures.</p></section><span class=\"card-action\">Plan Your Visit </span></a><a class=\"tile\" href=\"areas-we-serve/\" title=\"Find your area\"><figure><i aria-label=\"Photo needed for Southern Utah directions · AM-064\" class=\"shot-gap photo-gap\" data-shot=\"AM-064\" id=\"shot-AM-064\" role=\"img\">Southern Utah directions</i></figure><section><small>Southern Utah</small><strong>Southern Utah Directions</strong><p>Plan your drive to our City Center Street office.</p></section><span class=\"card-action\">Find Your Area </span></a><a class=\"tile\" href=\"about/jobs/\" title=\"Explore careers\"><figure><img alt=\"A woman in black scrubs sitting near the front window at Amor Med Spa\" decoding=\"async\" loading=\"lazy\" src=\"media/amor-waiting-area-portrait.webp\" title=\"A woman in black scrubs sitting near the front window at Amor Med Spa\"/></figure><section><small>Careers</small><strong>Careers at Amor</strong><p>Introduce yourself to the St. George team.</p></section><span class=\"card-action\">Explore Careers </span></a></div></section><section class=\"group\"><div class=\"row\"><h3>Visit Amor</h3><a class=\"\" href=\"contact/\">Visit Amor in St. George </a></div><div class=\"tiles\"><a class=\"tile\" href=\"about/gallery/\" title=\"Tour the spa\"><figure><i aria-label=\"Photo needed for Inside Amor Med Spa · AM-066\" class=\"shot-gap photo-gap\" data-shot=\"AM-066\" id=\"shot-AM-066\" role=\"img\">Inside Amor Med Spa</i></figure><section><small>Photo tour</small><strong>Inside Amor Med Spa</strong><p>View the studio and original Amor results gallery.</p></section><span class=\"card-action\">Tour the Spa </span></a><a class=\"tile\" href=\"about/reviews/\" title=\"Read reviews\"><figure><i aria-label=\"Photo needed for Amor Med Spa reviews · AM-067\" class=\"shot-gap photo-gap\" data-shot=\"AM-067\" id=\"shot-AM-067\" role=\"img\">Amor Med Spa reviews</i></figure><section><small>Guest feedback</small><strong>Amor Med Spa Reviews</strong><p>Read published comments and visit review sources.</p></section><span class=\"card-action\">Read Reviews </span></a><a class=\"tile\" href=\"health-and-beauty-news/social/\" title=\"Follow Amor\"><figure><i aria-label=\"Photo needed for Amor on social media · AM-068\" class=\"shot-gap photo-gap\" data-shot=\"AM-068\" id=\"shot-AM-068\" role=\"img\">Amor on social media</i></figure><section><small>Instagram &amp; Facebook</small><strong>Amor on Social Media</strong><p>See our studio channels and recent updates.</p></section><span class=\"card-action\">Follow Amor </span></a><a class=\"tile\" href=\"book/\" title=\"Start booking\"><figure><i aria-label=\"Photo needed for Book an appointment · AM-069\" class=\"shot-gap photo-gap\" data-shot=\"AM-069\" id=\"shot-AM-069\" role=\"img\">Book an appointment</i></figure><section><small>Scheduling</small><strong>Book an Appointment</strong><p>Choose a provider or start with a free consultation.</p></section><span class=\"card-action\">Start Booking </span></a></div></section><section class=\"group\"><div class=\"row\"><h3>Meet Your Providers</h3><a class=\"\" href=\"about/team/\">Meet the Amor Team </a></div><div class=\"tiles\"><a class=\"tile person\" href=\"about/team/mary-love/\" title=\"Meet Mary\"><figure><i aria-label=\"Photo needed for Mary Love · AM-070\" class=\"shot-gap photo-gap\" data-shot=\"AM-070\" id=\"shot-AM-070\" role=\"img\">Mary Love</i></figure><section><small>Owner &amp; master aesthetician</small><strong>Mary Love</strong><p>Laser education, tattoo removal and skin programs.</p></section><span class=\"card-action\">Meet Mary </span></a><a class=\"tile person\" href=\"about/team/iris-wright/\" title=\"Meet Iris\"><figure><i aria-label=\"Photo needed for Iris Wright, RN · AM-071\" class=\"shot-gap photo-gap\" data-shot=\"AM-071\" id=\"shot-AM-071\" role=\"img\">Iris Wright, RN</i></figure><section><small>Registered nurse</small><strong>Iris Wright, RN</strong><p>Cosmetic injections, lip filler and facial balancing.</p></section><span class=\"card-action\">Meet Iris </span></a><a class=\"tile person\" href=\"about/team/janessa-charne-johnson/\" title=\"Meet Janessa\"><figure><i aria-label=\"Photo needed for Janessa Johnson · AM-072\" class=\"shot-gap photo-gap\" data-shot=\"AM-072\" id=\"shot-AM-072\" role=\"img\">Janessa Johnson</i></figure><section><small>Master aesthetician</small><strong>Janessa Johnson</strong><p>BBL, MOXI, HydraFacial and advanced skin care.</p></section><span class=\"card-action\">Meet Janessa </span></a><a class=\"tile person\" href=\"about/team/jamie-tyler/\" title=\"Meet Jamie\"><figure><i aria-label=\"Photo needed for Jamie Tyler · AM-073\" class=\"shot-gap photo-gap\" data-shot=\"AM-073\" id=\"shot-AM-073\" role=\"img\">Jamie Tyler</i></figure><section><small>Master aesthetician</small><strong>Jamie Tyler</strong><p>Facials, laser hair reduction and tattoo removal.</p></section><span class=\"card-action\">Meet Jamie </span></a><a class=\"tile person\" href=\"about/team/darcy-nappi/\" title=\"Meet Darcy\"><figure><i aria-label=\"Photo needed for Darcy Nappi · AM-074\" class=\"shot-gap photo-gap\" data-shot=\"AM-074\" id=\"shot-AM-074\" role=\"img\">Darcy Nappi</i></figure><section><small>Aesthetician</small><strong>Darcy Nappi</strong><p>Private consultations for intimate skin lightening.</p></section><span class=\"card-action\">Meet Darcy </span></a><a class=\"tile person\" href=\"about/team/krystal-barton/\" title=\"Meet Krystal\"><figure><i aria-label=\"Photo needed for Krystal Barton · AM-075\" class=\"shot-gap photo-gap\" data-shot=\"AM-075\" id=\"shot-AM-075\" role=\"img\">Krystal Barton</i></figure><section><small>Master aesthetician</small><strong>Krystal Barton</strong><p>HydraFacial, dermaplaning and customized facials.</p></section><span class=\"card-action\">Meet Krystal </span></a></div></section></div></div><div class=\"row wrap rail\"><span>18 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section>")
const desktopHover=matchMedia('(min-width:1001px) and (hover:hover)')
const mobileNav=matchMedia('(max-width:1000px)')
const megaPanels=all('.mega'), categories=all('[data-panel]')
let hoverTimer,leaveTimer,activeButton=null,clicked=false
function stopMenuTimers(){
 clearTimeout(hoverTimer);hoverTimer=null;clearTimeout(leaveTimer)
}
function close(full=true){
 stopMenuTimers()
 megaPanels.forEach(m=>m.hidden=true)
 categories.forEach(b=>b.setAttribute('aria-expanded','false'))
 activeButton=null;clicked=false;nav.inert=false
 if(full){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}
 shade.hidden=!nav.classList.contains('open')
 if(dialog.open)dialog.close()
}
toggle.onclick=()=>{
 resizePanel()
 const open=!nav.classList.contains('open')
 close()
 if(open){
  nav.classList.add('open');nav.scrollTop=0
  toggle.setAttribute('aria-expanded','true');toggle.textContent='×';shade.hidden=false
 }
}
function resizePanel(){
 document.documentElement.style.setProperty('--barBottom',Math.max(0,$('header').getBoundingClientRect().bottom)+'px')
}
window.addEventListener('scroll',resizePanel,{passive:true})
window.addEventListener('resize',resizePanel)
function openMenu(b,focus){
 const panel=document.getElementById(b.getAttribute('aria-controls'))
 if(!panel)return
 stopMenuTimers()
 if(activeButton!==b){
  close(false);resizePanel()
  activeButton=b
  panel.hidden=false;shade.hidden=false;b.setAttribute('aria-expanded','true')
  const box=panel.querySelector('.menu-scroll')
  box.scrollTop=0
  box.updateControls()
 }
 if(focus){
  clicked=true
  panel.querySelector('.mt a').focus({preventScroll:true})
 }
 // Keep the mobile category list at its original scroll position for Back.
 nav.inert=mobileNav.matches
}
function back(){
 const previous=activeButton
 if(previous){close(false);previous.focus({preventScroll:true})}
 else if(nav.classList.contains('open')){close();toggle.focus()}
 else close()
}
megaPanels.forEach(panel=>{
 const box=panel.querySelector('.menu-scroll'),up=panel.querySelector('[data-up]'),more=panel.querySelector('[data-more]')
 box.updateControls=()=>{
  up.disabled=box.scrollTop<1
  more.disabled=box.scrollTop+box.clientHeight>=box.scrollHeight-2
 }
 box.onscroll=box.updateControls
 if('ResizeObserver' in window)new ResizeObserver(box.updateControls).observe(box)
 up.onclick=()=>box.scrollTop=0
 more.onclick=()=>box.scrollTop+=Math.max(90,box.clientHeight*.78)
 panel.querySelector('[data-close]').onclick=back
 panel.addEventListener('pointerenter',stopMenuTimers)
})
categories.forEach(b=>{
 const pair=b.closest('.pair'),link=pair.querySelector('a')
 // Keep the original destination in the menu heading and as a no-script fallback.
 // Enhance the label, icon and chevron into a single, full-width disclosure.
 if(link){
  b.prepend(...link.childNodes)
  b.setAttribute('aria-label',b.textContent.trim())
  link.remove()
 }
 pair.onpointerenter=pair.onpointermove=e=>{
  if(hoverTimer||activeButton===b)return
  clearTimeout(leaveTimer)
  if(e.pointerType==='mouse'&&desktopHover.matches&&activeButton!==b)
   hoverTimer=setTimeout(()=>openMenu(b,false),160)
 }
 pair.onpointerleave=()=>{clearTimeout(hoverTimer);hoverTimer=null}
 b.onclick=()=>{
  stopMenuTimers()
  if(activeButton===b&&clicked)back()
  else openMenu(b,true)
 }
 b.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();openMenu(b,true)}}
})
const header=$('header')
header.addEventListener('pointerenter',()=>clearTimeout(leaveTimer))
header.addEventListener('pointerleave',e=>{
 if(e.pointerType==='mouse'&&desktopHover.matches&&activeButton&&!clicked)
  leaveTimer=setTimeout(()=>close(),250)
})
shade.onclick=()=>close()
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&(activeButton||nav.classList.contains('open'))){
  e.preventDefault();back()
 }
})
document.addEventListener('focusin',e=>{if(!shade.hidden&&!header.contains(e.target))close()})
document.addEventListener('pointerdown',e=>{if(!shade.hidden&&!header.contains(e.target)&&e.target!==shade)close()})
mobileNav.onchange=()=>close()
$('.skip').onclick=e=>{e.preventDefault();$('main').tabIndex=-1;$('main').focus()}
const query=$('#query')
dialog.querySelector('[data-close]').onclick=()=>dialog.close()
$('#search').onclick=()=>{close();dialog.showModal();query.value='';query.oninput();query.focus()}
query.oninput=()=>{
 const words=query.value.toLowerCase().trim().split(/\s+/)
 const results=Object.values(catalog).filter(row=>words.every(w=>row.join(' ').toLowerCase().includes(w)))
 $('#results').innerHTML=results.map(([url,t])=>'<a href="'+url+'">'+t+' </a>').join('')||'<p>Try a treatment name or call <a href="tel:+14352186340">435-218-6340</a></p>'
}
// The scheduled offer leads the rotation for its St. George calendar month.
let slide=0
const slides=all('.showcase .slide')
function change(delta){
 slide=(slide+delta+slides.length)%slides.length
 slides.forEach((s,n)=>{s.hidden=n!==slide})
 all('.showcase [data-dot]').forEach(b=>b.setAttribute('aria-current',String(b.getAttribute('aria-controls')===slides[slide].id)))
}
if(slides.length){
 const region=$('.showcase'),stage=$('.banner-stage'),rotation=$('.showcase [data-rotation]')
 const dots=all('.showcase [data-dot]')
 const featured=slides.find(s=>s.dataset.featureMonth===region.dataset.month)
 const dotFor=s=>dots.find(dot=>dot.getAttribute('aria-controls')===s.id)
 const target=()=>document.getElementById(location.hash.slice(1))?.closest('.showcase .slide')
 if(featured){
  slides.unshift(slides.splice(slides.indexOf(featured),1)[0])
  stage.prepend(featured)
  dots[0].before(dotFor(featured))
 }
 // Out-of-season offers remain addressable for photo review but never autoplay.
 const sequence=slides.filter(s=>!s.dataset.featureMonth||s===featured)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let paused=reduced.matches||!!target(),initial=true,timer,over=false
 function schedule(){
  clearTimeout(timer)
  rotation.classList.toggle('paused',paused)
  rotation.setAttribute('aria-label',(paused?'Play':'Pause')+' banner rotation')
  stage.setAttribute('aria-live',paused?'polite':'off')
  if(paused||over||document.hidden)return
  timer=setTimeout(()=>{initial=false;step(1);schedule()},initial?10000:6000)
 }
 function pause(value=true){
  paused=value
  schedule()
 }
 function select(entry){
  change(slides.indexOf(entry)-slide)
  slides.forEach((s,n)=>{
   s.toggleAttribute('data-inactive',!sequence.includes(s)&&s!==entry)
   dotFor(s).hidden=s.hasAttribute('data-inactive')
   dotFor(s).dataset.dot=String(n)
  })
 }
 function step(direction){
  const index=sequence.indexOf(slides[slide])
  const next=index<0?(direction>0?0:sequence.length-1):(index+direction+sequence.length)%sequence.length
  select(sequence[next])
 }
 function manual(direction){initial=false;pause();step(direction)}
 for(const s of slides)dotFor(s).onclick=()=>{initial=false;pause();select(s)}
 rotation.onclick=()=>pause(!paused)
 $('.showcase [data-previous]').onclick=()=>manual(-1)
 $('.showcase [data-next]').onclick=()=>manual(1)
 region.onkeydown=e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return
  e.preventDefault()
  const moveFocus=stage.contains(e.target)||e.target.hasAttribute('data-dot')
  manual(e.key==='ArrowLeft'?-1:1)
  if(moveFocus)dotFor(slides[slide]).focus({preventScroll:true})
 }
 let start
 region.ontouchstart=e=>start=e.touches[0]
 region.ontouchend=e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
  if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy))manual(dx<0?1:-1)
  start=null
 }
 region.addEventListener('focusin',e=>{if(e.target!==rotation)pause()})
 stage.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){over=true;schedule()}})
 stage.addEventListener('pointerleave',()=>{over=false;schedule()})
 document.addEventListener('visibilitychange',schedule)
 reduced.addEventListener('change',()=>{if(reduced.matches)pause()})
 window.addEventListener('hashchange',()=>{
  const entry=target()
  if(!entry)return
  pause();select(entry)
  entry.scrollIntoView({block:'center',behavior:'instant'})
 })
 select(target()||sequence[0])
 schedule()
}
const key=new URLSearchParams(location.search).get('service')
if($('#choice')&&Object.hasOwn(catalog,key)){
 $('#choice').textContent=catalog[key][1]
 $('#instructions').textContent='You selected '+catalog[key][1]+'. In the Amor calendar, select the matching service or provider, then choose a time. For a first visit, select a consultation. Your appointment is confirmed only after checkout.'
}
all('[data-filter]').forEach(b=>b.onclick=()=>{
 all('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
 all('main .card').forEach(a=>a.closest('.boxed').hidden=b.dataset.filter!=='all'&&!b.dataset.filter.split(' ').some(k=>a.getAttribute('href')===catalog[k][0]))
})

const fbButton=$('[data-feed=fb]')
if(fbButton){const a=fbButton.nextElementSibling;a.className='btn';a.textContent='View Facebook timeline ';fbButton.remove()}
all('[data-feed]').forEach(button=>button.onclick=()=>{
 const frame=document.createElement('iframe')
 const insta=button.dataset.feed==='ig'
 frame.title=insta?'Amor Med Spa Instagram':'Amor Med Spa Facebook'
 frame.src=insta?'https://www.instagram.com/amormedspa/embed/':'https://www.facebook.com/plugins/page.php?href='+encodeURIComponent('https://www.facebook.com/profile.php?id=100078131312127')+'&tabs=timeline&width=450&height=480&adapt_container_width=true'
 frame.referrerPolicy='strict-origin-when-cross-origin'
 button.closest('section').querySelector('img').replaceWith(frame)
 button.remove()
})
if($('#journal')){
 const rail=$('#journal'),items=all('#journal article'),out=$('.turn output')
 let current=0
 function jump(n){
  current=(n+items.length)%items.length
  rail.scrollTo({left:items[current].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  out.value=(current+1)+' / '+items.length
 }
 $('.turn button:first-child').onclick=()=>jump(current-1)
 $('.turn button:last-child').onclick=()=>jump(current+1)
 rail.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();jump(current+(e.key==='ArrowRight'?1:-1))}}
 rail.addEventListener('scrollend',()=>{current=Math.round(rail.scrollLeft/items[1].offsetLeft);out.value=(current+1)+' / '+items.length})
}
const requestedMenu=new URLSearchParams(location.search).get('menu')
const targetMenu=all('[data-panel]').find(b=>b.dataset.panel===requestedMenu)
if(targetMenu){
 if(matchMedia('(max-width:1000px)').matches)toggle.click()
 openMenu(targetMenu,false)
}

const weather=$('#weather')
async function localWeather(){
 if(!weather)return
 try{
 const r=await fetch('https://api.weather.gov/stations/KSGU/observations/latest',{referrerPolicy:'no-referrer',credentials:'omit',signal:AbortSignal.timeout(7000)})
 if(!r.ok)return
 const obs=(await r.json()).properties
 const temp=obs.temperature.value
 if(!Number.isFinite(temp)||Date.now()-Date.parse(obs.timestamp)>3*3600000)return
 weather.querySelector('[data-observation]').textContent=Math.round(temp*1.8+32)+'°F'+(obs.textDescription?' · '+obs.textDescription:'')
 weather.setAttribute('aria-label',weather.textContent.trim()+' · Search current weather in St. George, Utah in Google AI Mode')
 weather.title='St. George, UT · National Weather Service · '+new Date(obs.timestamp).toLocaleTimeString('en-US',{timeZone:'America/Denver'})
 }catch{}
}
localWeather()
setInterval(()=>{if(!document.hidden)localWeather()},900000)
$('[data-search-footer]')?.addEventListener('click',()=>$('#search').click())

const tabs=all('.choose a'),panels=all('.choices')
if(tabs.length){
 const group=$('.choose')
 group.setAttribute('role','tablist')
 function selectTab(idx,focus=false){
  tabs.forEach((a,j)=>{
   a.setAttribute('aria-selected',String(j===idx))
   a.tabIndex=j===idx?0:-1
   panels[j].hidden=j!==idx
  })
  if(focus)tabs[idx].focus({preventScroll:true})
 }
 tabs.forEach((a,i)=>{
  a.setAttribute('role','tab')
  a.setAttribute('aria-controls',panels[i].id)
  panels[i].setAttribute('role','tabpanel')
  a.onclick=e=>{e.preventDefault();selectTab(i);history.replaceState(null,'',a.href)}
  a.onkeydown=e=>{
   const next={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key]
   if(next!==undefined){e.preventDefault();selectTab(next,true);history.replaceState(null,'',tabs[next].href)}
  }
 })
 function fromHash(){
  const target=document.getElementById(location.hash.slice(1))
  const index=panels.indexOf(target?.closest('.choices'))
  selectTab(Math.max(index,0))
  if(index>=0)requestAnimationFrame(()=>$('.explorer').scrollIntoView())
 }
 fromHash()
 window.addEventListener('hashchange',fromHash)
}

;(()=>{
 const people=all('.profile'), dots=all('[data-person]'), control=$('#rotate'), box=$('.roster')
 let index=0, paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 function show(n){
  index=n
  people.forEach((a,j)=>{a.hidden=n!==j;dots[j].setAttribute('aria-pressed',String(j===n))})
 }
 function pause(value){
  paused=value
  control.setAttribute('aria-label',(value?'Play':'Pause')+' provider rotation')
  control.classList.toggle('paused',value)
 }
 pause(paused)
 dots.forEach((b,n)=>b.onclick=()=>{show(n);pause(true)})
 control.onclick=()=>pause(!paused)
 setInterval(()=>{if(!paused&&!document.hidden&&box.offsetWidth&&!box.matches(':hover')&&!people[index].matches(':focus'))show((index+1)%people.length)},6500)
})()

;(()=>{
 const logo=document.querySelector('.brand-slot .brand'),mast=$('.mast'),bar=$('.bar'),slot=$('.brand-slot')
 const scrollLogo=()=>{
  const sticky=mast.getBoundingClientRect().bottom<=0||matchMedia('(max-width:1000px)').matches
  document.body.classList.toggle('compact',sticky)
  if(logo.parentNode!==(sticky?bar:slot)){if(sticky)bar.prepend(logo);else slot.append(logo)}
  resizePanel()
 }
 scrollLogo()
 addEventListener('scroll',scrollLogo,{passive:true});addEventListener('resize',scrollLogo);addEventListener('pageshow',scrollLogo)
})()

;(()=>{
 const d=$('#member')
 if(d){
 all('a[href="account/"]:not([data-help]),[data-sign-in]').forEach(a=>a.onclick=e=>{e.preventDefault();close();d.showModal()})
 d.querySelector('[data-dismiss]').onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d)d.close()}
 d.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{
 d.querySelectorAll('[data-choice]').forEach(c=>c.setAttribute('aria-pressed',String(b===c)))
 d.querySelector('[role=status]').textContent=b.dataset.choice+' is a preview option. Use the sign-in methods available in the secure portal below.'
 })
 }
})()

;(() => {
  const block = document.querySelector('.stg-calendar')
  const booking = document.querySelector('[data-stg-book]')
  if (!block && !booking) return
  const time = new Intl.DateTimeFormat('en-CA', {
    timeZone:'America/Denver', year:'numeric', month:'2-digit', day:'2-digit',
    hour:'2-digit', minute:'2-digit', hourCycle:'h23'
  })
  const controls = block?.querySelector('.stg-filters')
  const preview = block?.dataset.preview === '1'
  let kind = 'all'
  function refresh() {
    const {year,month,day,hour,minute} = Object.fromEntries(time.formatToParts().map(p => [p.type,p.value]))
    const now = year+'-'+month+'-'+day+'T'+hour+':'+minute
    if (now >= '2026-12-31T00:00') {
      const seasonal = document.querySelector('[data-stg-december]')
      if (seasonal) seasonal.hidden = true
      if (booking) {
        booking.textContent = 'Explore year-round facials'
        booking.href = 'med-spa-services/skincare-aesthetic-treatments/'
      }
    }
    if(!block) return
    let count = 0
    for (const event of block.querySelectorAll('.civic-event')) {
      const eligible = !event.dataset.until || event.dataset.until > now
      const matches = kind === 'all' || event.dataset.tags.split(' ').includes(kind)
      event.hidden = !eligible || !matches || (preview && count >= 3)
      if (!event.hidden) count++
    }
    if (controls) {
      controls.hidden = false
      const label = count ? count+' '+(count===1?'activity':'activities') : 'No current matches. Try the city calendar below.'
      const status = controls.querySelector('[role=status]')
      if (status.textContent !== label) status.textContent = label
      for (const btn of controls.querySelectorAll('button')) btn.setAttribute('aria-pressed',String(btn.dataset.stgKind===kind))
    }
  }
  controls?.addEventListener('click',e => {
    const btn = e.target.closest('[data-stg-kind]')
    if (btn) { kind = btn.dataset.stgKind; refresh() }
  })
  refresh()
  document.addEventListener('visibilitychange',() => { if(!document.hidden)refresh() })
  setInterval(() => { if(!document.hidden)refresh() },60000)
})()

;(()=>{
  const input=document.querySelector('#amor-amount')
  if(input){
    const area=input.closest('.member-tool'),output=area.querySelector('.member-prices')
    const usd=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'})
    function renderPrices(){
      output.replaceChildren()
      if(!input.value||!input.validity.valid){
        output.textContent='Enter a price from $0 to $100,000 with up to two decimal places.'
        return
      }
      const cents=Math.round(100*input.valueAsNumber)
      for(const [title,discount] of [['Essentials',10],['Glow',15],['VIP',20]]){
        const line=document.createElement('p'),cost=document.createElement('strong')
        const saved=Math.round(cents*discount/100)
        cost.textContent=usd.format((cents-saved)/100)
        line.append(title+' · '+discount+'% off ',cost)
        output.append(line)
      }
    }
    input.addEventListener('input',renderPrices)
    area.hidden=false
    renderPrices()
  }
  const now=new Date()
  const local=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Denver',year:'numeric',month:'2-digit',day:'2-digit'}).format(now)
  document.querySelectorAll('[data-amor-end]').forEach(card=>{
    if(local<card.dataset.amorEnd)return
    const tag=card.querySelector('.story small')
    if(tag)tag.textContent='Offer ended · '+tag.textContent
    const description=card.querySelector('.story p')
    if(description)description.textContent='This holiday offer ended on December 31, 2026. Check the Amor rewards app for currently available offers.'
    const answer=card.querySelector('.boxqa')
    if(answer)answer.hidden=true
  })
})()

;(() => {
  for (const panel of document.querySelectorAll('.voices#patient-library')) {
    const filters = panel.querySelector('.voice-filters')
    if (!filters) continue
    const cards = Array.from(panel.querySelectorAll('.voice-tile'))
    const choices = Array.from(filters.querySelectorAll('[data-voice-filter]'))
    const status = filters.querySelector('.voice-count')
    function select(topic) {
      let count = 0
      for (const card of cards) {
        const show = topic === 'All' || card.dataset.voiceTopics.split('|').includes(topic)
        if (show) count++
        card.hidden = !show
      }
      choices.forEach(chip => chip.setAttribute('aria-pressed', String(chip.dataset.voiceFilter === topic)))
      status.textContent = count + ' of ' + cards.length
    }
    choices.forEach(chip => chip.addEventListener('click', () => select(chip.dataset.voiceFilter)))
    panel.querySelectorAll('[data-voice-reset]').forEach(link => link.addEventListener('click', () => select('All')))
    function reveal() {
      const target = cards.find(c => '#' + c.id === location.hash)
      if (target && target.hidden) {
        select('All')
        target.scrollIntoView({block:'start'})
      }
    }
    window.addEventListener('hashchange', reveal)
    filters.hidden = false
    reveal()
  }
})()

// A direct link from the photo list reveals the exact placement, including a hidden item.
if(location.hash.startsWith('#shot-')){
 const shot=document.getElementById(location.hash.slice(1))
 if(shot){
  for(let el=shot.parentElement;el;el=el.parentElement){
   if(el.tagName==='DETAILS')el.open=true
   if(el.matches('.slide'))change(slides.indexOf(el)-slide)
   if(el.matches('.voice-tile,.treatment,.boxed'))el.hidden=false
  }
  requestAnimationFrame(()=>shot.scrollIntoView({behavior:'instant',block:'center',inline:'center'}))
 }
}
// Cover the frame only when the source has enough pixels for that size.
;(()=>{
 const photos=all('main img, .mega img')
 const fit=image=>{
  if(!image.naturalWidth||!image.clientWidth)return
  const w=image.clientWidth,h=image.clientHeight
  const limited=w>image.naturalWidth||h>image.naturalHeight
  image.classList.toggle('native-size',limited)
 }
 const watch='ResizeObserver' in window?new ResizeObserver(entries=>entries.forEach(entry=>fit(entry.target))):null
 for(const image of photos){
  image.addEventListener('load',()=>fit(image))
  watch?.observe(image)
  fit(image)
 }
 if(!watch)addEventListener('resize',()=>photos.forEach(fit))
})()

// Keep the top bar and reception schedule on the same St. George clock.
;(()=>{
 const localClock=new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
 const holidays=['2026-12-24','2026-12-25','2026-12-31','2027-01-01']
 const updateReception=()=>{
  const {year,month,day,hour,minute}=Object.fromEntries(localClock.formatToParts(new Date()).map(x=>[x.type,x.value]))
  const at=offset=>{
   const date=new Date(Date.UTC(+year,+month-1,+day+offset))
   const d=date.getUTCDay(),key=date.toISOString().slice(0,10)
   return {d,key,name:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d],open:d>=1&&d<=5&&!holidays.includes(key)}
  }
  const today=at(0),time=hour*60+Number(minute),isOpen=today.open&&time>=600&&time<1020
  let n=0
  while(!at(n).open || (!n && time>=1020))n++
  const next=n===0?'today':n===1?'tomorrow':at(n).name
  const status=isOpen?'Open until 5 pm':'Closed · Opens '+next+' at 10 am'
  const top=$('.now-hours')
  if(top){top.textContent=status;top.parentElement.title='St. George reception hours in Mountain Time'}
  const dateLabel=$('.today-label')
  if(!dateLabel)return
  dateLabel.textContent=today.name+' in St. George'
  $('.open-now').textContent=status
  all('[data-ams-day]').forEach(row=>{
   const dow=Number(row.dataset.amsDay)
   row.classList.toggle('ft-current',dow===today.d)
   const thisWeek=at((dow+6)%7-(today.d+6)%7)
   row.lastElementChild.textContent=holidays.includes(thisWeek.key)?'Holiday · Closed':thisWeek.open?'10 am – 5 pm':'Closed'
  })
  const notice=$('.ft-exceptions')
  notice.hidden=today.key>holidays.at(-1)
 }
 updateReception()
 setInterval(updateReception,60000)
})()

// Only media review URLs need the placement highlighter.
if(new URLSearchParams(location.search).has('media')){
  const script=document.createElement('script')
  script.src='media-targets.js?v=2101'
  document.head.append(script)
}

// Offer descriptions stay accessible for review while expired offers leave rotation.
document.querySelectorAll('[data-season]').forEach(row=>{
 const current=document.querySelector('.showcase')?.dataset.month
 if(current && current!==row.dataset.season && !new URLSearchParams(location.search).has('media')){
   row.querySelector('h2').textContent='Current Offers at Amor'
   row.querySelector('small').textContent='Specials & Memberships'
   row.querySelector('p').textContent='Check dates and terms with our St. George team before making a purchase.'
   row.querySelectorAll('p')[1].hidden=true
   const a=row.querySelector('.actions a')
   a.textContent='Check Current Specials';a.setAttribute('href','special-offers/')
 }
})
