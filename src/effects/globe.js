export default function globe() {
  const el = document.getElementById('globe');
  new IntersectionObserver(
    (l, o) => {
      if (!l.at(-1).isIntersecting) return;
      o.disconnect();
      import('./globeScene.js')
        .then((m) => m.mount(el, { still: matchMedia('(prefers-reduced-motion: reduce)').matches }))
        .catch(() => {});
    },
    { rootMargin: '900px' },
  ).observe(el);
}
