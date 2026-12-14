import { PixelPen, hexToRgb, mixHex, rgba } from './pixelHelpers.js';

// Tame Impala "Currents": lavender flow lines bent around a chrome ball, a red beam feeding it
// from the top-left and a molten trail running out underneath.

const BAYER_4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5]
];

const LINE = ['#0c0612', '#22103a', '#432468', '#6e4aa0', '#9c7bcc', '#c4a9ec', '#ebdfff'].map(hexToRgb);
const CHROME = ['#060609', '#1a1a22', '#353541', '#5d5d6b', '#8a8a98', '#b9b9c6', '#e2e2ea', '#ffffff'].map(hexToRgb);
const POOL = ['#5a0f3a', '#b81f63', '#ff4f9a', '#ff9cc8'].map(hexToRgb);
const PURPLE = hexToRgb('#7c56ad');
const PINK = hexToRgb('#ff4f9a');
const TRAIL = ['#ff4f9a', '#ff2d55', '#ff5a24', '#ff9f1c', '#ffd23f'];

let field = null;
let fctx = null;
let img = null;

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function pick(pal, level, bayer) {
  const i = Math.floor(level * (pal.length - 1) + bayer);
  return pal[i < 0 ? 0 : i >= pal.length ? pal.length - 1 : i];
}

function layout(W, H) {
  const sx = W * 0.5;
  const sy = H * 0.56;
  const R = Math.max(12, Math.round(H * 0.14));
  const bx = sx - H * 0.62;
  const by = -4;
  const len = Math.hypot(sx - bx, sy - by);
  return { sx, sy, R, bx, by, dx: (sx - bx) / len, dy: (sy - by) / len };
}

// Everything about a pixel that doesn't move is worked out once per screen size, so each
// frame only has to add the drifting waves and look up a colour.
function buildStatic(W, H, L) {
  const n = W * H;
  const S = {
    W,
    H,
    kind: new Uint8Array(n), // 0 flow lines, 1 pink pool, 2 chrome ball
    base: new Float32Array(n),
    wave: new Float32Array(n),
    s1: new Float32Array(n),
    c1: new Float32Array(n),
    s2: new Float32Array(n),
    c2: new Float32Array(n),
    s3: new Float32Array(n),
    c3: new Float32Array(n),
    shade: new Float32Array(n),
    bayer: new Float32Array(n)
  };
  const { sx, sy, R, dx, dy } = L;
  const nx = -dy;
  const ny = dx;
  const q = 216 / H; // keeps wave sizes the same at every resolution setting
  const k = (Math.PI * 2) / (H * 0.032);
  const amp = H * 0.05;
  const R2 = R * R;
  const pool2 = R * 1.28 * (R * 1.28);
  const lx = -0.5;
  const ly = -0.62;
  const lz = 0.6;

  for (let y = 0; y < H; y++) {
    const brow = BAYER_4[y & 3];
    const yb = y / H;
    const calm = yb * yb * 0.35;
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      S.bayer[i] = (brow[x & 3] - 7.5) / 16;
      const rx = x - sx;
      const ry = y - sy;
      const r2 = rx * rx + ry * ry;

      if (r2 < R2) {
        // Chrome ball: reflects a bright sky above, a dark horizon, then the striped floor below
        S.kind[i] = 2;
        const ux = rx / R;
        const uy = ry / R;
        const nz = Math.sqrt(Math.max(0, 1 - ux * ux - uy * uy));
        const rfy = 2 * nz * uy;
        const rim = 0.68 + 0.32 * nz;
        const sp = Math.max(0, ux * lx + uy * ly + nz * lz);
        const spec = Math.pow(sp, 38) * 0.95 + Math.pow(Math.max(0, ux * 0.7 - uy * 0.1 + nz * 0.7), 18) * 0.18;
        let c = rfy < -0.02 ? 0.82 - 0.4 * Math.min(1, -rfy) : 0.1;
        if (rfy >= 0.12) {
          // Floor reflection: base/amplitude/phase of the moving stripes, plus how pink it is
          S.base[i] = 0.24 * rim + spec;
          S.wave[i] = 0.14 * rim;
          S.s1[i] = (ux * 9 + uy * 4) * 1.6;
          S.c1[i] = clamp01((uy - ux - 0.55) * 1.6) * 0.5;
        } else {
          S.base[i] = c * rim + spec;
          S.wave[i] = 0;
        }
        if (r2 > (R - 1) * (R - 1)) {
          S.base[i] = 0.03;
          S.wave[i] = 0;
        }
        continue;
      }

      const a = rx * dx + ry * dy;
      const u = rx * nx + ry * ny;
      // Lines part around the ball like water around a stone
      S.base[i] = u * (1 - (0.85 * R2) / r2) * k;
      const down = a + R * 0.6;
      let wob = calm;
      if (down > 0) {
        const spread = R * 1.1 + down * 0.75;
        const lat = u / spread;
        wob += Math.min(1, down / (R * 2.5)) * Math.exp(-lat * lat);
      }
      if (wob > 0.01) {
        const A = a * q;
        const U = u * q;
        S.wave[i] = wob * amp * k;
        const p1 = A * 0.06 + U * 0.03;
        const p2 = A * 0.11 - U * 0.07;
        const p3 = U * 0.16 + A * 0.04;
        S.s1[i] = Math.sin(p1);
        S.c1[i] = Math.cos(p1);
        S.s2[i] = 0.5 * Math.sin(p2);
        S.c2[i] = 0.5 * Math.cos(p2);
        S.s3[i] = 0.25 * Math.sin(p3);
        S.c3[i] = 0.25 * Math.cos(p3);
      }
      // Darkness pooling in the top-right corner, like the poster
      const cdx = ((W - x) / W) * 1.3;
      const vig = clamp01((Math.sqrt(cdx * cdx + yb * yb) - 0.18) / 0.6);
      S.shade[i] = (0.12 + 0.88 * vig) * Math.min(1, yb / 0.3 + 0.6);

      if (r2 < pool2) {
        // Pink crescent hugging the side the beam hits, tapering off round the back of the ball
        const r = Math.sqrt(r2);
        const facing = Math.max(0, -(rx * dx + ry * dy) / r) * 0.75 + Math.max(0, ry / r) * 0.35;
        if (r < R * (0.98 + 0.28 * Math.min(1, facing))) S.kind[i] = 1;
      }
    }
  }
  return S;
}

const SIN_N = 2048;
const SIN_LUT = new Float32Array(SIN_N);
for (let i = 0; i < SIN_N; i++) SIN_LUT[i] = Math.sin((i / SIN_N) * Math.PI * 2);
const SIN_SCALE = SIN_N / (Math.PI * 2);

const pack = ([r, g, b]) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
const LINE_32 = Uint32Array.from(LINE, pack);
const POOL_32 = Uint32Array.from(POOL, pack);

let statics = null;

function drawField(W, H, t, L) {
  if (!field) {
    field = document.createElement('canvas');
    fctx = field.getContext('2d');
  }
  if (field.width !== W || field.height !== H || !img) {
    field.width = W;
    field.height = H;
    img = fctx.createImageData(W, H);
  }
  if (!statics || statics.W !== W || statics.H !== H) statics = buildStatic(W, H, L);
  const S = statics;
  const out = new Uint32Array(img.data.buffer);
  const { kind, base, wave, s1, c1, s2, c2, s3, c3, shade, bayer } = S;
  const cA = Math.cos(-t * 1.1);
  const sA = Math.sin(-t * 1.1);
  const cB = Math.cos(t * 0.7);
  const sB = Math.sin(t * 0.7);
  const cC = Math.cos(-t * 1.6);
  const sC = Math.sin(-t * 1.6);
  const drift = t * 0.9;
  const lastLine = LINE_32.length - 1;
  const lastPool = POOL_32.length - 1;

  for (let i = 0, n = W * H; i < n; i++) {
    const kd = kind[i];
    if (kd === 2) {
      let c = base[i];
      const w = wave[i];
      if (w === 0) {
        out[i] = pack(pick(CHROME, clamp01(c), bayer[i]));
        continue;
      }
      c += w * Math.sin(s1[i] + t * 1.3);
      const col = pick(CHROME, clamp01(c), bayer[i]);
      const pinkSide = c1[i];
      const tint = pinkSide > 0.12 ? PINK : PURPLE;
      const m = pinkSide > 0.12 ? pinkSide : 0.35;
      out[i] = pack([
        Math.round(col[0] + (tint[0] - col[0]) * m),
        Math.round(col[1] + (tint[1] - col[1]) * m),
        Math.round(col[2] + (tint[2] - col[2]) * m)
      ]);
      continue;
    }

    let phase = base[i] + drift;
    const w = wave[i];
    if (w !== 0) {
      phase +=
        w *
        (s1[i] * cA + c1[i] * sA + s2[i] * cB + c2[i] * sB + s3[i] * cC + c3[i] * sC);
    }
    const v = SIN_LUT[(phase * SIN_SCALE) & (SIN_N - 1)];
    if (kd === 1) {
      // Pink liquid pooled against the ball where the beam lands
      const pi = Math.floor((0.25 + 0.3 * (v + 1)) * lastPool + bayer[i]);
      out[i] = POOL_32[pi < 0 ? 0 : pi > lastPool ? lastPool : pi];
      continue;
    }
    const level = v < -0.3 ? 0.03 : v < -0.1 ? 0.24 : 0.56 + 0.44 * v;
    const li = Math.floor(level * shade[i] * lastLine + bayer[i] * 0.9);
    out[i] = LINE_32[li < 0 ? 0 : li > lastLine ? lastLine : li];
  }
  fctx.putImageData(img, 0, 0);
}

function beamPoints(L, H) {
  const { sx, sy, R, bx, by, dx, dy } = L;
  const ex = sx - dx * R * 0.96;
  const ey = sy - dy * R * 0.96;
  const steps = Math.ceil(Math.hypot(ex - bx, ey - by) * 2);
  const scale = H / 216;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const s = i / steps;
    const widen = s > 0.8 ? (s - 0.8) / 0.2 : 0;
    pts.push({ s, x: bx + (ex - bx) * s, y: by + (ey - by) * s, r: Math.max(1, Math.round((1 + widen * 2) * scale)), widen });
  }
  return { pts, ex, ey };
}

function trailPoints(L, W, H) {
  const { sx, sy, R } = L;
  const x0 = sx + R * 0.3;
  const y0 = sy + R * 0.95;
  const x1 = W * 0.67;
  const y1 = H + 6;
  const scale = H / 216;
  const steps = Math.ceil(H * 0.9);
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const s = i / steps;
    const g = s * (TRAIL.length - 1);
    const gi = Math.min(TRAIL.length - 2, Math.floor(g));
    const col = mixHex(TRAIL[gi], TRAIL[gi + 1], g - gi);
    pts.push({
      s,
      x: x0 + (x1 - x0) * s + R * 0.75 * Math.sin(s * 7.2 + 0.4) * s,
      y: y0 + (y1 - y0) * s,
      r: Math.max(1, Math.round((1 + s * 2.6) * scale)),
      col,
      hot: mixHex(col, '#fff6d5', 0.45),
      shine: mixHex(col, '#ffffff', 0.5)
    });
  }
  return pts;
}

// Beam and trail shapes never change, so they're drawn once per screen size; each frame only
// repaints the pulse running down the beam and the hot blobs sliding along the trail.
let overlay = null;

function buildOverlay(W, H, L) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const pen = new PixelPen(canvas.getContext('2d'));
  const trail = trailPoints(L, W, H);
  const beam = beamPoints(L, H);
  // Outlines first, then the cores, so later steps never paint over the colour
  trail.forEach((p) => pen.disc(p.x, p.y, p.r + 1, '#1a0610'));
  trail.forEach((p) => {
    pen.disc(p.x, p.y, p.r, p.col);
    if (p.r > 1) pen.px(p.x - p.r + 1, p.y, 1, 1, p.shine);
  });
  beam.pts.forEach((p) => pen.disc(p.x, p.y, p.r + 1, '#4a0820'));
  beam.pts.forEach((p) => {
    pen.disc(p.x, p.y, p.r, p.widen > 0.3 ? '#ff3d7f' : '#ff2a4a');
    pen.px(p.x - 1, p.y - 1, 1, 1, '#ff9aae');
  });
  return { W, H, canvas, trail, beam };
}

function drawStreams(pen, t, L, W, H) {
  if (!overlay || overlay.W !== W || overlay.H !== H) overlay = buildOverlay(W, H, L);
  pen.ctx.drawImage(overlay.canvas, 0, 0);
  for (const p of overlay.trail) {
    if (Math.sin(p.s * 16 - t * 2.6) > 0.72) {
      pen.disc(p.x, p.y, p.r, p.hot);
      if (p.r > 1) pen.px(p.x - p.r + 1, p.y, 1, 1, p.shine);
    }
  }
  const pulseAt = (t * 0.32) % 1;
  for (const p of overlay.beam.pts) {
    if (Math.abs(p.s - pulseAt) < 0.03) pen.px(p.x - 1, p.y - 1, 1, 1, '#fff1f4');
  }
  const flicker = 0.24 + Math.sin(t * 3.1) * 0.06;
  pen.glow(overlay.beam.ex, overlay.beam.ey, Math.round(L.R * 0.9), '#ff3d7f', flicker);
}

function drawSplash(pen, t, L) {
  const { sx, sy, R } = L;
  // Lavender droplets thrown up where the flow hits the ball
  for (let i = 0; i < 7; i++) {
    const ang = Math.PI * (0.15 + i * 0.12);
    const bob = Math.sin(t * 1.8 + i * 1.3) * 1.5;
    const x = sx + Math.cos(ang) * R * 1.18;
    const y = sy + Math.sin(ang) * R * 1.05 - Math.abs(bob) - 1;
    const r = i % 3 === 0 ? 2 : 1;
    pen.disc(x, y, r + 1, '#0c0612');
    pen.disc(x, y, r, i % 2 ? '#9c7bcc' : '#c4a9ec');
  }
}

export function renderCurrents(pen, theme, W, H, t) {
  const L = layout(W, H);
  drawField(W, H, t, L);
  pen.ctx.drawImage(field, 0, 0);
  drawStreams(pen, t, L, W, H);
  drawSplash(pen, t, L);
  pen.px(0, 0, W, 2, rgba('#000000', 0.35));
}
