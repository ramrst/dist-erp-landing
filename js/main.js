{
  /* Where the demo form sends requests. Change this to your own address. */
  const CONTACT_EMAIL = 'ramiamine.bachagha@gmail.com';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- i18n ---------- */
  const fr = {
    'js.req': 'Merci de renseigner votre nom, votre entreprise et votre téléphone.',
    'js.sent': "Votre messagerie devrait s'ouvrir avec la demande prête à envoyer. Sinon, écrivez-nous à :",
    'js.subject': 'Demande de démo'
  };
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (!(k in fr)) fr[k] = el.innerHTML; });
  const dict = { fr, ...window.I18N };
  let lang = 'fr';
  const t = k => (dict[lang] && dict[lang][k]) ?? fr[k] ?? k;

  function setLang(l) {
    if (!dict[l]) l = 'fr';
    lang = l;
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    document.title = l === 'fr' ? "Socle — l'ERP de la distribution" : l === 'en' ? 'Socle — the ERP for distribution' : 'Socle — نظام تخطيط موارد التوزيع';
    try { localStorage.setItem('socle-lang', l); } catch (e) {}
    const msg = $('#form-msg'); if (msg) msg.textContent = '';
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  let saved = null;
  try { saved = localStorage.getItem('socle-lang'); } catch (e) {}
  const browser = (navigator.language || 'fr').slice(0, 2);
  if (saved || browser !== 'fr') setLang(saved || (dict[browser] ? browser : 'fr'));

  /* ---------- mobile menu ---------- */
  const burger = $('#burger'), links = $('#links');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    links.classList.toggle('open', open);
  });
  links.addEventListener('click', e => {
    if (e.target.closest('a')) { burger.setAttribute('aria-expanded', 'false'); links.classList.remove('open'); }
  });

  /* ---------- flow stepper ---------- */
  const ic = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const icons = [
    '<path d="M4 5h2l2.2 10h9.6L20 8H7.2"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
    '<path d="M3 9l9-5 9 5v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M8 20v-7h8v7"/>',
    '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
    '<path d="M2 7h11v9H2zM13 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/>',
    '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9v.01M18 15v.01"/>',
    '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>'
  ];
  const steps = $$('#flow button'), panels = $$('.fp');
  steps.forEach((b, i) => { $('i', b).innerHTML = ic(icons[i]); });
  let cur = 0, timer = null;
  function go(i, focus) {
    cur = (i + steps.length) % steps.length;
    steps.forEach((b, j) => {
      b.setAttribute('aria-selected', String(j === cur));
      b.tabIndex = j === cur ? 0 : -1;
      b.classList.toggle('done', j < cur);
    });
    panels.forEach((p, j) => p.classList.toggle('on', j === cur));
    if (focus) steps[cur].focus();
  }
  const stop = () => { clearInterval(timer); timer = null; };
  steps.forEach((b, i) => {
    b.addEventListener('click', () => { stop(); go(i); });
    b.addEventListener('keydown', e => {
      const rtl = document.documentElement.dir === 'rtl';
      if (e.key === 'ArrowRight') { stop(); go(cur + (rtl ? -1 : 1), true); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { stop(); go(cur + (rtl ? 1 : -1), true); e.preventDefault(); }
    });
  });
  go(0);
  if (!reduce) {
    const flowObs = new IntersectionObserver(es => {
      es.forEach(en => {
        if (en.isIntersecting && !timer && !flowObs.stopped) timer = setInterval(() => go(cur + 1), 3800);
        if (!en.isIntersecting) stop();
      });
    }, { threshold: .4 });
    flowObs.observe($('#flow'));
    $('#flow').addEventListener('pointerdown', () => { flowObs.stopped = true; stop(); });
  }

  /* ---------- product tabs ---------- */
  const tabs = $$('#tabs [role=tab]');
  function tab(i, focus) {
    tabs.forEach((b, j) => {
      const on = j === i;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
      $('#' + b.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tabs[i].focus();
  }
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => tab(i));
    b.addEventListener('keydown', e => {
      const rtl = document.documentElement.dir === 'rtl';
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { tab((i + (rtl ? -d : d) + tabs.length) % tabs.length, true); e.preventDefault(); }
    });
  });
  tab(0);

  /* ---------- reveal on scroll ---------- */
  if (!reduce && 'IntersectionObserver' in window) {
    const targets = $$('.sec-h, .pain-row, .tile, .tp-txt, .shot, .ctrl article, .loc li, .roles article, .steps li, .faq details, .field-txt, .phone.big, .cta-in > *');
    targets.forEach(el => el.classList.add('rv'));
    const revealObs = new IntersectionObserver(es => {
      es.forEach(en => {
        if (!en.isIntersecting) return;
        const sibs = [...en.target.parentElement.children];
        en.target.style.transitionDelay = Math.min(sibs.indexOf(en.target), 5) * 60 + 'ms';
        en.target.classList.add('in');
        revealObs.unobserve(en.target);
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(el => revealObs.observe(el));
  }

  /* ---------- nav shadow ---------- */
  const nav = $('#nav');
  addEventListener('scroll', () => { nav.style.boxShadow = scrollY > 8 ? '0 6px 20px rgba(0,0,0,.18)' : 'none'; }, { passive: true });

  /* ---------- demo form ---------- */
  const form = $('#form'), msg = $('#form-msg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const req = ['#f-name', '#f-co', '#f-phone'].map(s => $(s));
    let ok = true;
    req.forEach(inp => { const bad = !inp.value.trim(); inp.setAttribute('aria-invalid', String(bad)); if (bad) ok = false; });
    if (!ok) { msg.textContent = t('js.req'); req.find(i => !i.value.trim()).focus(); return; }
    const vans = $('#f-vans');
    const body = [
      `${t('fm.name')}: ${req[0].value.trim()}`,
      `${t('fm.co')}: ${req[1].value.trim()}`,
      `${t('fm.phone')}: ${req[2].value.trim()}`,
      `${t('fm.vans')}: ${vans.options[vans.selectedIndex].text}`
    ].join('\n');
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t('js.subject') + ' — ' + req[1].value.trim())}&body=${encodeURIComponent(body)}`;
    msg.textContent = t('js.sent') + ' ';
    const a = document.createElement('a');
    a.href = href; a.textContent = CONTACT_EMAIL;
    msg.appendChild(a);
    location.href = href;
  });
}
