/** Marks the step of today in the timeline and lets the steps come in one by one */
export default function hackathonTimeline() {
  const o = document.querySelector('ol.tl');
  if (!o) return;
  const L = [...o.children],
    n = new Date(),
    p = (v) => String(v).padStart(2, '0'),
    d = n.getFullYear() + '-' + p(n.getMonth() + 1) + '-' + p(n.getDate());
  let c = L.findIndex((l) => l.dataset.from <= d && d <= l.dataset.to);
  if (c < 0 && d <= L[L.length - 1].dataset.to)
    L.forEach((l, i) => {
      if (l.dataset.from <= d) c = i;
    });
  L.forEach((l, i) => {
    if ((d > l.dataset.to && i !== c) || i < c) l.classList.add('done');
  });
  if (c >= 0) {
    L[c].classList.add('now');
    L[c].setAttribute('aria-current', 'step');
  }
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !('IntersectionObserver' in window)) return;
  o.classList.add('go');
  new IntersectionObserver(
    (e, s) => {
      if (e.some((x) => x.isIntersecting)) {
        o.classList.add('in');
        s.disconnect();
      }
    },
    { threshold: 0.2 },
  ).observe(o);
}
