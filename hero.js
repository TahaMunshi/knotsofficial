/* ============================================================
   KNOTS OFFICIAL — hero cloth renderer (WebGL)

   One shader, two possible texture sources:
     · media/hero-dupatta.{jpg,jpeg,png,webp} — your 4K still, if present
     · a procedurally painted bandhani saree  — the fallback

   Either way the pointer drives the same wind field: moving the
   cursor injects gust energy that swirls and billows the fabric,
   then decays back to a slow idle drift.
   ============================================================ */
window.initHeroCloth = function initHeroCloth(){
'use strict';

const canvas = document.getElementById('heroGl');
const gl = canvas.getContext('webgl', { alpha:true, antialias:false, premultipliedAlpha:false });
const section = document.querySelector('.hero');
if (!gl) { canvas.classList.add('is-dead'); return; }

/* ── shaders ─────────────────────────────────────────────── */

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main(){
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
varying vec2 vUv;

uniform sampler2D uTex;
uniform vec2  uRes;      // canvas size in px
uniform vec2  uTexRes;   // source texture size in px
uniform float uTime;
uniform vec2  uMouse;    // 0..1, y already flipped to match uv
uniform float uWind;     // 0..1 gust energy from pointer velocity
uniform float uSwirl;    // signed swirl direction * magnitude
uniform float uScroll;   // 0..1 hero scroll-out progress

// scale uv so the texture covers the canvas without distorting
vec2 coverUv(vec2 uv){
  float rs = uRes.x / uRes.y;
  float rt = uTexRes.x / uTexRes.y;
  vec2 s = rs > rt ? vec2(1.0, rt / rs) : vec2(rs / rt, 1.0);
  return (uv - 0.5) * s + 0.5;
}

// stacked sines standing in for cloth folds — cheap, and reads as fabric
float folds(vec2 p, float t){
  float f = 0.0;
  f += sin(p.x *  7.0 + t * 0.70) * 0.50;
  f += sin(p.x * 13.0 - p.y * 3.0 + t * 1.10) * 0.28;
  f += sin(p.y *  9.0 + t * 0.50) * 0.22;
  f += sin((p.x + p.y) * 17.0 - t * 0.9) * 0.10;
  return f;
}

void main(){
  vec2 uv = vUv;
  float aspect = uRes.x / uRes.y;
  float t = uTime;

  // ── idle drift: the cloth is never completely still
  vec2 flow = vec2(
    folds(uv * 1.0, t),
    folds(uv.yx * 1.3 + 3.7, t * 0.9)
  ) * (0.018 + uWind * 0.030);

  // ── pointer swirl: rotate uv around the cursor, falling off with distance
  vec2 d = uv - uMouse;
  d.x *= aspect;
  float r = length(d);
  float infl = exp(-r * r * 12.0);
  float ang = infl * uSwirl;
  float ca = cos(ang), sa = sin(ang);
  vec2 rot = mat2(ca, -sa, sa, ca) * d;
  vec2 swirl = rot - d;
  swirl.x /= aspect;

  // ── gust: a push downwind of the cursor, like air catching the fabric
  vec2 gust = vec2(1.0, -0.35) * uWind * 0.075 * exp(-r * r * 5.0);

  vec2 warped = uv + flow + swirl + gust;
  vec3 col = texture2D(uTex, coverUv(warped)).rgb;

  // ── fake lighting from the fold field so the cloth has volume
  float lit = folds(warped * 1.0, t);
  col *= 0.80 + 0.34 * smoothstep(-1.0, 1.0, lit);

  // warm sheen where the pointer disturbs it — catches the "zari" glint
  col += vec3(0.85, 0.62, 0.22) * infl * (0.10 + uWind * 0.22);

  // ── settle it into the page
  vec2 e = abs(vUv - 0.5) * 2.0;
  float edge = 1.0 - smoothstep(0.55, 1.25, max(e.x, e.y));
  col *= mix(0.35, 1.0, edge);

  // sink the middle, where the headline sits — the fabric stays legible
  // around the type instead of competing with it
  vec2 cd = (vUv - vec2(0.5, 0.52)) * vec2(aspect * 0.62, 1.0);
  float core = 1.0 - smoothstep(0.06, 0.52, length(cd));
  col *= mix(1.0, 0.30, core);

  // overall exposure down so ivory type reads as the brightest thing here
  col *= 0.78;
  col *= 1.0 - uScroll;

  gl_FragColor = vec4(col, 1.0);
}`;

function compile(type, src){
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
    throw new Error(gl.getShaderInfoLog(s));
  return s;
}

const prog = gl.createProgram();
gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
gl.linkProgram(prog);
if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
  throw new Error(gl.getProgramInfoLog(prog));
gl.useProgram(prog);

const buf = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, buf);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
const aPos = gl.getAttribLocation(prog, 'aPos');
gl.enableVertexAttribArray(aPos);
gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

const U = n => gl.getUniformLocation(prog, n);
const uTex = U('uTex'), uRes = U('uRes'), uTexRes = U('uTexRes'),
      uTime = U('uTime'), uMouse = U('uMouse'), uWind = U('uWind'),
      uSwirl = U('uSwirl'), uScroll = U('uScroll');

/* ── texture ─────────────────────────────────────────────── */

const tex = gl.createTexture();
gl.bindTexture(gl.TEXTURE_2D, tex);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
// 1px placeholder until the real source is ready
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([20,18,17]));
gl.uniform1i(uTex, 0);

let source = null;      // <video> or <canvas>
let isVideo = false;
let texW = 1, texH = 1;

/* ── texture source selection ───────────────────────────────── */

function useCloth(){
  source = window.KnotsTextures.saree();
  isVideo = false;
  texW = source.width; texH = source.height;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
  section.dataset.heroSource = 'procedural';
}

function useImage(img){
  let up = img;
  texW = img.naturalWidth; texH = img.naturalHeight;

  // GPUs cap texture size (commonly 4096–16384). A 4K still is usually fine,
  // but an oversized photo would upload as a black texture, so scale it down.
  const cap = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  if (texW > cap || texH > cap){
    const k = cap / Math.max(texW, texH);
    const t = document.createElement('canvas');
    t.width  = Math.max(1, Math.floor(texW * k));
    t.height = Math.max(1, Math.floor(texH * k));
    t.getContext('2d').drawImage(img, 0, 0, t.width, t.height);
    up = t; texW = t.width; texH = t.height;
  }

  source = up;
  isVideo = false;                       // a still needs exactly one upload
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, up);
  section.dataset.heroSource = `image ${texW}x${texH}`;
}

// try the supplied photograph first, in whichever format it was saved
const CANDIDATES = [
  './media/hero-dupatta.jpg',
  './media/hero-dupatta.jpeg',
  './media/hero-dupatta.png',
  './media/hero-dupatta.webp'
];

(function loadSource(i){
  if (i >= CANDIDATES.length) return useCloth();
  const img = new Image();
  img.onload  = () => img.naturalWidth ? useImage(img) : loadSource(i + 1);
  img.onerror = () => loadSource(i + 1);
  img.src = CANDIDATES[i];
})(0);

/* ── sizing ──────────────────────────────────────────────── */

let W = 1, H = 1;
function size(){
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const r = canvas.getBoundingClientRect();
  W = canvas.width  = Math.max(1, Math.round(r.width  * dpr));
  H = canvas.height = Math.max(1, Math.round(r.height * dpr));
  gl.viewport(0, 0, W, H);
}
size();
addEventListener('resize', size);

/* ── pointer → wind ──────────────────────────────────────── */

let mx = .5, my = .5, tmx = .5, tmy = .5;
let wind = 0, swirl = 0, lastX = .5, lastY = .5;

addEventListener('mousemove', e => {
  const r = canvas.getBoundingClientRect();
  tmx = (e.clientX - r.left) / r.width;
  tmy = 1 - (e.clientY - r.top) / r.height;   // flip to uv space
}, { passive:true });

addEventListener('touchmove', e => {
  const t = e.touches[0]; if (!t) return;
  const r = canvas.getBoundingClientRect();
  tmx = (t.clientX - r.left) / r.width;
  tmy = 1 - (t.clientY - r.top) / r.height;
}, { passive:true });

/* ── draw ────────────────────────────────────────────────── */

let visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold:0 })
  .observe(section);

const t0 = performance.now();

(function draw(){
  requestAnimationFrame(draw);
  if (!visible || !source) return;

  // pointer velocity feeds gust energy, which then bleeds off
  const vx = tmx - lastX, vy = tmy - lastY;
  const speed = Math.hypot(vx, vy);
  lastX = tmx; lastY = tmy;

  wind  += (Math.min(speed * 14, 1) - wind) * 0.08;
  swirl += ((vx * 26) - swirl) * 0.06;        // signed: direction of travel twirls it

  mx += (tmx - mx) * 0.07;
  my += (tmy - my) * 0.07;

  if (isVideo && source.readyState >= 2){
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
  }

  const rect = section.getBoundingClientRect();
  const out = Math.min(1, Math.max(0, -rect.top / rect.height));

  gl.uniform2f(uRes, W, H);
  gl.uniform2f(uTexRes, texW, texH);
  gl.uniform1f(uTime, (performance.now() - t0) / 1000);
  gl.uniform2f(uMouse, mx, my);
  gl.uniform1f(uWind, wind);
  gl.uniform1f(uSwirl, Math.max(-2.2, Math.min(2.2, swirl + wind * 0.5)));
  gl.uniform1f(uScroll, out);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
})();

};
