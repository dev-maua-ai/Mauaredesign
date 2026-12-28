export default function toolwireScenes(copy) {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)],
    still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Waits only count while the scene is on screen, so nothing plays unseen
  const scene = (el) => {
    let on = false,
      w = [];
    new IntersectionObserver(
      (e) => {
        on = e.at(-1).isIntersecting;
        if (on) {
          w.forEach((f) => f());
          w = [];
        }
      },
      { threshold: 0.15 },
    ).observe(el);
    const seen = () => (on && !document.hidden ? Promise.resolve() : new Promise((r) => w.push(r)));
    document.addEventListener('visibilitychange', () => {
      if (on && !document.hidden) {
        w.forEach((f) => f());
        w = [];
      }
    });
    return async (ms) => {
      await seen();
      await new Promise((r) => setTimeout(r, ms));
      await seen();
    };
  };
  const cable = (svg, d) => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.innerHTML = ['s', 'b', 'h', 'p'].map((c) => `<path class="cb ${c}" d="${d}"/>`).join('');
    svg.append(g);
    return g;
  };
  const pulse = (g, back, ms = 620) => {
    const p = g.lastChild,
      n = p.getTotalLength();
    g.classList.add('on');
    return p.animate(
      [
        { strokeDashoffset: back ? -n : 34, opacity: 0 },
        { opacity: 1, offset: 0.12 },
        { opacity: 1, offset: 0.85 },
        { strokeDashoffset: back ? 34 : -n, opacity: 0 },
      ],
      { duration: ms, easing: 'cubic-bezier(.45,0,.4,1)' },
    ).finished;
  };
  const type = async (el, text, wait, ms = 34) => {
    for (let i = 1; i <= text.length; i++) {
      el.textContent = text.slice(0, i);
      await wait(ms);
    }
  };
  // Hero: chat, plug and apps on one cable
  const W = $('#wire'),
    cell = $('#cell'),
    talk = $('.talk'),
    hub = $('.hub'),
    aps = $$('.ap'),
    svg = $('#wire svg');
  let main,
    wires = [];
  const lay = () => {
    const up = matchMedia('(max-width:900px) and (orientation:portrait)').matches,
      [w, h] = up ? [520, 524] : [820, 560],
      k = Math.min(cell.clientWidth / w, cell.clientHeight / h, 1.25);
    W.style.cssText = `width:${w}px;height:${h}px;transform:translate(${up ? (cell.clientWidth - w * k) / 2 : cell.clientWidth - w * k - 4}px,${(cell.clientHeight - h * k) / 2}px) scale(${k})`;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const put = (e, x, y, ww, hh) => {
      e.style.left = x + 'px';
      e.style.top = y + 'px';
      if (ww) {
        e.style.width = ww + 'px';
        e.style.height = hh + 'px';
      }
    };
    const was = wires.map((g) => g.classList.contains('on'));
    svg.innerHTML = '';
    if (up) {
      put(talk, 40, 300, 440, 222);
      put(hub, 206, 150, 108, 108);
      const X = [4, 109, 214, 319, 424];
      aps.forEach((a, i) => put(a, X[i], 2));
      main = cable(svg, 'M260 306C240 290 280 274 260 254');
      wires = X.map((x) => cable(svg, `M260 160C260 118 ${x + 46} 150 ${x + 46} 88`));
    } else {
      put(talk, 0, 146, 322, 268);
      put(hub, 410, 208, 144, 144);
      const P = [
        [640, 6],
        [708, 118],
        [726, 234],
        [708, 350],
        [640, 462],
      ];
      aps.forEach((a, i) => put(a, ...P[i]));
      main = cable(svg, 'M306 300C356 400 352 190 414 280');
      wires = P.map(([x, y]) => cable(svg, `M550 280C620 280 ${x - 70} ${y + 46} ${x + 6} ${y + 46}`));
    }
    was.forEach((o, i) => o && wires[i].classList.add('on'));
  };
  new ResizeObserver(lay).observe(cell);
  lay();
  const ASK = [
      [copy.postThisWeeksNewDeals, [0, 1], copy.doneFourNewDealsFrom],
      [copy.turnMyMeetingNotesInto, [2, 3], copy.doneSixTasksFromNotion],
      [copy.whichInvoicesAreStillOpen, [4], copy.threeTheFirstIsDue],
    ],
    q = $('.talk .q'),
    r = $('.talk .r');
  const hero = async () => {
    const wait = scene($('#top'));
    for (let n = 0; ; n = (n + 1) % 3) {
      const [t, a, o] = ASK[n];
      q.style.opacity = 1;
      q.textContent = '';
      await wait(500);
      await type(q, t, wait);
      await wait(350);
      await pulse(main);
      hub.classList.add('on');
      for (const i of a) {
        await pulse(wires[i]);
        aps[i].classList.add('on');
        await wait(750);
        await pulse(wires[i], 1);
      }
      await pulse(main, 1);
      r.textContent = o;
      r.classList.remove('off');
      await wait(3600);
      r.classList.add('off');
      q.style.opacity = 0;
      hub.classList.remove('on');
      aps.forEach((e) => e.classList.remove('on'));
      [main, ...wires].forEach((g) => g.classList.remove('on'));
      await wait(600);
    }
  };
  // Example requests
  const ks = $$('.pk button'),
    pq = $('#pq'),
    ps = $('#ps'),
    pw = scene($('.pb'));
  let turnq = 0;
  const pick = (n) => {
      ks.forEach((e, i) => e.setAttribute('aria-pressed', i === n));
      $$('.pa').forEach((e) => e.classList.remove('on'));
    },
    used = (n) => $$('.pa')[n].classList.add('on');
  const ask = async (n) => {
    const me = ++turnq,
      w = async (ms) => {
        await pw(ms);
        if (me !== turnq) throw 0;
      };
    try {
      for (; ; n = (n + 1) % ks.length) {
        pick(n);
        ps.className = '';
        pq.textContent = '';
        await w(350);
        await type(pq, ks[n].dataset.q, w, 36);
        ps.className = 'rdy';
        await w(550);
        ps.className = 'rdy hit';
        await w(220);
        ps.className = 'rdy';
        used(n);
        await w(3900);
      }
    } catch (e) {
      if (e) throw e;
    }
  };
  ks.forEach(
    (e, n) =>
      (e.onclick = () => {
        if (still) {
          pick(n);
          used(n);
          pq.textContent = e.dataset.q;
        } else ask(n);
      }),
  );
  // Process
  const ns = $$('.n'),
    cs = $('.chain svg'),
    log = $('#log');
  let links = [],
    turn = 0,
    token = 0;
  const draw = () => {
    const o = cs.getBoundingClientRect(),
      b = ns.map((e) => {
        const r = e.getBoundingClientRect(),
          t = e.dataset.s === '1' ? 5 : 0;
        return { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top + t, b: r.bottom - o.top + t };
      }),
      was = links.map((g) => g.classList.contains('on'));
    cs.innerHTML = '';
    links = b.slice(1).map((e, i) => {
      const s = b[i],
        my = (v) => (v.t + v.b) / 2,
        mx = (v) => (v.l + v.r) / 2;
      let d;
      if (e.t > s.b - 4) {
        const x = mx(s),
          z = mx(e);
        d = `M${x} ${s.b - 3}C${x - 26} ${s.b + 30} ${z + 26} ${e.t - 30} ${z} ${e.t + 3}`;
      } else {
        const f = e.l > s.l,
          x = f ? s.r - 3 : s.l + 3,
          z = f ? e.l + 3 : e.r - 3,
          y = my(s),
          v = my(e),
          m = (x + z) / 2;
        d = `M${x} ${y}C${m} ${y + 34} ${m} ${v - 34} ${z} ${v}`;
      }
      return cable(cs, d);
    });
    was.forEach((o, i) => o && links[i] && links[i].classList.add('on'));
  };
  new ResizeObserver(draw).observe($('.chain ol'));
  draw();
  const clear = () => {
    ns.forEach((e) => {
      e.dataset.s = 0;
      e.classList.remove('rest');
    });
    links.forEach((g) => g.classList.remove('on'));
  };
  const fw = scene($('.chain'));
  const flow = async (first) => {
    const me = ++token,
      ok = () => me === token,
      go = async (ms) => {
        await fw(ms);
        if (!ok()) throw 0;
      };
    try {
      for (; ; first = 0) {
        const good = turn++ % 2 === 0;
        clear();
        const say = ns[0].querySelector('.sw span:last-child'),
          f = ns[1].querySelector('.sw span:last-child');
        say.textContent = good ? copy.theContractIsSigned : copy.lunchAtTwelve;
        f.textContent = good ? copy.itSaysSigned : copy.noMatchSoItStops;
        log.textContent = good ? copy.aClientSignsFiveSteps : copy.justAChatMessageThe;
        await go(first ? 150 : 900);
        for (let i = 0; i < ns.length; i++) {
          if (i) {
            await pulse(links[i - 1], 0, 520);
            if (!ok()) return;
          }
          ns[i].dataset.s = 1;
          await go(i ? 1050 : 900);
          ns[i].dataset.s = 2;
          if (i === 1 && !good) {
            ns.slice(2).forEach((e) => e.classList.add('rest'));
            break;
          }
          await go(120);
        }
        await go(good ? 4200 : 3800);
      }
    } catch (e) {
      if (e) throw e;
    }
  };
  $('#run').onclick = () => {
    turn = 0;
    flow(1);
  };
  // Phone
  const its = $$('#chat .it'),
    rows = its.filter((e) => e.querySelector('.row')).map((e) => e.querySelector('.row')),
    pcs = $$('.pc'),
    typ = $('#typ'),
    chat = $('#chat'),
    MSG = copy.aNewClientSignedRun;
  [...rows, ...pcs].forEach((e) => e.style.setProperty('--len', '1.050s'));
  ns.forEach((e) => e.style.setProperty('--len', '1s'));
  rows.forEach((e) => (e.dataset.s = 0));
  const phone = async () => {
    const wait = scene($('.phone'));
    for (;;) {
      await wait(900);
      typ.style.color = '#1c1b18';
      $('#caret').style.opacity = 1;
      $('#send').classList.add('go');
      await type(typ, MSG, wait, 38);
      await wait(420);
      typ.textContent = copy.askAnything;
      typ.style.color = '#6b655a';
      $('#caret').style.opacity = 0;
      $('#send').classList.remove('go');
      chat.classList.add('busy');
      its[0].classList.add('on');
      await wait(700);
      its[1].classList.add('on');
      await wait(600);
      for (let i = 0; i < rows.length; i++) {
        its[i + 2].classList.add('on');
        rows[i].dataset.s = 1;
        const c = i ? pcs[i - 1] : $('#st');
        c.dataset.s = 1;
        await wait(1100);
        rows[i].dataset.s = c.dataset.s = 2;
        await wait(130);
      }
      await wait(350);
      its.at(-1).classList.add('on');
      await wait(5200);
      chat.classList.add('out');
      pcs.forEach((c) => (c.dataset.s = 0));
      await wait(750);
      chat.classList.remove('busy');
      its.forEach((e) => {
        e.style.transition = 'none';
        e.classList.remove('on');
        e.offsetHeight;
        e.style.transition = '';
      });
      rows.forEach((e) => (e.dataset.s = 0));
      $('#st').dataset.s = 0;
      chat.classList.remove('out');
    }
  };
  if (still) {
    used(0);
    q.textContent = ASK[0][0];
    r.textContent = ASK[0][2];
    r.classList.remove('off');
    hub.classList.add('on');
    [main, wires[0], wires[1]].forEach((g) => g.classList.add('on'));
    aps.slice(0, 2).forEach((e) => e.classList.add('on'));
    ns.forEach((e) => (e.dataset.s = 2));
    links.forEach((g) => g.classList.add('on'));
    $('#run').hidden = true;
    chat.classList.add('busy');
    its.forEach((e) => e.classList.add('on'));
    [...rows, ...pcs, $('#st')].forEach((e) => (e.dataset.s = 2));
  } else {
    hero();
    flow(0);
    phone();
    ask(0);
  }
}
