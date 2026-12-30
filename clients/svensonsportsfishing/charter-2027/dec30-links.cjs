'use strict';
const fs=require('node:fs'),path=require('node:path');
const further={
  'ketchikan-salmon-fishing':['/blog/king-salmon-stamp/','When a king stamp belongs on your license'],
  'fishing-license':['/blog/king-salmon-stamp/','Check stamp dates before you buy'],
  'cruise-ship-fishing':['/blog/three-hour-salmon-trip/','How much time does the three-hour tour take ashore?'],
  'all-day-fishing-charters':['/blog/two-mornings-or-one-full-day/','Weigh two short outings against one long charter'],
  'ketchikan-fishing-charters':['/#booking-easy','Compare all private rates in the homepage planner']
};
module.exports.prepare=out=>{
  for(const [key,[url,title]] of Object.entries(further)){
    const file=path.join(out,key,'index.html'),html=fs.readFileSync(file,'utf8');
    const note=/<aside class="max rule-note">[\s\S]*?<div>/;
    if(!note.test(html))throw Error(key+' needs a planning note');
    fs.writeFileSync(file,html.replace(note,match=>match+'<a href="'+url+'">'+title+'</a>'));
  }
  const file=path.join(out,'ketchikan/index.html'),html=fs.readFileSync(file,'utf8');
  const guides={'parks-public-lands':'Trails and public lands','safety-guide':'Trip safety checklist','safety-survival':'Backcountry preparation','alaska-hunting-guide':'Hunting around Ketchikan'};
  const nav='<div class="max follow-links"><h2>Related guides</h2>';
  if(!html.includes(nav))throw Error('Missing Ketchikan related guides');
  fs.writeFileSync(file,html.replace(nav,nav+Object.entries(guides).map(([url,label])=>'<a class="text-link" href="/'+url+'/">'+label+'</a>').join('')));
  const links={
    'boats-and-gear':['For days away from the charter',['directory/outdoors/fishing-rentals','Rent fishing gear for an independent outing'],['directory/outdoors/equipment-rentals','Find equipment for a day ashore']],
    'policies':['Website and booking terms',['terms','Read the terms that apply to site visitors']],
    'cruise-ship-fishing':['Breakfast before the boat leaves',['directory/food/bakeries','Pick up pastries for the crossing'],['directory/food/cafes','Find a café near your stop']],
    'inside-ketchikan':['A walk through town',['directory/food/breweries','Explore local breweries'],['directory/shop/native-art','Browse Alaska Native art in Ketchikan'],['news/arts-culture','Catch up on the local arts calendar']],
    'alaska-hunting-guide':['Before and after a hunt',['directory/outdoors/hunting-outfitters','Find a local hunting outfitter'],['directory/game-care/game-meat-processing','Ask a processor about game meat'],['directory/game-care/taxidermists','Contact a Ketchikan taxidermist']],
    'parks-public-lands':['Roadside stops on Revillagigedo Island',['directory/local-services/fuel','Locate fuel along your route'],['directory/stay/rv-parks','Plan an overnight RV stop']],
    'safety-guide':['Health services in town',['directory/local-services/pharmacy','Check local pharmacy options'],['directory/local-services/medical','Find medical care in Ketchikan'],['travel-guides/visitor-safety','Read the visitor safety guide']],
    'ketchikan':['Help planning your visit',['directory/local-services/visitor-centers','Get advice from a visitor center'],['accessibility-statement','Get help using this site'],['news/visitor-notices','Check notices for travelers']],
    'what-to-bring':['Items you can rent locally',['directory/outdoors/equipment-rentals','Look up outdoor gear rentals'],['directory/outdoors/fishing-rentals','Find tackle for fishing on your own']],
    'photos-videos':['Views from the water and the air',['directory/outdoors/wildlife-viewing','Explore wildlife viewing trips'],['directory/tours/helicopter','Compare helicopter tours']],
    'listing-policy':['For directory partners',['advertise','Ask about promoting a Ketchikan business']],
    'trip-planning':['Where to stay and when to visit',['directory/stay/vacation-rentals','Find a vacation rental for your group'],['events/blueberry-arts-festival-2027','Plan around the 2027 Blueberry Arts Festival']],
    'contact':['Before you share details with us',['privacy','How we handle your information'],['terms','Read the terms for using this website']]
  };
  for(const [key,[heading,...items]] of Object.entries(links)){
    const f=path.join(out,key,'index.html'),body=fs.readFileSync(f,'utf8');
    const section='<div class="max follow-links sv-next"><h2>'+heading+'</h2>'+items.map(([url,label])=>{
      if(!fs.existsSync(path.join(out,url,'index.html')))throw Error('Missing destination '+url);
      return '<a class="text-link" href="/'+url+'/">'+label+'</a>';
    }).join('')+'</div>';
    if(!body.includes('</main>'))throw Error('Missing main in '+key);
    fs.writeFileSync(f,body.replace('</main>',section+'</main>'));
  }
};
