export default function clientBelt() {
  const belt = document.querySelector('#work .belt'),
    ul = belt.firstElementChild;
  let x = 0,
    v = 0,
    at = 0,
    held = false,
    run = 0;
  const an = () => ul.getAnimations()[0],
    move = (d) => {
      const a = an();
      if (!a) return;
      const T = a.effect.getComputedTiming().duration,
        n = (a.currentTime - (d / (ul.offsetWidth / 2)) * T) % T;
      a.currentTime = n < 0 ? n + T : n;
    };
  const glide = (n) => {
    const dt = Math.min(40, n - at);
    at = n;
    move(v * dt);
    v *= Math.exp(-dt / 320);
    if (Math.abs(v) > 0.03) run = requestAnimationFrame(glide);
    else belt.classList.remove('drag');
  };
  belt.addEventListener('dragstart', (e) => e.preventDefault());
  belt.addEventListener('pointerdown', (e) => {
    if (e.button || !an()) return;
    cancelAnimationFrame(run);
    held = true;
    v = 0;
    x = e.clientX;
    at = performance.now();
    belt.setPointerCapture(e.pointerId);
    belt.classList.add('drag', 'held');
  });
  belt.addEventListener('pointermove', (e) => {
    if (!held) return;
    const n = performance.now(),
      d = e.clientX - x;
    x = e.clientX;
    move(d);
    v = v * 0.6 + (d / Math.max(8, n - at)) * 0.4;
    at = n;
  });
  const up = () => {
    if (!held) return;
    held = false;
    belt.classList.remove('held');
    const n = performance.now();
    if (n - at > 80) v = 0;
    v = Math.max(-3, Math.min(3, v));
    at = n;
    run = requestAnimationFrame(glide);
  };
  belt.addEventListener('pointerup', up);
  belt.addEventListener('pointercancel', up);
}
