/* ============================================================
   KNOTS OFFICIAL — shared procedural textile
   Painted once, used by both the hero shader and the 3D cloth.
   ============================================================ */
window.KnotsTextures = (() => {
'use strict';

const CREAM = '#F6EAD8';

// stylised paisley (ambi) outline with a seeded interior
function paisley(x, s, cx, cy, scale, rot){
  x.save();
  x.translate(cx, cy); x.rotate(rot); x.scale(scale, scale);
  x.beginPath();
  x.moveTo(0, -26);
  x.bezierCurveTo( 20, -22,  26,  -2,  16,  14);
  x.bezierCurveTo(  9,  25,  -7,  30, -14,  22);
  x.bezierCurveTo(-22,  13, -18,  -6,  -6, -14);
  x.bezierCurveTo(  0, -18,  -2, -23,   0, -26);
  x.closePath();
  x.fillStyle = s.fill; x.fill();
  x.lineWidth = 2.4; x.strokeStyle = s.stroke; x.stroke();
  x.beginPath();
  x.moveTo(0, -14);
  x.bezierCurveTo(10, -10, 12, 2, 4, 10);
  x.lineWidth = 2; x.strokeStyle = s.stroke; x.stroke();
  x.restore();
}

// stylised caparisoned elephant, the motif running through the border
function elephant(x, s, cx, cy, scale, flip){
  x.save();
  x.translate(cx, cy); x.scale(flip * scale, scale);
  x.fillStyle = s.fill; x.strokeStyle = s.stroke; x.lineWidth = 2;

  x.beginPath(); x.ellipse(0, 0, 22, 15, 0, 0, Math.PI * 2); x.fill(); x.stroke();
  x.beginPath(); x.arc(20, -4, 10, 0, Math.PI * 2); x.fill(); x.stroke();

  x.beginPath();
  x.moveTo(27, -2); x.quadraticCurveTo(36, 6, 31, 17);
  x.lineWidth = 5; x.stroke(); x.lineWidth = 2;

  x.beginPath(); x.ellipse(17, -4, 6, 8, .3, 0, Math.PI * 2); x.fill(); x.stroke();

  [-14, -4, 8, 16].forEach(lx => {
    x.beginPath(); x.rect(lx - 3, 12, 6, 12); x.fill(); x.stroke();
  });

  x.beginPath();
  x.moveTo(-12, -14); x.lineTo(0, -26); x.lineTo(12, -14);
  x.closePath(); x.fill(); x.stroke();
  x.restore();
}

function scallops(x, y, w, r, color, down){
  x.beginPath();
  for (let i = 0; i <= w; i += r * 2)
    x.arc(i, y, r, down ? Math.PI : 0, down ? 0 : Math.PI, false);
  x.strokeStyle = color; x.lineWidth = 2.4; x.stroke();
}

/* A saffron-to-crimson ombré bandhani saree with a cream figurative
   border, matching the reference photograph. */
function saree(){
  const c = document.createElement('canvas');
  c.width = 2048; c.height = 2048;
  const x = c.getContext('2d');
  const W = c.width, H = c.height;

  const g = x.createLinearGradient(0, 0, W * .25, H);
  g.addColorStop(0,   '#FFC13B');
  g.addColorStop(.16, '#F79A1E');
  g.addColorStop(.34, '#F26B14');
  g.addColorStop(.52, '#DC2F17');
  g.addColorStop(.72, '#C0121B');
  g.addColorStop(1,   '#9E0C18');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);

  for (let i = 0; i < 10; i++){
    const px = Math.random() * W, py = Math.random() * H;
    const rg = x.createRadialGradient(px, py, 0, px, py, 380 + Math.random() * 320);
    const warm = py < H * .45;
    rg.addColorStop(0, warm ? 'rgba(255,206,92,.20)' : 'rgba(150,10,26,.26)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = rg;
    x.fillRect(0, 0, W, H);
  }

  const step = 34;
  for (let row = 0, gy = 26; gy < H; gy += step, row++){
    for (let gx = 26; gx < W; gx += step){
      const off  = row % 2 ? step / 2 : 0;
      const wave = Math.sin(gx * 0.0042 + row * 0.16) * 9;
      const cx = gx + off, cy = gy + wave;
      const depth = cy / H;
      if (depth > .62 && Math.random() < (depth - .62) * 3.1) continue;

      const r = 3.4 + Math.random() * 1.5;
      x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2);
      x.fillStyle = `rgba(252,246,235,${(.82 - depth * .16).toFixed(2)})`;
      x.fill();
      x.beginPath(); x.arc(cx, cy, r + 2.6, 0, Math.PI * 2);
      x.strokeStyle = 'rgba(255,255,255,.13)'; x.lineWidth = 1.4; x.stroke();
    }
  }

  for (let my = 150; my < H * .58; my += 250){
    for (let mx = 150; mx < W; mx += 250){
      const cx = mx + (((my / 250) | 0) % 2 ? 125 : 0);
      x.beginPath(); x.arc(cx, my, 46, 0, Math.PI * 2);
      x.strokeStyle = 'rgba(255,250,240,.34)'; x.lineWidth = 3; x.stroke();
      for (let k = 0; k < 12; k++){
        const a = (k / 12) * Math.PI * 2;
        x.beginPath();
        x.arc(cx + Math.cos(a) * 46, my + Math.sin(a) * 46, 4.6, 0, Math.PI * 2);
        x.fillStyle = 'rgba(255,251,242,.9)'; x.fill();
      }
    }
  }

  const bandTop = H * .70, bandH = H * .30;
  const bg = x.createLinearGradient(0, bandTop, 0, H);
  bg.addColorStop(0, 'rgba(150,10,24,.55)');
  bg.addColorStop(.18, '#A50E1A');
  bg.addColorStop(1, '#8C0A16');
  x.fillStyle = bg;
  x.fillRect(0, bandTop, W, bandH);

  const ink = { fill:'rgba(246,234,216,.94)', stroke:'rgba(255,248,236,.75)' };

  [bandTop + 16, H - 22].forEach(y => {
    x.beginPath(); x.moveTo(0, y); x.lineTo(W, y);
    x.strokeStyle = CREAM; x.lineWidth = 5; x.stroke();
  });
  scallops(x, bandTop + 44, W, 15, 'rgba(246,234,216,.85)', false);
  scallops(x, H - 52,       W, 15, 'rgba(246,234,216,.85)', true);

  for (let i = 0, ex = 90; ex < W + 90; ex += 190, i++)
    elephant(x, ink, ex, bandTop + 118, 1.15, i % 2 ? 1 : -1);

  for (let i = 0, px = 70; px < W + 70; px += 150, i++)
    paisley(x, ink, px, bandTop + 218, 1.5, i % 2 ? .22 : -.22);

  const topBand = H * .045;
  x.fillStyle = 'rgba(168,14,26,.82)';
  x.fillRect(0, topBand, W, 96);
  for (let i = 0, px = 60; px < W + 60; px += 130, i++)
    paisley(x, ink, px, topBand + 48, .95, i % 2 ? .18 : -.18);

  return c;
}

let cached = null;
return { saree: () => (cached ||= saree()) };
})();
