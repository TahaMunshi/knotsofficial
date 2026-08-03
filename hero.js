/* ============================================================
   KNOTS OFFICIAL — hero peacock renderer (2D canvas)

   The brand mark as living filigree: a few dozen golden strands
   that assemble into a line-art peacock while the cursor rests
   at the centre of the screen, and unravel into wandering
   strokes as it strays toward the edges. The whole bird also
   turns with the cursor's horizontal position.
   ============================================================ */
window.initHeroCloth = function initHeroPeacock(){
'use strict';

const canvas  = document.getElementById('heroGl');
const section = document.querySelector('.hero');
const ctx     = canvas.getContext('2d');
if (!ctx){ canvas.classList.add('is-dead'); return; }

const TAU    = Math.PI * 2;
const coarse = matchMedia('(pointer: coarse)').matches;

let seed = 24601;
const rnd    = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const lerp   = (a, b, t) => a + (b - a) * t;
const clamp  = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/* ── 1. the bird, as polylines in unit space ─────────────────
   x right, y down. Coordinates are hand-placed then normalised
   to roughly -1..1 so the drawing scale is a single number.    */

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

// shift a polyline sideways along its normals — the parallel
// strands that give the mark its engraved, filigree look
function offset(pts, d){
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    return P(p.x - dy / L * d, p.y + dx / L * d);
  });
}

// a curling tail feather: a spiral arc out of the hub whose tip
// hooks harder than its root (the t³ term)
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

/* neck + head — an S-curve rising to the right */
{
  const neck = bezier(P(0, .26), P(.30, .16), P(.50, -.14), P(.27, -.52), 34);
  add(neck, 1.6, .95);
  add(offset(neck,  .022), 1.0, .55);
  add(offset(neck, -.022), 1.0, .55);

  // head: a forward hook that ends in the beak
  add(bezier(P(.27, -.52), P(.19, -.66), P(.37, -.70), P(.47, -.56), 16), 1.4, .9);

  // crest — three sprigs fanning up from the crown
  [[-.12, -.26], [0, -.30], [.12, -.26]].forEach(([dx, dy]) => {
    add(bezier(
      P(.30, -.58),
      P(.30 + dx * .35, -.58 + dy * .45),
      P(.30 + dx * .80, -.58 + dy * .85),
      P(.30 + dx, -.58 + dy)
    , 12), 1.0, .8);
  });
}

/* tail — a fan of nine curling feathers sweeping left and under */
{
  const N = 9;
  for (let i = 0; i < N; i++){
    const f   = i / (N - 1);
    const tip = 205 - f * 150;                       // 205° (upper-left) → 55° (lower-right)
    const r1  = .55 + Math.sin(f * Math.PI) * .30 + rnd() * .04;
    const main = feather(HUB, tip, 75, 50, .06, r1, 30);
    add(main, 1.5, .9);
    add(offset(main,  .020), 1.0, .5);
    add(offset(main, -.020), 1.0, .5);

    // the "eye" motif on alternating feathers — a small oval at the tip
    if (i % 2 === 0){
      const tipPt = main[main.length - 1], prev = main[main.length - 3];
      const dir = Math.atan2(tipPt.y - prev.y, tipPt.x - prev.x);
      const cx = tipPt.x + Math.cos(dir) * .055, cy = tipPt.y + Math.sin(dir) * .055;
      const eye = [];
      for (let k = 0; k <= 14; k++){
        const a = k / 14 * TAU;
        const ex = Math.cos(a) * .050, ey = Math.sin(a) * .030;
        eye.push(P(
          cx + ex * Math.cos(dir) - ey * Math.sin(dir),
          cy + ex * Math.sin(dir) + ey * Math.cos(dir)
        ));
      }
      add(eye, 1.2, .85);
    }
  }

  // body — a small spiral curl around the hub itself
  add(feather(HUB, 380, 330, 0, .03, .14, 26), 1.2, .7);
}

/* normalise everything to about -1..1, then sit slightly low */
{
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  paths.forEach(p => p.pts.forEach(q => {
    x0 = Math.min(x0, q.x); y0 = Math.min(y0, q.y);
    x1 = Math.max(x1, q.x); y1 = Math.max(y1, q.y);
  }));
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const k = 2 / Math.max(x1 - x0, y1 - y0);
  const map = q => { q.x = (q.x - cx) * k; q.y = (q.y - cy) * k + .05; };
  paths.forEach(p => p.pts.forEach(map));
  map(HUB);
}

/* ── 2. per-path chaos + per-point state ─────────────────────
   Each strand owns a random "unravelled" stroke: two anchor
   points that drift slowly, with a sine wave rippling between
   them. Points ease between that stroke and the bird.          */

paths.forEach(p => {
  p.chaos = {
    ax: rnd(), ay: rnd(), bx: rnd(), by: rnd(),
    amp: .06 + rnd() * .13,
    freq: 1 + rnd() * 2.5,
    ph: rnd() * TAU,
    drift: .3 + rnd() * .7
  };
  // start scattered so the bird assembles on load
  p.cur = p.pts.map(q => P(q.x + (rnd() - .5) * 3.2, q.y + (rnd() - .5) * 2.2));
});

/* ── 3. sizing ───────────────────────────────────────────── */

let W = 1, H = 1, dpr = 1, S = 1, grad = null;
function size(){
  dpr = Math.min(devicePixelRatio || 1, 2);
  const r = canvas.getBoundingClientRect();
  W = Math.max(1, r.width); H = Math.max(1, r.height);
  canvas.width  = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  S = Math.min(W, H) * .44;
  grad = ctx.createLinearGradient(0, H * .1, W, H * .9);
  grad.addColorStop(0,   '#7a5a1e');
  grad.addColorStop(.35, '#d9b45c');
  grad.addColorStop(.6,  '#f4e2a0');
  grad.addColorStop(1,   '#c9962e');
}
size();
addEventListener('resize', size);

/* ── 4. pointer ──────────────────────────────────────────── */

let tmx = .5, tmy = .5, mx = .5, my = .5;
addEventListener('mousemove', e => {
  tmx = e.clientX / innerWidth;
  tmy = e.clientY / innerHeight;
}, { passive: true });

/* ── 5. draw ─────────────────────────────────────────────── */

let visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 })
  .observe(section);

let A = 0, yaw = 0;
const t0 = performance.now();

(function draw(){
  requestAnimationFrame(draw);
  if (!visible) return;

  const rect = section.getBoundingClientRect();
  const out = clamp(-rect.top / rect.height, 0, 1);
  if (out >= 1) return;

  const t = (performance.now() - t0) / 1000;
  mx += (tmx - mx) * .07;
  my += (tmy - my) * .07;

  // assembly: 1 with the cursor near the screen centre, 0 at the edges.
  // touch devices have no cursor, so the bird simply stays formed.
  const d  = Math.hypot((mx - .5) * 2, (my - .5) * 2);
  const tA = coarse ? 1 : 1 - smooth(.34, 1.05, d);
  A += (tA - A) * .07;

  // yaw: the bird turns to follow the cursor across the screen
  const tYaw = coarse ? Math.sin(t * .25) * .3 : clamp((mx - .5) * 2.2, -.9, .9);
  yaw += (tYaw - yaw) * .06;
  const tilt = yaw * .16, ct = Math.cos(tilt), st = Math.sin(tilt), cy = Math.cos(yaw);

  const ux = W / (2 * S), uy = H / (2 * S);   // canvas extents in unit coords

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.strokeStyle = grad;
  ctx.globalCompositeOperation = 'lighter';
  ctx.shadowColor = 'rgba(212,166,66,.5)';
  ctx.shadowBlur = 4 + 14 * A;

  for (const p of paths){
    const c = p.chaos, n = p.pts.length;

    // this strand's current random stroke: drifting anchors a→b
    const axx = (c.ax * 2 - 1) * .92 * ux + Math.sin(t * .13 * c.drift + c.ph)        * .10;
    const ayy = (c.ay * 2 - 1) * .85 * uy + Math.cos(t * .11 * c.drift + c.ph * 1.7)  * .08;
    const bxx = (c.bx * 2 - 1) * .92 * ux + Math.cos(t * .10 * c.drift + c.ph * 2.3)  * .10;
    const byy = (c.by * 2 - 1) * .85 * uy + Math.sin(t * .14 * c.drift + c.ph * .6)   * .08;
    let nx = -(byy - ayy), ny = bxx - axx;
    const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;

    for (let i = 0; i < n; i++){
      const q = p.pts[i], s = p.cur[i], k = i / (n - 1);

      // formed position: yaw (foreshorten x about the hub) + tilt + idle sway
      let fx = (q.x - HUB.x) * cy, fy = q.y - HUB.y;
      const rx = fx * ct - fy * st, ry = fx * st + fy * ct;
      fx = HUB.x + rx + Math.sin(t * .7 + q.y * 2.3) * .010;
      fy = HUB.y + ry + Math.cos(t * .6 + q.x * 2.1) * .010;

      // chaos position: a point along the drifting stroke + ripple
      const rip = Math.sin(k * c.freq * TAU + t * c.drift + c.ph) * c.amp * Math.sin(k * Math.PI) * 4;
      const cxp = lerp(axx, bxx, k) + nx * rip;
      const cyp = lerp(ayy, byy, k) + ny * rip;

      const txp = lerp(cxp, fx, A), typ = lerp(cyp, fy, A);
      s.x += (txp - s.x) * .09;
      s.y += (typ - s.y) * .09;
    }

    ctx.globalAlpha = p.alpha * (.30 + .68 * A) * (1 - out);
    ctx.lineWidth = p.w * (.8 + .4 * A);
    ctx.beginPath();
    const X = v => W * .5 + v.x * S, Y = v => H * .5 + v.y * S;
    ctx.moveTo(X(p.cur[0]), Y(p.cur[0]));
    for (let i = 1; i < n - 1; i++){
      const x1 = X(p.cur[i]), y1 = Y(p.cur[i]);
      ctx.quadraticCurveTo(x1, y1, (x1 + X(p.cur[i + 1])) / 2, (y1 + Y(p.cur[i + 1])) / 2);
    }
    ctx.lineTo(X(p.cur[n - 1]), Y(p.cur[n - 1]));
    ctx.stroke();
  }

  section.dataset.heroSource = 'peacock';
})();

};
