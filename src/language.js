/* Remembers the chosen language. The English pages send a visitor on to the last choice, or to Dutch when the
   time zone or browser is Dutch. Runs before anything else on the page */
(() => {
  const page = document.currentScript.dataset.page;
  const K = 'maua-lang',
    get = () => {
      let v = '';
      try {
        v = localStorage.getItem(K) || '';
      } catch (e) {}
      return v || (/^maua-lang=(en|nl|id)$/.exec(window.name) || [])[1] || '';
    };
  addEventListener(
    'click',
    (e) => {
      const a = e.target.closest && e.target.closest('a[hreflang]');
      if (!a || !/^(en|nl|id)$/.test(a.hreflang)) return;
      try {
        localStorage.setItem(K, a.hreflang);
      } catch (x) {}
      window.name = K + '=' + a.hreflang;
    },
    true,
  );
  if (document.documentElement.lang !== 'en') return;
  let zone = '';
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch (e) {}
  const to = get() || (zone === 'Europe/Amsterdam' || /^nl\b/i.test(navigator.language || '') ? 'nl' : 'en');
  if (to !== 'en') location.replace(page + '-' + to + '.html' + location.search + location.hash);
})();
