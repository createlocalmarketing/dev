;(() => {
  'use strict';
  const host=document.querySelector('[data-inline-planner]');
  if(!host || !host.attachShadow || !window.Svenson) return;
  // Keep the existing planner's headings, buttons and event handlers separate
  // from page navigation and carousel controls, which also use data-go.
  const app=host.querySelector('.sv-book-app');
  const root=host.attachShadow({mode:'open'});
  const fallback=document.createElement('slot');
  root.append(fallback);
  const styles=['/book.css?v=2026123021','/booking-inline.css?v=2026123017','/charter-brand.css?v=2026123017'].map(url=>{
    const link=document.createElement('link');
    link.rel='stylesheet';
    link.href=url;
    return new Promise((resolve,reject)=>{
      link.onload=resolve;
      link.onerror=reject;
      root.append(link);
    });
  });
  root.append(app);
  root.addEventListener('click',event=>{
    const button=event.target.closest('[data-weather]');
    if(button) window.SvensonWeather?.(button.dataset.weather);
  });
  Promise.all(styles).then(()=>{
    fallback.remove();
    app.hidden=false;
  }).catch(()=>{}); // Retain the visible link to the full planner on CSS failure.
})();
