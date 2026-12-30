export default function planDialog(copy) {
  const P = document.getElementById('plan'),
    q = (s) => P.querySelector(s),
    R = document.documentElement,
    still = matchMedia('(prefers-reduced-motion: reduce)'),
    B = q('.pl-h'),
    H = 'https://meetings-eu1.hubspot.com',
    T = q('h2').textContent,
    TH = q('h2').innerHTML;
  let from = null,
    shut = 0,
    fr = null,
    late = 0;
  // The calendar is only built when someone opens the pop-up. HubSpot then sends its height, and a message when a call is booked
  const bad = () => {
    if (!B.classList.contains('rdy')) B.classList.add('bad');
  };
  // HubSpot's real calendar runs on maua.ai and on the Vercel draft. Anywhere else the same steps run as a prototype
  const LIVE = /(^|\.)(maua\.ai|vercel\.app)$/.test(location.hostname);
  const proto = () => {
    fr = q('#plp').firstElementChild.cloneNode(true);
    q('.pl-fr').append(fr);
    B.classList.add('rdy', 'pro');
    const L = R.lang || 'en',
      f = (s) => fr.querySelector(s),
      all = (s) => [...fr.querySelectorAll(s)],
      now = new Date(),
      first = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1),
      last = new Date(first.getFullYear(), first.getMonth() + 2, first.getDate()),
      free = (d) =>
        d >= first &&
        d <= last &&
        d.getDay() % 6 &&
        !/^(0-1|11-25|11-26)$/.test(d.getMonth() + '-' + d.getDate());
    while (!free(first)) first.setDate(first.getDate() + 1);
    let day = new Date(first),
      mon = new Date(day.getFullYear(), day.getMonth(), 1);
    const say = (d, o) => d.toLocaleDateString(L, o),
      long = { weekday: 'long', day: 'numeric', month: 'long' },
      step = (n) => {
        fr.dataset.s = n;
        B.scrollTop = 0;
        n === 3 ? (q('h2').textContent = copy.yourCallIsBooked) : (q('h2').innerHTML = TH);
      };
    const times = () => {
      f('.day').textContent = say(day, long);
      const b = f('.pps');
      b.textContent = '';
      b.scrollTop = 0;
      for (let m = 540; m <= 1000; m += 20) {
        if ((m >= 720 && m < 780) || ((m / 20) * 7 + day.getDate() * 3) % 5 === 0) continue;
        const x = document.createElement('button');
        x.type = 'button';
        x.textContent = String((m / 60) | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
        x.onclick = () => {
          all('.when').forEach((e) => (e.textContent = say(day, long) + ', ' + x.textContent));
          step(2);
          f('input').focus({ preventScroll: true });
        };
        b.append(x);
      }
    };
    const draw = () => {
      f('.ppm strong').textContent = say(mon, { month: 'long', year: 'numeric' });
      const g = f('.ppg');
      g.textContent = '';
      const n = new Date(mon.getFullYear(), mon.getMonth() + 1, 0).getDate();
      for (let i = 1; i <= n; i++) {
        const d = new Date(mon.getFullYear(), mon.getMonth(), i),
          b = document.createElement('button');
        b.type = 'button';
        b.textContent = i;
        b.disabled = !free(d);
        b.setAttribute('aria-label', say(d, long));
        b.setAttribute('aria-pressed', +d === +day);
        if (i === 1) b.style.gridColumnStart = ((d.getDay() + 6) % 7) + 1;
        b.onclick = () => {
          day = d;
          [...g.children].forEach((e) => e.setAttribute('aria-pressed', e === b));
          times();
          if (f('.pp2').offsetTop > 200)
            f('.pp2').scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'start' });
        };
        g.append(b);
      }
      const [a, z] = all('[data-m]');
      a.disabled = mon <= new Date(first.getFullYear(), first.getMonth(), 1);
      z.disabled = mon >= new Date(last.getFullYear(), last.getMonth(), 1);
    };
    f('.ppw').innerHTML = [1, 2, 3, 4, 5, 6, 7]
      .map((i) => '<span>' + say(new Date(2024, 0, i), { weekday: 'short' }) + '</span>')
      .join('');
    all('[data-m]').forEach(
      (b) =>
        (b.onclick = () => {
          mon = new Date(mon.getFullYear(), mon.getMonth() + +b.dataset.m, 1);
          draw();
        }),
    );
    all('[data-b]').forEach((b) => (b.onclick = () => step(1)));
    f('form').onsubmit = (e) => {
      e.preventDefault();
      step(3);
      f('.ppk').focus({ preventScroll: true });
    };
    draw();
    times();
    fr.again = () => {
      if (fr.dataset.s === '3') {
        f('form').reset();
        step(1);
      }
    };
  };
  const mount = () => {
    if (fr) {
      if (fr.again) fr.again();
      return;
    }
    if (!LIVE) {
      proto();
      return;
    }
    fr = document.createElement('iframe');
    fr.title = T;
    fr.src =
      H + '/charlie64?embed=true&parentPageUrl=' + encodeURIComponent(location.origin + location.pathname);
    q('.pl-fr').append(fr);
    late = setTimeout(bad, 15000);
  };
  document.addEventListener('securitypolicyviolation', (e) => {
    if (/hubspot/.test(e.blockedURI)) bad();
  });
  addEventListener('message', (e) => {
    if (!fr || !fr.contentWindow || e.source !== fr.contentWindow || e.origin !== H) return;
    const d = e.data;
    clearTimeout(late);
    B.classList.remove('bad');
    B.classList.add('rdy');
    if (d && d.height) fr.style.height = d.height + 'px';
    if (d === 'readyForConsentListener')
      fr.contentWindow.postMessage(
        {
          type: 'privacy-consent',
          shouldTrackAnalytics: !!window.mauaConsent && mauaConsent.status() === 'granted',
        },
        H,
      );
    if (d && d.meetingBookSucceeded === true) {
      q('h2').textContent = copy.yourCallIsBooked;
      B.scrollTop = 0;
      if (window.gtag) gtag('event', 'meeting_booked');
    }
  });
  const open = (e) => {
    clearTimeout(shut);
    from = e;
    const b = e.getBoundingClientRect();
    P.style.setProperty(
      '--fx',
      Math.max(-260, Math.min(260, (b.left + b.width / 2 - innerWidth / 2) * 0.35)) + 'px',
    );
    P.style.setProperty(
      '--fy',
      Math.max(-160, Math.min(160, (b.top + b.height / 2 - innerHeight / 2) * 0.4)) + 'px',
    );
    if (!P.open) {
      const g = innerWidth - R.clientWidth;
      R.classList.add('pl-lock');
      document.body.style.paddingRight = g ? g + 'px' : '';
      P.showModal();
      P.offsetWidth;
    }
    P.classList.add('on');
    mount();
  };
  const close = () => {
    if (!P.classList.contains('on')) return;
    P.classList.remove('on');
    clearTimeout(shut);
    shut = setTimeout(
      () => {
        P.close();
        R.classList.remove('pl-lock');
        document.body.style.paddingRight = '';
        if (from) from.focus({ preventScroll: true });
      },
      still.matches ? 0 : 450,
    );
  };
  addEventListener(
    'click',
    (e) => {
      const a = e.target.closest && e.target.closest('a[href="#plan"]');
      if (!a) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      open(a);
    },
    true,
  );
  q('.pl-x').onclick = close;
  P.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  let down = false;
  P.addEventListener('pointerdown', (e) => {
    down = e.target === P;
  });
  P.addEventListener('click', (e) => {
    if (e.target !== P || !down) return;
    const r = P.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  });
}
