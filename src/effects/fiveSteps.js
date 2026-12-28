export default function fiveSteps() {
  const V = document.querySelector('.fs5'),
    fv = V.firstElementChild,
    S = [...fv.children],
    B = [...document.querySelectorAll('.st5 button')],
    still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = 0,
    tok = 0;
  new ResizeObserver(() =>
    fv.style.setProperty('--z', Math.min(V.clientWidth / 1000, V.clientHeight / 880)),
  ).observe(V);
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
    { threshold: 0.35 },
  ).observe(V);
  document.addEventListener('visibilitychange', go);
  const st = (e, n, ms) => {
      if (ms) e.style.setProperty('--len', ms + 'ms');
      e.dataset.s = n;
    },
    parts = (s) => [[...s.querySelectorAll('.bz')], s.querySelector('.card')];
  const clear = (s) => {
    s.classList.add('rs5');
    s.classList.remove('dn');
    const [b, c] = parts(s);
    [...b, c].forEach((e) => st(e, 0));
    s.offsetWidth;
    s.classList.remove('rs5');
  };
  const show = (i) => {
    S.forEach((s, n) => {
      s.classList.toggle('on', n === i);
      s.classList.toggle('lv', n < i);
    });
    B.forEach((b, n) =>
      n === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'),
    );
    cur = i;
  };
  const full = (s) => {
    const [b, c] = parts(s);
    [...b, c].forEach((e) => st(e, 2));
    s.classList.add('dn');
  };
  const play = async (i) => {
    const t = ++tok,
      ok = () => t === tok;
    for (;;) {
      clear(S[i]);
      show(i);
      if (still) {
        full(S[i]);
        return;
      }
      const [b, c] = parts(S[i]);
      await wait(900);
      if (!ok()) return;
      st(c, 1, b.length * 1150 + 500);
      for (const e of b) {
        st(e, 1, 950);
        await wait(980);
        if (!ok()) return;
        st(e, 2);
        await wait(170);
        if (!ok()) return;
      }
      await wait(250);
      if (!ok()) return;
      st(c, 2);
      S[i].classList.add('dn');
      await wait(3000);
      if (!ok()) return;
      i = (i + 1) % S.length;
    }
  };
  B.forEach((b, i) => (b.onclick = () => play(i)));
  play(0);
}
