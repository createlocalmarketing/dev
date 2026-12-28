const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const nav=$('nav'),shade=$('#shade'),toggle=$('#toggle'),dialog=$('dialog')
$('header').insertAdjacentHTML('beforeend',"<section aria-label=\"Med Spa\" class=\"mega\" hidden=\"\" id=\"menu-services\"><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\">\n<section class=\"group\" id=\"section-menu-services-1\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z\"></path></svg><div><h3>Laser Hair Removal &amp; Tattoo Removal</h3><p class=\"group-intro\">Compare treatment areas, package pricing and options for fading body ink or old brow pigment.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"med-spa-services/laser-hair-removal/\"><figure><img alt=\"An Amor provider using a laser hair removal handpiece on the lower leg\" decoding=\"async\" id=\"shot-AM-007\" loading=\"lazy\" src=\"media/laser-hair-removal-leg-amor-st-george.webp\"/></figure><section><small>Hair reduction</small><strong>Laser Hair Removal</strong><p>Compare areas, technology and monthly plans.</p></section><span class=\"card-action\">Laser Hair Removal Plans</span></a>\n\n<a class=\"tile\" href=\"med-spa-services/tattoo-removal/\"><figure><img alt=\"Ink Lovers laser handpiece tracing a script tattoo during removal\" decoding=\"async\" id=\"shot-AM-008\" loading=\"lazy\" src=\"media/ink-lovers-pico-laser-script-tattoo-removal.webp\"/></figure><section><small>Pico consultations</small><strong>Laser Tattoo Removal</strong><p>Discuss old brow pigment, a cover-up or body ink.</p></section><span class=\"card-action\">Explore Tattoo Removal</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"med-spa-services/#topic-hair\">Compare Hair &amp; Tattoo Removal</a></div></section>\n<section class=\"group\" id=\"section-menu-services-2\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M5 9a7 7 0 0 1 14 0v3c0 5-4 10-7 10s-7-5-7-10ZM8 10h2m4 0h2m-6 6q2 1.5 4 0M6 8q6 0 7-5 1 4 6 5\"></path></svg><div><h3>Microneedling &amp; Facials in St. George</h3><p class=\"group-intro\">Explore SkinPen® for texture, a customized facial, exfoliation or deep cleansing.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/microneedling/\"><figure><img alt=\"SkinPen Precision Elite microneedling handpiece shown by Crown Aesthetics\" decoding=\"async\" loading=\"lazy\" src=\"media/skinpen-precision-elite-handpiece.webp\"/></figure><section><small>SkinPen®</small><strong>SkinPen<sup>®</sup> Microneedling</strong><p>Discuss acne scars, texture and time for healing.</p></section><span class=\"card-action\">SkinPen® Pricing &amp; Visits</span></a>\n\n<a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/amor-facial/\"><figure><img alt=\"An aesthetician massaging the temple and cheek during a facial at Amor\" decoding=\"async\" id=\"shot-AM-009\" loading=\"lazy\" src=\"media/amor-facial-temple-massage.webp\"/></figure><section><small>Signature facial</small><strong>The Amor Facial</strong><p>Double cleanse, massage and a mask chosen for your skin.</p></section><span class=\"card-action\">Explore the Amor Facial</span></a>\n\n<a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/hydrafacial/\"><figure><img alt=\"HydraFacial handpiece applying a peel across the cheek\" decoding=\"async\" loading=\"lazy\" src=\"media/hydrafacial-peel-handpiece.webp\"/></figure><section><small>30 • 45 • 60 minutes</small><strong>HydraFacial<sup>®</sup></strong><p>Compare Signature, Deluxe and Platinum visits.</p></section><span class=\"card-action\">Compare HydraFacial® Options</span></a>\n\n<a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/chemical-peels/\"><figure><img alt=\"Peel application on the forehead at Amor\" decoding=\"async\" loading=\"lazy\" src=\"media/facial-mask-st-george.webp\"/></figure><section><small>Chemical exfoliation</small><strong>Chemical Peels</strong><p>Compare formulas, peeling time and cost.</p></section><span class=\"card-action\">Compare Chemical Peels</span></a>\n\n<a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/dermaplaning/\"><figure><i aria-label=\"Photo needed for Dermaplaning · AM-014\" class=\"shot-gap photo-gap\" data-shot=\"AM-014\" id=\"shot-AM-014\" role=\"img\">Dermaplaning</i></figure><section><small>Surface exfoliation</small><strong>Dermaplaning</strong><p>Ask about fine facial hair and a smoother makeup base.</p></section><span class=\"card-action\">Explore Dermaplaning</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"med-spa-services/skincare-aesthetic-treatments/\">Compare Facial Treatments</a></div></section>\n<section class=\"group\" id=\"section-menu-services-3\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M8 3C7 8 3 9 3 14a5 5 0 0 0 10 0C13 9 9 8 8 3ZM16 18h6m-3-3v6m-3-16 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z\"></path></svg><div><h3>BBL® Photofacials &amp; MOXI™ Laser</h3><p class=\"group-intro\">See how light and laser visits differ in the concerns they address and the time to plan afterward.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"med-spa-services/laser-light-treatments/bbl/\"><figure><img alt=\"Light treatment on the forehead with eye protection\" loading=\"lazy\" src=\"media/forehead-light-treatment-st-george.webp\"/></figure><section><small>Color &amp; redness</small><strong>BBL<sup>®</sup> Photofacial</strong><p>Ask about visible redness and brown spots after sun exposure.</p></section><span class=\"card-action\">Explore BBL® Photofacials</span></a>\n\n<a class=\"tile\" href=\"med-spa-services/laser-light-treatments/moxi/\"><figure><img alt=\"MOXI™ handpiece beside a protective eye shield during a cheek treatment at Amor\" decoding=\"async\" id=\"shot-AM-006\" loading=\"lazy\" src=\"media/amor-moxi-laser-handpiece-cheek-shield.webp\"/></figure><section><small>Uneven texture</small><strong>MOXI<sup>™</sup> Laser</strong><p>Explore fractional laser treatment and recovery time.</p></section><span class=\"card-action\">MOXI™ Laser &amp; Recovery</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"med-spa-services/laser-light-treatments/\">Explore Laser Skin Treatments</a></div></section>\n<section class=\"group\" id=\"section-menu-services-4\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4Q16 3 12 6Zm0 0v15M5 9l4 1m6 0 4-1\"></path></svg><div><h3>Med Spa Treatment Guides</h3><p class=\"group-intro\">See what to bring, how to prepare and which questions to ask at your first appointment.</p></div></div><div class=\"tiles\">\n<a class=\"tile\" href=\"med-spa-services/laser-hair-removal/#patient-guide\"><figure><i aria-label=\"Photo needed for An Amor provider mapping a laser hair removal area · AM-8102\" class=\"shot-gap photo-gap\" data-shot=\"AM-8102\" id=\"shot-AM-8102\" role=\"img\">An Amor provider mapping a laser hair removal area</i></figure><section><small>Face &amp; body</small><strong>Laser Hair Removal Guide</strong><p>Compare treatment areas and prepare questions about coverage and cost.</p></section><span class=\"card-action\">Plan Hair Removal</span></a>\n<a class=\"tile\" href=\"med-spa-services/tattoo-removal/#patient-guide\"><figure><i aria-label=\"Photo needed for Provider reviewing a tattoo sketch for a cover-up consultation · AM-8103\" class=\"shot-gap photo-gap\" data-shot=\"AM-8103\" id=\"shot-AM-8103\" role=\"img\">Provider reviewing a tattoo sketch for a cover-up consultation</i></figure><section><small>Body ink &amp; brows</small><strong>Tattoo Removal Guide</strong><p>Plan what to bring for a tattoo review or a future cover-up.</p></section><span class=\"card-action\">Plan Tattoo Removal</span></a>\n<a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/#patient-guide\"><figure><i aria-label=\"Photo needed for Aesthetician selecting a mask for an Amor facial consultation · AM-8104\" class=\"shot-gap photo-gap\" data-shot=\"AM-8104\" id=\"shot-AM-8104\" role=\"img\">Aesthetician selecting a mask for an Amor facial consultation</i></figure><section><small>Facials, peels &amp; SkinPen®</small><strong>Facial Treatment Guide</strong><p>Match your visit to your skin concerns and time available.</p></section><span class=\"card-action\">Read the Facial Guide</span></a>\n<a class=\"tile\" href=\"med-spa-services/laser-light-treatments/#patient-guide\"><figure><i aria-label=\"Photo needed for Amor provider presenting BBL and MOXI handpieces at a consultation · AM-8105\" class=\"shot-gap photo-gap\" data-shot=\"AM-8105\" id=\"shot-AM-8105\" role=\"img\">Amor provider presenting BBL and MOXI handpieces at a consultation</i></figure><section><small>Color &amp; texture</small><strong>BBL® &amp; MOXI™ Guide</strong><p>Learn what to ask about redness, sun spots and skin texture.</p></section><span class=\"card-action\">Read the Laser Guide</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"med-spa-services/#treatment-guides\">Browse All Treatment Guides</a></div></section>\n<section class=\"group\" id=\"section-menu-services-5\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M3 4h7v16H3zM14 4h7v16h-7zM5.5 8h2m9 0h2M5.5 12h2m9 0h2\"></path></svg><div><h3>Laser &amp; Facial Comparisons</h3><p class=\"group-intro\">Compare the experiences side by side and see what to look for when reading treatment reviews.</p></div></div><div class=\"tiles\">\n<a class=\"tile\" href=\"health-and-beauty-news/bbl-vs-moxi/\"><figure><img alt=\"The BBL® handpiece in position for a photofacial at Amor Med Spa\" decoding=\"async\" id=\"shot-AM-015\" loading=\"lazy\" src=\"media/amor-bbl-device-cheek-st-george.webp\"/></figure><section><small>Laser guide</small><strong>BBL<sup>®</sup> vs. MOXI<sup>™</sup></strong><p>Compare the two devices by concern and recovery.</p></section><span class=\"card-action\">Compare BBL® &amp; MOXI™</span></a>\n<a class=\"tile\" href=\"health-and-beauty-news/hydrafacial-vs-amor-facial/\"><figure><img alt=\"A blue HydraFacial® treatment tip moving along the cheek at Amor\" decoding=\"async\" id=\"shot-AM-016\" loading=\"lazy\" src=\"media/amor-hydrafacial-tip-cheek-treatment.webp\"/></figure><section><small>Facial guide</small><strong>HydraFacial<sup>®</sup> vs. Amor Facial</strong><p>Choose massage or device-assisted cleansing.</p></section><span class=\"card-action\">Compare Both Facials</span></a>\n<a class=\"tile\" href=\"med-spa-services/#results-reviews\"><figure><i aria-label=\"Photo needed for A provider and a client comparing consented results at a follow-up · AM-8106\" class=\"shot-gap photo-gap\" data-shot=\"AM-8106\" id=\"shot-AM-8106\" role=\"img\">A provider and a client comparing consented results at a follow-up</i></figure><section><small>Reading reviews</small><strong>Med Spa Results</strong><p>Check how many visits a result took and which services were involved.</p></section><span class=\"card-action\">Compare Med Spa Results</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"book/\">Book a Free Treatment Consultation</a></div></section></div></div>\n<div class=\"row wrap rail\"><button aria-label=\"Back to main menu\" data-back=\"\" type=\"button\"><svg aria-hidden=\"true\" class=\"lineicon\" viewbox=\"0 0 24 24\"><path d=\"m15 5-7 7 7 7\"></path></svg>Menu</button><span>16 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section>\n<section aria-label=\"Injectables\" class=\"mega\" hidden=\"\" id=\"menu-injectables\"><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\">\n<section class=\"group inj-families\" id=\"section-menu-injectables-1\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M3 4h7v16H3zM14 4h7v16h-7zM5.5 8h2m9 0h2M5.5 12h2m9 0h2\"></path></svg><div><h3>BOTOX®, Fillers &amp; Biostimulators</h3><p class=\"group-intro\">Compare wrinkle relaxers, lip and facial fillers, and treatments that stimulate collagen.</p></div></div><div class=\"tiles inj-grid\">\n\n<a class=\"tile\" href=\"injectables/neurotoxins/\"><figure><img alt=\"A woman indicating lines between her brows during an injection consultation\" decoding=\"async\" loading=\"lazy\" src=\"media/botox-consultation-amor.webp\"/></figure><section><small>Expression Lines</small><strong>BOTOX® &amp; Neurotoxins</strong><p>Compare four wrinkle relaxers by treatment area and cost per visit.</p></section><span class=\"card-action\">Compare Wrinkle Relaxers</span></a>\n\n<a class=\"tile\" href=\"injectables/dermal-fillers/\"><figure><img alt=\"Close view of a gloved hand gently blotting the lips\" decoding=\"async\" loading=\"lazy\" src=\"media/lip-care-amor.webp\"/></figure><section><small>Shape &amp; Volume</small><strong>Lip &amp; Dermal Fillers</strong><p>Start with the feature you want to define, from lips to the jawline.</p></section><span class=\"card-action\">Compare Dermal Fillers</span></a>\n\n<a class=\"tile\" href=\"injectables/biostimulators/\"><figure><img alt=\"An injector in black gloves holding a syringe beside a treatment chair at Amor Med Spa\" decoding=\"async\" loading=\"lazy\" src=\"media/amor-injector-in-treatment-room.webp\"/></figure><section><small>Collagen Support</small><strong>Sculptra® &amp; RADIESSE®</strong><p>Compare Sculptra® and RADIESSE® visit schedules.</p></section><span class=\"card-action\">Compare Biostimulators</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"injectables/\">Compare Injectable Treatments</a></div></section>\n<section class=\"group\" id=\"section-menu-injectables-2\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M7 2h10v4H7zM9 6v3l-3 3v10h12V12l-3-3V6M6 14h12M6 19h12\"></path></svg><div><h3>BOTOX® &amp; Other Wrinkle Relaxers</h3><p class=\"group-intro\">Review each brand, its treatment areas and the questions to ask your injector.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"injectables/neurotoxins/botox/\"><figure><i aria-label=\"Photo needed for Botox Cosmetic vial and carton at Amor · AM-874\" class=\"shot-gap photo-gap\" data-shot=\"AM-874\" id=\"shot-AM-874\" role=\"img\">Botox Cosmetic vial and carton at Amor</i></figure><section><small>Expression Lines</small><strong>BOTOX<sup>®</sup> Cosmetic</strong><p>See what to ask about brow movement and crow’s feet.</p></section><span class=\"card-action\">Explore BOTOX® Cosmetic</span></a>\n\n<a class=\"tile\" href=\"injectables/neurotoxins/dysport/\"><figure><i aria-label=\"Photo needed for Dysport carton and vial in the injection room · AM-876\" class=\"shot-gap photo-gap\" data-shot=\"AM-876\" id=\"shot-AM-876\" role=\"img\">Dysport carton and vial in the injection room</i></figure><section><small>Frown Line Options</small><strong>Dysport<sup>®</sup></strong><p>Compare visit costs and learn what to bring to a consultation.</p></section><span class=\"card-action\">Read the Dysport® FAQs</span></a>\n\n<a class=\"tile\" href=\"injectables/neurotoxins/xeomin/\"><figure><i aria-label=\"Photo needed for Xeomin vial with the label facing the camera · AM-877\" class=\"shot-gap photo-gap\" data-shot=\"AM-877\" id=\"shot-AM-877\" role=\"img\">Xeomin vial with the label facing the camera</i></figure><section><small>Upper Face</small><strong>XEOMIN<sup>®</sup></strong><p>Review options for forehead lines, frown lines and crow’s feet.</p></section><span class=\"card-action\">Explore XEOMIN®</span></a>\n\n<a class=\"tile\" href=\"injectables/neurotoxins/daxxify/\"><figure><i aria-label=\"Photo needed for Daxxify vial beside its labeled carton · AM-875\" class=\"shot-gap photo-gap\" data-shot=\"AM-875\" id=\"shot-AM-875\" role=\"img\">Daxxify vial beside its labeled carton</i></figure><section><small>Visit Timing</small><strong>DAXXIFY<sup>®</sup></strong><p>Compare how long results may last and when to follow up.</p></section><span class=\"card-action\">Review DAXXIFY® Timing</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"injectables/neurotoxins/\">Compare Neurotoxins</a></div></section>\n<section class=\"group\" id=\"section-menu-injectables-3\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M2 12q6-8 10-5 4-3 10 5-5 7-10 7T2 12ZM2 12q5 1 10 0 5 1 10 0\"></path></svg><div><h3>Lip Filler &amp; Facial Contouring</h3><p class=\"group-intro\">Explore lip shape first, then compare cheek, chin and jawline options.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"injectables/dermal-fillers/lip-filler/\"><figure><i aria-label=\"Photo needed for Dermal fillers • lip shape consultation · AM-002\" class=\"shot-gap photo-gap\" data-shot=\"AM-002\" id=\"shot-AM-002\" role=\"img\">Dermal fillers • lip shape consultation</i></figure><section><small>Lip Shape</small><strong>Lip Filler</strong><p>Talk through lip definition, fullness and your first visit.</p></section><span class=\"card-action\">Explore Lip Filler</span></a>\n\n<a class=\"tile\" href=\"injectables/dermal-fillers/cheek-filler/\"><figure><i aria-label=\"Photo needed for Three-quarter view showing the natural cheek contour · AM-889\" class=\"shot-gap photo-gap\" data-shot=\"AM-889\" id=\"shot-AM-889\" role=\"img\">Three-quarter view showing the natural cheek contour</i></figure><section><small>Midface Volume</small><strong>Cheek Filler</strong><p>Compare cheek contour goals and the cost of each option.</p></section><span class=\"card-action\">Explore Cheek Filler</span></a>\n\n<a class=\"tile\" href=\"injectables/dermal-fillers/chin-filler/\"><figure><i aria-label=\"Photo needed for Side profile showing chin projection · AM-890\" class=\"shot-gap photo-gap\" data-shot=\"AM-890\" id=\"shot-AM-890\" role=\"img\">Side profile showing chin projection</i></figure><section><small>Profile &amp; Projection</small><strong>Chin Filler</strong><p>Explore chin projection and questions to ask about your profile.</p></section><span class=\"card-action\">Review Chin Filler Options</span></a>\n\n<a class=\"tile\" href=\"injectables/dermal-fillers/jawline-filler/\"><figure><i aria-label=\"Photo needed for Three-quarter profile showing jaw angle and chin · AM-892\" class=\"shot-gap photo-gap\" data-shot=\"AM-892\" id=\"shot-AM-892\" role=\"img\">Three-quarter profile showing jaw angle and chin</i></figure><section><small>Jaw Definition</small><strong>Jawline Filler</strong><p>Compare changes at the angle of the jaw and the chin.</p></section><span class=\"card-action\">Explore Jawline Filler</span></a>\n\n<a class=\"tile\" href=\"injectables/dermal-fillers/facial-balancing/\"><figure><i aria-label=\"Photo needed for Iris and a client reviewing facial proportions in a mirror · AM-891\" class=\"shot-gap photo-gap\" data-shot=\"AM-891\" id=\"shot-AM-891\" role=\"img\">Iris and a client reviewing facial proportions in a mirror</i></figure><section><small>Your Priorities</small><strong>Facial Balancing</strong><p>Choose which feature to discuss first and price each step.</p></section><span class=\"card-action\">Plan Facial Balancing</span></a>\n\n<a class=\"tile\" href=\"injectables/dermal-fillers/under-eye-filler/\"><figure><i aria-label=\"Photo needed for Under-eye contours in soft, even lighting · AM-893\" class=\"shot-gap photo-gap\" data-shot=\"AM-893\" id=\"shot-AM-893\" role=\"img\">Under-eye contours in soft, even lighting</i></figure><section><small>Tear Troughs</small><strong>Under-Eye Filler</strong><p>Learn how hollows, puffiness and dark circles differ.</p></section><span class=\"card-action\">Review Under-Eye Options</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"injectables/dermal-fillers/\">Compare Dermal Filler Options</a></div></section>\n<section class=\"group\" id=\"section-menu-injectables-4\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4Q16 3 12 6Zm0 0v15M5 9l4 1m6 0 4-1\"></path></svg><div><h3>BOTOX® &amp; Injectable Guides</h3><p class=\"group-intro\">Compare expression lines and volume changes, then prepare questions for your appointment with Iris.</p></div></div><div class=\"tiles\">\n<a class=\"tile\" href=\"injectables/neurotoxins/botox/#care-options\"><figure><i aria-label=\"Photo needed for Iris pointing out forehead lines during an expression assessment · AM-8107\" class=\"shot-gap photo-gap\" data-shot=\"AM-8107\" id=\"shot-AM-8107\" role=\"img\">Iris pointing out forehead lines during an expression assessment</i></figure><section><small>Areas &amp; pricing</small><strong>BOTOX® Treatment Guide</strong><p>Compare forehead lines and crow’s feet, costs and aftercare.</p></section><span class=\"card-action\">Read the BOTOX® Guide</span></a>\n<a class=\"tile\" href=\"injectables/#patient-guide\"><figure><i aria-label=\"Photo needed for Iris explaining the injectable checklist at a consultation · AM-8108\" class=\"shot-gap photo-gap\" data-shot=\"AM-8108\" id=\"shot-AM-8108\" role=\"img\">Iris explaining the injectable checklist at a consultation</i></figure><section><small>Two-page PDF</small><strong>Injectables Guide</strong><p>Compare wrinkle relaxers and fillers. Save the first-visit checklist.</p></section><span class=\"card-action\">Read the Injectables Guide</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"med-spa-services/#treatment-guides\">Browse All Treatment Guides</a></div></section>\n<section class=\"group\" id=\"section-menu-injectables-5\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M2 8l10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5\"></path></svg><div><h3>Sculptra® &amp; RADIESSE®</h3><p class=\"group-intro\">Compare consultation questions, visits and pricing for each biostimulator.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"injectables/biostimulators/sculptra/\"><figure><i aria-label=\"Photo needed for Sculptra consultation with Iris · AM-004\" class=\"shot-gap photo-gap\" data-shot=\"AM-004\" id=\"shot-AM-004\" role=\"img\">Sculptra consultation with Iris</i></figure><section><small>Treatment Planning</small><strong>Sculptra<sup>®</sup></strong><p>Discuss visit timing, cost per vial and the full series.</p></section><span class=\"card-action\">Explore Sculptra®</span></a>\n\n<a class=\"tile\" href=\"injectables/biostimulators/radiesse/\"><figure><i aria-label=\"Photo needed for Labeled Radiesse and Radiesse (+) boxes · AM-882\" class=\"shot-gap photo-gap\" data-shot=\"AM-882\" id=\"shot-AM-882\" role=\"img\">Labeled Radiesse and Radiesse (+) boxes</i></figure><section><small>Folds &amp; Contour</small><strong>RADIESSE<sup>®</sup></strong><p>Ask which formula to discuss for facial folds or the jawline.</p></section><span class=\"card-action\">Compare RADIESSE® Options</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"injectables/biostimulators/\">Compare Biostimulators</a></div></section>\n<section class=\"group\" id=\"section-menu-injectables-6\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M3 7q4-5 9 0t9 0M3 13q4-5 9 0t9 0M3 19q4-5 9 0t9 0\"></path></svg><div><h3>BOTOX® Treatment Areas</h3><p class=\"group-intro\">Choose the area you want to discuss and see what requires an individual assessment.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"injectables/neurotoxins/forehead-lines/\"><figure><i aria-label=\"Photo needed for Forehead lines with eyebrows gently raised · AM-884\" class=\"shot-gap photo-gap\" data-shot=\"AM-884\" id=\"shot-AM-884\" role=\"img\">Forehead lines with eyebrows gently raised</i></figure><section><small>Brow Movement</small><strong>Forehead Lines</strong><p>How much movement would you like to keep above your brows?</p></section><span class=\"card-action\">Compare Forehead Options</span></a>\n\n<a class=\"tile\" href=\"injectables/neurotoxins/frown-lines/\"><figure><i aria-label=\"Photo needed for Close-up of the vertical lines between the brows · AM-885\" class=\"shot-gap photo-gap\" data-shot=\"AM-885\" id=\"shot-AM-885\" role=\"img\">Close-up of the vertical lines between the brows</i></figure><section><small>Between the Brows</small><strong>Frown Lines</strong><p>Compare four wrinkle relaxers for “11s” between the brows.</p></section><span class=\"card-action\">Compare Frown Line Options</span></a>\n\n<a class=\"tile\" href=\"injectables/neurotoxins/crows-feet/\"><figure><i aria-label=\"Photo needed for Close-up of smile lines at the outer eye corner · AM-883\" class=\"shot-gap photo-gap\" data-shot=\"AM-883\" id=\"shot-AM-883\" role=\"img\">Close-up of smile lines at the outer eye corner</i></figure><section><small>Outer Eye Corners</small><strong>Crow’s Feet</strong><p>See how smile lines differ from hollows under the eyes.</p></section><span class=\"card-action\">Compare Crow’s Feet Options</span></a>\n\n<a class=\"tile\" href=\"injectables/neurotoxins/lip-flip/\"><figure><i aria-label=\"Photo needed for Side view of the upper lip during a smile · AM-886\" class=\"shot-gap photo-gap\" data-shot=\"AM-886\" id=\"shot-AM-886\" role=\"img\">Side view of the upper lip during a smile</i></figure><section><small>Upper Lip</small><strong>Lip Flip</strong><p>Compare an off-label lip flip with adding volume using filler.</p></section><span class=\"card-action\">Compare Lip Flip &amp; Filler</span></a>\n\n<a class=\"tile\" href=\"injectables/neurotoxins/masseter-botox/\"><figure><i aria-label=\"Photo needed for Clinician indicating the jaw muscle during an assessment · AM-887\" class=\"shot-gap photo-gap\" data-shot=\"AM-887\" id=\"shot-AM-887\" role=\"img\">Clinician indicating the jaw muscle during an assessment</i></figure><section><small>Off-Label Use</small><strong>Masseter BOTOX<sup>®</sup></strong><p>Find questions to ask your injector about off-label use.</p></section><span class=\"card-action\">Read Masseter BOTOX® FAQs</span></a>\n\n<a class=\"tile\" href=\"injectables/neurotoxins/neck-bands/\"><figure><i aria-label=\"Photo needed for Vertical neck bands visible with gentle neck movement · AM-888\" class=\"shot-gap photo-gap\" data-shot=\"AM-888\" id=\"shot-AM-888\" role=\"img\">Vertical neck bands visible with gentle neck movement</i></figure><section><small>Neck Movement</small><strong>Neck Bands</strong><p>Learn how vertical bands differ from horizontal neck lines.</p></section><span class=\"card-action\">Explore Neck Band Care</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"injectables/neurotoxins/\">Explore Wrinkle Treatments</a></div></section>\n<section class=\"group\" id=\"section-menu-injectables-7\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M4 8h16v4H4zm1 4-2 3v6h18v-6l-2-3M7 17h10M10 4h4M12 2v4\"></path></svg><div><h3>JUVÉDERM® &amp; Dermal Filler Brands</h3><p class=\"group-intro\">Compare the products your injector may discuss for specific areas and goals.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"injectables/dermal-fillers/juvederm/\"><figure><i aria-label=\"Photo needed for Labeled Juvéderm formula cartons at Amor · AM-878\" class=\"shot-gap photo-gap\" data-shot=\"AM-878\" id=\"shot-AM-878\" role=\"img\">Labeled Juvéderm formula cartons at Amor</i></figure><section><small>Cheeks, Chin &amp; Jaw</small><strong>JUVÉDERM<sup>®</sup></strong><p>See why the choice of filler depends on the facial area.</p></section><span class=\"card-action\">Compare JUVÉDERM® Fillers</span></a>\n\n<a class=\"tile\" href=\"injectables/dermal-fillers/restylane/\"><figure><i aria-label=\"Photo needed for Restylane lip filler carton with product name visible · AM-880\" class=\"shot-gap photo-gap\" data-shot=\"AM-880\" id=\"shot-AM-880\" role=\"img\">Restylane lip filler carton with product name visible</i></figure><section><small>Lip Volume</small><strong>Restylane<sup>®</sup></strong><p>Ask about lip fullness and fine lines above the mouth.</p></section><span class=\"card-action\">Explore Restylane® Options</span></a>\n\n<a class=\"tile\" href=\"injectables/dermal-fillers/rha/\"><figure><i aria-label=\"Photo needed for RHA 2 and RHA 3 packaging side by side · AM-879\" class=\"shot-gap photo-gap\" data-shot=\"AM-879\" id=\"shot-AM-879\" role=\"img\">RHA 2 and RHA 3 packaging side by side</i></figure><section><small>Lips &amp; Smile Folds</small><strong>RHA<sup>®</sup> Collection</strong><p>Compare formulas for smile folds and lip fullness.</p></section><span class=\"card-action\">Compare RHA® Fillers</span></a>\n\n<a class=\"tile\" href=\"injectables/dermal-fillers/revanesse/\"><figure><i aria-label=\"Photo needed for Revanesse Lips+ and Versa cartons together · AM-881\" class=\"shot-gap photo-gap\" data-shot=\"AM-881\" id=\"shot-AM-881\" role=\"img\">Revanesse Lips+ and Versa cartons together</i></figure><section><small>Formula Choices</small><strong>Revanesse<sup>®</sup></strong><p>Compare lip filler options and ask about lidocaine.</p></section><span class=\"card-action\">Compare Revanesse® Fillers</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"injectables/dermal-fillers/\">Compare Filler Brands</a></div></section>\n<section class=\"group\" id=\"section-menu-injectables-8\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M3 5h18v14H3ZM3 10h18m-14 5h3\"></path></svg><div><h3>Injection Costs, Reviews &amp; Consultations</h3><p class=\"group-intro\">Check pricing, meet Iris Wright, RN, and plan your visit to Amor in St. George.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"payment-plans/#treatment-costs\"><figure><i aria-label=\"Photo needed for Sample written treatment estimate without patient details · AM-895\" class=\"shot-gap photo-gap\" data-shot=\"AM-895\" id=\"shot-AM-895\" role=\"img\">Sample written treatment estimate without patient details</i></figure><section><small>Written Estimate</small><strong>Treatment Costs</strong><p>See sample visit prices and what to ask before booking.</p></section><span class=\"card-action\">Review Treatment Costs</span></a>\n\n<a class=\"tile\" href=\"payment-plans/\"><figure><i aria-label=\"Photo needed for Reception team reviewing sample payment plans · AM-896\" class=\"shot-gap photo-gap\" data-shot=\"AM-896\" id=\"shot-AM-896\" role=\"img\">Reception team reviewing sample payment plans</i></figure><section><small>Monthly Payments</small><strong>Payment Plans</strong><p>Compare monthly payments with the full cost of care.</p></section><span class=\"card-action\">Compare Payment Plans</span></a>\n\n<a class=\"tile\" href=\"about/team/iris-wright/\"><figure><i aria-label=\"Photo needed for Iris Wright, RN, greeting a client in the consultation room · AM-894\" class=\"shot-gap photo-gap\" data-shot=\"AM-894\" id=\"shot-AM-894\" role=\"img\">Iris Wright, RN, greeting a client in the consultation room</i></figure><section><small>Nurse Injector</small><strong>Iris Wright, RN</strong><p>Meet your injector and see what a first visit covers.</p></section><span class=\"card-action\">Explore Iris’s Experience</span></a>\n\n<a class=\"tile\" href=\"injectables/#results-reviews\"><figure><i aria-label=\"Photo needed for Consenting client sharing an experience with Iris at Amor · AM-897\" class=\"shot-gap photo-gap\" data-shot=\"AM-897\" id=\"shot-AM-897\" role=\"img\">Consenting client sharing an experience with Iris at Amor</i></figure><section><small>Reading reviews</small><strong>Injectable Results</strong><p>Learn what to check when a photo shows more than one treatment.</p></section><span class=\"card-action\">Compare Injection Results</span></a>\n\n<a class=\"tile\" href=\"contact/\"><figure><i aria-label=\"Photo needed for Street view showing the entrance and 126 E City Center St · AM-898\" class=\"shot-gap photo-gap\" data-shot=\"AM-898\" id=\"shot-AM-898\" role=\"img\">Street view showing the entrance and 126 E City Center St</i></figure><section><small>Downtown St. George</small><strong>Hours &amp; Directions</strong><p>Find the studio on City Center Street and check front desk hours.</p></section><span class=\"card-action\">Get Directions to Amor</span></a>\n\n<a class=\"tile\" href=\"book/\"><figure><i aria-label=\"Photo needed for Amor booking calendar open on a phone without personal details · AM-899\" class=\"shot-gap photo-gap\" data-shot=\"AM-899\" id=\"shot-AM-899\" role=\"img\">Amor booking calendar open on a phone without personal details</i></figure><section><small>Free Consultation</small><strong>Book a Consult</strong><p>Choose a provider and a time in the Amor calendar.</p></section><span class=\"card-action\">Book a Free Consult</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"book/?service=inj\">Request an Injection Consultation</a></div></section></div></div>\n<div class=\"row wrap rail\"><button aria-label=\"Back to main menu\" data-back=\"\" type=\"button\"><svg aria-hidden=\"true\" class=\"lineicon\" viewbox=\"0 0 24 24\"><path d=\"m15 5-7 7 7 7\"></path></svg>Menu</button><span>33 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section>\n<section aria-label=\"Skin Care\" class=\"mega\" hidden=\"\" id=\"menu-skin\"><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\">\n<section class=\"group\" id=\"section-menu-skin-1\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M8 5H4v17h16V5h-4m-8-3h8v5H8zM7 12l1.5 1.5L11 10m2 2h4M7 18l1.5 1.5L11 16m2 2h4\"></path></svg><div><h3>Custom Skin Care Routines</h3><p class=\"group-intro\">Check the products you use, then bring your routine and budget to an Amor consultation.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"health-and-beauty-news/skin-care-routine-review/\"><figure><img alt=\"Silhouettes of ZO Skin Health jars, tubes and bottles\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-product-lineup.webp\"/></figure><section><small>What to keep</small><strong>Skin Care Routine Review</strong><p>Sort your products before your next skin consultation.</p></section><span class=\"card-action\">Review Your Routine</span></a>\n\n<a class=\"tile\" href=\"skin-care/skin-care-programs/custom-skin-care-programs/\"><figure><img alt=\"ZO Skin Health peptide products arranged with an applicator\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-peptide-products.webp\"/></figure><section><small>Three phases</small><strong>Custom Skin Care Programs</strong><p>Restore comfort, target a concern and plan maintenance.</p></section><span class=\"card-action\">Explore Skin Health Revival</span></a>\n\n<a class=\"tile\" href=\"skin-care/skin-care-programs/skin-care-consultation/\"><figure><img alt=\"Two Amor team members with tablets meeting a guest in the spa.\" decoding=\"async\" loading=\"lazy\" src=\"media/skin-consultation-st-george-amor.webp\"/></figure><section><small>First appointment</small><strong>Skin Care Consultation</strong><p>Bring product photos and review your current routine.</p></section><span class=\"card-action\">Plan a Skin Consultation</span></a>\n\n<a class=\"tile\" href=\"skin-care/skin-care-programs/skin-care-packages/\"><figure><i aria-label=\"Photo needed for Skin care packages · AM-023\" class=\"shot-gap photo-gap\" data-shot=\"AM-023\" id=\"shot-AM-023\" role=\"img\">Skin care packages</i></figure><section><small>Planning a series</small><strong>Skin Care Packages</strong><p>Compare the cost of visits, home care and upgrades.</p></section><span class=\"card-action\">Compare Skin Care Packages</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"skin-care/skin-care-programs/\">Explore Skin Care Programs</a></div></section>\n<section class=\"group\" id=\"section-menu-skin-2\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M3 9h10v13H3ZM6 9V5h4v4M8 5V2h7l2 2M3 14h10m3-5h6l-1 10h-4zM17 19v3h4v-3\"></path></svg><div><h3>ZO® Skin Care Products</h3><p class=\"group-intro\">Compare products for sun protection, uneven tone and everyday care. Check stock before pickup.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"skin-care/skin-care-products/zo-broad-spectrum-spf-50/\"><figure><img alt=\"ZO Broad-Spectrum Sunscreen SPF 50 tube beside a swatch of sunscreen\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-broad-spectrum-swatch.webp\"/></figure><section><small>ZO® Skin Health</small><strong>ZO<sup>®</sup> Broad-Spectrum Sunscreen SPF 50</strong><p>Check the finish of this mineral SPF in daylight.</p></section><span class=\"card-action\">Explore SPF 50</span></a>\n\n<a class=\"tile\" href=\"skin-care/skin-care-products/zo-vitamin-c/\"><figure><img alt=\"ZO 10% Vitamin C Self-Activating tube with silver pump\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-vitamin-c-tube.webp\"/></figure><section><small>ZO® Skin Health</small><strong>ZO<sup>®</sup> 10% Vitamin C</strong><p>Compare this 10% formula with your current serum.</p></section><span class=\"card-action\">Explore Vitamin C</span></a>\n\n<a class=\"tile\" href=\"skin-care/skin-care-products/zo-brightalive/\"><figure><img alt=\"Blue bottle of ZO Brightalive Skin Brightener\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-brightalive-studio.webp\"/></figure><section><small>ZO® Skin Health</small><strong>ZO<sup>®</sup> Brightalive<sup>®</sup> Skin Brightener</strong><p>Explore a non-retinol brightener for uneven tone.</p></section><span class=\"card-action\">Explore Brightalive®</span></a>\n\n<a class=\"tile\" href=\"skin-care/skin-care-products/zo-calming-toner/\"><figure><img alt=\"ZO Calming Toner bottle with a silver cap\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-toner-studio.webp\"/></figure><section><small>ZO® Skin Health</small><strong>ZO<sup>®</sup> Calming Toner</strong><p>Review cleansing and toning for skin that feels tight.</p></section><span class=\"card-action\">Explore Toner</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"skin-care/skin-care-products/\">Shop Medical-Grade Skin Care</a></div></section>\n<section class=\"group\" id=\"section-menu-skin-3\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M5 9a7 7 0 0 1 14 0v3c0 5-4 10-7 10s-7-5-7-10ZM8 10h2m4 0h2m-6 6q2 1.5 4 0M6 8q6 0 7-5 1 4 6 5\"></path></svg><div><h3>Microneedling, Facials &amp; Dermaplaning</h3><p class=\"group-intro\">Compare an in-studio treatment with the routine you follow at home.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/microneedling/\"><figure><img alt=\"SkinPen Precision Elite handpiece on its charging base\" decoding=\"async\" loading=\"lazy\" src=\"media/skinpen-dock.webp\"/></figure><section><small>SkinPen®</small><strong>SkinPen<sup>®</sup> Microneedling</strong><p>Discuss acne scars, texture and time for healing.</p></section><span class=\"card-action\">SkinPen® Pricing &amp; Visits</span></a>\n\n<a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/amor-facial/\"><figure><i aria-label=\"Photo needed for The Amor Facial · AM-017\" class=\"shot-gap photo-gap\" data-shot=\"AM-017\" id=\"shot-AM-017\" role=\"img\">The Amor Facial</i></figure><section><small>Signature facial</small><strong>The Amor Facial</strong><p>Double cleanse, massage and a mask chosen for your skin.</p></section><span class=\"card-action\">Explore the Amor Facial</span></a>\n\n<a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/hydrafacial/\"><figure><img alt=\"HydraFacial treatment on the upper cheek\" decoding=\"async\" loading=\"lazy\" src=\"media/hydrafacial-forehead.webp\"/></figure><section><small>30 • 45 • 60 minutes</small><strong>HydraFacial<sup>®</sup></strong><p>Compare Signature, Deluxe and Platinum visits.</p></section><span class=\"card-action\">Compare HydraFacial® Options</span></a>\n\n<a class=\"tile\" href=\"med-spa-services/skincare-aesthetic-treatments/dermaplaning/\"><figure><img alt=\"DermaplanePro 10R dermaplaning blade\" decoding=\"async\" loading=\"lazy\" src=\"media/dermaplaning-blade.webp\"/></figure><section><small>Surface exfoliation</small><strong>Dermaplaning</strong><p>Ask about fine facial hair and a smoother makeup base.</p></section><span class=\"card-action\">Explore Dermaplaning</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"skin-care/skin-care-treatments/\">Compare Skin Care Treatments</a></div></section>\n<section class=\"group\" id=\"section-menu-skin-4\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4Q16 3 12 6Zm0 0v15M5 9l4 1m6 0 4-1\"></path></svg><div><h3>Skin Care Guides &amp; Results</h3><p class=\"group-intro\">Plan a routine you can follow and decide how to track changes over time.</p></div></div><div class=\"tiles\">\n<a class=\"tile\" href=\"skin-care/#patient-guide\"><figure><img alt=\"Open jar of blue exfoliating polish at Amor\" decoding=\"async\" loading=\"lazy\" src=\"media/exfoliating-polish-amor.webp\"/></figure><section><small>Two-page PDF</small><strong>Skin Care Guide</strong><p>Prepare for a product review and bring a checklist of questions.</p></section><span class=\"card-action\">Read the Skin Care Guide</span></a>\n<a class=\"tile\" href=\"skin-care/#results-reviews\"><figure><i aria-label=\"Photo needed for An aesthetician recording a routine at a skin check-in · AM-8109\" class=\"shot-gap photo-gap\" data-shot=\"AM-8109\" id=\"shot-AM-8109\" role=\"img\">An aesthetician recording a routine at a skin check-in</i></figure><section><small>Routine changes</small><strong>Skin Care Results</strong><p>Compare starting concerns and how long each routine was followed.</p></section><span class=\"card-action\">Compare Skin Care Results</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"skin-care/#common-questions\">Read Skin Care FAQs</a></div></section></div></div>\n<div class=\"row wrap rail\"><button aria-label=\"Back to main menu\" data-back=\"\" type=\"button\"><svg aria-hidden=\"true\" class=\"lineicon\" viewbox=\"0 0 24 24\"><path d=\"m15 5-7 7 7 7\"></path></svg>Menu</button><span>14 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section>\n<section aria-label=\"Piercings\" class=\"mega\" hidden=\"\" id=\"menu-pierce\"><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\">\n<section class=\"group\" id=\"section-menu-pierce-1\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M5 10a7 7 0 0 1 14 0c0 4-4 4-5 9a4 4 0 0 1-8 0m3-9a3 3 0 1 1 6 0l-3 4M11 18a1 1 0 1 1-2 0 1 1 0 1 1 2 0\"></path></svg><div><h3>Ear Piercing &amp; Jewelry in St. George</h3><p class=\"group-intro\">Start with lobes or cartilage. Confirm other placements, age limits and starter jewelry with Ink Lovers.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"piercings/ear-piercings/\"><figure><i aria-label=\"Photo needed for Ear piercings · AM-037\" class=\"shot-gap photo-gap\" data-shot=\"AM-037\" id=\"shot-AM-037\" role=\"img\">Ear piercings</i></figure><section><small>Lobes &amp; cartilage</small><strong>Ear Piercings</strong><p>Compare placement options and lobe pricing.</p></section><span class=\"card-action\">Explore Ear Piercings</span></a>\n\n<a class=\"tile\" href=\"piercings/facial-piercings/\"><figure><i aria-label=\"Photo needed for Nose &amp; facial piercings · AM-038\" class=\"shot-gap photo-gap\" data-shot=\"AM-038\" id=\"shot-AM-038\" role=\"img\">Nose &amp; facial piercings</i></figure><section><small>Placement &amp; jewelry</small><strong>Facial Piercing Inquiries</strong><p>Ask Ink Lovers about current placement and jewelry options.</p></section><span class=\"card-action\">Check Piercing Availability</span></a>\n\n<a class=\"tile\" href=\"piercings/body-piercings/\"><figure><i aria-label=\"Photo needed for Body piercing inquiries · AM-039\" class=\"shot-gap photo-gap\" data-shot=\"AM-039\" id=\"shot-AM-039\" role=\"img\">Body piercing inquiries</i></figure><section><small>Studio inquiries</small><strong>Body Piercing Inquiries</strong><p>Confirm the placement and artist before traveling.</p></section><span class=\"card-action\">Ask about Placement</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"piercings/\">Plan an Ink Lovers Piercing Visit</a></div></section>\n<section class=\"group\" id=\"section-menu-pierce-2\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4Q16 3 12 6Zm0 0v15M5 9l4 1m6 0 4-1\"></path></svg><div><h3>Piercing Guides &amp; Results</h3><p class=\"group-intro\">Plan a placement around your daily routine and check what happened during the fitting.</p></div></div><div class=\"tiles\">\n<a class=\"tile\" href=\"piercings/#patient-guide\"><figure><i aria-label=\"Photo needed for Ink Lovers piercer planning lobe spacing with a client wearing glasses · AM-8112\" class=\"shot-gap photo-gap\" data-shot=\"AM-8112\" id=\"shot-AM-8112\" role=\"img\">Ink Lovers piercer planning lobe spacing with a client wearing glasses</i></figure><section><small>Placement &amp; jewelry</small><strong>Piercing Guide</strong><p>Consider how your glasses, headphones and favorite jewelry fit together.</p></section><span class=\"card-action\">Read the Piercing Guide</span></a>\n<a class=\"tile\" href=\"piercings/#results-reviews\"><figure><i aria-label=\"Photo needed for An approved photo of starter jewelry fitted at Ink Lovers · AM-8113\" class=\"shot-gap photo-gap\" data-shot=\"AM-8113\" id=\"shot-AM-8113\" role=\"img\">An approved photo of starter jewelry fitted at Ink Lovers</i></figure><section><small>Starter jewelry</small><strong>Piercing Reviews &amp; Photos</strong><p>Check which piece was worn at the fitting and which was chosen later.</p></section><span class=\"card-action\">Compare Piercing Photos</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"piercings/#common-questions\">Read Piercing FAQs</a></div></section></div></div>\n<div class=\"row wrap rail\"><button aria-label=\"Back to main menu\" data-back=\"\" type=\"button\"><svg aria-hidden=\"true\" class=\"lineicon\" viewbox=\"0 0 24 24\"><path d=\"m15 5-7 7 7 7\"></path></svg>Menu</button><span>5 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section>\n<section aria-label=\"Permanent Makeup\" class=\"mega\" hidden=\"\" id=\"menu-pmu\"><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\">\n<section class=\"group\" id=\"section-menu-pmu-1\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M2 8q8-8 20 0-10-4-16 2ZM4 15q8-6 16 0-8 7-16 0ZM15 14a3 3 0 1 1-6 0\"></path></svg><div><h3>Microblading, Nano Brows &amp; Powder Brows</h3><p class=\"group-intro\">Compare individual strokes with a shaded brow and review how each technique heals.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"permanent-makeup/eyebrows/microblading/\"><figure><img alt=\"Ink Lovers manual microblading tool\" decoding=\"async\" loading=\"lazy\" src=\"media/ink-lovers-microblading-hand-tool.webp\"/></figure><section><small>Manual strokes</small><strong>Microblading</strong><p>Compare hand-tool work with machine brows.</p></section><span class=\"card-action\">Explore Microblading</span></a>\n\n<a class=\"tile\" href=\"permanent-makeup/eyebrows/nano-brows/\"><figure><img alt=\"Close-up of a cartridge tip for an Ink Lovers permanent makeup machine\" decoding=\"async\" loading=\"lazy\" src=\"media/ink-lovers-pmu-machine-cartridge-detail.jpg\"/></figure><section><small>Machine strokes</small><strong>Nano Brows</strong><p>Explore individually spaced hair-like strokes.</p></section><span class=\"card-action\">Explore Nano Brows</span></a>\n\n<a class=\"tile\" href=\"permanent-makeup/eyebrows/powder-brows/\"><figure><img alt=\"Ink Lovers brow portfolio showing a defined upper arch and darker tail\" loading=\"lazy\" src=\"media/brow-shading-ink-lovers-portfolio.webp\"/></figure><section><small>Shaded finish</small><strong>Powder Brows</strong><p>Discuss a soft front or a more defined brow.</p></section><span class=\"card-action\">Explore Powder Brows</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"permanent-makeup/eyebrows/\">Compare Eyebrow Tattoos</a></div></section>\n<section class=\"group\" id=\"section-menu-pmu-2\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M2 12q6-8 10-5 4-3 10 5-5 7-10 7T2 12ZM2 12q5 1 10 0 5 1 10 0\"></path></svg><div><h3>Lip Blushing &amp; Permanent Eyeliner</h3><p class=\"group-intro\">Explore lip color, lash enhancement and eyeliner styles. Ask about previous work before booking.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"permanent-makeup/lips/lip-blushing/\"><figure><img alt=\"Two views of the same lips with soft natural and brighter pink tones\" decoding=\"async\" loading=\"lazy\" src=\"media/permanent-lip-color-ink-lovers-utah.webp\"/></figure><section><small>Lip color</small><strong>Lip Blushing</strong><p>Plan a tint around your natural lip tone.</p></section><span class=\"card-action\">Explore Lip Blushing</span></a>\n\n<a class=\"tile\" href=\"permanent-makeup/eyeliner/\"><figure><img alt=\"Perma Blend Eyeliner Black pigment for permanent eyeliner\" decoding=\"async\" loading=\"lazy\" src=\"media/eyeliner-black-pigment.jpg\"/></figure><section><small>Lash definition</small><strong>Permanent Eyeliner</strong><p>Compare upper, lower and winged options.</p></section><span class=\"card-action\">Compare Eyeliner Options</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"permanent-makeup/\">Explore Permanent Makeup</a></div></section>\n<section class=\"group\" id=\"section-menu-pmu-3\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M3 17 16 4l4 4L7 21H3ZM14 6l4 4M16 4l2-2 4 4-2 2M3 21l-2 2\"></path></svg><div><h3>Ink Lovers Permanent Makeup Artists</h3><p class=\"group-intro\">Meet the St. George studio team and check whose portfolio matches your goals.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"about/team/brooklyn-callahan/\"><figure><i aria-label=\"Photo needed for A studio portrait of Brooklyn Callahan · AM-6000\" class=\"shot-gap photo-gap\" data-shot=\"AM-6000\" id=\"shot-AM-6000\" role=\"img\">A studio portrait of Brooklyn Callahan</i></figure><section><small>Brows &amp; education</small><strong>Brooklyn Callahan</strong><p>Ask about brow shape, color and Ink Lovers Academy.</p></section><span class=\"card-action\">Meet Brooklyn</span></a>\n\n<a class=\"tile\" href=\"about/team/monica-kirby/\"><figure><i aria-label=\"Photo needed for A studio portrait of Monica Kirby · AM-6001\" class=\"shot-gap photo-gap\" data-shot=\"AM-6001\" id=\"shot-AM-6001\" role=\"img\">A studio portrait of Monica Kirby</i></figure><section><small>Permanent eyeliner</small><strong>Monica Kirby</strong><p>Discuss lash enhancement, liner shape or previous pigment.</p></section><span class=\"card-action\">Meet Monica</span></a>\n\n<a class=\"tile\" href=\"about/team/amber-foster/\"><figure><i aria-label=\"Photo needed for A studio portrait of Amber Foster · AM-6002\" class=\"shot-gap photo-gap\" data-shot=\"AM-6002\" id=\"shot-AM-6002\" role=\"img\">A studio portrait of Amber Foster</i></figure><section><small>Permanent makeup</small><strong>Amber Foster</strong><p>Learn about Amber’s training and approach to cosmetic tattooing.</p></section><span class=\"card-action\">Meet Amber</span></a>\n\n<a class=\"tile\" href=\"about/team/addison-robinson/\"><figure><i aria-label=\"Photo needed for A studio portrait of Addison Robinson · AM-6003\" class=\"shot-gap photo-gap\" data-shot=\"AM-6003\" id=\"shot-AM-6003\" role=\"img\">A studio portrait of Addison Robinson</i></figure><section><small>Academy graduate</small><strong>Addison Robinson</strong><p>Explore Addison’s training and ask to see healed work.</p></section><span class=\"card-action\">Meet Addison</span></a>\n\n<a class=\"tile\" href=\"about/team/ashley-curran/\"><figure><i aria-label=\"Photo needed for A studio portrait of Ashley Curran · AM-6004\" class=\"shot-gap photo-gap\" data-shot=\"AM-6004\" id=\"shot-AM-6004\" role=\"img\">A studio portrait of Ashley Curran</i></figure><section><small>Cosmetic tattooing</small><strong>Ashley Curran</strong><p>Review Ashley’s background and ask about an artist consultation.</p></section><span class=\"card-action\">Meet Ashley</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"about/team/pmu-aesthetics-team/\">Meet the Ink Lovers Team</a></div></section>\n<section class=\"group\" id=\"section-menu-pmu-4\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M8 3C7 8 3 9 3 14a5 5 0 0 0 10 0C13 9 9 8 8 3ZM16 18h6m-3-3v6m-3-16 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z\"></path></svg><div><h3>Scar Camouflage, Areola Tattoos &amp; Removal</h3><p class=\"group-intro\">Ask about healed scars, restorative tattooing or fading unwanted pigment before new work.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"permanent-makeup/paramedical-tattooing/scar-camouflage/\"><figure><i aria-label=\"Photo needed for Scar camouflage · AM-034\" class=\"shot-gap photo-gap\" data-shot=\"AM-034\" id=\"shot-AM-034\" role=\"img\">Scar camouflage</i></figure><section><small>Healed scars</small><strong>Scar Camouflage</strong><p>Discuss contrast, skin tone and color matching.</p></section><span class=\"card-action\">Explore Scar Camouflage</span></a>\n\n<a class=\"tile\" href=\"permanent-makeup/paramedical-tattooing/3d-areola-restoration/\"><figure><i aria-label=\"Photo needed for 3D areola restoration · AM-035\" class=\"shot-gap photo-gap\" data-shot=\"AM-035\" id=\"shot-AM-035\" role=\"img\">3D areola restoration</i></figure><section><small>Restorative artistry</small><strong>3D Areola Restoration</strong><p>Ask about surgical clearance and artist availability.</p></section><span class=\"card-action\">Explore Restoration</span></a>\n\n<a class=\"tile\" href=\"med-spa-services/tattoo-removal/\"><figure><img alt=\"Comparison of brow pigment from the Ink Lovers tattoo removal gallery\" decoding=\"async\" loading=\"lazy\" src=\"media/laser-brow-tattoo-removal-ink-lovers.webp\"/></figure><section><small>Pico consultations</small><strong>Laser Tattoo Removal</strong><p>Discuss old brow pigment, a cover-up or body ink.</p></section><span class=\"card-action\">Explore Tattoo Removal</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"permanent-makeup/\">Review Cosmetic Tattoo Options</a></div></section>\n<section class=\"group\" id=\"section-menu-pmu-5\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4Q16 3 12 6Zm0 0v15M5 9l4 1m6 0 4-1\"></path></svg><div><h3>Permanent Makeup Guides &amp; Results</h3><p class=\"group-intro\">Prepare for an Ink Lovers consultation and learn how to compare healed work.</p></div></div><div class=\"tiles\">\n<a class=\"tile\" href=\"permanent-makeup/#patient-guide\"><figure><i aria-label=\"Photo needed for Ink Lovers artist matching color swatches during a consultation · AM-8110\" class=\"shot-gap photo-gap\" data-shot=\"AM-8110\" id=\"shot-AM-8110\" role=\"img\">Ink Lovers artist matching color swatches during a consultation</i></figure><section><small>Brows, lips &amp; eyeliner</small><strong>Permanent Makeup Guide</strong><p>Choose examples of your everyday look to bring to your artist.</p></section><span class=\"card-action\">Read the Makeup Guide</span></a>\n<a class=\"tile\" href=\"permanent-makeup/#results-reviews\"><figure><i aria-label=\"Photo needed for An approved healed brow close-up from an Ink Lovers artist · AM-8111\" class=\"shot-gap photo-gap\" data-shot=\"AM-8111\" id=\"shot-AM-8111\" role=\"img\">An approved healed brow close-up from an Ink Lovers artist</i></figure><section><small>Artist portfolios</small><strong>Healed Makeup Results</strong><p>Compare healed brow shapes and colors with your starting point.</p></section><span class=\"card-action\">Review Healed Results</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"permanent-makeup/#common-questions\">Read Permanent Makeup FAQs</a></div></section></div></div>\n<div class=\"row wrap rail\"><button aria-label=\"Back to main menu\" data-back=\"\" type=\"button\"><svg aria-hidden=\"true\" class=\"lineicon\" viewbox=\"0 0 24 24\"><path d=\"m15 5-7 7 7 7\"></path></svg>Menu</button><span>15 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section>\n<section aria-label=\"Reviews &amp; Results\" class=\"mega\" hidden=\"\" id=\"menu-reviews\"><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\">\n<section class=\"group\" id=\"section-menu-reviews-1\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z\"></path></svg><div><h3>Patient Reviews, Photos &amp; Stories</h3><p class=\"group-intro\">Choose a treatment to read about the visit, compare photos or follow one patient’s experience.</p></div></div><div class=\"tiles\">\n<a class=\"tile\" href=\"about/reviews/#find-reviews\"><figure><i aria-label=\"Photo needed for Amor Med Spa reviews · AM-067\" class=\"shot-gap photo-gap\" data-shot=\"AM-067\" id=\"shot-AM-067\" role=\"img\">Amor Med Spa reviews</i></figure><section><small>By treatment</small><strong>Patient Reviews</strong><p>Find comments about consultations, laser visits and injectables.</p></section><span class=\"card-action\">Find a Treatment Review</span></a>\n<a class=\"tile\" href=\"about/gallery/#before-after\"><figure><i aria-label=\"Photo needed for A consented pair of treatment photos in matching light and at the same angle · AM-8100\" class=\"shot-gap photo-gap\" data-shot=\"AM-8100\" id=\"shot-AM-8100\" role=\"img\">A consented pair of treatment photos in matching light and at the same angle</i></figure><section><small>Treatment gallery</small><strong>Before &amp; After Photos</strong><p>Compare starting points and angles in photos of skin, lips and brows.</p></section><span class=\"card-action\">Compare Treatment Photos</span></a>\n<a class=\"tile\" href=\"about/featured-customers/#patient-library\"><figure><i aria-label=\"Photo needed for Patient stories · AM-061\" class=\"shot-gap photo-gap\" data-shot=\"AM-061\" id=\"shot-AM-061\" role=\"img\">Patient stories</i></figure><section><small>First visits &amp; follow-ups</small><strong>Patient Stories</strong><p>Read about a first laser visit, a change in brow shape or a new skin care routine.</p></section><span class=\"card-action\">Read Patient Stories</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"about/reviews/\">Browse All Patient Reviews</a></div></section></div></div>\n<div class=\"row wrap rail\"><button aria-label=\"Back to main menu\" data-back=\"\" type=\"button\"><svg aria-hidden=\"true\" class=\"lineicon\" viewbox=\"0 0 24 24\"><path d=\"m15 5-7 7 7 7\"></path></svg>Menu</button><span>3 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section>\n<section aria-label=\"Shop\" class=\"mega\" hidden=\"\" id=\"menu-shop\"><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\">\n\n<section class=\"group\" id=\"section-menu-shop-1\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M2 9h20v4H2ZM4 13v8h16v-8M12 9v12M12 9C-1 9 6-5 12 9Zm0 0C25 9 18-5 12 9Z\"></path></svg><div><h3>Skin Care, Gift Cards &amp; Memberships</h3><p class=\"group-intro\">Shop for your routine, send an Amor gift or compare member savings with rewards.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"skin-care/skin-care-products/\"><figure><img alt=\"ZO Skin Health holiday collection displayed against deep blue boxes\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-holiday-collection.webp\"/></figure><section><small>At reception</small><strong>Medical-Grade Skin Care</strong><p>Browse ZO® Skin Health and check availability.</p></section><span class=\"card-action\">Shop Skin Care</span></a>\n\n<a class=\"tile\" href=\"gift-cards/\"><figure><i aria-label=\"Photo needed for Amor gift cards · AM-051\" class=\"shot-gap photo-gap\" data-shot=\"AM-051\" id=\"shot-AM-051\" role=\"img\">Amor gift cards</i></figure><section><small>Digital delivery</small><strong>Amor Gift Cards</strong><p>Choose a gift amount and send it online.</p></section><span class=\"card-action\">Shop Gift Cards</span></a>\n\n<a class=\"tile\" href=\"memberships/\"><figure><i aria-label=\"Photo needed for Med spa memberships · AM-052\" class=\"shot-gap photo-gap\" data-shot=\"AM-052\" id=\"shot-AM-052\" role=\"img\">Med spa memberships</i></figure><section><small>Monthly savings</small><strong>Med Spa Memberships</strong><p>Compare Essentials, Glow and VIP benefits.</p></section><span class=\"card-action\">Compare Amor Memberships</span></a>\n\n<a class=\"tile\" href=\"skin-care/skin-care-app/\"><figure><i aria-label=\"Photo needed for Amor rewards app · AM-053\" class=\"shot-gap photo-gap\" data-shot=\"AM-053\" id=\"shot-AM-053\" role=\"img\">Amor rewards app</i></figure><section><small>RepeatMD®</small><strong>Amor Rewards App</strong><p>Find rewards, current offers and digital gift cards.</p></section><span class=\"card-action\">Explore Amor Rewards</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"shop/\">Shop Amor Med Spa</a></div></section>\n\n<section class=\"group\" id=\"section-menu-shop-2\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M3 3h9l10 10-9 9L3 12ZM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0\"></path></svg><div><h3>Med Spa Specials &amp; Seasonal Facials</h3><p class=\"group-intro\">Check dates, eligibility and what’s included before purchasing.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"special-offers/\"><figure><i aria-label=\"Photo needed for Med spa specials &amp; discounts · AM-047\" class=\"shot-gap photo-gap\" data-shot=\"AM-047\" id=\"shot-AM-047\" role=\"img\">Med spa specials &amp; discounts</i></figure><section><small>Save at Amor</small><strong>Med Spa Specials &amp; Discounts</strong><p>Compare gift card bonuses, product savings and member benefits.</p></section><span class=\"card-action\">See Amor Specials</span></a>\n\n<a class=\"tile\" href=\"events/cashmere-veil-facial/\"><figure><i aria-label=\"Photo needed for Cashmere Veil Facial · AM-049\" class=\"shot-gap photo-gap\" data-shot=\"AM-049\" id=\"shot-AM-049\" role=\"img\">Cashmere Veil Facial</i></figure><section><small>December • 50 minutes</small><strong>Cashmere Veil Facial</strong><p>A winter mask, warm towels and the Amor Ritual massage.</p></section><span class=\"card-action\">Explore Cashmere Veil</span></a>\n\n<a class=\"tile\" href=\"events/\"><figure><img alt=\"White vendor tents across the lawn at Vernon Worthen Park.\" decoding=\"async\" loading=\"lazy\" src=\"media/vernon-worthen-park-st-george.webp\"/></figure><section><small>In town &amp; at Amor</small><strong>St. George Events &amp; Activities</strong><p>Find local shows, family outings and seasonal appointments at Amor.</p></section><span class=\"card-action\">Explore St. George Events</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"special-offers/\">View Current Med Spa Offers</a></div></section>\n\n<section class=\"group\" id=\"section-menu-shop-3\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M3 9h10v13H3ZM6 9V5h4v4M8 5V2h7l2 2M3 14h10m3-5h6l-1 10h-4zM17 19v3h4v-3\"></path></svg><div><h3>ZO® Skin Health Products</h3><p class=\"group-intro\">Choose sunscreen, vitamin C, a brightener or toner and confirm pickup availability.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"skin-care/skin-care-products/zo-broad-spectrum-spf-50/\"><figure><img alt=\"ZO Broad-Spectrum Sunscreen SPF 50 on a towel by the pool\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-broad-spectrum-spf-50-poolside.webp\"/></figure><section><small>ZO® Skin Health</small><strong>ZO<sup>®</sup> Broad-Spectrum Sunscreen SPF 50</strong><p>Check the finish of this mineral SPF in daylight.</p></section><span class=\"card-action\">Explore SPF 50</span></a>\n\n<a class=\"tile\" href=\"skin-care/skin-care-products/zo-vitamin-c/\"><figure><img alt=\"Travel-size ZO 10% Vitamin C Self-Activating on a silver display\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-vitamin-c-travel.webp\"/></figure><section><small>ZO® Skin Health</small><strong>ZO<sup>®</sup> 10% Vitamin C</strong><p>Compare this 10% formula with your current serum.</p></section><span class=\"card-action\">Explore Vitamin C</span></a>\n\n<a class=\"tile\" href=\"skin-care/skin-care-products/zo-brightalive/\"><figure><img alt=\"Travel-size ZO Brightalive Skin Brightener on a white plinth\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-brightalive-travel.webp\"/></figure><section><small>ZO® Skin Health</small><strong>ZO<sup>®</sup> Brightalive<sup>®</sup> Skin Brightener</strong><p>Explore a non-retinol brightener for uneven tone.</p></section><span class=\"card-action\">Explore Brightalive®</span></a>\n\n<a class=\"tile\" href=\"skin-care/skin-care-products/zo-calming-toner/\"><figure><img alt=\"Travel-size ZO Calming Toner on a white display\" decoding=\"async\" loading=\"lazy\" src=\"media/zo-toner-travel.webp\"/></figure><section><small>ZO® Skin Health</small><strong>ZO<sup>®</sup> Calming Toner</strong><p>Review cleansing and toning for skin that feels tight.</p></section><span class=\"card-action\">Explore Toner</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"skin-care/skin-care-products/\">Shop Skin Care Products</a></div></section></div></div>\n<div class=\"row wrap rail\"><button aria-label=\"Back to main menu\" data-back=\"\" type=\"button\"><svg aria-hidden=\"true\" class=\"lineicon\" viewbox=\"0 0 24 24\"><path d=\"m15 5-7 7 7 7\"></path></svg>Menu</button><span>11 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section>\n<section aria-label=\"About\" class=\"mega\" hidden=\"\" id=\"menu-about\"><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\">\n<section class=\"group\" id=\"section-menu-about-1\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM1 21v-2q0-4 7-4t7 4v2M16 5a3 3 0 0 1 0 6M18 15q5 1 5 5v1\"></path></svg><div><h3>Meet the St. George Teams</h3><p class=\"group-intro\">Compare Amor providers and Ink Lovers artists by specialty. Choose the team that handles your appointment.</p></div></div><div class=\"tiles\">\n<a class=\"tile\" href=\"about/team/\"><figure><i aria-label=\"Photo needed for Meet the Amor team · AM-062\" class=\"shot-gap photo-gap\" data-shot=\"AM-062\" id=\"shot-AM-062\" role=\"img\">Meet the Amor team</i></figure><section><small>Aesthetics &amp; injections</small><strong>Amor Med Spa Team</strong><p>Find a provider for facials, laser treatments or injections.</p></section><span class=\"card-action\">Meet Amor Providers</span></a>\n<a class=\"tile\" href=\"about/team/pmu-aesthetics-team/\"><figure><i aria-label=\"Photo needed for Ink Lovers studio artists together · AM-6006\" class=\"shot-gap photo-gap\" data-shot=\"AM-6006\" id=\"shot-AM-6006\" role=\"img\">Ink Lovers studio artists together</i></figure><section><small>Permanent makeup</small><strong>Ink Lovers Artists</strong><p>Meet the brow, eyeliner and cosmetic tattoo team.</p></section><span class=\"card-action\">Find an Ink Lovers Artist</span></a>\n<a class=\"tile\" href=\"about/jobs/\"><figure><img alt=\"A woman in black scrubs sitting near the front window at Amor Med Spa\" decoding=\"async\" loading=\"lazy\" src=\"media/amor-waiting-area-portrait.webp\"/></figure><section><small>Careers</small><strong>Careers at Amor</strong><p>Introduce yourself to the St. George team.</p></section><span class=\"card-action\">Explore Careers</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"about/\">About Amor Med Spa</a></div></section>\n<section class=\"group\" id=\"section-menu-about-2\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z\"></path></svg><div><h3>Amor Med Spa Providers</h3><p class=\"group-intro\">Meet the aestheticians, nurse injector and medical director behind your care.</p></div></div><div class=\"tiles\"><a class=\"tile person\" href=\"about/team/mary-love/\"><figure><i aria-label=\"Photo needed for Mary Love · AM-070\" class=\"shot-gap photo-gap\" data-shot=\"AM-070\" id=\"shot-AM-070\" role=\"img\">Mary Love</i></figure><section><small>Owner &amp; master aesthetician</small><strong>Mary Love</strong><p>Laser education, tattoo removal and skin programs.</p></section><span class=\"card-action\">Meet Mary</span></a><a class=\"tile person\" href=\"about/team/iris-wright/\"><figure><i aria-label=\"Photo needed for Iris Wright, RN · AM-071\" class=\"shot-gap photo-gap\" data-shot=\"AM-071\" id=\"shot-AM-071\" role=\"img\">Iris Wright, RN</i></figure><section><small>Registered nurse</small><strong>Iris Wright, RN</strong><p>Cosmetic injections, lip filler and facial balancing.</p></section><span class=\"card-action\">Meet Iris</span></a><a class=\"tile person\" href=\"about/team/janessa-charne-johnson/\"><figure><i aria-label=\"Photo needed for Janessa Johnson · AM-072\" class=\"shot-gap photo-gap\" data-shot=\"AM-072\" id=\"shot-AM-072\" role=\"img\">Janessa Johnson</i></figure><section><small>Master aesthetician</small><strong>Janessa Johnson</strong><p>BBL®, MOXI™, Hydrafacial® and advanced skin care.</p></section><span class=\"card-action\">Meet Janessa</span></a><a class=\"tile person\" href=\"about/team/jamie-tyler/\"><figure><i aria-label=\"Photo needed for Jamie Tyler · AM-073\" class=\"shot-gap photo-gap\" data-shot=\"AM-073\" id=\"shot-AM-073\" role=\"img\">Jamie Tyler</i></figure><section><small>Master aesthetician</small><strong>Jamie Tyler</strong><p>Facials, laser hair reduction and tattoo removal.</p></section><span class=\"card-action\">Meet Jamie</span></a><a class=\"tile person\" href=\"about/team/darcy-nappi/\"><figure><i aria-label=\"Photo needed for Darcy Nappi · AM-074\" class=\"shot-gap photo-gap\" data-shot=\"AM-074\" id=\"shot-AM-074\" role=\"img\">Darcy Nappi</i></figure><section><small>Aesthetician</small><strong>Darcy Nappi</strong><p>Private consultations for intimate skin lightening.</p></section><span class=\"card-action\">Meet Darcy</span></a><a class=\"tile person\" href=\"about/team/krystal-barton/\"><figure><i aria-label=\"Photo needed for Krystal Barton · AM-075\" class=\"shot-gap photo-gap\" data-shot=\"AM-075\" id=\"shot-AM-075\" role=\"img\">Krystal Barton</i></figure><section><small>Master aesthetician</small><strong>Krystal Barton</strong><p>Hydrafacial®, dermaplaning and customized facials.</p></section><span class=\"card-action\">Meet Krystal</span></a>\n\n<a class=\"tile\" href=\"about/team/carolyn-hansen/\"><figure><i aria-label=\"Photo needed for A studio portrait of Carolyn Hansen, FNP · AM-6005\" class=\"shot-gap photo-gap\" data-shot=\"AM-6005\" id=\"shot-AM-6005\" role=\"img\">A studio portrait of Carolyn Hansen, FNP</i></figure><section><small>Medical director</small><strong>Carolyn Hansen, FNP</strong><p>Learn about medical oversight and whom to contact with questions.</p></section><span class=\"card-action\">Meet Carolyn</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"about/team/med-spa-team/\">Explore the Med Spa Team</a></div></section>\n<section class=\"group\" id=\"section-menu-about-3\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M19 10c0 5-7 12-7 12s-7-7-7-12a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z\"></path></svg><div><h3>Studio Photos, Hours &amp; Directions</h3><p class=\"group-intro\">Preview the treatment rooms and check which St. George location to visit.</p></div></div><div class=\"tiles\">\n<a class=\"tile\" href=\"about/gallery/\"><figure><i aria-label=\"Photo needed for Inside Amor Med Spa · AM-066\" class=\"shot-gap photo-gap\" data-shot=\"AM-066\" id=\"shot-AM-066\" role=\"img\">Inside Amor Med Spa</i></figure><section><small>Studio tour</small><strong>Inside Amor Med Spa</strong><p>See the reception area and treatment rooms before your first visit.</p></section><span class=\"card-action\">Tour Amor Med Spa</span></a>\n<a class=\"tile\" href=\"contact/\"><figure><i aria-label=\"Photo needed for Visit Amor in St. George · AM-063\" class=\"shot-gap photo-gap\" data-shot=\"AM-063\" id=\"shot-AM-063\" role=\"img\">Visit Amor in St. George</i></figure><section><small>St. George, UT</small><strong>Studio Locations &amp; Hours</strong><p>Check the Amor and Ink Lovers addresses before you leave.</p></section><span class=\"card-action\">Check Both Locations</span></a>\n<a class=\"tile\" href=\"areas-we-serve/\"><figure><i aria-label=\"Photo needed for Southern Utah directions · AM-064\" class=\"shot-gap photo-gap\" data-shot=\"AM-064\" id=\"shot-AM-064\" role=\"img\">Southern Utah directions</i></figure><section><small>Cities &amp; neighborhoods</small><strong>Southern Utah Directions</strong><p>Find a route to Amor from your neighborhood or a nearby city.</p></section><span class=\"card-action\">Find Your Area</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"contact/\">Contact the Studios</a></div></section>\n<section class=\"group\" id=\"section-menu-about-4\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M3 5h18v14H3ZM3 10h18m-14 5h3\"></path></svg><div><h3>Treatment Costs &amp; Appointments</h3><p class=\"group-intro\">Review payment options and current offers before choosing a visit.</p></div></div><div class=\"tiles\">\n<a class=\"tile\" href=\"payment-plans/\"><figure><i aria-label=\"Photo needed for Discussing an estimate at Amor · AM-6008\" class=\"shot-gap photo-gap\" data-shot=\"AM-6008\" id=\"shot-AM-6008\" role=\"img\">Discussing an estimate at Amor</i></figure><section><small>Payment options</small><strong>Costs &amp; Financing</strong><p>Compare treatment fees, credit and monthly payments.</p></section><span class=\"card-action\">Compare Payment Options</span></a>\n<a class=\"tile\" href=\"special-offers/\"><figure><i aria-label=\"Photo needed for Med spa specials &amp; discounts · AM-059\" class=\"shot-gap photo-gap\" data-shot=\"AM-059\" id=\"shot-AM-059\" role=\"img\">Med spa specials &amp; discounts</i></figure><section><small>Save at Amor</small><strong>Med Spa Specials &amp; Discounts</strong><p>Compare gift card bonuses, product savings and member benefits.</p></section><span class=\"card-action\">See Amor Specials</span></a>\n<a class=\"tile\" href=\"book/\"><figure><i aria-label=\"Photo needed for Book an appointment · AM-069\" class=\"shot-gap photo-gap\" data-shot=\"AM-069\" id=\"shot-AM-069\" role=\"img\">Book an appointment</i></figure><section><small>Scheduling</small><strong>Book an Appointment</strong><p>Choose a provider or start with a free consultation.</p></section><span class=\"card-action\">Start Booking</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"book/\">Book a Free Consultation</a></div></section></div></div>\n<div class=\"row wrap rail\"><button aria-label=\"Back to main menu\" data-back=\"\" type=\"button\"><svg aria-hidden=\"true\" class=\"lineicon\" viewbox=\"0 0 24 24\"><path d=\"m15 5-7 7 7 7\"></path></svg>Menu</button><span>16 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section>\n<section aria-label=\"News &amp; Events\" class=\"mega\" hidden=\"\" id=\"menu-news\"><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\">\n<section class=\"group\" id=\"section-menu-news-1\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M3 5h15v14a2 2 0 0 0 2 2H5a2 2 0 0 1-2-2ZM18 9h4v10a2 2 0 0 1-2 2M6 9h4v4H6ZM13 9h2m-2 4h2M6 17h9\"></path></svg><div><h3>Amor Med Spa News</h3><p class=\"group-intro\">Catch up on studio announcements, seasonal features and posts from the St. George team.</p></div></div><div class=\"tiles\">\n<a class=\"tile\" href=\"health-and-beauty-news/#latest-news\"><figure><i aria-label=\"Photo needed for Amor team preparing a seasonal feature at the St. George studio · AM-8101\" class=\"shot-gap photo-gap\" data-shot=\"AM-8101\" id=\"shot-AM-8101\" role=\"img\">Amor team preparing a seasonal feature at the St. George studio</i></figure><section><small>From the team</small><strong>Latest Studio News</strong><p>Read recent articles and check the dates on past announcements.</p></section><span class=\"card-action\">Read the Latest Posts</span></a>\n<a class=\"tile\" href=\"health-and-beauty-news/social/\"><figure><i aria-label=\"Photo needed for Amor on social media · AM-046\" class=\"shot-gap photo-gap\" data-shot=\"AM-046\" id=\"shot-AM-046\" role=\"img\">Amor on social media</i></figure><section><small>Instagram &amp; Facebook</small><strong>Amor on Social Media</strong><p>See our studio channels and recent updates.</p></section><span class=\"card-action\">Follow Amor</span></a>\n<a class=\"tile\" href=\"events/#amor-events\"><figure><i aria-label=\"Photo needed for An outdoor event in downtown St. George · AM-6007\" class=\"shot-gap photo-gap\" data-shot=\"AM-6007\" id=\"shot-AM-6007\" role=\"img\">An outdoor event in downtown St. George</i></figure><section><small>Studio calendar</small><strong>Amor Med Spa Events</strong><p>Check upcoming studio dates and which offers require an appointment.</p></section><span class=\"card-action\">Check Studio Events</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"health-and-beauty-news/\">Read Health &amp; Beauty News</a></div></section>\n<section class=\"group\" id=\"section-menu-news-2\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M3 5h18v16H3ZM7 2v6M17 2v6M3 10h18m-14 4h2m3 0h2m3 0h.2M7 17h2m3 0h2\"></path></svg><div><h3>Things to Do in St. George</h3><p class=\"group-intro\">Plan a local outing around your appointment with markets, live shows and nearby businesses.</p></div></div><div class=\"tiles\">\n<a class=\"tile\" href=\"events/#calendar\"><figure><img alt=\"A vendor and shopper at the Downtown Farmers Market in St. George.\" decoding=\"async\" loading=\"lazy\" src=\"media/farmers-market-st-george-vendors.webp\"/></figure><section><small>Around town</small><strong>St. George Events</strong><p>Browse the arts calendar, outdoor markets and local performances.</p></section><span class=\"card-action\">Browse Local Events</span></a>\n<a class=\"tile\" href=\"our-friends/\"><figure><i aria-label=\"Photo needed for Our Friends in St. George · AM-058\" class=\"shot-gap photo-gap\" data-shot=\"AM-058\" id=\"shot-AM-058\" role=\"img\">Our Friends in St. George</i></figure><section><small>Southern Utah</small><strong>Our Friends in St. George</strong><p>Shop local, plan a night out or connect with a real estate professional.</p></section><span class=\"card-action\">Explore Local Favorites</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"events/\">Explore St. George Events</a></div></section></div></div>\n<div class=\"row wrap rail\"><button aria-label=\"Back to main menu\" data-back=\"\" type=\"button\"><svg aria-hidden=\"true\" class=\"lineicon\" viewbox=\"0 0 24 24\"><path d=\"m15 5-7 7 7 7\"></path></svg>Menu</button><span>5 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section>\n<section aria-label=\"Training\" class=\"mega\" hidden=\"\" id=\"menu-training\"><div class=\"menu-scroll\" tabindex=\"0\"><div class=\"wrap\">\n\n<section class=\"group\" id=\"section-menu-training-1\"><div class=\"row\"><svg aria-hidden=\"true\" class=\"group-icon\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.7\" viewbox=\"0 0 24 24\"><path d=\"M1 9l11-6 11 6-11 6ZM5 12v5q7 6 14 0v-5M22 10v8\"></path></svg><div><h3>Permanent Makeup &amp; Laser Training</h3><p class=\"group-intro\">Check prerequisites, instructor experience and upcoming dates with the appropriate studio.</p></div></div><div class=\"tiles\">\n\n<a class=\"tile\" href=\"training/permanent-makeup-training/\"><figure><img alt=\"Amber Foster holding a cosmetic tattoo tool at Ink Lovers Academy\" decoding=\"async\" loading=\"lazy\" src=\"media/amber-foster-ink-lovers-academy.webp\"/></figure><section><small>Ink Lovers Academy</small><strong>Permanent Makeup Training</strong><p>Ask Ink Lovers Academy about brow, lip and eyeliner instruction.</p></section><span class=\"card-action\">Ask About PMU Training</span></a>\n\n<a class=\"tile\" href=\"training/laser-and-skin-training/\"><figure><i aria-label=\"Photo needed for Laser &amp; skin training · AM-040\" class=\"shot-gap photo-gap\" data-shot=\"AM-040\" id=\"shot-AM-040\" role=\"img\">Laser &amp; skin training</i></figure><section><small>Device education</small><strong>Laser &amp; Skin Training</strong><p>Ask about supervised practice with Mary Love.</p></section><span class=\"card-action\">Explore Laser Courses</span></a><a class=\"tile person\" href=\"about/team/mary-love/\"><figure><i aria-label=\"Photo needed for Mary Love · AM-042\" class=\"shot-gap photo-gap\" data-shot=\"AM-042\" id=\"shot-AM-042\" role=\"img\">Mary Love</i></figure><section><small>Owner &amp; master aesthetician</small><strong>Mary Love</strong><p>Laser education, tattoo removal and skin programs.</p></section><span class=\"card-action\">Meet Mary</span></a></div><div class=\"section-actions\"><a class=\"btn\" href=\"training/\">Explore Aesthetics Training</a></div></section></div></div>\n<div class=\"row wrap rail\"><button aria-label=\"Back to main menu\" data-back=\"\" type=\"button\"><svg aria-hidden=\"true\" class=\"lineicon\" viewbox=\"0 0 24 24\"><path d=\"m15 5-7 7 7 7\"></path></svg>Menu</button><span>3 resources</span><button data-up=\"\">Back to top</button><button data-more=\"\">Next group</button></div></section>")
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
  box.resetTracks()
  box.updateControls()
 }
 if(focus){
  clicked=true
  panel.querySelector('.menu-scroll a[href]').focus({preventScroll:true})
 }
 // Keep the mobile category list at its original scroll position for Back.
 nav.inert=mobileNav.matches
}
function back(){
 const previous=activeButton
 if(previous){
  close(false)
  previous.focus({preventScroll:true})
  if(mobileNav.matches)previous.scrollIntoView({block:'nearest',behavior:'instant'})
 }
 else if(nav.classList.contains('open')){close();toggle.focus()}
 else close()
}
// Each category keeps a single row. The previous/next buttons follow the
// actual scroll position, including trackpad, touch and keyboard navigation.
function menuTrack(group){
 const track=group.querySelector('.tiles'),cards=[...track.querySelectorAll('a.tile')]
 // Follow the visual reading order for Tab and assistive technology.
 track.before(group.querySelector('.section-actions'))
 const heading=group.querySelector('h3')
 heading.id=group.id+'-title'
 track.id=group.id+'-cards'
 track.setAttribute('role','group')
 track.setAttribute('aria-labelledby',heading.id)
 const pager=document.createElement('div')
 pager.className='menu-pager'
 pager.hidden=true
 const range=document.createElement('output')
 range.setAttribute('aria-atomic','true')
 function control(label,direction){
  const button=document.createElement('button')
  button.type='button'
  button.setAttribute('aria-label',label+' cards in '+heading.textContent)
  button.setAttribute('aria-controls',track.id)
  button.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>'
  button.onclick=()=>{
   if(button.getAttribute('aria-disabled')==='true')return
   const {first,visible,step}=position()
   const target=Math.max(0,Math.min(first+direction*visible,cards.length-visible))
   track.scrollTo({left:target*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }
  return button
 }
 const prev=control('Previous',-1),next=control('Next',1)
 pager.append(prev,range,next)
 group.querySelector('.row').append(pager)
 function position(){
  const step=cards[0].getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap)
  const visible=Math.max(1,Math.round(track.clientWidth/step))
  return {first:Math.max(0,Math.min(cards.length-visible,Math.round(track.scrollLeft/step))),visible,step}
 }
 function update(){
  if(!track.clientWidth)return
  const {first,visible}=position()
  pager.hidden=visible>=cards.length
  if(pager.hidden)return
  prev.setAttribute('aria-disabled',String(first===0))
  next.setAttribute('aria-disabled',String(first+visible>=cards.length))
  const label=(visible===1?String(first+1):(first+1)+'–'+(first+visible))+' of '+cards.length
  if(range.value!==label)range.value=label
 }
 track.addEventListener('scroll',update,{passive:true})
 if('ResizeObserver' in window)new ResizeObserver(update).observe(track)
 else window.addEventListener('resize',update)
 track.addEventListener('keydown',event=>{
  const index=cards.indexOf(event.target)
  if(index<0||event.altKey||event.ctrlKey||event.metaKey)return
  const to={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:cards.length-1}[event.key]
  if(to===undefined)return
  event.preventDefault()
  cards[to]?.focus()
 })
 return ()=>{track.scrollLeft=0;update()}
}
megaPanels.forEach(panel=>{
 const box=panel.querySelector('.menu-scroll'),up=panel.querySelector('[data-up]'),more=panel.querySelector('[data-more]')
 const groupList=[...box.querySelectorAll('.group')]
 const resets=groupList.map(menuTrack)
 box.resetTracks=()=>resets.forEach(reset=>reset())
 const picker=document.createElement('select')
 if(groupList.length>1){
  picker.setAttribute('aria-label','Jump to a section in '+panel.getAttribute('aria-label'))
  picker.append(new Option('Jump to a section…',''))
  groupList.forEach((group,index)=>picker.append(new Option(group.querySelector('h3').textContent,index+1)))
  panel.querySelector('.rail span').replaceWith(picker)
  picker.onchange=()=>{
   if(picker.value)box.goToGroup(Number(picker.value),true)
   picker.value=''
  }
 }
 box.goToGroup=(n,focus=false)=>{
  const group=groupList[n-1]
  if(!group)return
  box.scrollTop+=group.getBoundingClientRect().top-box.getBoundingClientRect().top-14
  if(focus){
   group.querySelector('.tiles').scrollLeft=0
   group.querySelector('a[href]').focus({preventScroll:true})
  }
 }
 box.updateControls=()=>{
  up.disabled=box.scrollTop<1
  more.disabled=box.scrollTop+box.clientHeight>=box.scrollHeight-2
 }
 box.onscroll=box.updateControls
 if('ResizeObserver' in window)new ResizeObserver(box.updateControls).observe(box)
 up.onclick=()=>box.scrollTop=0
 more.onclick=()=>{
  const top=box.getBoundingClientRect().top
  const next=[...box.querySelectorAll('.group')].find(g=>g.getBoundingClientRect().top>top+32)
  box.scrollTop+=next ? next.getBoundingClientRect().top-top-14 : box.clientHeight*.78
 }
 panel.querySelector('[data-back]').onclick=back
 panel.addEventListener('pointerenter',stopMenuTimers)
})
categories.forEach(b=>{
 const pair=b.closest('.pair'),link=pair.querySelector('a')
 // Keep the anchor and its icon as a native page link. Only the chevron toggles.
 b.setAttribute('aria-label',link.textContent.trim()+' submenu')
 link.addEventListener('click',e=>{
  if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey)close()
 })
 pair.onpointerenter=e=>{
  if(activeButton===b||clicked)return
  clearTimeout(hoverTimer)
  clearTimeout(leaveTimer)
  if(e.pointerType==='mouse'&&desktopHover.matches&&activeButton!==b)
   hoverTimer=setTimeout(()=>openMenu(b,false),160)
 }
 pair.onpointerleave=()=>{clearTimeout(hoverTimer);hoverTimer=null}
 b.onclick=()=>{
  stopMenuTimers()
  if(activeButton===b&&clicked)back()
  else {
   openMenu(b,mobileNav.matches||b.matches(':focus-visible'))
   clicked=true
  }
 }
 link.onkeydown=b.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();openMenu(b,true)}}
})
// A plain nav link should dismiss any previous preview while leaving its native click intact.
nav.querySelectorAll(':scope > a').forEach(a=>a.addEventListener('pointerenter',e=>{
 if(e.pointerType==='mouse'&&desktopHover.matches)close(false)
}))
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
 const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f®™.]/g,'').replace(/[’']/g,'')
 const words=normalize(query.value).trim().split(/\s+/)
 const results=Object.values(catalog).filter(row=>words.every(w=>normalize(row.join(' ')).includes(w)))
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
 const section=Number(new URLSearchParams(location.search).get('group'))
 if(Number.isInteger(section)&&section>1){
  const panel=document.getElementById(targetMenu.getAttribute('aria-controls'))
  requestAnimationFrame(()=>{if(!panel.hidden)panel.querySelector('.menu-scroll').goToGroup(section)})
 }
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
  const sticky=mast.getBoundingClientRect().bottom<=0
  document.body.classList.toggle('compact',sticky||mobileNav.matches)
  if(logo.parentNode!==(sticky?bar:slot)){if(sticky)bar.prepend(logo);else slot.prepend(logo)}
  resizePanel()
 }
 scrollLogo()
 addEventListener('scroll',scrollLogo,{passive:true});addEventListener('resize',scrollLogo);addEventListener('pageshow',scrollLogo)
})()

;(()=>{
 const d=$('#member')
 if(d){
 // Session status must come from the site host. Portal clicks never establish it.
 const links=all('.account-link')
 const padlock=links[0].querySelector('path').getAttribute('d')
 const person='M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 8 0 1 1 16 0Z'
 const isSignedIn=()=>document.body.classList.contains('logged-in') ||
  document.documentElement.dataset.accountStatus==='signed-in'
 const renderAccount=()=>{
  const active=isSignedIn()
  for(const link of links){
   link.querySelector('path').setAttribute('d',active?person:padlock)
   link.lastChild.textContent=active?'My Account':'Sign In'
   if(active)link.removeAttribute('aria-haspopup')
   else link.setAttribute('aria-haspopup','dialog')
  }
  if(active&&d.open)d.close()
 }
 const stateObserver=new MutationObserver(renderAccount)
 stateObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-account-status']})
 stateObserver.observe(document.body,{attributes:true,attributeFilter:['class']})
 addEventListener('pageshow',renderAccount)
 renderAccount()
 all('a[href="account/"]:not([data-help]),[data-sign-in]').forEach(a=>a.onclick=e=>{
  if(isSignedIn() && a.hasAttribute('href'))return
  e.preventDefault();close();d.showModal()
 })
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
 const displayClock=new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',hour:'numeric',minute:'2-digit',timeZoneName:'short'})
 const holidays=['2026-12-24','2026-12-25','2026-12-31','2027-01-01']
 const updateReception=()=>{
  const now=new Date()
  const clock=$('#local-time')
  if(clock){
   const timeText=displayClock.format(now)
   clock.textContent=timeText
   clock.dateTime=now.toISOString()
   clock.setAttribute('aria-label','St. George local time, '+timeText)
  }
  const {year,month,day,hour,minute}=Object.fromEntries(localClock.formatToParts(now).map(x=>[x.type,x.value]))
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
 const refresh=()=>{
  updateReception()
  setTimeout(refresh,60000-Date.now()%60000+10)
 }
 addEventListener('pageshow',updateReception)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateReception()})
 setTimeout(refresh,60000-Date.now()%60000+10)
})()

// Only media review URLs need the placement highlighter.
if(new URLSearchParams(location.search).has('media')){
  const script=document.createElement('script')
  script.src='media-targets.js?v=e6a77adb7613'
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


// The utility label is a direct link. Its chevron opens calls and directions.
;(()=>{
 const quick=document.querySelector('aside .contact-quick')
 if(!quick)return
 const trigger=quick.querySelector('#contact-toggle'),panel=quick.querySelector('#contact-options')
 let timer,pinned=false
 function hide(){
  clearTimeout(timer)
  pinned=false
  panel.hidden=true
  trigger.setAttribute('aria-expanded','false')
 }
 function fitPanel(){
  const bottom=quick.getBoundingClientRect().bottom
  if(bottom<=0)return hide()
  panel.style.setProperty('--contact-top',Math.ceil(bottom)+'px')
 }
 function show(pin){
  clearTimeout(timer)
  close()
  pinned=pin
  panel.hidden=false
  trigger.setAttribute('aria-expanded','true')
  panel.scrollTop=0
  fitPanel()
 }
 trigger.hidden=false
 trigger.addEventListener('click',()=>pinned?hide():show(true))
 quick.addEventListener('pointerenter',e=>{
  if(e.pointerType!=='mouse')return
  clearTimeout(timer)
  if(panel.hidden)timer=setTimeout(()=>show(false),160)
 })
 quick.addEventListener('pointerleave',e=>{
  clearTimeout(timer)
  if(!pinned&&e.pointerType==='mouse'&&!panel.matches(':focus-within'))timer=setTimeout(hide,200)
 })
 quick.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'&&!panel.contains(e.target)){
   e.preventDefault()
   show(true)
   panel.querySelector('a').focus()
  }
  if(e.key==='Escape'&&!panel.hidden){
   e.preventDefault()
   hide()
   trigger.focus({preventScroll:true})
  }
 })
 quick.addEventListener('click',e=>{if(e.target.closest('a'))hide()})
 const outside=e=>{if(!quick.contains(e.target))hide()}
 document.addEventListener('pointerdown',outside)
 document.addEventListener('focusin',outside)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
 header.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hide()})
 window.addEventListener('scroll',()=>{if(!panel.hidden)fitPanel()},{passive:true})
 window.addEventListener('resize',()=>{if(!panel.hidden)fitPanel()})
 window.addEventListener('pageshow',hide)
})()

// Only the development website uses the public photo decisions. No sign-in,
// browser storage, dashboard frame or visitor information is needed.
;(() => {
 const home='https://createlocalmarketing.github.io/dev/clients/amormedspa/website/new/'
 if(!location.href.startsWith(home)||!document.querySelector('meta[name="robots" i]')?.content.toLowerCase().includes('noindex'))return
 const endpoint='https://dashboard.amormedspa.com/dev-photos/v1/'
 const path=location.pathname.slice(new URL(home).pathname.length).replace(/index\.html$/,'')||'./'
 const applied=new Map(),pending=new Map(),style=document.createElement('style')
 style.textContent=`
 html body [data-dev-placement]:is([data-shot],.ft-logo){
   background-image:var(--dev-photo)!important;background-position:center!important;background-size:cover!important;
   background-repeat:no-repeat!important;border:0!important;color:transparent!important;font-size:0!important}
 html body .ft-logo[data-dev-placement]{background-size:contain!important}
 html body .brand:has(img[data-dev-placement])::before,
 html body [data-dev-placement]:is([data-shot],.ft-logo)::before,
 html body [data-dev-placement]:is([data-shot],.ft-logo)::after{display:none!important}
 html body .brand img[data-dev-placement]{opacity:1!important}`
 document.head.append(style)
 function forget(el){
  const old=applied.get(el)
  if(!old)return
  // Drop the retired URL before restoring referrer and CORS attributes.
  // Changing those flags on a live src can re-request a revoked photo.
  if(el.tagName==='IMG')el.removeAttribute('src')
  for(const [node,attr,value] of old.attrs){
   if(value===null)node.removeAttribute(attr)
   else node.setAttribute(attr,value)
  }
  el.style.removeProperty('--dev-photo')
  delete el.dataset.devPlacement
  delete el.dataset.devRev
  applied.delete(el)
 }
 function display(el,entry,url){
  forget(el)
  const attrs=[]
  function set(node,key,value){
   if(!node)return
   attrs.push([node,key,node.getAttribute(key)])
   if(value===null)node.removeAttribute(key)
   else node.setAttribute(key,value)
  }
  const alt=(entry.stock?'Envato preview for evaluation · ':'')+entry.alt
  const original=el.getAttribute('src')
  if(el.tagName==='IMG'){
   for(const node of [el,...(el.closest('picture')?.querySelectorAll('source')||[])])set(node,'srcset',null)
   set(el.closest('a.cp-photo'),'href',url)
   set(el,'alt',alt)
   set(el,'referrerpolicy','no-referrer')
   set(el,'crossorigin','anonymous')
   set(el,'src',url)
  }else{
   el.style.setProperty('--dev-photo','url("'+url+'")')
   set(el,'aria-label',alt)
  }
  set(el,'title',entry.stock?'Envato · Development review only':alt)
  el.dataset.devPlacement=entry.id
  el.dataset.devRev=entry.rev
  applied.set(el,{attrs,original})
 }
 function replace(el,entry){
  if(applied.has(el)&&el.dataset.devRev===entry.rev||pending.get(el)?.rev===entry.rev)return
  const url=endpoint+'images/'+entry.rev+'.webp'
  const image=new Image()
  image.crossOrigin='anonymous'
  image.referrerPolicy='no-referrer'
  const job={rev:entry.rev,image}
  pending.set(el,job)
  image.onload=()=>{
   if(pending.get(el)!==job)return
   pending.delete(el)
   if(el.isConnected)display(el,entry,url)
  }
  image.onerror=()=>{
   if(pending.get(el)!==job)return
   pending.delete(el)
   forget(el)
  }
  image.src=url
 }
 let entries=[],updating=false,scheduled=false,ready=false
 function paint(){
  const shots=new Map(),images=new Map(),active=new Set()
  for(const entry of entries){
   if(entry.src)images.set(entry.src,entry)
   else shots.set(entry.id,entry)
  }
  for(const el of document.querySelectorAll('img,[data-shot],.ft-logo')){
   const src=applied.get(el)?.original||el.getAttribute('src')
   const row=el.classList.contains('ft-logo')?entries.find(x=>x.id==='IM-E7E3583E'):
     el.dataset.shot?shots.get(el.dataset.shot):src==='media/amor-med-spa-aesthetics-logo.webp'?
     entries.find(x=>x.id==='IM-C82EB75D'):images.get(src)
   if(!row)continue
   active.add(el)
   replace(el,row)
  }
  for(const el of pending.keys())if(!active.has(el))pending.delete(el)
  for(const el of applied.keys())if(!active.has(el))forget(el)
 }
 function repaint(){
  if(!ready||scheduled||!entries.length)return
  scheduled=true
  requestAnimationFrame(()=>{scheduled=false;paint()})
 }
 async function refresh(){
  if(updating||document.hidden)return
  updating=true
  const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),8000)
  try{
   const response=await fetch(endpoint+'index.json',{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',redirect:'error',signal:abort.signal})
   if(!response.ok)return
   const data=await response.json()
   if(data.version!==1||!Array.isArray(data.photos))return
   entries=data.photos.filter(x=>x&&typeof x.alt==='string'&&typeof x.src==='string'&&
    /^[A-Za-z0-9_-]{1,96}$/.test(x.id)&&/^[a-f0-9]{32}$/.test(x.rev)&&
    (x.area==='Pages'?x.path===path:x.area==='Shared'||x.area==='Menus'))
   if(ready)paint()
  }catch{
   // Keep the shipped page usable if the photo service is offline.
  }finally{clearTimeout(timeout);updating=false}
 }
 function start(){
  ready=true
  new MutationObserver(repaint).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src','data-shot']})
  paint()
 }
 // Let ?media= links locate their original filename before replacing the image.
 const marker=document.querySelector('script[src*="media-targets.js"]')
 if(marker&&document.readyState!=='complete'){
  const resume=()=>{if(!ready)start()}
  marker.addEventListener('load',resume,{once:true})
  marker.addEventListener('error',resume,{once:true})
  setTimeout(resume,1800)
 }else start()
 refresh()
 addEventListener('pageshow',e=>{if(e.persisted)refresh()})
 addEventListener('focus',refresh)
 document.addEventListener('visibilitychange',refresh)
 setInterval(refresh,15000)
})()
