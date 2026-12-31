'use strict'
const pages={
 'book/index.html':['booking','Appointments','Request Booking Help','Tell us what you’d like to book. Reception will follow up about availability. To reserve a time directly, use the online calendar.','Send Booking Request'],
 'contact/index.html':['contact','Amor Reception','Ask the Studio','Send a general question to the team in St. George. For urgent matters, please call reception.','Send My Question'],
 'memberships/index.html':['lead','Memberships','Ask About Memberships','Tell us which benefits or options you’d like to compare.','Ask About Memberships'],
 'special-offers/index.html':['lead','Offers','Ask About an Offer','Ask the studio about dates, eligibility or the terms of an offer.','Ask About an Offer'],
 'training/index.html':['lead','Training','Ask About Training','Tell us which course interests you and what you’d like to know.','Ask About Training'],
 'shop/index.html':['lead','Retail','Ask About a Product','Tell us which product you’d like to ask about.','Ask About a Product'],
 'gift-cards/index.html':['lead','Gift cards','Ask About Gift Cards','Ask about how to buy or redeem an Amor gift card.','Ask About Gift Cards'],
 'payment-plans/index.html':['lead','Payment plans','Ask About Payment Plans','Ask about the available options. Please leave out financial and account details.','Ask About Payment Plans']
}
module.exports=function inquiry(page,html){
 if(!Object.hasOwn(pages,page))return html
 const [kind,topic,heading,description,cta]=pages[page]
 const field=(name,title,auto,type='text',limit=90)=>'<label>'+title+'<input required type="'+type+'" name="'+name+'" maxlength="'+limit+'" autocomplete="'+auto+'"></label>'
 const block=`<section id="amor-inquiry" class="wrap" data-topic="${topic}" data-kind="${kind}" aria-labelledby="ai-title">
 <div><span class="ai-topic"></span><h2 id="ai-title">${heading}</h2><p>${description}</p>
 <p>Amor stores your request in its private dashboard. Leave out medical, payment and other sensitive details. <a href="privacy-policy/">Privacy policy</a></p></div>
 <div><form method="post" action="https://dashboard.amormedspa.com/api/site/v1/request">
 ${field('firstName','First Name','given-name')}${field('lastName','Last Name','family-name')}
 ${field('email','Email','email','email',254)}${field('phone','Phone','tel','tel',24)}
 <label class="ai-wide">Message${kind==='contact'?'':' (optional)'}<textarea name="message" autocomplete="off" rows="3" maxlength="800" ${kind==='contact'?'required':''}></textarea></label>
 <label class="ai-wide ai-option"><input type="checkbox" name="callback">Amor may call or text me about this request. Otherwise, please email me.</label>
 <button type="submit" class="btn ai-wide" disabled>${cta} ›</button></form>
 <div role="status" tabindex="-1"></div><div class="ai-thanks" tabindex="-1" hidden><h3>Request Received</h3>
 <p>Thank you. Your request is with Amor’s team.${kind==='booking'?' Please wait for confirmation before coming in. No appointment has been reserved.':''}</p></div>
 <noscript>Please enable JavaScript or call reception to send a request.</noscript></div></section>`
 if(kind==='lead')return html.replace('</main>',block+'</main>')
 const start=html.indexOf('<section class="intro inside-intro"')
 const at=start>=0?start:html.indexOf('</main>')
 return html.slice(0,at)+block+html.slice(at)
}
