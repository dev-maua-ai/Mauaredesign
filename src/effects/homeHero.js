import { heroSteps } from '../data/heroSteps.js';

export default function homeHero(copy) {
  const $ = (i) => document.getElementById(i),
    root = document.documentElement,
    mq = matchMedia('(prefers-reduced-motion: reduce)');
  const STEPS = heroSteps(copy);
  const cards = [...$('cards').children],
    [wire, ...rows] = $('rows').children,
    beams = [...$('beam').children],
    tall = [3, 5].forEach((i) => {
      cards[i].classList.add('tall');
      beams[i].classList.add('tall');
    }),
    its = [...document.querySelectorAll('#chat .it')],
    say = [its[0], its[1]],
    end = its.slice(-2);
  const PROMPT = copy.prepareMyMeetingWithThe,
    GAP = 1.4,
    T0 = 4.1,
    TW = 1.7,
    S0 = T0 + TW + 0.35,
    END = S0 + GAP * STEPS.length,
    OUT = END + 6.4,
    LOOP = OUT + 1;
  STEPS.forEach((s, i) =>
    [cards[i], rows[i]].forEach((e) => {
      e.style.setProperty('--len', GAP - 0.05 + 's');
      e.dataset.s = 0;
    }),
  );
  const fire = (p, back) =>
    p.animate(
      [
        { strokeDashoffset: back ? -p.getTotalLength() : 70, opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { opacity: 1, offset: 0.75 },
        { strokeDashoffset: back ? 70 : -p.getTotalLength(), opacity: 0 },
      ],
      { duration: back ? 620 : 760, easing: 'cubic-bezier(.45,0,.25,1)' },
    );
  const typed = (n) => {
    const e = $('typ');
    e.textContent = n ? PROMPT.slice(0, n) : copy.askAnything;
    e.style.color = n ? '#1c1b18' : '#6b655a';
    $('caret').style.opacity = n ? 1 : 0;
    $('send').classList.toggle('go', n > 8);
  };
  wire.style.setProperty('--len', TW - 0.05 + 's');
  const link = (s) => {
    wire.dataset.s = $('st').dataset.s = s;
  };
  link(0);
  const EV = [
    [
      T0,
      () => {
        link(1);
        wire.classList.add('on');
      },
    ],
    [T0 + TW, () => link(2)],
    [
      2.9,
      () => {
        typed(0);
        $('chat').classList.add('busy');
        say[0].classList.add('on');
      },
    ],
    [3.5, () => say[1].classList.add('on')],
  ];
  STEPS.forEach((s, i) => {
    const t = S0 + i * GAP;
    EV.push(
      [
        t,
        () => {
          fire(beams[i]);
          cards[i].dataset.s = rows[i].dataset.s = 1;
          rows[i].classList.add('on');
        },
      ],
      [
        t + GAP,
        () => {
          fire(beams[i], 1);
          cards[i].dataset.s = rows[i].dataset.s = 2;
        },
      ],
    );
  });
  EV.push(
    [END + 0.5, () => end[0].classList.add('on')],
    [END + 1.7, () => end[1].classList.add('on')],
    [
      OUT,
      () => {
        $('chat').classList.add('out');
        cards.forEach((c, i) => setTimeout(() => (c.dataset.s = 0), i * 70));
      },
    ],
    [
      OUT + 0.75,
      () => {
        $('chat').classList.remove('busy');
        its.forEach((e) => {
          e.style.transition = 'none';
          e.classList.remove('on');
          e.offsetHeight;
          e.style.transition = '';
        });
        rows.forEach((r) => (r.dataset.s = 0));
        link(0);
        $('chat').classList.remove('out');
      },
    ],
  );
  EV.sort((a, b) => a[0] - b[0]);
  // One frame loop drives the clock, the float, the entrance and the pointer
  let t = 0,
    k = 0,
    last = 0,
    paused = false,
    live = false,
    seen = true,
    mx = 0,
    my = 0,
    tx = 0,
    ty = 0,
    clock = 0,
    enter = null,
    lift = STEPS.map(() => 0),
    nTyped = -1;
  const ease = (x) => 1 - Math.pow(1 - x, 4),
    clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const place = () => {
    $('phone').style.transform =
      `perspective(2600px) rotateY(${mx * 5}deg) rotateX(${-my * 4}deg) translate3d(${mx * -6}px,${Math.sin(clock * 0.55) * 5}px,0)`;
    cards.forEach((c, i) => {
      const s = STEPS[i],
        e = enter === null ? 1 : ease(clamp((clock - enter - i * 0.11) / 1.5)),
        f = clock * 0.62 + i * 1.7,
        l = lift[i];
      const x = s.x + (400 - s.x) * (1 - e) * 0.75 + mx * s.z,
        y = s.y + (620 - s.y) * (1 - e) * 0.75 + Math.sin(f) * 8 + my * s.z - l * 10;
      c.style.opacity = clamp(e * 1.6 - 0.1);
      c.style.transform = `translate3d(${x}px,${y}px,0) perspective(900px) translateZ(${-900 * (1 - e) + l * 62}px) rotateX(${s.t[0] + Math.cos(f * 0.8) * 1.6 - my * 5}deg) rotateY(${s.t[1] * (1 + (1 - e) * 2.5) + Math.sin(f * 0.7) * 2 + mx * 6}deg) rotateZ(${s.t[2]}deg) scale(${cs})`;
    });
  };
  // Background squares: a slow noise field decides how large each one is; the pointer pushes a soft swell through it
  let bits = null,
    bitsOn = false,
    grow = 0,
    bt = 0,
    px = 0.75,
    py = 0.45;
  try {
    const c = $('mos'),
      g = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!g) throw 0;
    const sh = (k, s) => {
        const o = g.createShader(k);
        g.shaderSource(o, s);
        g.compileShader(o);
        if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw g.getShaderInfoLog(o);
        return o;
      },
      p = g.createProgram();
    g.attachShader(p, sh(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
    g.attachShader(
      p,
      sh(
        g.FRAGMENT_SHADER,
        `precision highp float;uniform vec2 R,m;uniform float t,G,D;
float h(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 px=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;float C=12.;vec2 id=floor(px/C),q=abs(fract(px/C)-.5)*2.;vec2 c=(id+.5)*C,u=c/R;
float wide=step(900.,R.x);vec2 w=id*.062;
float f=n(w+vec2(t*.10,-t*.07)+1.6*vec2(n(w*.7+t*.06),n(w*.7+9.-t*.05)));f=f*.72+n(w*2.3+vec2(-t*.13,t*.09))*.28;
float side=mix(smoothstep(.25,1.,u.x)*smoothstep(.30,.75,u.y)*.75,smoothstep(.66,1.,u.x),wide);
float swell=exp(-dot(c-m*R,c-m*R)/(130.*130.))*.07*wide;
float v=smoothstep(.50,.84,f+side*.30-.20+swell)*smoothstep(0.,.35,side+swell);
float tw=.5+.5*sin(t*(.5+h(id)*.8)+h(id+3.)*6.283);v*=.80+.20*tw;
v*=smoothstep(0.,1.,G*1.9-(1.-u.x)*.6-h(id+5.)*.3);
float z=v*.80,e=1.7/(C*D)*2.;float s=smoothstep(z+e,z-e,max(q.x,q.y))*step(.03,v);
float red=smoothstep(.74,.86,n(w*1.25+vec2(20.+t*.05,t*.04)));
float a=s*(.07+v*.30)*mix(.45,1.,smoothstep(.02,.20,u.y))*smoothstep(1.,.90,u.y);
vec3 k=mix(vec3(.62,.60,.55),vec3(.86,.07,.05),red);gl_FragColor=vec4(k*a,a);}`,
      ),
    );
    g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw 0;
    g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    const l = g.getAttribLocation(p, 'a');
    g.enableVertexAttribArray(l);
    g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
    const U = (k) => g.getUniformLocation(p, k),
      uR = U('R'),
      uM = U('m'),
      uT = U('t'),
      uG = U('G'),
      uD = U('D');
    let W = 0,
      H = 0,
      D = 1;
    const size = () => {
      W = c.clientWidth;
      H = c.clientHeight;
      D = Math.min(devicePixelRatio || 1, 1.5);
      c.width = W * D;
      c.height = H * D;
      g.viewport(0, 0, c.width, c.height);
      if (bits) bits();
    };
    c.addEventListener('webglcontextlost', () => {
      bits = null;
      c.classList.add('png');
    });
    bits = () => {
      g.uniform2f(uR, W, H);
      g.uniform2f(uM, px, py);
      g.uniform1f(uT, bt + 40);
      g.uniform1f(uG, grow);
      g.uniform1f(uD, D);
      g.drawArrays(g.TRIANGLES, 0, 3);
    };
    const rb = new ResizeObserver(size);
    rb.observe(c);
    size();
  } catch (e) {
    bits = null;
    const o = $('mos'),
      d = document.createElement('div');
    d.id = 'mos';
    d.className = 'png';
    o.replaceWith(d);
  }
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (!mq.matches && seen) {
      if (!paused) {
        clock += dt;
        bt += dt;
        if (bitsOn) grow += (1 - grow) * (1 - Math.exp(-dt * 1.1));
        if (live) {
          t += dt;
          if (t < 2.85) {
            const n = t < 0.7 ? 0 : Math.min(PROMPT.length, Math.floor(((t - 0.7) / 1.9) * PROMPT.length));
            if (n !== nTyped) {
              nTyped = n;
              typed(n);
            }
          }
          while (k < EV.length && t >= EV[k][0]) EV[k++][1]();
          if (t >= LOOP) {
            t = 0;
            k = 0;
            nTyped = -1;
          }
        }
      }
      const g = 1 - Math.exp(-dt * 5);
      mx += (tx - mx) * g;
      my += (ty - my) * g;
      lift = lift.map((l, i) => l + ((cards[i].dataset.s === '1' ? 1 : 0) - l) * (1 - Math.exp(-dt * 6)));
      const s = 1 - Math.exp(-dt * 2.2);
      px += ((tx + 1) / 2 - px) * s;
      py += ((ty + 1) / 2 - py) * s;
      if (bits && grow > 0.001) bits();
      place();
    }
    requestAnimationFrame(frame);
  };
  const still = () => {
    EV.slice(0, -2).forEach((e) => e[1]());
    typed(0);
    enter = null;
    grow = 1;
    if (bits) bits();
    place();
  };
  $('top').addEventListener('pointermove', (e) => {
    if (e.target.closest('.stuck')) {
      tx = ty = 0;
      return;
    }
    const b = $('top').getBoundingClientRect(),
      c = (v) => Math.max(-1, Math.min(1, v));
    tx = c(((e.clientX - b.left) / b.width) * 2 - 1);
    ty = c(((e.clientY - b.top) / b.height) * 2 - 1);
  });
  $('top').addEventListener('pointerleave', () => {
    tx = ty = 0;
  });
  let cs = 1;
  const fit = () => {
      const w = $('box').clientWidth;
      cs = w < 330 ? 1.22 : 1;
      $('stage').style.transform = `scale(${w / 1024})`;
    },
    ro = new ResizeObserver(fit);
  ro.observe($('box'));
  fit();
  const io = new IntersectionObserver((e) => (seen = e[0].isIntersecting));
  io.observe($('top'));
  // Photo grows out of a field of squares, sized by light
  const halftone = (img, ms, done) => {
    const c = $('gl'),
      g = c.getContext('webgl', { premultipliedAlpha: true, alpha: true });
    if (!g) throw 0;
    c.width = 1024;
    c.height = 1536;
    g.viewport(0, 0, 1024, 1536);
    const sh = (ty, s) => {
        const o = g.createShader(ty);
        g.shaderSource(o, s);
        g.compileShader(o);
        if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw g.getShaderInfoLog(o);
        return o;
      },
      p = g.createProgram();
    g.attachShader(
      p,
      sh(
        g.VERTEX_SHADER,
        'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}',
      ),
    );
    g.attachShader(
      p,
      sh(
        g.FRAGMENT_SHADER,
        `precision highp float;varying vec2 u;uniform sampler2D s;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec2 R=vec2(1024.,1536.),px=u*R;float C=11.;vec2 id=floor(px/C),q=(fract(px/C)-.5)*2.,cu=(id+.5)*C/R;
vec4 k=texture2D(s,cu),f=texture2D(s,u);float L=dot(k.rgb,vec3(.35,.5,.15));
float d=distance(cu*vec2(1.,1.5),vec2(.8,1.45))/1.75+h(id)*.13;
float a=smoothstep(0.,.34,t*1.5-d*.85),b=smoothstep(0.,.42,t*1.5-.42-d*.72);
float z=a*mix(.10+pow(L,.62)*.95,1.5,b);float m=max(abs(q.x),abs(q.y)),e=.16;float dotA=smoothstep(z+e,z-e,m)*k.a*step(.02,a);
vec3 tone=mix(vec3(.96,.94,.90)*(.35+L*1.15),vec3(.95,.12,.08),step(.93,h(id+7.))*.9);
vec3 col=mix(tone,f.rgb,b);float al=mix(dotA,f.a*mix(dotA,1.,b),b);gl_FragColor=vec4(col*al,al);}`,
      ),
    );
    g.linkProgram(p);
    g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    g.enableVertexAttribArray(0);
    g.bindAttribLocation(p, 0, 'a');
    const loc = g.getAttribLocation(p, 'a');
    g.enableVertexAttribArray(loc);
    g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
    g.bindTexture(g.TEXTURE_2D, g.createTexture());
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img);
    const T = g.getUniformLocation(p, 't'),
      t0 = performance.now(),
      go = (n) => {
        const v = (n - t0) / ms;
        if (v >= 1) {
          img.style.opacity = 1;
          c.style.display = 'none';
          return done();
        }
        g.uniform1f(T, v < 0.5 ? 2 * v * v * 0.5 + v * 0.5 : v * 0.5 + (1 - 2 * (1 - v) * (1 - v)) * 0.5);
        g.drawArrays(g.TRIANGLES, 0, 3);
        requestAnimationFrame(go);
      };
    requestAnimationFrame(go);
  };
  const intro = async () => {
    const E = 'cubic-bezier(.16,1,.3,1)',
      img = $('hand'),
      A = (e, f, o) => e.animate(f, { duration: 1100, easing: E, fill: 'backwards', ...o });
    await Promise.race([
      Promise.all([img.decode().catch(() => {}), document.fonts ? document.fonts.ready : 0]),
      new Promise((r) => setTimeout(r, 1800)),
    ]);
    const b = $('logo').getBoundingClientRect(),
      z = 1.5,
      fl = $('logo').cloneNode();
    fl.id = 'fly';
    fl.style.width = b.width + 'px';
    fl.style.height = b.height + 'px';
    document.body.append(fl);
    const mid = `translate(${innerWidth / 2 - (b.width * z) / 2}px,${innerHeight / 2 - (b.height * z) / 2}px) scale(${z})`,
      home = `translate(${b.left}px,${b.top}px) scale(1)`;
    await fl.animate(
      [
        { opacity: 0, transform: mid, filter: 'blur(10px)' },
        { opacity: 1, transform: mid, filter: 'blur(0)' },
      ],
      { duration: 520, easing: 'ease-out', fill: 'forwards' },
    ).finished;
    fl.animate([{ transform: mid }, { transform: home }], {
      duration: 1050,
      delay: 120,
      easing: 'cubic-bezier(.7,0,.2,1)',
      fill: 'forwards',
    }).finished.then(() => {
      $('logo').style.opacity = 1;
      fl.remove();
    });
    const show = (e, f, o) => {
      A(e, f, o);
      e.style.opacity = 1;
    };
    document.querySelectorAll('h1 i').forEach((e, i) =>
      show(
        e,
        [
          { opacity: 1, transform: 'translateY(105%) rotate(2.500deg)', transformOrigin: '0 100%' },
          { opacity: 1, transform: 'none', transformOrigin: '0 100%' },
        ],
        { delay: 450 + i * 110, duration: 1300 },
      ),
    );
    show(
      document.querySelector('.sub'),
      [
        { opacity: 0, transform: 'translateY(18px)', filter: 'blur(8px)' },
        { opacity: 1, transform: 'none', filter: 'blur(0)' },
      ],
      { delay: 1050 },
    );
    show(
      document.querySelector('.cta'),
      [
        { opacity: 0, transform: 'translateY(18px)', filter: 'blur(8px)' },
        { opacity: 1, transform: 'none', filter: 'blur(0)' },
      ],
      { delay: 1200 },
    );
    document.querySelectorAll('.top nav>*,.lng,.rt>a:last-child,#mb').forEach((e, i) =>
      show(
        e,
        [
          { opacity: 0, transform: 'translateY(-10px)' },
          { opacity: 1, transform: 'none' },
        ],
        { delay: 1000 + i * 55, duration: 800 },
      ),
    );
    bitsOn = true;
    A($('box'), [{ transform: 'translateY(46px) scale(1.09)' }, { transform: 'none' }], {
      duration: 2900,
      delay: 200,
    });
    const lit = () => {
      $('ui').classList.remove('off', 'dim');
      enter = clock;
      setTimeout(() => {
        root.classList.remove('pre');
        live = true;
      }, 1900);
    };
    await new Promise((r) => setTimeout(r, 260));
    setTimeout(() => $('ui').classList.add('dim'), 1050);
    try {
      halftone(img, 2300, lit);
    } catch (e) {
      $('gl').style.display = 'none';
      show(
        img,
        [
          { opacity: 0, filter: 'blur(18px)' },
          { opacity: 1, filter: 'blur(0)' },
        ],
        { duration: 1500 },
      );
      setTimeout(lit, 900);
    }
  };
  requestAnimationFrame(frame);
  if (mq.matches) still();
  else if (root.classList.contains('via')) {
    bitsOn = true;
    enter = null;
    live = true;
  } else {
    root.classList.add('pre');
    $('ui').classList.add('off');
    enter = 1e9;
    intro().catch(() => {
      bitsOn = true;
      root.classList.remove('pre');
      $('ui').classList.remove('off');
      enter = null;
      live = true;
    });
  }
  mq.addEventListener('change', () => {
    if (mq.matches) {
      root.classList.remove('pre');
      $('ui').classList.remove('off');
      still();
    }
  });
}
