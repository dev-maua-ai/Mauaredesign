let refresh = () => {};

/** Check again whether the bar should float, for when the height of the page changes. */
export const refreshHeader = () => refresh();

export default function header(onHome) {
  const hd = document.querySelector('.top'),
    top = document.getElementById('top'),
    mb = document.getElementById('mb'),
    still = matchMedia('(prefers-reduced-motion: reduce)');
  // Menu on a small screen
  const menu = (open) => {
    hd.classList.toggle('open', open);
    mb.setAttribute('aria-expanded', open);
  };
  mb.onclick = () => menu(!hd.classList.contains('open'));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') menu(false);
  });
  // Floating bar: drops in past the hero, lifts away again before the hero menu fades back
  let gone = 0;
  const bar = (floating) => {
    const c = hd.classList;
    if (floating) {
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
        still.matches ? 0 : 420,
      );
    }
  };
  const stick = () => bar(top.getBoundingClientRect().bottom < 70);
  if (!onHome) {
    refresh = stick;
    addEventListener('scroll', stick, { passive: true });
    stick();
    return;
  }
  // Homepage: also a stroke under the section being read
  hd.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => menu(false)));
  const secOf = (a) => document.getElementById(a.dataset.sec || a.getAttribute('href').slice(1)),
    links = [...document.querySelectorAll('.top nav>a')].filter(secOf),
    secs = links.map(secOf);
  let queued = 0;
  const spy = () => {
    queued = 0;
    stick();
    const y = innerHeight * 0.35;
    links.forEach((a, i) => {
      const b = secs[i].getBoundingClientRect();
      if (b.top <= y && b.bottom > y) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  refresh = spy;
  addEventListener('scroll', () => queued || (queued = requestAnimationFrame(spy)), { passive: true });
  addEventListener('resize', spy);
  spy();
}
