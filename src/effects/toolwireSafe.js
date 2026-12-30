export default function toolwireSafe() {
  const S = document.getElementById('safe'),
    q = (s, e = S) => e.querySelector(s),
    a = (s, e = S) => [...e.querySelectorAll(s)],
    st = q('.st'),
    v = q('.sv0'),
    B = a('.sl button'),
    still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  new ResizeObserver(() => v.style.setProperty('--z', st.clientWidth / v.offsetWidth)).observe(st);
  new IntersectionObserver((l) => l.forEach((e) => e.target.classList.toggle('go', e.isIntersecting)), {
    threshold: 0.2,
  }).observe(document.querySelector('.wy'));
  const chat = q('.sc1'),
    srv = q('.sb'),
    app = a('.ax'),
    log = q('.sr'),
    rows = a('.sr div'),
    auto = q('.sa');
  let tm = [],
    n = -1;
  const X = q('.sx'),
    Y = q('.sy'),
    H = q('.sh');
  const at = (ms, f) => tm.push(setTimeout(f, still ? 0 : ms)),
    on = (e, c, x = true) => e.classList.toggle(c, x);
  // One step at a time: the part of the drawing that the sentence is about lights up, the rest dims
  const glow = () => {
    const b = B[Math.max(n, 0)].parentElement;
    H.style.transform = `translateY(${b.offsetTop}px)`;
    H.style.height = b.offsetHeight + 'px';
  };
  const step = (i) => {
    if (i === n) return;
    n = i;
    tm.forEach(clearTimeout);
    tm = [];
    B.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    glow();
    v.dataset.n = i;
    a('.tagx,.pw').forEach((e) => on(e, 'up', false));
    rows.forEach((e) => on(e, 'gn', false));
    on(q('.sg', auto), 'y', i > 4);
    app.forEach((e, k) => on(q('.sg', e), 'y', i !== 3 && k < 2));
    on(chat, 'hot', i === 1);
    on(srv, 'hot', i === 0 || i === 2 || i === 4);
    app.forEach((e) => on(e, 'hot', false));
    on(chat, 'dimm', i !== 1 && i !== 4);
    on(srv, 'dimm', i === 1);
    app.forEach((e) => on(e, 'dimm', i !== 3));
    on(auto, 'dimm', i === 2 || i === 3);
    on(log, 'dimm', i === 4 || i === 3);
    if (i === 0) at(300, () => on(q('.t0x'), 'up'));
    if (i === 1) at(300, () => on(q('.t1x'), 'up'));
    if (i === 2) {
      at(300, () => on(q('.t2x'), 'up'));
      rows.forEach((e, k) => at(900 + k * 350, () => on(e, 'gn')));
    }
    if (i === 3) {
      [0, 1].forEach((k) =>
        at(250 + k * 350, () => {
          on(q('.sg', app[k]), 'y');
          on(app[k], 'hot');
        }),
      );
      at(1000, () => on(q('.pw'), 'up'));
    }
    if (i === 4)
      at(600, () => {
        on(q('.sg', auto), 'y');
        on(q('.t4x'), 'up');
      });
  };
  // Scroll decides the step. On very low screens nothing is pinned, and the place of the drawing on the screen decides
  const read = () => {
    const r = X.getBoundingClientRect(),
      far = r.height - Y.offsetHeight,
      p = far > 50 ? -r.top / far : (innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.2);
    step(Math.max(0, Math.min(4, Math.floor(p * 5))));
  };
  let due = 0;
  addEventListener(
    'scroll',
    () => {
      due =
        due ||
        requestAnimationFrame(() => {
          due = 0;
          read();
        });
    },
    { passive: true },
  );
  new ResizeObserver(() => {
    glow();
    read();
  }).observe(q('.sl'));
  B.forEach(
    (b, i) =>
      (b.onclick = () => {
        const far = X.offsetHeight - Y.offsetHeight;
        if (far > 50)
          scrollTo({
            top: X.getBoundingClientRect().top + scrollY + (far * (i + 0.5)) / 5,
            behavior: still ? 'auto' : 'smooth',
          });
        else step(i);
      }),
  );
  read();
}
