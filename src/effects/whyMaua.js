export default function whyMaua() {
  const l = document.querySelector('.yl'),
    p = document.querySelector('.ym');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    l.classList.add('w');
    p.classList.add('w');
    const o = new IntersectionObserver(
      (e) => {
        if (e.some((x) => x.isIntersecting)) {
          l.classList.remove('w');
          p.classList.remove('w');
          o.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    o.observe(l);
  }
}
