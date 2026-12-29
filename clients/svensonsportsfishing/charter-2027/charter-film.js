(()=>{
  const dialog=document.querySelector('.sv-film-dialog');
  const player=dialog.querySelector('video');
  const link=document.querySelector('.sv-film-link');
  const hash=link.hash;
  const clear=()=>history.replaceState(history.state,'',location.pathname+location.search);
  function open(){
    if(location.hash!==hash){if(dialog.open)dialog.close();return}
    if(!dialog.showModal){location.replace(player.dataset.src);return}
    if(dialog.open)return;
    dialog.showModal();
    dialog.scrollTop=0;
    if(!player.src)player.src=player.dataset.src;
    player.muted=true;
    player.currentTime=0;
    player.play().catch(()=>{}); // Browsers can require a tap on the native Play control.
  }
  dialog.addEventListener('close',()=>{
    player.pause();
    if(location.hash===hash)clear();
    if(!link.closest('[inert]'))link.focus({preventScroll:true});
  });
  dialog.addEventListener('click',e=>{
    if(e.target===dialog&&dialog.open)dialog.close();
  });
  link.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button)return;
    e.preventDefault();
    history.replaceState(history.state,'',hash);
    open();
  });
  window.addEventListener('hashchange',open);
  window.addEventListener('pageshow',open);
  window.addEventListener('pagehide',()=>player.pause());
  open();
})();
