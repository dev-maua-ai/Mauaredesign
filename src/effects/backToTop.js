export default function backToTop() {
  const u = document.querySelector('.ftr .topb'),
    calm = matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window) {
    u.classList.add('hid');
    new IntersectionObserver((e) => u.classList.toggle('hid', !e.at(-1).isIntersecting), {
      threshold: 0.9,
    }).observe(u.parentNode);
  }
  u.onclick = () => {
    const l = window.lenis;
    if (l && l.scrollTo && !calm.matches) l.scrollTo(0, { duration: 1.4 });
    else scrollTo({ top: 0, behavior: calm.matches ? 'instant' : 'smooth' });
    document.querySelector('.top a')?.focus({ preventScroll: true });
  };
}
