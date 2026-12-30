export default function contactScene() {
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
        w = 1240,
        h = 1000,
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
  const V = $$('.v'),
    G = $('.gl4'),
    M = $$('.t0 p'),
    T = $$('.tp'),
    E = $$('.sl4 span'),
    X = $('.bx4');
  const view = (n) => {
      V.forEach((e, i) => cls(e, 'on', i === n));
      G.dataset.v = n;
      T.forEach((e) => cls(e, 'on', 0));
    },
    clean = () => {
      M.forEach((e) => cls(e, 'on', 0));
      cls(M[1], 'ty', 1);
    };
  view(0);
  const play = async () => {
    view(0);
    run(C[0], 5600);
    await wait(700);
    cls(T[0], 'on', 1);
    await wait(500);
    cls(M[0], 'on', 1);
    await wait(1000);
    cls(M[1], 'on', 1);
    await wait(1100);
    cls(M[1], 'ty', 0);
    await wait(1200);
    cls(M[2], 'on', 1);
    await wait(1100);
    st(C[0], 2);
    await wait(1100);
    view(1);
    run(C[1], 4700);
    await wait(900);
    for (let i = 0; i < 3; i++) {
      E[i].animate(
        [
          {
            opacity: 1,
            transform: `translate(${[-760, 740, -700][i]}px,${[260, -60, -240][i]}px) rotate(${[-38, 44, -60][i]}deg) scale(1.15)`,
          },
          {
            opacity: 1,
            transform: `translate(${[-150, 130, -120][i]}px,-250px) rotate(${[16, -14, 12][i]}deg) scale(1.08)`,
            offset: 0.5,
            easing: 'cubic-bezier(.4,0,.3,1)',
          },
          {
            opacity: 1,
            transform: 'translate(0,-70px) rotate(0deg) scale(1)',
            offset: 0.74,
            easing: 'cubic-bezier(.6,0,.9,.6)',
          },
          { opacity: 1, transform: 'translate(0,270px)' },
        ],
        { duration: 1250, easing: 'cubic-bezier(.3,.6,.4,1)' },
      );
      await wait(1130);
      X.animate(
        [
          { transform: 'none' },
          { transform: 'scale(1.035,.955)' },
          { transform: 'scale(.985,1.02)' },
          { transform: 'none' },
        ],
        { duration: 420, easing: 'ease-out' },
      );
      await wait(80);
    }
    cls(T[1], 'on', 1);
    await wait(500);
    st(C[1], 2);
    await wait(1900);
    view(2);
    run(C[2], 7000);
    await wait(1100);
    cls(T[2], 'on', 1);
    await wait(2100);
    cls(T[3], 'on', 1);
    await wait(2600);
    cls(T[2], 'on', 0);
    await wait(250);
    cls(T[4], 'on', 1);
    await wait(1200);
    st(C[2], 2);
    await wait(1600);
  };
  const reset = () => {
      T.forEach((e) => cls(e, 'on', 0));
      C.forEach((e) => st(e, 0));
      clean();
    },
    end = () => {
      view(2);
      cls(T[3], 'on', 1);
      cls(T[4], 'on', 1);
      C.forEach((e) => st(e, 2));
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
