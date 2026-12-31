/* Cookie bar for the new site. Same texts, storage key and API as maua.ai/consent.js, so a choice made there stays valid.
   Google Analytics only loads on maua.ai and only after Accept. Snitcher is not on these pages yet: when its snippet
   (with waitForConsent) is added, this file passes the choice on to it. */
export default function consent() {
  if (window.mauaConsent) return;
  const GA = 'G-9S59QVTGEF',
    KEY = 'maua-consent',
    YEAR = 365 * 864e5,
    LIVE = /(^|\.)maua\.ai$/.test(location.hostname);
  const T = {
      en: [
        'Can we count your visit? Google Analytics shows us which pages get read and which link brought you here. Snitcher shows which organisations visit the site, at company level, from the IP address of the network. Accept and Snitcher remembers your visit across sessions. Decline and Google Analytics does not run, and Snitcher only counts the visit without remembering you.',
        'Accept',
        'Decline',
        'Privacy',
        'Cookie choice',
      ],
      nl: [
        'Mogen we je bezoek tellen? Google Analytics laat ons zien welke pagina’s gelezen worden en via welke link je hier kwam. Snitcher laat zien welke organisaties de site bezoeken, op bedrijfsniveau, via het IP-adres van het netwerk. Met Accepteren onthoudt Snitcher je bezoek over sessies. Weiger je, dan draait Google Analytics niet en telt Snitcher alleen het bezoek, zonder je te onthouden.',
        'Accepteren',
        'Weigeren',
        'Privacy',
        'Cookiekeuze',
      ],
      id: [
        'Bolehkah kami menghitung kunjungan Anda? Google Analytics menunjukkan halaman mana yang dibaca dan tautan mana yang membawa Anda ke sini. Snitcher menunjukkan organisasi mana yang mengunjungi situs ini, di tingkat perusahaan, lewat alamat IP jaringan. Jika Anda menerima, Snitcher mengingat kunjungan Anda antar sesi. Jika Anda menolak, Google Analytics tidak berjalan dan Snitcher hanya menghitung kunjungan tanpa mengingat Anda.',
        'Terima',
        'Tolak',
        'Privasi',
        'Pilihan cookie',
      ],
    },
    t = T[document.documentElement.lang.slice(0, 2)] || T.en;
  const S = {
    en: [
      'We count visits with Google Analytics and Snitcher, which shows which organisations visit.',
      'Details',
    ],
    nl: [
      'We tellen bezoeken met Google Analytics en Snitcher, dat laat zien welke organisaties langskomen.',
      'Details',
    ],
    id: [
      'Kami menghitung kunjungan dengan Google Analytics dan Snitcher, yang menunjukkan organisasi mana yang berkunjung.',
      'Detail',
    ],
  };
  let mem = null,
    bar = null,
    ga = false,
    back = null;
  const read = () => {
    let c = mem;
    try {
      const r = localStorage.getItem(KEY);
      c = r ? JSON.parse(r) : mem;
    } catch (e) {}
    return c && c.v === 1 && /^(granted|denied)$/.test(c.analytics) && Date.now() - Date.parse(c.at) < YEAR
      ? c.analytics
      : null;
  };
  const write = (v) => {
    mem = { v: 1, analytics: v, at: new Date().toISOString() };
    try {
      localStorage.setItem(KEY, JSON.stringify(mem));
    } catch (e) {}
  };
  const clean = () =>
    document.cookie.split(';').forEach((p) => {
      const n = p.split('=')[0].trim();
      if (/^_g(id|a$|a_)/.test(n))
        ['', '; domain=' + location.hostname, '; domain=.maua.ai'].forEach((d) => {
          document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
    });
  const load = () => {
    if (ga || !LIVE) return;
    ga = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted',
    });
    gtag('js', new Date());
    gtag('config', GA, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.append(s);
  };
  const tell = (v) => {
    try {
      if (window.Snitcher) window.Snitcher[v === 'granted' ? 'giveCookieConsent' : 'denyCookieConsent']();
    } catch (e) {}
  };
  const hide = () => {
    if (bar) bar.remove();
    bar = null;
    if (back) back.focus({ preventScroll: true });
    back = null;
  };
  const choose = (v) => {
    const was = read();
    write(v);
    tell(v);
    hide();
    if (v === 'granted') return load();
    clean();
    if (ga || (was === 'granted' && LIVE)) {
      window['ga-disable-' + GA] = true;
      location.reload();
    }
  };
  const show = (from) => {
    if (bar) {
      bar.querySelector('button').focus();
      return;
    }
    back = from || null;
    bar = document.createElement('section');
    bar.id = 'ck';
    bar.setAttribute('aria-label', t[4]);
    const [short, more] = S[document.documentElement.lang.slice(0, 2)] || S.en;
    bar.innerHTML = `<style>#ck{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:90;box-sizing:border-box;width:min(360px,calc(100vw - 24px));max-height:calc(100svh - 24px);overflow:auto;padding:12px 14px;border-radius:14px;background:rgba(255,253,249,.72);-webkit-backdrop-filter:blur(16px) saturate(1.5);backdrop-filter:blur(16px) saturate(1.5);border:1px solid rgba(255,255,255,.65);color:#181814;font:400 13px/1.4 Archivo,sans-serif;box-shadow:0 10px 30px -10px rgba(0,0,0,.45);animation:ckin .55s cubic-bezier(.16,1,.3,1) both}@keyframes ckin{from{transform:translateY(130%)}}@media(prefers-reduced-motion:reduce){#ck{animation:none}}#ck p{margin:0}#ck a{color:inherit;text-underline-offset:3px;white-space:nowrap}#ck summary{width:max-content;margin-top:4px;cursor:pointer;text-decoration:underline;text-underline-offset:3px}#ck details p{margin-top:6px}#ck span{display:flex;gap:8px;margin-top:10px}#ck button{flex:1;min-height:36px;border:1.5px solid #181814;border-radius:8px;background:none;color:#181814;font:700 13px 'Archivo Narrow',Archivo,sans-serif;letter-spacing:.8px;text-transform:uppercase;cursor:pointer;transition:background .2s,color .2s}#ck button:hover{background:#181814;color:#fffdf9}#ck :focus-visible{outline:3px solid #cc0000;outline-offset:2px}</style><p>${short} <a href="https://maua.ai/privacy">${t[3]}</a></p><details><summary>${more}</summary><p>${t[0]}</p></details><span><button type="button">${t[1]}</button><button type="button">${t[2]}</button></span>`;
    document.body.append(bar);
    const [a, d] = bar.querySelectorAll('button');
    a.onclick = () => choose('granted');
    d.onclick = () => choose('denied');
    if (from) a.focus();
  };
  window.mauaConsent = { open: () => show(document.activeElement), status: () => read() || 'unset' };
  // On the home page the bar waits until the opening animation is done (html loses the class "pre")
  const later = () => {
    const R = document.documentElement,
      ask = () => {
        if (!bar && !read()) show();
      };
    if (!R.classList.contains('pre')) return ask();
    let t = 0;
    const mo = new MutationObserver(() => {
        if (!R.classList.contains('pre')) end();
      }),
      end = () => {
        mo.disconnect();
        clearTimeout(t);
        ask();
      };
    mo.observe(R, { attributes: true, attributeFilter: ['class'] });
    t = setTimeout(end, 12000);
  };
  const start = () => {
    document
      .querySelectorAll('[data-maua-consent-open]')
      .forEach((b) => b.addEventListener('click', () => show(b)));
    const c = read();
    if (c) tell(c);
    if (c === 'granted') load();
    else {
      clean();
      if (!c) later();
    }
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
}
