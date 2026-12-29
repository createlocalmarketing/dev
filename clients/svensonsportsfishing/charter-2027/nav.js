
/* Public account link and language guides. The account service owns the session. */
;(() => {
  const utility = document.querySelector('header .utility .max');
  const mast = document.querySelector('header.mast .frame');
  const bar = utility || mast;
  if (!bar || bar.querySelector('.sv-guides') || (mast && !mast.querySelector('a.back'))) return;
  const copy = {
    en: ['English', 'Log in', 'My trips', 'Staff sign-in', 'Trip guide language', 'Trip guides'],
    es: ['Español', 'Iniciar sesión', 'Mis viajes', 'Acceso del personal', 'Idioma de la guía', 'Guías de viaje'],
    fr: ['Français', 'Connexion', 'Mes sorties', 'Accès équipe', 'Langue du guide', 'Guides de voyage'],
    de: ['Deutsch', 'Anmelden', 'Meine Reisen', 'Team-Anmeldung', 'Reiseführer auswählen', 'Reiseführer'],
    ja: ['日本語', 'ログイン', 'マイページ', 'スタッフ専用', '旅行ガイドの言語', '旅行ガイド']
  };
  const lang = document.documentElement.lang.split('-')[0].toLowerCase();
  const key = Object.hasOwn(copy, lang) ? lang : 'en';
  const [name, loginText, tripsText, staffText, languageLabel, guidesLabel] = copy[key];
  const lineIcon = (d, cls) => '<svg class="'+cls+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'"/></svg>';
  const stars = Array.from({length: 9}, (_, row) =>
    Array.from({length: row % 2 ? 5 : 6}, (_, i) =>
      '<circle cx="'+(2 + i * 4 + (row % 2) * 2)+'" cy="'+(2 + row * 3)+'" r="0.94"/>'
    ).join('')
  ).join('');
  const flags = {
    en: '<path fill="#fff" d="M0 0h52v52H0z"/><path stroke="#bf2840" stroke-width="4" stroke-linecap="butt" d="M0 2h52M0 10h52M0 18h52M0 26h52M0 34h52M0 42h52M0 50h52"/><path fill="#183b79" d="M0 0h24v28H0z"/><g fill="#fff">'+stars+'</g>',
    es: '<path fill="#ae1029" d="M0 0h52v52H0z"/><path fill="#ffc400" d="M0 13h52v26H0z"/><path fill="#ae1029" d="M10 19l3 1 2-4 2 4 3-1-1 4h-8zm0 5h10v6a5 5 0 0 1-10 0z"/><path fill="#fff" d="M10 24h5v5h-5zm5 5h5a5 6 0 0 1-5 6zM7 23h2v10H7zm14 0h2v10h-2z"/><circle fill="#164782" cx="15" cy="29" r="2"/>',
    fr: '<path fill="#fff" d="M0 0h52v52H0z"/><path fill="#002d74" d="M0 0h17.33v52H0z"/><path fill="#ef2939" d="M34.67 0H52v52H34.67z"/>',
    de: '<path fill="#101114" d="M0 0h52v52H0z"/><path fill="#dd161b" d="M0 17.33h52V35H0z"/><path fill="#ffce00" d="M0 34.67h52V52H0z"/>',
    ja: '<path fill="#fff" d="M0 0h52v52H0z"/><circle fill="#bc002d" cx="26" cy="26" r="15.6"/>'
  };
  const flag = code => '<svg class="sv-flag" aria-hidden="true" viewBox="0 0 52 52">'+flags[code]+'</svg>';
  const account = document.createElement('a');
  account.className = 'sv-member';
  account.href = '/account/' + (key === 'en' ? '' : '?lang='+key);
  account.innerHTML = lineIcon('M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-1a7 6 0 0 1 7-6h2a7 6 0 0 1 7 6v1', 'sv-person') + '<span></span>';
  const updateAccount = () => {
    account.lastElementChild.textContent = document.body.dataset.guest === 'signed' ? tripsText : loginText;
  };
  updateAccount();
  window.addEventListener('svenson:account', updateAccount);
  window.addEventListener('pageshow', updateAccount);

  const guides = document.createElement('div');
  guides.className = 'sv-guides';
  guides.lang = account.lang = key;
  guides.innerHTML =
    '<button type="button" class="language sv-switch" aria-label="'+languageLabel+' · '+name+'" title="'+languageLabel+'" aria-expanded="false" aria-controls="sv-languages">'+
      flag(key)+lineIcon('m6 9 6 6 6-6','sv-chevron')+
    '</button><div class="sv-languages" id="sv-languages" hidden><strong>'+guidesLabel+'</strong>'+
    Object.entries(copy).map(([code, labels]) =>
      '<a lang="'+code+'" hreflang="'+code+'" href="/'+(code === 'en' ? 'trip-planning' : code)+'/"'+(code === key ? ' aria-current="true"' : '')+'>'+
        flag(code)+labels[0]+(code === key ? lineIcon('m4 12 5 5L20 6','sv-checked') : '')+
      '</a>').join('')+'</div>';

  const original = bar.querySelector('button[data-open="language"]');
  if (original) original.replaceWith(account, guides);
  else bar.append(account, guides);
  document.querySelector('dialog#language')?.remove();
  const button = guides.firstElementChild;
  const panel = guides.lastElementChild;
  const links = Array.from(panel.querySelectorAll('a'));
  const toggle = open => {
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => toggle(panel.hidden));
  guides.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) {
      event.preventDefault();
      toggle(false);
      button.focus();
    }
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    toggle(true);
    const idx = links.indexOf(event.target);
    const last = links.length - 1;
    const next = {Home: 0, End: last, ArrowUp: idx <= 0 ? last : idx - 1, ArrowDown: idx >= last ? 0 : idx + 1};
    links[next[event.key]].focus();
  });
  const dismiss = event => { if (!panel.hidden && !guides.contains(event.target)) toggle(false); };
  document.addEventListener('click', dismiss);
  document.addEventListener('focusin', dismiss);
  window.addEventListener('pagehide', () => toggle(false));
  window.addEventListener('scroll', () => {
    if (!panel.hidden && button.getBoundingClientRect().bottom <= 0) toggle(false);
  }, {passive:true});

  const footer = document.querySelector('footer .foot-end') || (mast && document.querySelector('footer'));
  if (footer) {
    const staff = document.createElement('a');
    staff.className = 'sv-staff';
    staff.lang = key;
    staff.href = '/dashboard/?staff';
    staff.innerHTML = lineIcon('M5 10h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0V7a5 5 0 1 1 10 0v3m-5 4v3', 'sv-lock') + staffText;
    const demo = footer.querySelector('a[href$="dashboard.html"]:not(#dashboard)');
    if (demo) demo.replaceWith(staff);
    else footer.append(staff);
  }
})();
