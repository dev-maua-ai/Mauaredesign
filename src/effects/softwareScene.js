export default function softwareScene() {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)],
    still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Fit the scene in its half of the screen
  const cell = $('#cell'),
    sc = $('.sc'),
    tall = matchMedia('(max-width:900px) and (orientation:portrait)'),
    fit = () => {
      const W = cell.clientWidth,
        H = cell.clientHeight,
        ph = sc.classList.contains('cs2'),
        w = tall.matches && ph ? 1020 : 1240,
        h = 1010,
        k = Math.min(W / w, (H - 14) / h, 1);
      sc.style.transform = `translate(${(W - 1240 * k) / 2}px,${Math.max(0, (H - h * k) / 2)}px) scale(${k})`;
    };
  new ResizeObserver(fit).observe(cell);
  fit();
  // Waits only count while the scene is on screen
  let on = false,
    w = [];
  const go = () => {
      if (on && !document.hidden) {
        w.forEach((f) => f());
        w = [];
      }
    },
    seen = () => (on && !document.hidden ? 0 : new Promise((r) => w.push(r)));
  new IntersectionObserver(
    (e) => {
      on = e.at(-1).isIntersecting;
      go();
    },
    { threshold: 0.2 },
  ).observe(cell);
  document.addEventListener('visibilitychange', go);
  const wait = async (m) => {
      await seen();
      await new Promise((r) => setTimeout(r, m));
      await seen();
    },
    st = (e, n) => (e.dataset.s = n),
    run = (e, ms) => {
      e.style.setProperty('--len', ms + 'ms');
      st(e, 1);
    };
  const C = $$('.sc .card'),
    cls = (e, c, v) => e.classList.toggle(c, v);
  const N = $$('.nt3'),
    Q = $$('.rq li:not(.ap)'),
    B = $('.rq .go2'),
    W = $('#nw');
  const num = (n) => {
    W.textContent = n;
    W.classList.remove('up');
    void W.offsetWidth;
    W.classList.add('up');
  };
  const play = async () => {
    const up = [2, 5, 7, 10, 11, 14],
      dn = [11, 9, 7, 4, 2, 1];
    for (let i = 0; i < 6; i++) {
      cls(N[i], 'in', 1);
      num(up[i]);
      await wait(i < 2 ? 620 : 400);
    }
    await wait(1700);
    run(C[0], 5600);
    await wait(500);
    for (let i = 0; i < 6; i++) {
      const e = N[i],
        r = Q[i];
      e.style.setProperty('--x', 620 - e.offsetLeft - e.offsetWidth / 2 + 'px');
      e.style.setProperty(
        '--y',
        44 +
          28 +
          74 +
          r.offsetTop -
          Q[0].offsetTop +
          r.offsetHeight / 2 -
          e.offsetTop -
          e.offsetHeight / 2 +
          'px',
      );
      cls(e, 'go', 1);
      await wait(430);
      cls(r, 'on', 1);
      num(dn[i]);
      await wait(330);
    }
    await wait(350);
    cls(B, 'rd', 1);
    await wait(900);
    cls(B, 'ht', 1);
    await wait(180);
    cls(B, 'ht', 0);
    st(B, 2);
    st(C[0], 2);
    num(0);
    await wait(900);
  };
  const reset = () => {
      N.forEach((e) => e.classList.remove('in', 'go'));
      Q.forEach((e) => cls(e, 'on', 0));
      cls(B, 'rd', 0);
      st(B, 0);
      st(C[0], 0);
      W.textContent = 0;
    },
    end = () => {
      Q.forEach((e) => cls(e, 'on', 1));
      st(B, 2);
      st(C[0], 2);
    };
  if (still) {
    sc.classList.add('in');
    end();
  } else {
    requestAnimationFrame(() => requestAnimationFrame(() => sc.classList.add('in')));
    (async () => {
      await wait(1300);
      for (;;) {
        await play();
        await wait(4200);
        reset();
        await wait(1100);
      }
    })();
  }
}
