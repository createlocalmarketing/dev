(()=>{
  const origin='__FRAME_ORIGIN__';
  const frame=document.getElementById('app');
  const staff=frame.dataset.page==='review'||new URLSearchParams(location.search).has('staff')||!!location.hash;
  const section=/^#[a-z0-9-]{1,40}$/i;
  const loading=document.getElementById('loading');
  const timeout=setTimeout(()=>{
    document.getElementById('message').textContent='The dashboard is taking longer than expected.';
    document.getElementById('retry').hidden=false;
  },14000);
  window.addEventListener('message',event=>{
    if(event.origin!==origin||event.source!==frame.contentWindow)return;
    if(event.data?.type==='svenson:staff-login'&&!staff){
      location.replace('/account/');
      return;
    }
    if(event.data?.type!=='svenson:staff-ready')return;
    clearTimeout(timeout);
    loading.hidden=true;
    const hash=event.data.section;
    if((hash===''||section.test(hash))&&hash!==location.hash)history.replaceState(null,'',location.pathname+location.search+hash);
  });
  const route=frame.dataset.page==='review'?'/frame/review/':'/frame/dashboard.html';
  frame.src=origin+route+(staff?'?staff':'')+(section.test(location.hash)?location.hash:'');
})();
