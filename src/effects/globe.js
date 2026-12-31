export default function globe() {
  const el = document.getElementById('globe'),
    sec = document.getElementById('research');
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    import('./globeScene.js')
      .then((m) => m.mount(el, { still: matchMedia('(prefers-reduced-motion: reduce)').matches }))
      .catch(() => {});
  };
  new IntersectionObserver(
    (l, o) => {
      if (!l.at(-1).isIntersecting) return;
      o.disconnect();
      go();
    },
    { rootMargin: '1800px' },
  ).observe(el);
  if (!navigator.connection?.saveData)
    addEventListener('load', () => setTimeout(() => (window.requestIdleCallback || setTimeout)(go), 1200));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(
      (l) => {
        let n = 0;
        l.forEach((x) => {
          if (!x.isIntersecting && x.boundingClientRect.top > 0) return;
          io.unobserve(x.target);
          x.target.style.transitionDelay = n++ * 140 + 'ms';
          x.target.classList.remove('rv');
        });
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    sec.querySelectorAll('.ab>div:first-child>*,.gb3,.via').forEach((e) => {
      if (e.getBoundingClientRect().top > innerHeight) {
        e.classList.add('rv');
        io.observe(e);
      }
    });
  }
}
