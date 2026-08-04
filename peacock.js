/* ============================================================
   KNOTS OFFICIAL — hero peacock

   A gold line-art peacock sitting in the empty half of the hero.
   Move the cursor near it and the strands scatter across the whole
   section; move away and they gather back into the bird.

   Built lean on purpose — the earlier version lagged because every
   strand was stroked with a canvas shadowBlur (an offscreen blur
   pass each). The glow is a single CSS drop-shadow instead, the
   path count is roughly a third, and it only runs while the hero
   is actually on screen.
   ============================================================ */
window.initPeacock = function initPeacock(){
'use strict';

const canvas  = document.getElementById('peacock');
const section = document.querySelector('.hero');
if (!canvas || !section) return;
const ctx = canvas.getContext('2d');
if (!ctx) return;

const TAU   = Math.PI * 2;
const lerp  = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

let seed = 24601;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;

/* ── the bird as polylines in unit space ─────────────────── */

const P = (x, y) => ({ x, y });
const paths = [];
const add = (pts, w, alpha) => paths.push({ pts, w, alpha });

function bezier(p0, p1, p2, p3, n){
  const out = [];
  for (let i = 0; i <= n; i++){
    const t = i / n, u = 1 - t;
    out.push(P(
      u*u*u*p0.x + 3*u*u*t*p1.x + 3*u*t*t*p2.x + t*t*t*p3.x,
      u*u*u*p0.y + 3*u*u*t*p1.y + 3*u*t*t*p2.y + t*t*t*p3.y
    ));
  }
  return out;
}

function offset(pts, d){
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    return P(p.x - dy / L * d, p.y + dx / L * d);
  });
}

function feather(hub, tipDeg, sweepDeg, curlDeg, r0, r1, n){
  const tip = tipDeg * Math.PI / 180, sweep = sweepDeg * Math.PI / 180, curl = curlDeg * Math.PI / 180;
  const a0 = tip - sweep - curl;
  const pts = [];
  for (let i = 0; i <= n; i++){
    const t = i / n, e = t * t * (3 - 2 * t);
    const ang = a0 + sweep * t + curl * t * t * t;
    const r = r0 + (r1 - r0) * e;
    pts.push(P(hub.x + Math.cos(ang) * r, hub.y + Math.sin(ang) * r));
  }
  return pts;
}

const HUB = P(-.04, .30);

// neck, head, crest
{
  const neck = bezier(P(0, .26), P(.30, .16), P(.50, -.14), P(.27, -.52), 18);
  add(neck, 1.7, .95);
  add(offset(neck, .022), 1.0, .5);
  add(bezier(P(.27, -.52), P(.19, -.66), P(.37, -.70), P(.47, -.56), 10), 1.5, .9);
  [[-.12, -.26], [0, -.30], [.12, -.26]].forEach(([dx, dy]) => {
    add(bezier(P(.30, -.58), P(.30 + dx*.35, -.58 + dy*.45),
               P(.30 + dx*.80, -.58 + dy*.85), P(.30 + dx, -.58 + dy), 7), 1.0, .8);
  });
}

// tail: seven feathers, two strands each
{
  const N = 7;
  for (let i = 0; i < N; i++){
    const f = i / (N - 1);
    const tip = 205 - f * 150;
    const r1 = .55 + Math.sin(f * Math.PI) * .30 + rnd() * .04;
    const main = feather(HUB, tip, 75, 50, .06, r1, 16);
    add(main, 1.5, .9);
    add(offset(main, .022), 1.0, .45);

    if (i % 2 === 0){
      const tp = main[main.length - 1], pv = main[main.length - 3];
      const dir = Math.atan2(tp.y - pv.y, tp.x - pv.x);
      const cx = tp.x + Math.cos(dir) * .055, cy = tp.y + Math.sin(dir) * .055;
      const eye = [];
      for (let k = 0; k <= 10; k++){
        const a = k / 10 * TAU;
        const ex = Math.cos(a) * .050, ey = Math.sin(a) * .030;
        eye.push(P(cx + ex*Math.cos(dir) - ey*Math.sin(dir),
                   cy + ex*Math.sin(dir) + ey*Math.cos(dir)));
      }
      add(eye, 1.2, .85);
    }
  }
  add(feather(HUB, 380, 330, 0, .03, .14, 14), 1.2, .7);
}

// normalise to about -1..1
{
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  paths.forEach(p => p.pts.forEach(q => {
    x0 = Math.min(x0, q.x); y0 = Math.min(y0, q.y);
    x1 = Math.max(x1, q.x); y1 = Math.max(y1, q.y);
  }));
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const k = 2 / Math.max(x1 - x0, y1 - y0);
  paths.forEach(p => p.pts.forEach(q => { q.x = (q.x - cx) * k; q.y = (q.y - cy) * k; }));
}

// per-strand scatter stroke + live point state
paths.forEach(p => {
  p.chaos = {
    ax: rnd(), ay: rnd(), bx: rnd(), by: rnd(),
    amp: .06 + rnd() * .13, freq: 1 + rnd() * 2.5,
    ph: rnd() * TAU, drift: .3 + rnd() * .7
  };
  p.cur = p.pts.map(q => P(q.x, q.y));
});

/* ── sizing ──────────────────────────────────────────────── */

let W = 1, H = 1, dpr = 1, S = 1, ax = 0, ay = 0, grad = null;

function size(){
  dpr = Math.min(devicePixelRatio || 1, 1.5);
  const r = canvas.getBoundingClientRect();
  W = Math.max(1, r.width); H = Math.max(1, r.height);
  canvas.width  = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);

  const wide = W >= 900;
  // Big: the bird spans the whole dark band, sitting behind the copy like a
  // watermark. The photograph is opaque and paints over it, so in practice it
  // fills the open area to the left of the garment.
  S  = wide ? Math.min(W * .34, H * .56) : Math.min(W * .50, H * .34);
  ax = W * (wide ? .26 : .5);
  ay = H * .50;

  grad = ctx.createLinearGradient(ax - S, ay - S, ax + S, ay + S);
  grad.addColorStop(0,   '#8a6620');
  grad.addColorStop(.35, '#d9b45c');
  grad.addColorStop(.65, '#f4e2a0');
  grad.addColorStop(1,   '#c9962e');
}
size();

// window resize is not enough on its own — the hero also changes height when
// the layout reflows, which fires no resize event
addEventListener('resize', size);
if (window.ResizeObserver) new ResizeObserver(size).observe(canvas);

/* ── pointer ─────────────────────────────────────────────── */

let px = -9999, py = -9999;   // pointer in canvas space
section.addEventListener('mousemove', e => {
  const r = canvas.getBoundingClientRect();
  px = e.clientX - r.left;
  py = e.clientY - r.top;
}, { passive:true });
section.addEventListener('mouseleave', () => { px = py = -9999; });

/* ── draw ────────────────────────────────────────────────── */

let visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold:0 })
  .observe(section);

let A = 1;                     // 1 = gathered into the bird, 0 = scattered
const t0 = performance.now();

(function draw(){
  requestAnimationFrame(draw);
  if (!visible) return;

  const t = (performance.now() - t0) / 1000;

  // near the bird → scatter; away (or off the section) → gather
  const dist = Math.hypot(px - ax, py - ay);
  const near = 1 - smooth(S * .55, S * 2.6, dist);
  A += ((1 - near) - A) * .06;

  const formed = A > .995;
  // Half-extents of the section in unit space, plus the offset from the bird's
  // corner to the section's centre — without this the scatter would be centred
  // on the bird and half of it would land outside the canvas.
  const ux = W / (2 * S), uy = H / (2 * S);
  const ox = (W * .5 - ax) / S, oy = (H * .5 - ay) / S;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.strokeStyle = grad;
  ctx.globalCompositeOperation = 'lighter';

  for (const p of paths){
    const c = p.chaos, n = p.pts.length;
    const swx = Math.sin(t * .7 + c.ph) * .012;
    const swy = Math.cos(t * .6 + c.ph) * .012;

    let axx = 0, ayy = 0, bxx = 0, byy = 0, nx = 0, ny = 0;
    if (!formed){
      // the scattered stroke spans the whole section, not just the bird's corner
      axx = ox + (c.ax * 2 - 1) * .92 * ux + Math.sin(t * .13 * c.drift + c.ph)       * .10;
      ayy = oy + (c.ay * 2 - 1) * .85 * uy + Math.cos(t * .11 * c.drift + c.ph * 1.7) * .08;
      bxx = ox + (c.bx * 2 - 1) * .92 * ux + Math.cos(t * .10 * c.drift + c.ph * 2.3) * .10;
      byy = oy + (c.by * 2 - 1) * .85 * uy + Math.sin(t * .14 * c.drift + c.ph * .6)  * .08;
      nx = -(byy - ayy); ny = bxx - axx;
      const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
    }

    for (let i = 0; i < n; i++){
      const q = p.pts[i], s = p.cur[i];
      const fx = q.x + swx, fy = q.y + swy;
      let tx = fx, ty = fy;

      if (!formed){
        const k = i / (n - 1);
        const rip = Math.sin(k * c.freq * TAU + t * c.drift + c.ph) * c.amp * Math.sin(k * Math.PI) * 4;
        tx = lerp(lerp(axx, bxx, k) + nx * rip, fx, A);
        ty = lerp(lerp(ayy, byy, k) + ny * rip, fy, A);
      }

      s.x += (tx - s.x) * .09;
      s.y += (ty - s.y) * .09;
    }

    // .62 ceiling keeps it a background flourish rather than a second subject
    ctx.globalAlpha = p.alpha * (.30 + .62 * A) * .62;
    ctx.lineWidth = p.w * (.85 + .35 * A);
    ctx.beginPath();
    ctx.moveTo(ax + p.cur[0].x * S, ay + p.cur[0].y * S);
    for (let i = 1; i < n - 1; i++){
      const x1 = ax + p.cur[i].x * S,     y1 = ay + p.cur[i].y * S;
      const x2 = ax + p.cur[i + 1].x * S, y2 = ay + p.cur[i + 1].y * S;
      ctx.quadraticCurveTo(x1, y1, (x1 + x2) / 2, (y1 + y2) / 2);
    }
    ctx.lineTo(ax + p.cur[n - 1].x * S, ay + p.cur[n - 1].y * S);
    ctx.stroke();
  }
})();

};
