export default function trainingScenes(copy) {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)],
    still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Waits only count while the scene is on screen, so nothing plays unseen
  let on = false,
    w = [];
  const go = () => {
      if (on && !document.hidden) {
        w.forEach((f) => f());
        w = [];
      }
    },
    seen = () => (on && !document.hidden ? Promise.resolve() : new Promise((r) => w.push(r)));
  new IntersectionObserver(
    (e) => {
      on = e.at(-1).isIntersecting;
      go();
    },
    { threshold: 0.15 },
  ).observe($('#room'));
  document.addEventListener('visibilitychange', go);
  const wait = async (ms) => {
    await seen();
    await new Promise((r) => setTimeout(r, ms));
    await seen();
  };
  // Fit the room; on a narrow screen it is wider than the screen and the view moves from person to person
  const R = $('#room'),
    rm = $('#rm'),
    X = [129, 353, 896, 1122, 621];
  let k = 1,
    pan = false,
    at = 4;
  const place = () => {
    const W = R.clientWidth,
      x = pan ? W / 2 - X[at] * k : (W - 1240 * k) / 2;
    rm.style.transform = `translate(${x}px,${R.clientHeight - 536 * k}px) scale(${k})`;
  };
  const fit = () => {
    const W = R.clientWidth,
      H = R.clientHeight;
    pan = W < 620;
    k = pan ? Math.min(H / 536, 1.05) : Math.min(W / 1240, H / 536, 1.25);
    rm.classList.add('now');
    place();
    requestAnimationFrame(() => requestAnimationFrame(() => rm.classList.remove('now')));
  };
  new ResizeObserver(fit).observe(R);
  fit();
  const look = (i) => {
    at = i;
    if (pan) place();
  };
  // The four who only scratch the surface
  const add = (b, h, c = '') => {
      const p = document.createElement('p');
      p.className = c;
      p.innerHTML = h;
      b.append(p);
      while (b.children.length > 4) b.firstChild.remove();
      return p;
    },
    D = '<span class="dots"><i></i><i></i><i></i></span>',
    L = (...n) => n.map((v) => `<span class="ln" style="width:${v}px"></span>`).join('');
  const talk = async (b, lines, start) => {
    await wait(start);
    for (;;) {
      for (const [u, a] of lines) {
        add(b, u, 'u');
        await wait(700);
        const p = add(b, D);
        await wait(1000);
        p.innerHTML = a;
        await wait(1500);
      }
      await wait(900);
      b.replaceChildren();
      await wait(400);
    }
  };
  const T = [
    [
      [copy.hello, copy.helloHowCanIHelp],
      [copy.neverMind, copy.okay],
    ],
    [
      [copy.writeAnEmail, L(140, 120, 132)],
      [copy.shorter, L(130, 96)],
      [copy.shorter, L(70)],
    ],
    ,
    [
      [copy.willItRain, copy.probably],
      [copy.andNow, copy.stillProbably],
    ],
  ];
  const pics = async () => {
    const b = $('#t2'),
      s = b.querySelector('span'),
      N = [copy.catInASuit, copy.catInAHat, copy.catInShades];
    for (let i = 0; ; i = (i + 1) % 3) {
      b.className = 'bx im gen k' + i;
      s.textContent = N[i];
      await wait(900);
      b.classList.remove('gen');
      await wait(2900);
    }
  };
  // The one who lets it do the work
  const as = $$('.a'),
    line = $('.as'),
    now = $('#now'),
    S = [
      copy.reading14Requests,
      copy.writingTheCaseNotes,
      copy.planningTheVisits,
      copy.updatingTheContacts,
      copy.givingOutTheTasks,
    ],
    end = copy.all14HandledTwoNeed;
  const work = async () => {
    rm.classList.remove('win');
    as.forEach((a) => a.classList.remove('on'));
    line.style.setProperty('--p', 0);
    now.textContent = copy.starting;
    await wait(600);
    for (let i = 0; i < 5; i++) {
      line.style.setProperty('--p', i / 4);
      if (i) await wait(320);
      as[i].classList.add('on');
      now.textContent = S[i];
      await wait(900);
    }
    now.innerHTML = end;
    rm.classList.add('win');
    await wait(4000);
  };
  const main = async () => {
    for (;;) {
      if (pan)
        for (const i of [0, 1, 2, 3]) {
          look(i);
          await wait(3000);
        }
      look(4);
      await work();
    }
  };
  // Advice sheet: the marks are drawn when it comes into view
  if (!still) {
    const a = $('.adv');
    a.classList.add('wait');
    new IntersectionObserver(
      (l, o) => {
        if (l.at(-1).isIntersecting) {
          a.classList.remove('wait');
          a.classList.add('dr');
          o.disconnect();
        }
      },
      { threshold: 0.45 },
    ).observe(a);
  }
  if (still) {
    add($('#t0'), copy.hello, 'u');
    add($('#t0'), copy.hello2);
    add($('#t1'), copy.shorter, 'u');
    add($('#t1'), L(130, 96));
    add($('#t3'), copy.willItRain, 'u');
    add($('#t3'), copy.probably);
    $('#t2 span').textContent = copy.catInASuit;
    as.forEach((a) => a.classList.add('on'));
    line.style.setProperty('--p', 1);
    now.innerHTML = end;
    rm.classList.add('win');
  } else {
    [0, 1, 3].forEach((n, i) => talk($('#t' + n), T[n], i * 650));
    pics();
    main();
  }
}
