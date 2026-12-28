export default function planDialog(copy) {
  const P = document.getElementById('plan'),
    q = (s) => P.querySelector(s),
    qa = (s) => [...P.querySelectorAll(s)],
    R = document.documentElement,
    L = R.lang || 'en',
    still = matchMedia('(prefers-reduced-motion: reduce)'),
    A = q('.pl-a'),
    F = q('.pl-f'),
    D = q('.pl-d'),
    grid = q('.pl-g'),
    Z = 'Europe/Amsterdam';
  let from = null,
    day = null,
    time = '',
    shut = 0,
    mon;
  const two = (n) => String(n).padStart(2, '0'),
    key = (d) => d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()),
    now = new Date(),
    first = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  while (first.getDay() % 6 === 0) first.setDate(first.getDate() + 1);
  const last = new Date(first.getFullYear(), first.getMonth() + 2, first.getDate()),
    ok = (d) => d >= first && d <= last && d.getDay() % 6;
  const say = (d, o) => {
    const t = d.toLocaleDateString(L, o);
    return t[0].toUpperCase() + t.slice(1);
  };
  // The moment a time in Amsterdam falls, to show it in the visitor's own time too
  const at = () => {
    const u = new Date(key(day) + 'T' + time + ':00Z'),
      p = new Intl.DateTimeFormat('en-GB', {
        timeZone: Z,
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
      })
        .format(u)
        .split(':'),
      w = time.split(':');
    let m = p[0] * 60 + +p[1] - (w[0] * 60 + +w[1]);
    if (m < -720) m += 1440;
    return new Date(u - m * 6e4);
  };
  const draw = (dir) => {
    q('.pl-m b').textContent = say(mon, { month: 'long', year: 'numeric' });
    grid.textContent = '';
    const n = new Date(mon.getFullYear(), mon.getMonth() + 1, 0).getDate();
    for (let i = 1; i <= n; i++) {
      const d = new Date(mon.getFullYear(), mon.getMonth(), i),
        b = document.createElement('button');
      b.type = 'button';
      b.textContent = i;
      b.disabled = !ok(d);
      b.setAttribute('aria-label', say(d, { weekday: 'long', day: 'numeric', month: 'long' }));
      b.setAttribute('aria-pressed', !!day && key(d) === key(day));
      if (i === 1) b.style.gridColumnStart = ((d.getDay() + 6) % 7) + 1;
      b.onclick = () => {
        pick(d);
        step('time');
      };
      grid.append(b);
    }
    const [a, z] = qa('[data-m]');
    a.disabled = mon <= new Date(first.getFullYear(), first.getMonth(), 1);
    z.disabled = mon >= new Date(last.getFullYear(), last.getMonth(), 1);
    if (dir && !still.matches)
      grid.animate(
        [
          { opacity: 0, transform: `translateX(${dir * 34}px)` },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 480, easing: 'cubic-bezier(.16,1,.3,1)' },
      );
  };
  const pick = (d) => {
    const ch = !day || key(d) !== key(day);
    day = d;
    [...grid.children].forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === d.getDate()));
    q('.pl-t>b span').textContent = say(d, { weekday: 'long', day: 'numeric', month: 'long' });
    if (ch) {
      time = '';
      qa('.pl-s button').forEach((b, i) => {
        b.classList.remove('sel');
        if (P.classList.contains('on') && !still.matches)
          b.animate(
            [
              { opacity: 0, transform: 'translateY(10px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 420, delay: i * 22, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' },
          );
      });
    }
  };
  const O = [A, F, D],
    step = (s) => {
      const k = s === 'form' ? 1 : s === 'done' ? 2 : 0;
      O.forEach((e, i) => {
        e.classList.toggle('go1', i === k);
        e.classList.toggle('was', i < k);
      });
      A.classList.toggle('tm', s === 'time');
      q('.pl-r').scrollTop = 0;
      q('.pl-z').style.visibility = k ? 'hidden' : '';
    };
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
      if (!day) pick(new Date(first));
      mon = new Date(day.getFullYear(), day.getMonth(), 1);
      draw(0);
      step('cal');
      const g = innerWidth - R.clientWidth;
      R.classList.add('pl-lock');
      document.body.style.paddingRight = g ? g + 'px' : '';
      P.showModal();
      P.offsetWidth;
    }
    P.classList.add('on');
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
  q('.pl-w').innerHTML = [1, 2, 3, 4, 5, 6, 7]
    .map((i) => '<span>' + say(new Date(2024, 0, i), { weekday: 'short' }) + '</span>')
    .join('');
  addEventListener(
    'click',
    (e) => {
      const a = e.target.closest && e.target.closest('a[href="https://maua.ai/plan"]');
      if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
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
  qa('[data-m]').forEach(
    (b) =>
      (b.onclick = () => {
        mon = new Date(mon.getFullYear(), mon.getMonth() + +b.dataset.m, 1);
        draw(+b.dataset.m);
      }),
  );
  qa('[data-b]').forEach((b) => (b.onclick = () => step(b.dataset.b)));
  qa('.pl-s button').forEach(
    (b) =>
      (b.onclick = () => {
        time = b.dataset.t;
        qa('.pl-s button').forEach((x) => x.classList.toggle('sel', x === b));
        q('.pl-c b').textContent = say(day, { weekday: 'long', day: 'numeric', month: 'long' }) + ', ' + time;
        const t = at(),
          me = new Intl.DateTimeFormat(L, {
            weekday: 'long',
            hour: '2-digit',
            minute: '2-digit',
            hourCycle: 'h23',
          }).format(t),
          same =
            new Intl.DateTimeFormat(L, {
              weekday: 'long',
              hour: '2-digit',
              minute: '2-digit',
              hourCycle: 'h23',
              timeZone: Z,
            }).format(t) === me;
        q('.pl-c small').textContent = same
          ? copy.amsterdamTime
          : copy.amsterdamTime + '. ' + copy.forYou + ' ' + me;
        setTimeout(
          () => {
            step('form');
            if (matchMedia('(hover:hover)').matches)
              setTimeout(() => F.n.focus({ preventScroll: true }), 380);
          },
          still.matches ? 0 : 240,
        );
      }),
  );
  /* On the live site: put the address of the mail service in SEND. The visitor and Maua then get the mail straight away.
   While it is empty, the visitor's own mail app opens with everything filled in and the visitor in copy. */
  const SEND = '';
  const full = () => q('.pl-c b').textContent + ' (' + copy.amsterdamTime + ')';
  F.onsubmit = async (e) => {
    e.preventDefault();
    q('.pl-e').textContent = '';
    const s = copy.callWithCharlie + ': ' + q('.pl-c b').textContent,
      b = [copy.hiCharlieIWouldLike, '', full(), F.q.value, '', F.n.value, F.e.value].join('\n'),
      a = q('.pl-o a:last-child'),
      u = (d) => d.toISOString().replace(/[-:]|\.\d+/g, ''),
      t = at();
    q('.pl-o .pl-k').href =
      'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
      encodeURIComponent(copy.callWithCharlie + ' (Maua)') +
      '&dates=' +
      u(t) +
      '/' +
      u(new Date(+t + 12e5));
    a.href =
      'mailto:hi@maua.ai?cc=' +
      encodeURIComponent(F.e.value) +
      '&subject=' +
      encodeURIComponent(s) +
      '&body=' +
      encodeURIComponent(b);
    q('.pl-w2').textContent = full();
    if (SEND) {
      const k = q('.pl-f .pl-k');
      k.disabled = true;
      try {
        const r = await fetch(SEND, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: F.n.value,
            email: F.e.value,
            topic: F.q.value,
            start: at().toISOString(),
            minutes: 20,
            language: L,
          }),
        });
        if (!r.ok) throw 0;
        q('.pl-d h3').textContent = copy.yourTimeIsSent;
        q('.pl-d p').textContent = copy.checkYourInboxForThe;
        a.hidden = true;
      } catch (x) {
        q('.pl-e').textContent = copy.sendingDidNotWorkPlease;
        k.disabled = false;
        return;
      }
      k.disabled = false;
    }
    step('done');
    setTimeout(
      () => {
        D.focus({ preventScroll: true });
        if (!SEND) a.click();
      },
      still.matches ? 0 : 700,
    );
  };
}
