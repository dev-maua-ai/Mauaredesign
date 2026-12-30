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
    cd = tw.querySelector('.cd');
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
      [w, h] = up ? [520, 668] : [760, 520],
      k = Math.min(tv.clientWidth / w, tv.clientHeight / h, 1.1),
      was = [main, ...wr].map((g) => g && g.classList.contains('on'));
    tw.style.width = w + 'px';
    tw.style.height = h + 'px';
    tw.style.transform = `translate(${up ? (tv.clientWidth - w * k) / 2 : tv.clientWidth - w * k - 4 * k}px,${(tv.clientHeight - h * k) / 2}px) scale(${k})`;
    sv.setAttribute('viewBox', `0 0 ${w} ${h}`);
    sv.innerHTML = '';
    if (up) {
      put(tk, 30, 0, 460, 226);
      put(hb, 208, 260, 104, 104);
      put(cd, 30, 398, 460, 270);
      main = cable('M260 220C244 236 276 246 260 264');
      wr = [cable('M260 360C276 374 244 386 260 404')];
    } else {
      put(tk, 0, 140, 292, 240);
      put(hb, 334, 200, 120, 120);
      put(cd, 498, 60, 262, 400);
      main = cable('M280 284C318 330 306 214 340 260');
      wr = [cable('M450 260C482 300 470 216 504 260')];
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
  const ASK = copy.planACallWithSam;
  r.textContent = copy.doneTheCallWithSam;
  if (mq.matches) {
    q.textContent = ASK;
    r.classList.remove('off');
    [hb, cd, main, wr[0]].forEach((e) => e.classList.add('on'));
  } else
    (async () => {
      for (;;) {
        q.style.opacity = 1;
        q.textContent = '';
        await w(500);
        for (let i = 1; i <= ASK.length; i++) {
          q.textContent = ASK.slice(0, i);
          await w(38);
        }
        await w(400);
        await pulse(-1);
        hb.classList.add('on');
        await w(250);
        await pulse(0);
        cd.classList.add('on');
        await w(1300);
        await pulse(0, 1);
        await pulse(-1, 1);
        r.classList.remove('off');
        await w(4600);
        r.classList.add('off');
        q.style.opacity = 0;
        [hb, cd, main, wr[0]].forEach((e) => e.classList.remove('on'));
        await w(900);
      }
    })();
}
