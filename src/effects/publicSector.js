export default function publicSector(copy) {
  const $ = (i) => document.getElementById(i),
    mq = matchMedia('(prefers-reduced-motion: reduce)');

  const pb = $('public'),
    tb = [...pb.querySelectorAll('.wl button')],
    pn = [...pb.querySelectorAll('.wp')],
    wv = pb.querySelector('.wv'),
    one = (p, s) => p.querySelector(s),
    all = (p, s) => [...p.querySelectorAll(s)];
  let c = 0,
    hold = false,
    see = false,
    run = 0;
  // Small screen plays in the style of the hero phone: start from zero when in view, then repeat or pass on to the next client
  const play = async () => {
    const me = ++run,
      p = pn[c],
      w = async (ms) => {
        let left = ms;
        while (left > 0 || !see || document.hidden) {
          const n = performance.now();
          await new Promise((r) => setTimeout(r, Math.min(60, Math.max(8, left))));
          if (me !== run) throw 0;
          if (see && !document.hidden) left -= performance.now() - n;
        }
      },
      it = all(p, '.it'),
      rows = all(p, '.row'),
      gc = all(p, '.gc'),
      st = one(p, '.fst'),
      fc = one(p, '.fc'),
      S = (e, n) => (e.dataset.s = n);
    const job = async (e, g, ms = 950) => {
      e.closest('.it')?.classList.add('on');
      S(e, 1);
      if (g) S(g, 1);
      await w(ms);
      S(e, 2);
      if (g) S(g, 2);
      await w(140);
    };
    const scenes = [
      async () => {
        const fb = one(p, '.fb'),
          ty = one(p, '.ty'),
          T = copy.heRefusesCareWhatNow;
        await w(700);
        fb.classList.add('f');
        S(gc[0], 1);
        ty.textContent = '';
        for (let i = 1; i <= T.length; i++) {
          ty.textContent = T.slice(0, i);
          await w(48);
        }
        fb.classList.add('r');
        await w(480);
        fb.classList.remove('f', 'r');
        ty.textContent = copy.askAnything;
        S(gc[0], 2);
        fc.classList.add('busy');
        it[0].classList.add('on');
        await w(600);
        it[1].classList.add('on');
        S(st, 1);
        await w(500);
        await job(rows[0], gc[1]);
        await job(rows[1], gc[2]);
        S(st, 2);
        it[4].classList.add('on');
        await w(3000);
      },
      async () => {
        const bt = one(p, '.bt');
        await w(900);
        fc.classList.add('busy');
        S(st, 1);
        await w(250);
        await job(rows[0], gc[0], 800);
        await job(rows[1], gc[1], 800);
        S(gc[2], 1);
        await job(rows[2], gc[0], 800);
        await job(rows[3], gc[1], 800);
        S(gc[2], 2);
        S(st, 2);
        it[4].classList.add('on');
        await w(1300);
        bt.classList.add('hit');
        await w(200);
        bt.classList.remove('hit');
        S(bt, 2);
        await w(700);
        one(p, '.ml').classList.add('on');
        await w(3000);
        one(p, '.an').classList.add('on');
        await w(3400);
      },
      async () => {
        const li = all(p, '.tr li'),
          tr = one(p, '.tr'),
          dot = one(p, '.ci .p'),
          L = async (i, g, ms) => {
            S(li[i], 1);
            if (g) S(g, 1);
            await w(ms);
            S(li[i], 2);
            if (g) S(g, 2);
            await w(160);
            tr.style.setProperty('--p', Math.min(1, (i + 1) / 3));
            await w(420);
          };
        await w(500);
        await L(0, null, 700);
        await L(1, gc[0], 950);
        S(li[2], 1);
        it[0].classList.add('on');
        await w(1000);
        dot.classList.add('on');
        S(gc[1], 1);
        S(st, 1);
        await w(900);
        S(li[2], 2);
        S(gc[1], 2);
        S(st, 2);
        S(one(p, '.hq'), 2);
        tr.style.setProperty('--p', 1);
        await w(500);
        S(li[3], 1);
        S(gc[2], 1);
        await w(900);
        S(gc[2], 2);
        await w(2300);
      },
    ];
    // The old way first: notes land one by one, the line crawls. Then everything is pulled into the app
    const before = async () => {
      const N = all(p, '.bn');
      await w(350);
      p.classList.add('slow');
      for (const e of N) {
        e.classList.add('in');
        await w(760);
      }
      await w(1700);
      const o = one(p, '.old');
      for (const e of N) {
        e.style.setProperty('--x', o.offsetWidth / 2 - e.offsetLeft - e.offsetWidth / 2 + 'px');
        e.style.setProperty('--y', 280 - e.offsetTop - e.offsetHeight / 2 + 'px');
        e.classList.add('go');
        await w(110);
      }
      p.classList.add('now');
      await w(900);
    };
    const reset = () => zero(p);
    try {
      for (let n = 0; ; n++) {
        if (n) {
          p.classList.add('dim');
          await w(360);
          reset();
          p.classList.remove('dim');
        }
        await before();
        await scenes[c]();
        if (!hold) {
          go((c + 1) % 3);
          return;
        }
      }
    } catch (e) {
      if (e) throw e;
    }
  };
  const zero = (p) => {
    const S = (e, n) => (e.dataset.s = n);
    p.classList.remove('dim', 'now', 'slow');
    all(p, '.bn').forEach((e) => e.classList.remove('in', 'go'));
    wv.classList.add('rs');
    all(p, '[data-s]').forEach((e) => S(e, 0));
    all(p, '.it,.p,.ml,.an').forEach((e) => e.classList.remove('on'));
    all(p, '.busy,.f,.r:not(.ft)').forEach((e) => e.classList.remove('busy', 'f', 'r'));
    all(p, '.tr').forEach((e) => e.style.removeProperty('--p'));
    all(p, '.ty').forEach((e) => (e.textContent = copy.askAnything));
    wv.getBoundingClientRect();
    wv.classList.remove('rs');
  };
  const fit = () => {
    const e = one(pb, '.cv');
    wv.style.setProperty(
      '--z',
      Math.min(
        wv.clientWidth / (e.offsetWidth + 14),
        (wv.clientHeight -
          parseFloat(getComputedStyle(wv).getPropertyValue('--ct')) -
          parseFloat(getComputedStyle(wv).getPropertyValue('--cb'))) /
          e.offsetHeight,
        1.12,
      ),
    );
  };
  new ResizeObserver(fit).observe(wv);
  fit();
  const done = () => {
    pn.forEach((p) => p.classList.add('now'));
    all(pb, '.wv [data-s]').forEach((e) => (e.dataset.s = 2));
    all(pb, '.wv .it,.wv .ci .p,.wv .ml,.wv .an').forEach((e) => e.classList.add('on'));
    all(pb, '.fc').forEach((e) => e.classList.add('busy'));
    one(pb, '.tr').style.setProperty('--p', 1);
  };
  const wl = pb.querySelector('.wl');
  let auto = 0,
    sw = 0;
  const show = () => {
    if (wl.scrollWidth > wl.clientWidth + 4) {
      auto = performance.now();
      wl.scrollTo({ left: tb[c].offsetLeft - tb[0].offsetLeft, behavior: mq.matches ? 'instant' : 'smooth' });
    }
  };
  wl.addEventListener(
    'scroll',
    () => {
      clearTimeout(sw);
      sw = setTimeout(() => {
        if (performance.now() - auto < 900) return;
        const i = tb
          .map((b, i) => [Math.abs(b.offsetLeft - tb[0].offsetLeft - wl.scrollLeft), i])
          .sort((x, y) => x[0] - y[0])[0][1];
        if (i !== c) go(i);
      }, 140);
    },
    { passive: true },
  );
  const gl = one(pb, '.gl'),
    glide = (now) => {
      const b = tb[c];
      gl.classList.toggle('now', !!now);
      gl.style.width = b.offsetWidth + 'px';
      gl.style.height = b.offsetHeight + 'px';
      gl.style.transform = `translate(${b.offsetLeft + 5}px,${b.offsetTop + 5}px)`;
    };
  new ResizeObserver(() => glide(1)).observe(wl);
  const go = (n) => {
    const old = c;
    c = (n + 3) % 3;
    if (c !== old) {
      wv.style.setProperty('--d', hold && c < old ? -1 : 1);
      pn.forEach((p, i) => p.classList.toggle('lv', i === old));
    }
    if (!mq.matches) zero(pn[c]);
    tb.forEach((b, i) => {
      b.setAttribute('aria-selected', i === c);
      b.tabIndex = i === c ? 0 : -1;
      pn[i].classList.toggle('on', i === c);
    });
    glide();
    show();
    if (!mq.matches) play();
  };
  tb.forEach((b, i) => {
    b.addEventListener('click', () => {
      hold = true;
      go(i);
    });
    b.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse' && (e.movementX || e.movementY) && c !== i) {
        hold = true;
        go(i);
      }
    });
    b.addEventListener('pointerleave', () => {
      hold = false;
    });
    b.addEventListener('keydown', (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) {
        e.preventDefault();
        hold = true;
        go(c + d);
        tb[c].focus();
      }
    });
  });
  new IntersectionObserver(
    (l) =>
      l.forEach((e) => {
        if (e.isIntersecting) pb.classList.add('on');
      }),
    { threshold: 0.3 },
  ).observe(pb);
  new IntersectionObserver(
    (l) => {
      see = l.at(-1).isIntersecting;
    },
    { threshold: 0.45 },
  ).observe(wv);
  if (mq.matches) done();
  else play();
}
