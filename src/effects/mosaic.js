/** Twinkling pixels on the mosaic at the top of a page */
export default function mosaic() {
  const host = document.querySelector('#mos.png');
  if (!host || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const img = new Image();
  img.onload = () => {
    const W = img.width,
      H = img.height,
      S = 12;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:absolute;top:0;right:0;width:300px;height:auto';
    const g = c.getContext('2d');
    const cells = [];
    for (let y = 0; y < H; y += S)
      for (let x = 2; x < W; x += S)
        cells.push({ x, y, p: Math.random() * 6.283, v: 0.9 + Math.random() * 2.2, t: Math.random() < 0.22 });
    host.style.background = 'none';
    host.style.overflow = 'hidden';
    host.appendChild(c);
    let last = 0,
      seen = true;
    new IntersectionObserver((e) => {
      seen = e[0].isIntersecting;
    }).observe(host);
    const draw = (now) => {
      requestAnimationFrame(draw);
      if (!seen || now - last < 50) return;
      last = now;
      const s = now / 1000;
      g.globalCompositeOperation = 'source-over';
      g.clearRect(0, 0, W, H);
      g.drawImage(img, 0, 0);
      g.globalCompositeOperation = 'source-atop';
      for (const k of cells) {
        const wave = Math.max(0, Math.sin((k.x + k.y) / 90 - s * 1.6)) ** 6 * 0.4;
        const spark = k.t ? Math.sin(s * k.v + k.p) : 0;
        const light = wave + Math.max(0, spark) ** 3 * 0.7;
        const dim = Math.max(0, -spark) ** 3 * 0.8;
        const a = light > dim ? light : dim;
        if (a < 0.03) continue;
        g.fillStyle = light > dim ? `rgba(245,241,233,${a})` : `rgba(20,20,15,${a})`;
        g.fillRect(k.x, k.y, 10, 10);
      }
    };
    requestAnimationFrame(draw);
  };
  img.src = '/img/mosaic-right.png';
}
