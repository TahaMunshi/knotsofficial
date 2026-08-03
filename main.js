/* ============================================================
   KNOTS OFFICIAL — interaction layer
   No dependencies. rAF-driven, lerped, IntersectionObserver-gated.
   ============================================================ */
(() => {
'use strict';

const lerp  = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;

/* ───────────────────────── 1. PROCEDURAL TEXTILE ART ─────────
   Bandhani / leheriya / jaal patterns drawn as inline SVG so the
   page ships with zero image assets and still feels like cloth.  */

const rnd = (seed => () => (seed = seed * 16807 % 2147483647) / 2147483647)(97531);

function bandhej(a, b){
  let dots = '';
  // concentric ring motifs (the classic bandhani "chandrakhani")
  for (let cy = 6; cy < 100; cy += 15){
    for (let cx = 6; cx < 100; cx += 15){
      const off = (cy / 15) % 2 ? 7.5 : 0;
      const x = cx + off, y = cy;
      dots += `<circle cx="${x}" cy="${y}" r="4.6" fill="none" stroke="${b}" stroke-width=".7" opacity=".55"/>`;
      for (let k = 0; k < 6; k++){
        const ang = (k / 6) * Math.PI * 2 + rnd() * .3;
        dots += `<circle cx="${(x + Math.cos(ang) * 4.6).toFixed(2)}" cy="${(y + Math.sin(ang) * 4.6).toFixed(2)}" r="1" fill="${b}"/>`;
      }
      dots += `<circle cx="${x}" cy="${y}" r="1.5" fill="${b}" opacity=".9"/>`;
    }
  }
  return `<rect width="100" height="100" fill="${a}"/>${dots}`;
}

function leheriya(a, b){
  let waves = '';
  for (let i = -40; i < 140; i += 7){
    const w = 3 + rnd() * 2;
    waves += `<path d="M${i} 0 Q ${i + 14} 50 ${i} 100" fill="none" stroke="${i % 14 === 0 ? b : a}" stroke-width="${w.toFixed(1)}" opacity=".8"/>`;
  }
  return `<rect width="100" height="100" fill="${a}"/>${waves}`;
}

function jaal(a, b){
  let net = '';
  for (let y = 4; y < 100; y += 11){
    for (let x = 4; x < 100; x += 11){
      const off = (y / 11) % 2 ? 5.5 : 0;
      net += `<path d="M${x + off} ${y - 3.4} L${x + off + 3.4} ${y} L${x + off} ${y + 3.4} L${x + off - 3.4} ${y} Z"
                fill="none" stroke="${b}" stroke-width=".55" opacity=".62"/>`;
      net += `<circle cx="${x + off}" cy="${y}" r=".9" fill="${b}" opacity=".8"/>`;
    }
  }
  return `<rect width="100" height="100" fill="${a}"/>${net}`;
}

const PATTERNS = { bandhej, leheriya, jaal };

document.querySelectorAll('[data-pattern]').forEach((el, i) => {
  const a  = el.dataset.hue  || '#8E1D2A';
  const b  = el.dataset.hue2 || '#E0A93F';
  const fn = PATTERNS[el.dataset.pattern] || bandhej;
  const id = `g${i}`;
  el.innerHTML = `
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0"  stop-color="#000" stop-opacity=".10"/>
          <stop offset=".55" stop-color="#000" stop-opacity="0"/>
          <stop offset="1"  stop-color="#000" stop-opacity=".55"/>
        </linearGradient>
        <radialGradient id="${id}s" cx=".5" cy=".38" r=".78">
          <stop offset="0" stop-color="#fff" stop-opacity=".14"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      ${fn(a, b)}
      <rect width="100" height="100" fill="url(#${id}s)"/>
      <rect width="100" height="100" fill="url(#${id})"/>
    </svg>`;
});

/* ───────────────────────── 2. PRELOADER ──────────────────── */

// give each monogram stroke its own dash length so the draw-in reads clean
document.querySelectorAll('.monogram circle, .monogram path').forEach(p => {
  const len = p.getTotalLength();
  p.style.setProperty('--len', len);
});

const pre    = document.getElementById('preloader');
const bar    = pre.querySelector('.preloader__bar i');
const count  = document.getElementById('loadCount');
const header = document.getElementById('header');

let pct = 0;
const tick = setInterval(() => {
  pct = Math.min(100, pct + Math.random() * 11 + 4);
  bar.style.width = pct + '%';
  count.textContent = Math.round(pct);
  if (pct >= 100){
    clearInterval(tick);
    setTimeout(finish, 620);
  }
}, 130);

function finish(){
  pre.classList.add('is-done');
  document.body.classList.remove('is-loading');
  header.classList.add('is-in');
  boot();
  setTimeout(() => pre.remove(), 1500);
}

/* ───────────────────────── 3. CUSTOM CURSOR ──────────────── */

if (!coarse){
  document.body.classList.add('has-cursor');

  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  const body = document.body;
  let mx = innerWidth / 2, my = innerHeight / 2;
  let dx = mx, dy = my, rx = mx, ry = my;

  addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.opacity = 1;
    ring.style.opacity = 1;
  }, { passive:true });

  // dot tracks tight, ring trails — the two-speed feel of the reference site.
  // Scale is lerped here too, since the inline transform overrides any CSS transition.
  const targetScale = () =>
    body.classList.contains('cur-view') ? 1   :
    body.classList.contains('cur-link') ? .42 : 0;

  let s = 0;
  (function cursorLoop(){
    dx = lerp(dx, mx, .55); dy = lerp(dy, my, .55);
    rx = lerp(rx, mx, .13); ry = lerp(ry, my, .13);
    s  = lerp(s, targetScale(), .17);
    dot.style.transform  = `translate3d(${dx.toFixed(2)}px,${dy.toFixed(2)}px,0) translate(-50%,-50%)`;
    ring.style.transform = `translate3d(${rx.toFixed(2)}px,${ry.toFixed(2)}px,0) translate(-50%,-50%) scale(${s.toFixed(3)})`;
    requestAnimationFrame(cursorLoop);
  })();

  const bind = (sel, cls) => document.querySelectorAll(sel).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add(cls));
    el.addEventListener('mouseleave', () => document.body.classList.remove(cls));
  });
  bind('[data-cursor="view"]', 'cur-view');
  bind('[data-cursor="link"]', 'cur-link');
}

/* ───────────────────────── 4. SPLIT TEXT ─────────────────── */

document.querySelectorAll('[data-split]').forEach(el => {
  const mode  = el.dataset.split;             // 'chars' | 'words'
  const words = el.textContent.trim().split(/\s+/);
  el.textContent = '';
  const line = document.createElement('span');
  line.className = 'sp-line';

  words.forEach((w, wi) => {
    if (mode === 'chars'){
      [...w].forEach((ch, ci) => {
        const s = document.createElement('span');
        s.className = 'sp-unit';
        s.textContent = ch;
        s.style.transitionDelay = (wi * 60 + ci * 32) + 'ms';
        line.appendChild(s);
      });
    } else {
      const s = document.createElement('span');
      s.className = 'sp-unit';
      s.textContent = w;
      s.style.transitionDelay = (wi * 55) + 'ms';
      line.appendChild(s);
    }
    if (wi < words.length - 1) line.appendChild(document.createTextNode(' '));
  });
  el.appendChild(line);
});

/* ───────────────────────── 5. REVEAL OBSERVER ────────────── */

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting){ e.target.classList.add('is-shown'); io.unobserve(e.target); }
  });
}, { threshold:.18, rootMargin:'0px 0px -8% 0px' });

document.querySelectorAll('[data-split], [data-reveal]').forEach(el => io.observe(el));

/* ───────────────────────── 6. FLOATING BRIDE PORTRAIT ──────
   A fixed frame that drifts diagonally up across the viewport as its
   section scrolls past. Nothing is pinned — the page scrolls normally
   and this just reads the section's position each frame.            */

function brideFloat(){
  const section = document.querySelector('.bride');
  const float   = document.getElementById('brideFloat');
  const img     = document.getElementById('brideImg');
  const missing = document.getElementById('brideMissing');
  if (!section || !float) return;

  // load the portrait in whichever format it was saved
  const CANDIDATES = ['./media/bride.jpg', './media/bride.jpeg',
                      './media/bride.png', './media/bride.webp',
                      // also accept it dropped straight into the project root
                      './bride.jpg', './bride.jpeg', './bride.png', './bride.webp'];
  (function tryLoad(i){
    if (i >= CANDIDATES.length){
      console.warn('[Knots] No media/bride.* found — showing the placeholder frame.');
      return;
    }
    const probe = new Image();
    probe.onload  = () => {
      // intrinsic size keeps layout stable; async decode keeps a large
      // photograph off the main thread while it is being rasterised
      img.width  = probe.naturalWidth;
      img.height = probe.naturalHeight;
      img.decoding = 'async';
      img.loading  = 'lazy';
      img.src = CANDIDATES[i];
      img.classList.add('is-ready');
      missing.remove();
      section.dataset.bride = `${probe.naturalWidth}x${probe.naturalHeight}`;

      const mp = (probe.naturalWidth * probe.naturalHeight) / 1e6;
      if (mp > 6) console.warn(
        `[Knots] bride image is ${probe.naturalWidth}x${probe.naturalHeight} (${mp.toFixed(1)}MP) ` +
        `but displays at ~${float.offsetWidth}px wide. Export ~1200px wide to cut the download.`);
    };
    probe.onerror = () => tryLoad(i + 1);
    probe.src = CANDIDATES[i];
  })(0);

  let x = 0, y = 0;   // lerped, so the drift lags the scroll slightly

  return function updateBride(){
    const r = section.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight){
      if (float.style.opacity !== '0') float.style.opacity = '0';
      return;
    }

    // 0 as the section's top reaches the bottom of the screen, 1 as its
    // bottom leaves the top — so the drift spans the whole pass-through
    const span = r.height + innerHeight;
    const p = clamp((innerHeight - r.top) / span, 0, 1);

    const w = float.offsetWidth, h = float.offsetHeight;
    // rises up the left of the frame, drifting right — the copy sits on the
    // right, so the two never collide
    const tx = lerp(-w * 0.30, innerWidth * 0.24, p);
    const ty = lerp(innerHeight * 1.02, -h * 0.30, p);

    x = lerp(x, tx, .12);
    y = lerp(y, ty, .12);

    const rot   = -7 + p * 13;                       // slow turn as it rises
    const scale = 0.86 + Math.sin(p * Math.PI) * 0.16;  // nearest at mid-pass
    let fade    = Math.min(1, p / .12) * Math.min(1, (1 - p) / .12);
    if (innerWidth < 820) fade *= 0.45;              // keep the copy readable

    float.style.opacity = String(fade);
    float.style.transform =
      `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
  };
}

let updateBride = () => {};

/* ───────────────────────── 7. SCROLL DRIVER ──────────────── */

const rail  = document.getElementById('craftRail');
const craft = document.querySelector('.craft');
const cBar  = document.getElementById('craftBar');
const track = document.getElementById('marqueeTrack');

// duplicate marquee content so the loop is seamless
track.innerHTML += track.innerHTML;

let railX = 0, railTarget = 0, marqueeX = 0, lastY = scrollY, velocity = 0;

function progressOf(section){
  const r = section.getBoundingClientRect();
  const total = r.height - innerHeight;
  return total <= 0 ? 0 : clamp(-r.top / total, 0, 1);
}

function onFrame(){
  // header state
  header.classList.toggle('is-solid', scrollY > innerHeight * .6);

  updateBride();

  // craft: pinned horizontal rail
  const cp = progressOf(craft);
  const maxX = Math.max(0, rail.scrollWidth - innerWidth + 40);
  railTarget = -cp * maxX;
  railX = reduce ? railTarget : lerp(railX, railTarget, .09);
  rail.style.transform = `translate3d(${railX.toFixed(2)}px,0,0)`;
  cBar.style.width = (cp * 100).toFixed(2) + '%';

  // marquee: constant drift + scroll velocity kick
  velocity = lerp(velocity, (scrollY - lastY), .1);
  lastY = scrollY;
  marqueeX -= .55 + Math.abs(velocity) * .06;
  const half = track.scrollWidth / 2;
  if (-marqueeX >= half) marqueeX += half;
  track.style.transform = `translate3d(${marqueeX.toFixed(2)}px,0,0)`;

  requestAnimationFrame(onFrame);
}

/* ───────────────────────── 9. THREAD CANVAS ──────────────── */

function threadCanvas(){
  const c = document.getElementById('threadCanvas');
  const x = c.getContext('2d');
  const section = document.querySelector('.thread');
  let w, h, dpr, visible = false;

  function size(){
    dpr = Math.min(devicePixelRatio || 1, 2);
    const r = section.getBoundingClientRect();
    w = c.width  = r.width  * dpr;
    h = c.height = r.height * dpr;
    c.style.width = r.width + 'px';
    c.style.height = r.height + 'px';
  }
  size();
  addEventListener('resize', size);

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold:0 }).observe(section);

  // a chain of points that trails the cursor like a slack thread
  const N = 4, SEG = 90;
  const strands = Array.from({ length:N }, (_, i) => ({
    pts: Array.from({ length:SEG }, () => ({ x:w/2, y:h/2 })),
    hue: ['rgba(201,150,46,', 'rgba(142,29,42,', 'rgba(16,71,76,', 'rgba(242,236,227,'][i],
    lag: .16 - i * .028,
    a:   .55 - i * .1
  }));

  let mx = 0, my = 0;
  section.addEventListener('mousemove', e => {
    const r = section.getBoundingClientRect();
    mx = (e.clientX - r.left) * dpr;
    my = (e.clientY - r.top)  * dpr;
  }, { passive:true });

  let t = 0;
  (function draw(){
    requestAnimationFrame(draw);
    if (!visible) return;
    t += .01;
    x.clearRect(0, 0, w, h);

    strands.forEach((s, si) => {
      // head chases the pointer, body follows with spring-y lag
      s.pts[0].x = lerp(s.pts[0].x, mx || w / 2, s.lag);
      s.pts[0].y = lerp(s.pts[0].y, my || h / 2, s.lag);
      for (let i = 1; i < SEG; i++){
        const p = s.pts[i], q = s.pts[i - 1];
        p.x = lerp(p.x, q.x + Math.sin(t * 1.6 + i * .18 + si) * 9 * dpr, .32);
        p.y = lerp(p.y, q.y + Math.cos(t * 1.3 + i * .22 + si) * 9 * dpr + i * .5 * dpr, .32);
      }

      x.beginPath();
      x.moveTo(s.pts[0].x, s.pts[0].y);
      for (let i = 1; i < SEG - 1; i++){
        const p = s.pts[i], n = s.pts[i + 1];
        x.quadraticCurveTo(p.x, p.y, (p.x + n.x) / 2, (p.y + n.y) / 2);
      }
      x.strokeStyle = s.hue + s.a + ')';
      x.lineWidth = (1.4 - si * .22) * dpr;
      x.lineCap = 'round';
      x.stroke();

      // the knot at the tail
      const tail = s.pts[SEG - 1];
      x.beginPath();
      x.arc(tail.x, tail.y, (2.6 - si * .4) * dpr, 0, Math.PI * 2);
      x.fillStyle = s.hue + '.8)';
      x.fill();
    });
  })();
}

/* ───────────────────────── 10. COUNTERS ──────────────────── */

document.querySelectorAll('[data-count]').forEach(el => {
  const target = +el.dataset.count;
  new IntersectionObserver(([e], obs) => {
    if (!e.isIntersecting) return;
    obs.disconnect();
    const dur = 1600, t0 = performance.now();
    (function step(now){
      const p = clamp((now - t0) / dur, 0, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }, { threshold:.6 }).observe(el);
});

/* ───────────────────────── 10b. CTA LINKS ────────────────── */
/* Every [data-cta] anchor gets its href from config.js, so the number
   and handle live in exactly one place.                              */

(() => {
  const cfg = window.KNOTS || {};
  const wa  = String(cfg.whatsapp || '').replace(/\D/g, '');
  const ig  = String(cfg.instagram || '').replace(/^@/, '');

  const href = {
    // wa.me opens the app on mobile and WhatsApp Web on desktop
    whatsapp: wa ? `https://wa.me/${wa}?text=${encodeURIComponent(cfg.message || '')}` : null,
    // ig.me/m/<handle> is Instagram's direct-message deep link
    instagram: ig ? `https://ig.me/m/${ig}` : null
  };

  document.querySelectorAll('[data-cta]').forEach(a => {
    const url = href[a.dataset.cta];
    if (url) a.href = url;
    else { a.setAttribute('aria-disabled', 'true'); a.removeAttribute('target'); }
    if (a.dataset.cta === 'instagram' && ig && a.textContent.trim().startsWith('@'))
      a.textContent = '@' + ig;
  });

  if (wa === '910000000000')
    console.warn('[Knots] WhatsApp number in config.js is still the placeholder.');
})();

/* ───────────────────────── 11. MENU ──────────────────────── */

const menu = document.getElementById('menu');
document.getElementById('menuBtn').addEventListener('click', () => {
  const open = menu.classList.toggle('is-open');
  document.body.classList.toggle('menu-open', open);
  menu.setAttribute('aria-hidden', String(!open));
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('is-open');
  document.body.classList.remove('menu-open');
}));
addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('is-open')){
    menu.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  }
});

/* ───────────────────────── 12. MAGNETIC BUTTONS ──────────── */

if (!coarse) document.querySelectorAll('.magnetic').forEach(el => {
  let bx = 0, by = 0, tx = 0, ty = 0, active = false;
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    tx = (e.clientX - (r.left + r.width / 2)) * .35;
    ty = (e.clientY - (r.top + r.height / 2)) * .45;
    active = true;
  });
  el.addEventListener('mouseleave', () => { tx = 0; ty = 0; });
  (function m(){
    bx = lerp(bx, tx, .16); by = lerp(by, ty, .16);
    el.style.transform = `translate3d(${bx.toFixed(2)}px,${by.toFixed(2)}px,0)`;
    requestAnimationFrame(m);
  })();
});

/* ───────────────────────── BOOT ──────────────────────────── */

function boot(){
  requestAnimationFrame(onFrame);
  updateBride = brideFloat() || updateBride;
  if (!reduce){ window.initHeroCloth(); threadCanvas(); }
}

})();
