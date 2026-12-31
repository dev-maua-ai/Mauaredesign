export default function softwareScene() {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)],
    still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hd = $('.top'),
    mb = $('#mb'),
    menu = (o) => {
      hd.classList.toggle('open', o);
      mb.setAttribute('aria-expanded', o);
    };
  mb.onclick = () => menu(!hd.classList.contains('open'));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') menu(false);
  });
  let gone = 0;
  const bar = (v) => {
    const c = hd.classList;
    if (v) {
      clearTimeout(gone);
      gone = 0;
      c.remove('leaving', 'back');
      c.add('stuck');
    } else if (c.contains('stuck') && !gone) {
      c.remove('open');
      c.add('leaving');
      gone = setTimeout(
        () => {
          gone = 0;
          c.remove('stuck', 'leaving');
          c.add('back');
        },
        still ? 0 : 420,
      );
    }
  };
  const stick = () => bar($('#top').getBoundingClientRect().bottom < 70);
  addEventListener('scroll', stick, { passive: true });
  stick();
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
  let gen = 0;
  const wait = async (m) => {
      const g = gen,
        live = () => {
          if (g !== gen) throw 0;
        };
      await seen();
      live();
      await new Promise((r) => setTimeout(r, m));
      await seen();
      live();
    },
    st = (e, n) => (e.dataset.s = n),
    run = (e, ms) => {
      e.style.setProperty('--len', ms + 'ms');
      st(e, 1);
    };
  const C = $$('.sc .card'),
    cls = (e, c, v) => e.classList.toggle(c, v);
  const S = $$('.cs'),
    TP = $$('.tps button'),
    AL = '.nt3,.src,.tk,.mv,.srch,.dl li,.dc mark,.fld';
  let c = 0;
  const at = (i) => {
    TP.forEach((e, j) => cls(e, 'now', j === i));
    S.forEach((e, j) => cls(e, 'now', j === i));
  };
  const press = async (b) => {
    cls(b, 'rd', 1);
    await wait(1000);
    cls(b, 'ht', 1);
    await wait(180);
    cls(b, 'ht', 0);
    st(b, 2);
    await wait(500);
  };
  const play = async () => {
    const s = S[c],
      q = (x) => [...s.querySelectorAll(x)],
      N = q('.nt3'),
      F = q('.fld'),
      wk = q('.cal strong')[0];
    at(c);
    await wait(700);
    const slow = (async () => {
      if (wk)
        for (const n of [2, 4, 7, 9, 11]) {
          await wait(620);
          wk.textContent = n;
          wk.classList.remove('up');
          void wk.offsetWidth;
          wk.classList.add('up');
        }
      for (const f of F) {
        cls(f, 'in', 1);
        await wait(330);
      }
    })();
    slow.catch(() => {});
    const R = q('.src');
    for (const [i, e] of N.entries()) {
      if (R[i]) cls(R[i], 'in', 1);
      cls(e, 'in', 1);
      await wait(R[i] ? 1350 : 1050);
    }
    await slow;
    await wait(1500);
    for (const e of N) {
      e.style.setProperty('--x', 765 - e.offsetLeft - e.offsetWidth / 2 + 'px');
      e.style.setProperty('--y', 540 - e.offsetTop - e.offsetHeight / 2 + 'px');
      cls(e, 'go', 1);
      await wait(170);
    }
    F.slice(1)
      .reverse()
      .forEach((f, i) => setTimeout(() => cls(f, 'go', 1), i * 60));
    await wait(260);
    cls(s, 'ok', 1);
    await wait(1100);
    if (c === 0) {
      const K = q('.tk');
      for (const [i, r] of R.entries()) {
        cls(r, 'rd', 1);
        await wait(750);
        cls(K[i], 'in', 1);
        await wait(850);
        cls(K[i], 'ok', 1);
        cls(r, 'rd', 0);
        cls(r, 'ok', 1);
        await wait(1050);
      }
      cls(s, 'lit', 1);
    }
    if (c === 1) {
      const m = q('.mv')[0];
      await wait(500);
      cls(m, 'm1', 1);
      await wait(1100);
      await press(q('.go2')[0]);
      cls(m, 'm2', 1);
      await wait(700);
      cls(s, 'lit', 1);
    }
    if (c === 2) {
      cls(q('.srch')[0], 'on', 1);
      await wait(1200);
      for (const l of q('.dl li')) {
        cls(l, 'on', 1);
        await wait(380);
      }
      await wait(400);
      for (const m of q('.dc mark')) {
        cls(m, 'on', 1);
        await wait(560);
      }
      await press(q('.go2')[0]);
      cls(s, 'lit', 1);
    }
  };
  const clear = (s) => {
    s.classList.remove('ok', 'lit');
    s.querySelectorAll(AL).forEach((e) => e.classList.remove('in', 'go', 'on', 'ok', 'rd', 'ht', 'm1', 'm2'));
    s.querySelectorAll('.row,.go2').forEach((e) => {
      st(e, 0);
      cls(e, 'rd', 0);
    });
    const k = s.querySelector('.cal strong');
    if (k) k.textContent = 1;
  };
  const later = [],
    drop = (s) => later.push(setTimeout(() => clear(s), 600));
  const reset = () => {
    const s = S[c];
    cls(s, 'now', 0);
    drop(s);
    c = (c + 1) % 3;
  };
  const end = (i) => {
    const s = S[i];
    at(i);
    s.querySelectorAll(AL).forEach((e) => e.classList.add('in', 'ok', 'on'));
    s.querySelectorAll('.mv').forEach((e) => e.classList.add('m2'));
    s.querySelectorAll('.go2').forEach((e) => st(e, 2));
    cls(s, 'ok', 1);
    cls(s, 'lit', 1);
  };
  const loop = async (first) => {
    try {
      await wait(first);
      for (;;) {
        await play();
        await wait(4200);
        reset();
        await wait(1100);
      }
    } catch (e) {
      if (e) throw e;
    }
  };
  TP.forEach(
    (b, i) =>
      (b.onclick = () => {
        gen++;
        later.splice(0).forEach(clearTimeout);
        S.forEach((s, j) => {
          if (j === i) clear(s);
          else if (j === c) {
            cls(s, 'now', 0);
            drop(s);
          } else clear(s);
        });
        c = i;
        if (still) {
          end(i);
        } else {
          at(i);
          loop(150);
        }
      }),
  );
  if (still) {
    sc.classList.add('in');
    end(0);
  } else {
    requestAnimationFrame(() => requestAnimationFrame(() => sc.classList.add('in')));
    loop(1300);
  }
}
