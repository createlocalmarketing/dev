
(() => {
  const form = document.querySelector('#directory-filters');
  const suggest = document.querySelector('#dr-submit');
  if (form) {
    const id = key => document.getElementById(key);
    const clean = s => s.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
    const index = [...document.querySelectorAll('#directory-results [data-cat]')].map(el => ({
      el, tags:el.dataset.cat.split(' '), haystack:clean([el.querySelector('.kp-copy')?.innerText || el.innerText,el.dataset.terms,el.dataset.cat].join(' '))
    }));
    const update = () => {
      const words = clean(id('search').value).split(' ');
      const area = id('area').value;
      const category = id('category')?.value;
      let count = 0;
      for (const {el,tags,haystack} of index) {
        el.hidden = Boolean((category && !tags.includes(category)) || (area && area!==el.dataset.area) || !words.every(w=>haystack.includes(w)));
        count += Number(!el.hidden);
      }
      id('directory-count').textContent = `${count} ${count===1?'place':'places'}`;
      id('directory-none').hidden = count>0;
      const groups = document.querySelector('.dr-groups');
      if (groups) groups.hidden = !!(category || area || words[0]);
    };
    form.hidden = false;
    form.addEventListener('submit', e => {e.preventDefault();update();});
    form.addEventListener('input',update);
    form.addEventListener('change',update);
    form.addEventListener('reset',()=>setTimeout(()=>{update();id('search').focus()},0));
    window.addEventListener('pageshow',update);
    update();
  }
  if (suggest) {
    suggest.hidden = false;
    suggest.addEventListener('submit', e => {
      e.preventDefault();
      const draft = [...new FormData(suggest)].map(([k,v])=>`${k}\n${v.trim()}`).join('\n\n');
      const url = URL.createObjectURL(new Blob([draft],{type:'text/plain;charset=utf-8'}));
      const a = document.createElement('a');
      a.download='Ketchikan-listing.txt';
      a.href=url;
      a.click();
      setTimeout(()=>URL.revokeObjectURL(url),5000);
      suggest.querySelector('[role=status]').textContent='Your draft is ready. Nothing has been sent.';
    });
  }
})();

