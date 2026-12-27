// paint.js: painted scenery that leans, light with points, shadows with a will of their own, and an old film. Units: a 720 x 1280 picture. Greys go from 0 to 255.
const { sin, cos, PI, max, min, floor, hypot, abs } = Math; let g = null, S = 1, sd = 7, turn = 0, pieces = {}, dust = null;
export const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
/** The brush makes the same marks after seed(n) */
export const seed = (n) => { sd = 1 + (n * 7919) % 99991; R(); R(); };
/** n: number of the picture */
export const use = (c, s, n) => { g = c; S = s; turn = n; };
const grey = (v, a = 1) => { v = max(0, min(255, v)) | 0; return `rgba(${v},${v},${min(255, v * 0.98) | 0},${a})`; }, canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// ---- painting. Shapes are lists of corners: [[x, y], …] ----
export const poly = (p) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z';
/** A painted flat. a, b: greys from one end to the other. ang: direction of the brush. edge: black outline. vary: how much the marks differ. dry: how many there are */
export function flat(p, a, b = a, ang = PI / 2, { dry = 1, edge = 5, n = null, vary = 46 } = {}) { const X = p.map((q) => q[0]), Y = p.map((q) => q[1]), x0 = min(...X), x1 = max(...X), y0 = min(...Y), y1 = max(...Y), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, c = cos(ang), s = sin(ang), r = hypot(x1 - x0, y1 - y0) / 2, z = g.createLinearGradient(cx - c * r * 0.8, cy - s * r * 0.8, cx + c * r * 0.8, cy + s * r * 0.8), P = new Path2D(poly(p)); z.addColorStop(0, grey(a)); z.addColorStop(1, grey(b)); g.save(); g.fillStyle = z; g.fill(P); g.clip(P);
  const N = n ?? min(420, (x1 - x0) * (y1 - y0) / 420) * dry; for (let i = 0; i < N; i++) { const u = (R() * 2 - 1) * r, v = (R() * 2 - 1) * r, l = 30 + R() * r * 0.7, w = 2 + R() * R() * 20, k = (u / r + 1) / 2, t = a + (b - a) * k + (R() - 0.5) * vary * 2, X0 = cx + c * u - s * v, Y0 = cy + s * u + c * v, bend = (R() - 0.5) * 26; g.strokeStyle = grey(t, 0.1 + R() * 0.32); g.lineWidth = w; g.lineCap = R() < 0.5 ? 'butt' : 'round'; g.beginPath(); g.moveTo(X0, Y0); g.quadraticCurveTo(X0 + c * l / 2 - s * bend, Y0 + s * l / 2 + c * bend, X0 + c * l, Y0 + s * l); g.stroke(); } g.restore(); if (edge) stroke(p.concat([p[0]]), edge); }
/** A brush line through points, thick and thin. v: its grey */
export function stroke(p, w = 6, v = 8, a = 0.92) { for (let i = 1; i < p.length; i++) { const [x, y] = p[i - 1], [X, Y] = p[i], l = hypot(X - x, Y - y) || 1, nx = -(Y - y) / l, ny = (X - x) / l, n = max(2, floor(l / 14)), A = [], B = []; for (let j = 0; j <= n; j++) { const k = j / n, h = w * (0.35 + 0.65 * sin(k * PI) + 0.3 * (R() - 0.5)) / 2, o = (R() - 0.5) * 1.6; A.push([x + (X - x) * k + nx * (h + o), y + (Y - y) * k + ny * (h + o)]); B.push([x + (X - x) * k - nx * (h - o), y + (Y - y) * k - ny * (h - o)]); } g.fillStyle = grey(v, a); g.fill(new Path2D(poly(A.concat(B.reverse())))); } }
/** Crooked window with bars. p: its four corners. lit: 240 with light, 20 dark */
export function pane(p, lit, nx = 2, ny = 3) { flat(p, lit, lit * 0.8, 1.2, { edge: 0, vary: 24 }); const L = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; for (let i = 1; i < nx; i++) stroke([L(p[0], p[1], i / nx + 0.06 * (R() - 0.5)), L(p[3], p[2], i / nx + 0.1 * (R() - 0.5))], 6); for (let i = 1; i < ny; i++) stroke([L(p[0], p[3], i / ny + 0.05 * (R() - 0.5)), L(p[1], p[2], i / ny + 0.05 * (R() - 0.5))], 6); stroke(p.concat([p[0]]), 11); }
/** Light with points. n: how many, a and b: how far they reach, turn: where it starts */
export const spikes = (x, y, n, a, b, turn = 0, k = 0.42) => Array.from({ length: n * 2 }, (_, i) => { const q = turn + i / (n * 2) * PI * 2, r = i % 2 ? k * (0.8 + 0.4 * ((i * 7) % 5) / 5) : 0.78 + 0.22 * ((i * 13) % 7) / 6; return [x + cos(q) * a * r, y + sin(q) * b * r]; });
/** Shadow, with a soft edge. d: a path or a list of corners */
export const shade = (d, a = 0.8, blur = 3) => { g.save(); g.filter = `blur(${blur * S}px)`; g.fillStyle = `rgba(6,6,8,${a})`; g.fill(new Path2D(typeof d === 'string' ? d : poly(d))); g.restore(); };
/** A hole in a shadow: its eyes, its teeth */
export const gleam = (p, a = 0.9) => { g.fillStyle = `rgba(238,238,232,${a})`; g.fill(new Path2D(poly(p))); };
/** Glow */
export const light = (x, y, r, a = 0.6) => { const z = g.createRadialGradient(x, y, 0, x, y, r); z.addColorStop(0, `rgba(255,255,250,${a})`); z.addColorStop(0.4, `rgba(255,255,250,${a * 0.3})`); z.addColorStop(1, 'rgba(255,255,250,0)'); g.fillStyle = z; g.fillRect(x - r, y - r, r * 2, r * 2); };
/** Everything drawn inside fn goes around (x, y), turned (r) and sized. lean: pushes the top to one side */
export const at = (x, y, fn, { r = 0, s = 1, sx = 1, sy = 1, lean = 0 } = {}) => { if (!s || !sx || !sy) return; g.save(); g.translate(x, y); g.rotate(r); if (lean) g.transform(1, 0, lean, 1, 0, 0); g.scale(s * sx, s * sy); fn(); g.restore(); };
/** Only what is inside the corners can be seen */
export const inside = (p, fn) => { g.save(); g.clip(new Path2D(poly(p))); fn(); g.restore(); };

// ---- the workshop ----
/** A piece of scenery, painted once. [x, y, w, h]: the space it needs. boil: how many versions take turns */
export function piece(name, x, y, w, h, fn, { boil = 1 } = {}) { const v = floor(turn / 3) % boil, id = name + '/' + v; let c = pieces[id]; if (!c) { c = pieces[id] = canvas(Math.ceil(w * S), Math.ceil(h * S)); const G = g; g = c.getContext('2d'); g.scale(S, S); g.translate(-x, -y); seed([...id].reduce((n, k) => n * 7 % 9973 + k.charCodeAt(0), 3)); fn(); g = G; } g.drawImage(c, x, y, w, h); }
/** Stands a piece up, from its foot at (x, y). k: 0 on the floor to 1. dir: the side it falls to */
export const stand = (k, x, y, fn, dir = 1) => { if (k <= 0) return; at(x, y, () => at(-x, -y, fn), { sy: k, lean: dir * (1 - k) * 0.5 }); };

// ---- words ----
/** Lettering, each letter on its own: up, down, larger, turned. v: its grey */
export function word(s, x, y, size, { v = 245, wild = 1, space = 0, edge = 0 } = {}) { g.save(); g.font = `${size}px Dressing`; g.textAlign = 'center'; const w = [...s].map((c) => g.measureText(c).width + space); let X = x - w.reduce((a, b) => a + b, 0) / 2; [...s].forEach((c, i) => { const h = abs(sin(i * 12.9 + s.length * 4.1) * 43758.5) % 1, z = 1 + 0.16 * wild * (h - 0.4); g.save(); g.translate(X + w[i] / 2, y + size * 0.1 * wild * (h - 0.5)); g.rotate(0.16 * wild * (((h * 7.3) % 1) - 0.5)); g.scale(z, z); if (edge) { g.strokeStyle = grey(6); g.lineWidth = edge; g.lineJoin = 'round'; g.strokeText(c, 0, 0); } g.fillStyle = grey(v); g.fillText(c, 0, 0); g.restore(); X += w[i]; }); g.restore(); }

// ---- the film ----
/** Grain, dust, scratches, light that trembles, dark corners and a cold tone. n: number of the picture. old: 0 to 1. dark: how closed the corners are */
export function film(n, { old = 1, dark = 0.9, tone = '#7c8696' } = {}) {
  const W = g.canvas.width, H = g.canvas.height; dust ||= [0, 1, 2, 3].map((q) => { const d = canvas(W, H), x = d.getContext('2d'); x.scale(W / 720, W / 720); sd = 9 + q * 101; for (let i = 0; i < 26000; i++) { x.fillStyle = R() < 0.5 ? `rgba(255,255,255,${R() * 0.11})` : `rgba(0,0,0,${R() * 0.14})`; x.fillRect(R() * 720, R() * 1280, 1 + R() * 1.5, 1 + R() * 1.5); } return d; });
  const v = g.createRadialGradient(350, 700, 330, 360, 660, 800); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${dark})`); g.fillStyle = v; g.fillRect(-20, -20, 760, 1320); seed(n + 5); const f = (R() - 0.5) * 0.12 * old; g.fillStyle = f > 0 ? `rgba(255,255,255,${f * 0.7})` : `rgba(0,0,0,${-f * 1.8})`; g.fillRect(-20, -20, 760, 1320); g.globalAlpha = 0.4 + 0.6 * old; g.drawImage(dust[n % 4], 0, 0, 720, 1280); g.globalAlpha = 1;
  const X = 120 + 480 * ((floor(n / 13) * 0.618) % 1); g.lineCap = 'round'; if (floor(n / 13) % 3) { g.strokeStyle = `rgba(240,240,235,${0.3 * old})`; g.lineWidth = 1.4; g.beginPath(); g.moveTo(X + R() * 3, -10); g.quadraticCurveTo(X - 2, 600, X + R() * 3, 1290); g.stroke(); } for (let i = 0; i < 10 * old; i++) { const x = R() * 720, y = R() * 1280; g.strokeStyle = R() < 0.65 ? 'rgba(245,245,240,.7)' : 'rgba(0,0,0,.8)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + R() * 12 - 6, y + R() * 14); g.stroke(); }
  g.save(); g.globalCompositeOperation = 'color'; g.globalAlpha = 0.22; g.fillStyle = tone; g.fillRect(-20, -20, 760, 1320); g.restore();
}
/** Black everywhere, but for a hole with points. r: its size */
export const iris = (x, y, r, turn = 0) => { g.fillStyle = '#060607'; const p = new Path2D('M-30 -30H750V1310H-30Z'); if (r > 1) p.addPath(new Path2D(poly(spikes(x, y, 9, r, r, turn, 0.62)))); g.fill(p, 'evenodd'); };
