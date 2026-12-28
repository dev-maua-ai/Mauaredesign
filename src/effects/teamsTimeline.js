export default function teamsTimeline() {
  const t = document.querySelector('.tl'),
    L = [...t.children],
    S = (i) =>
      L.forEach((l, n) => {
        l.classList.toggle('on', n <= i);
        l.classList.toggle('at', n === i);
      });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    t.style.setProperty('--p', 1);
    L.forEach((l) => l.classList.add('on'));
  } else {
    let vis = false,
      w = [];
    const go = () => {
        if (vis && !document.hidden) {
          w.forEach((f) => f());
          w = [];
        }
      },
      seen = () => (vis && !document.hidden ? 0 : new Promise((f) => w.push(f))),
      wait = async (m) => {
        await seen();
        await new Promise((f) => setTimeout(f, m));
        await seen();
      };
    new IntersectionObserver(
      (l) => {
        vis = l.at(-1).isIntersecting;
        go();
      },
      { threshold: 0.4 },
    ).observe(t);
    document.addEventListener('visibilitychange', go);
    const to = (i) => {
      const a = t.getBoundingClientRect(),
        b = L[i].getBoundingClientRect(),
        v = a.width < 760 && getComputedStyle(L[0]).display === 'grid';
      return v ? Math.min(1, (b.top - a.top) / (a.height - 60)) : (b.left - a.left) / a.width;
    };
    (async () => {
      for (;;) {
        t.classList.add('now');
        t.style.setProperty('--p', 0);
        S(-1);
        await wait(400);
        t.classList.remove('now');
        for (let i = 0; i < 4; i++) {
          if (i) {
            t.style.setProperty('--p', to(i));
            await wait(950);
          }
          S(i);
          await wait(i < 3 ? 1900 : 0);
        }
        t.style.setProperty('--p', 1);
        await wait(6500);
      }
    })();
  }
}
