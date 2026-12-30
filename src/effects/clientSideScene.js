export default function clientSideScene() {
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
        w = tall.matches ? (ph ? 1020 : 1290) : 1240,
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
  const T = $$('.phc .it'),
    A = $('.in2.ty'),
    L = $$('.phc .row');
  const show = (i) => cls(T[i], 'on', 1);
  const play = async () => {
    show(0);
    run(C[0], 2300);
    await wait(1100);
    show(1);
    await wait(1300);
    cls(A, 'ty', 0);
    st(C[0], 2);
    await wait(1100);
    show(2);
    run(C[1], 4600);
    for (const r of L) {
      run(r, 1250);
      await wait(1350);
      st(r, 2);
      await wait(200);
    }
    st(C[1], 2);
    await wait(300);
    show(3);
    await wait(1100);
    show(4);
    await wait(600);
    run(C[2], 1700);
    await wait(1700);
    st(C[2], 2);
  };
  const reset = () => {
      T.forEach((e) => cls(e, 'on', 0));
      cls(A, 'ty', 1);
      C.concat(L).forEach((e) => st(e, 0));
    },
    end = () => {
      T.forEach((e) => cls(e, 'on', 1));
      cls(A, 'ty', 0);
      C.concat(L).forEach((e) => st(e, 2));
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
