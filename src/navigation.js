/* Hide the opening scene until React has laid it out; removed in src/main.jsx, or after 4 seconds if that never comes */
document.documentElement.classList.add('boot');
setTimeout(() => document.documentElement.classList.remove('boot'), 4000);
/* Smooth change between the two pages: the browser's own page transition, or a fade where that is missing */
{
  const R = document.documentElement,
    vt =
      'onpagereveal' in
      window; /* The logo intro plays only when the site is opened (or reloaded) on the home page, never after another page. Several signs, because storage can be blocked */
  const own = (u) => {
      try {
        const x = new URL(u);
        return (
          x.origin === location.origin &&
          /(index|toolwire|training|hackathon|news|news-(faculty|hackathon|solo|student-test)|software|client-side|contact)(-nl|-id)?\.html$/.test(
            x.pathname,
          )
        );
      } catch (e) {
        return false;
      }
    },
    kind = (performance.getEntriesByType('navigation')[0] || {}).type;
  let via = kind === 'back_forward';
  if (kind !== 'reload') {
    try {
      via =
        via ||
        own(document.referrer) ||
        !!(
          window.navigation &&
          navigation.activation &&
          navigation.activation.from &&
          own(navigation.activation.from.url)
        );
    } catch (e) {}
    try {
      via = via || !!sessionStorage.mauaSeen;
    } catch (e) {}
  }
  try {
    if (sessionStorage.mauaPage) {
      sessionStorage.removeItem('mauaPage');
      via = true;
      if (!vt) R.classList.add('fade');
    }
    sessionStorage.mauaSeen = '1';
  } catch (e) {}
  if (via) R.classList.add('via');
  addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const h = a.getAttribute('href');
    if (
      !/^(index|toolwire|training|hackathon|news|news-(faculty|hackathon|solo|student-test)|software|client-side|contact)(-nl|-id)?\.html/.test(
        h,
      )
    )
      return;
    if (a.getAttribute('aria-current') === 'page') {
      e.preventDefault();
      scrollTo({ top: 0 });
      return;
    }
    try {
      sessionStorage.mauaPage = '1';
      if (a.closest('.lng')) sessionStorage.mauaY = scrollY / Math.max(1, R.scrollHeight - innerHeight);
    } catch (x) {}
    if (!vt && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      e.preventDefault();
      R.classList.add('out');
      setTimeout(() => {
        location.href = a.href;
      }, 270);
    }
  });
  addEventListener('click', (e) =>
    document.querySelectorAll('.lng[open],.sol[open]').forEach((d) => {
      if (!d.contains(e.target) || e.target.closest('.mp a')) d.open = false;
    }),
  );
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape')
      document.querySelectorAll('.lng[open],.sol[open]').forEach((d) => {
        d.open = false;
        d.firstChild.focus();
      });
  });
  /* Our solutions opens on hover with a mouse, on tap or Enter elsewhere */
  addEventListener('DOMContentLoaded', () => {
    const d = document.querySelector('.sol'),
      wide = matchMedia('(min-width:1061px) and (hover:hover)');
    let t = 0;
    if (!d) return;
    d.addEventListener('pointerenter', (e) => {
      if (wide.matches && e.pointerType === 'mouse') {
        clearTimeout(t);
        d.open = true;
      }
    });
    d.addEventListener('pointerleave', (e) => {
      if (wide.matches && e.pointerType === 'mouse') t = setTimeout(() => (d.open = false), 220);
    });
    d.firstChild.addEventListener('click', (e) => {
      if (wide.matches && e.detail && d.matches(':hover')) {
        e.preventDefault();
        d.open = true;
      }
    });
    d.addEventListener('focusout', (e) => {
      if (wide.matches && e.relatedTarget && !d.contains(e.relatedTarget)) d.open = false;
    });
  });
  addEventListener('DOMContentLoaded', () => {
    try {
      const y = sessionStorage.mauaY;
      if (y) {
        sessionStorage.removeItem('mauaY');
        scrollTo({ top: y * (R.scrollHeight - innerHeight), behavior: 'instant' });
      }
    } catch (x) {}
  });
  addEventListener('pageshow', (e) => {
    if (e.persisted) R.classList.remove('out', 'fade');
  });
}
