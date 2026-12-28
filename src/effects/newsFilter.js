import { refreshHeader } from './header.js';

export default function newsFilter() {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)],
    still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const f = $$('.nf button'),
    pick = (b) => {
      f.forEach((x) => x.setAttribute('aria-pressed', x === b));
      $$('article').forEach((a) => (a.hidden = !!b.dataset.f && a.dataset.g !== b.dataset.f));
      refreshHeader();
    };
  f.forEach(
    (b) =>
      (b.onclick = () =>
        document.startViewTransition && !still ? document.startViewTransition(() => pick(b)) : pick(b)),
  );
}
