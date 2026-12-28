export default function toolwireDemo(copy) {
  const $ = (i) => document.getElementById(i),
    mq = matchMedia('(prefers-reduced-motion: reduce)');

  const tw = $('tw'),
    tv = tw.parentElement,
    sv = tw.querySelector('svg'),
    tk = tw.querySelector('.tk1'),
    q = tw.querySelector('.q1'),
    r = tw.querySelector('.a1'),
    hb = tw.querySelector('.hb1'),
    ap = [...tw.querySelectorAll('.ta')];
  let main,
    wr = [];
  const cable = (d) => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.innerHTML = ['s', 'b', 'h', 'p'].map((c) => `<path class="w ${c}" d="${d}"/>`).join('');
    sv.append(g);
    return g;
  };
  const put = (e, x, y, w, h) => {
    e.style.left = x + 'px';
    e.style.top = y + 'px';
    if (w) {
      e.style.width = w + 'px';
      e.style.height = h + 'px';
    }
  };
  const lay = () => {
    const up = tv.clientWidth < 470,
      [w, h] = up ? [520, 524] : [820, 560],
      k = Math.min(tv.clientWidth / w, tv.clientHeight / h, 1.1),
      was = [main, ...wr].map((g) => g && g.classList.contains('on'));
    tw.style.width = w + 'px';
    tw.style.height = h + 'px';
    tw.style.transform = `translate(${up ? (tv.clientWidth - w * k) / 2 : tv.clientWidth - w * k - 4 * k}px,${(tv.clientHeight - h * k) / 2}px) scale(${k})`;
    sv.setAttribute('viewBox', `0 0 ${w} ${h}`);
    sv.innerHTML = '';
    if (up) {
      put(tk, 40, 300, 440, 222);
      put(hb, 206, 150, 108, 108);
      const X = [6, 110, 214, 318, 422];
      ap.forEach((a, i) => put(a, X[i], 4));
      main = cable('M260 306C240 290 280 274 260 254');
      wr = X.map((x) => cable(`M260 160C260 118 ${x + 46} 150 ${x + 46} 88`));
    } else {
      put(tk, 0, 146, 322, 268);
      put(hb, 410, 208, 144, 144);
      const P = [
        [640, 6],
        [708, 118],
        [722, 234],
        [708, 350],
        [640, 462],
      ];
      ap.forEach((a, i) => put(a, ...P[i]));
      main = cable('M306 300C356 400 352 190 414 280');
      wr = P.map(([x, y]) => cable(`M550 280C620 280 ${x - 70} ${y + 46} ${x + 6} ${y + 46}`));
    }
    [main, ...wr].forEach((g, i) => was[i] && g.classList.add('on'));
  };
  new ResizeObserver(lay).observe(tv);
  lay();
  let vis = false,
    qu = [];
  const run = () => {
      if (vis && !document.hidden) {
        qu.forEach((f) => f());
        qu = [];
      }
    },
    seen = () => (vis && !document.hidden ? Promise.resolve() : new Promise((f) => qu.push(f)));
  new IntersectionObserver(
    (l) => {
      vis = l.at(-1).isIntersecting;
      run();
    },
    { threshold: 0.35 },
  ).observe(tv);
  document.addEventListener('visibilitychange', run);
  const w = async (ms) => {
      await seen();
      await new Promise((f) => setTimeout(f, ms));
      await seen();
    },
    pulse = (i, back) => {
      const g = i < 0 ? main : wr[i],
        p = g.lastChild,
        n = p.getTotalLength();
      g.classList.add('on');
      return p.animate(
        [
          { strokeDashoffset: back ? -n : 34, opacity: 0 },
          { opacity: 1, offset: 0.12 },
          { opacity: 1, offset: 0.85 },
          { strokeDashoffset: back ? 34 : -n, opacity: 0 },
        ],
        { duration: 620, easing: 'cubic-bezier(.45,0,.4,1)' },
      ).finished;
    };
  const ASK = [
    [copy.postThisWeeksNewDeals, [0, 1], copy.doneFourNewDealsFrom],
    [copy.turnMyMeetingNotesInto, [2, 3], copy.doneSixTasksFromNotion],
    [copy.whenIsMyNextMeeting, [4], copy.tomorrowAt1000Fifteen],
  ];
  if (mq.matches) {
    q.textContent = ASK[0][0];
    r.textContent = ASK[0][2];
    r.classList.remove('off');
    hb.classList.add('on');
    [main, wr[0], wr[1]].forEach((g) => g.classList.add('on'));
    ap.slice(0, 2).forEach((e) => e.classList.add('on'));
  } else
    (async () => {
      for (let n = 0; ; n = (n + 1) % 3) {
        const [t, a, o] = ASK[n];
        q.style.opacity = 1;
        q.textContent = '';
        await w(500);
        for (let i = 1; i <= t.length; i++) {
          q.textContent = t.slice(0, i);
          await w(34);
        }
        await w(350);
        await pulse(-1);
        hb.classList.add('on');
        for (const i of a) {
          await pulse(i);
          ap[i].classList.add('on');
          await w(700);
          await pulse(i, 1);
        }
        await pulse(-1, 1);
        r.textContent = o;
        r.classList.remove('off');
        await w(3400);
        r.classList.add('off');
        q.style.opacity = 0;
        hb.classList.remove('on');
        ap.forEach((e) => e.classList.remove('on'));
        [main, ...wr].forEach((g) => g.classList.remove('on'));
        await w(600);
      }
    })();
}
