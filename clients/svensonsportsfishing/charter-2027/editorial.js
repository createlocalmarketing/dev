(()=>{
  const box=document.querySelector('.ed-shelf');
  const search=box?.querySelector('input[type=search]');
  if(search){
    const cards=Array.from(box.querySelectorAll('.card'));
    search.parentNode.hidden=false;
    search.addEventListener('input',()=>{
      const words=search.value.toLowerCase().trim().split(/\s+/);
      let n=0;
      for(const card of cards){
        const haystack=[...card.querySelectorAll('h3,p')].map(e=>e.textContent).join(' ').toLowerCase();
        card.hidden=!words.every(word=>haystack.includes(word));
        if(!card.hidden)n++;
      }
      box.querySelector('output').textContent=search.value.trim()?(n?n+' of '+cards.length+' topics':'No matches. Try a shorter search or clear this field.'):'';
    });
  }
  const list=document.querySelector('.ed-check');
  if(list){
    const show=()=>list.querySelector('output').textContent=list.querySelectorAll('input:checked').length+' of '+list.querySelectorAll('input').length+' complete';
    list.addEventListener('change',show);
    show();
    const print=list.querySelector('button');
    print.hidden=false;
    print.addEventListener('click',()=>window.print());
  }
})();
