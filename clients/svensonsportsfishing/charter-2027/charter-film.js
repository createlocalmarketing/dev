(()=>{
  const dialog=document.querySelector('.sv-film-dialog');
  const player=dialog.querySelector('video');
  const link=document.querySelector('.sv-film-link');
  const hash=link.hash;
  const clear=()=>history.replaceState(history.state,'',location.pathname+location.search);
  const sound=dialog.querySelector('.sv-sound');
  let attempt=0;
  async function start(){
    const id=++attempt;
    player.muted=false;
    sound.hidden=true;
    try{await player.play()}
    catch(err){
      if(id!==attempt||!dialog.open||err.name!=='NotAllowedError')return;
      // A fresh navigation may not carry the original click's audio permission.
      sound.textContent='Turn sound on';
      sound.hidden=false;
      player.muted=true;
      if(player.textTracks[0])player.textTracks[0].mode='showing';
      try{await player.play()}catch{sound.textContent='Play with sound'}
    }
  }
  sound.addEventListener('click',()=>{
    if(player.textTracks[0])player.textTracks[0].mode='disabled';
    start();
  });
  player.addEventListener('volumechange',()=>{if(!player.muted)sound.hidden=true});
  player.addEventListener('ended',()=>{sound.hidden=true});
  function open(){
    if(location.hash!==hash){if(dialog.open)dialog.close();return}
    if(!dialog.showModal){location.replace(player.dataset.src);return}
    if(dialog.open)return;
    dialog.showModal();
    dialog.scrollTop=0;
    if(!player.src)player.src=player.dataset.src;
    player.currentTime=0;
    start();
  }
  dialog.addEventListener('close',()=>{
    ++attempt;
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
