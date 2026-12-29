// Radioactivity course: navigation, text rendering and the canvas animations.
// Every animation draws in a 400 x 300 virtual space that is scaled to the canvas.
(function () {
'use strict';
const D = window.COURSE, VW = 400, VH = 300, TAU = Math.PI * 2;
const $ = id => document.getElementById(id);
const cv = $('cv'), g = cv.getContext('2d');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lang = 'en', idx = 0, C = {}, L = D.en.cv, U = D.en.ui;
let scale = 2, paused = false, tt = 0, last = 0, st = {}, cur = null;
const quizAns = [];

/* ---------- small helpers ---------- */
function readColors() {
  const s = getComputedStyle(document.documentElement);
  for (const k of ['bg','surface','stage','ink','muted','line','accent','alpha','beta','betap','gamma','proton','neutron','nu','good','bad','accent-ink'])
    C[k] = s.getPropertyValue('--' + k).trim();
}
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function fmt(n, d) { d = d || 0; return n.toLocaleString(D.locale[lang], { minimumFractionDigits: d, maximumFractionDigits: d }); }
function hex(c) { c = c.replace('#', ''); if (c.length === 3) c = c.replace(/./g, '$&$&'); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); }
function mix(a, b, f) { const p = hex(a), q = hex(b); return 'rgb(' + p.map((v, i) => Math.round(v + (q[i] - v) * f)).join(',') + ')'; }
function colon() { return lang === 'fr' ? '\u00a0: ' : ': '; }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
function font(size, fam, w) {
  const f = fam === 'm' ? '"IBM Plex Mono",ui-monospace,monospace' : fam === 'd' ? '"Bricolage Grotesque","IBM Plex Sans",sans-serif' : '"IBM Plex Sans",system-ui,sans-serif';
  return (w || 400) + ' ' + size + 'px ' + f;
}
function txt(s, x, y, o) {
  o = o || {};
  g.font = font(o.size || 10.5, o.fam, o.w); g.fillStyle = o.color || C.ink;
  g.textAlign = o.align || 'left'; g.textBaseline = o.base || 'alphabetic';
  const pa = g.globalAlpha; if (o.alpha != null) g.globalAlpha = pa * o.alpha;
  g.fillText(s, x, y); g.globalAlpha = pa;
}
function tw(s, size, fam, w) { g.font = font(size, fam, w); return g.measureText(s).width; }
function circle(x, y, r, fill, stroke, lw) { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1; g.stroke(); } }
function line(x1, y1, x2, y2, color, lw, dash) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.strokeStyle = color; g.lineWidth = lw || 1; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]); }
function arrow(x1, y1, x2, y2, color, lw, head) {
  head = head || 5; const a = Math.atan2(y2 - y1, x2 - x1);
  line(x1, y1, x2 - Math.cos(a) * head * 0.7, y2 - Math.sin(a) * head * 0.7, color, lw);
  g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - head * Math.cos(a - 0.45), y2 - head * Math.sin(a - 0.45)); g.lineTo(x2 - head * Math.cos(a + 0.45), y2 - head * Math.sin(a + 0.45)); g.closePath(); g.fillStyle = color; g.fill();
}
function wavy(x1, y1, x2, y2, amp, wl, ph, color, lw) {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len, n = Math.ceil(len / 1.2);
  g.beginPath();
  for (let i = 0; i <= n; i++) { const s = i / n * len, o = amp * Math.sin(TAU * s / wl + ph); const x = x1 + ux * s - uy * o, y = y1 + uy * s + ux * o; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.strokeStyle = color; g.lineWidth = lw || 1.5; g.stroke();
}
function rrect(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function polyPart(pts, frac) {
  let tot = 0; const seg = [];
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); tot += l; }
  let left = tot * frac; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && left > 0; i++) { const l = seg[i - 1], f = Math.min(1, left / l); g.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f); left -= l; }
}
// nuclide symbol with mass number over atomic number
function nucW(A, Z, sym, size) { const s2 = size * 0.56; const wa = Math.max(tw(String(A), s2, 'm', 500), Z == null ? 0 : tw(String(Z), s2, 'm', 500)); return wa + 1.5 + tw(sym, size, 's', 600); }
function nucLabel(x, y, A, Z, sym, size, color, align) {
  const s2 = size * 0.56, wa = Math.max(tw(String(A), s2, 'm', 500), Z == null ? 0 : tw(String(Z), s2, 'm', 500));
  const w = wa + 1.5 + tw(sym, size, 's', 600); const x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  txt(String(A), x0 + wa, y - size * 0.42, { size: s2, fam: 'm', w: 500, align: 'right', color: color });
  if (Z != null) txt(String(Z), x0 + wa, y + size * 0.16, { size: s2, fam: 'm', w: 500, align: 'right', color: color });
  txt(sym, x0 + wa + 1.5, y, { size: size, w: 600, color: color }); return w;
}
function eqn(items, cx, y, size, alphaFrom, a2) {
  const gap = size * 0.34; let w = 0;
  const ws = items.map(it => typeof it === 'string' ? tw(it, size, 's', 500) : nucW(it[0], it[1], it[2], size));
  ws.forEach(v => w += v); w += gap * (items.length - 1); let x = cx - w / 2;
  items.forEach((it, i) => {
    g.globalAlpha = (alphaFrom != null && i >= alphaFrom) ? a2 : 1;
    if (typeof it === 'string') txt(it, x, y, { size: size, w: 500 });
    else nucLabel(x, y, it[0], it[1], it[2], size, it[3] || C.ink);
    x += ws[i] + gap;
  });
  g.globalAlpha = 1;
}
// schematic nucleus: nucleons on a sunflower spiral
function mkNuc(Z, N, seed) {
  const A = Z + N, r = rng(seed), types = []; for (let i = 0; i < A; i++) types.push(i < Z);
  for (let i = A - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = types[i]; types[i] = types[j]; types[j] = t; }
  return types.map((p, i) => { const rr = Math.sqrt(i + 0.5), a = i * 2.39996323; return { x: rr * Math.cos(a), y: rr * Math.sin(a), p: p, ph: r() * TAU }; });
}
function drawNuc(nu, cx, cy, r, t, jit, alpha, colOf) {
  g.globalAlpha = alpha == null ? 1 : alpha;
  for (let i = nu.length - 1; i >= 0; i--) {
    const q = nu[i], x = cx + q.x * r * 1.03 + jit * Math.sin(t * 6 + q.ph), y = cy + q.y * r * 1.03 + jit * Math.cos(t * 5.3 + q.ph * 1.7);
    circle(x, y, r * 0.95, (colOf && colOf(i)) || (q.p ? C.proton : C.neutron), C.stage, r > 4 ? 0.8 : 0.35);
  }
  g.globalAlpha = 1;
}

/* ---------- liquid-drop model for the stability chart ---------- */
let chart = null;
function buildChart() {
  const B = (A, Z) => { let d = 0; if (A % 2 === 0) d = (Z % 2 === 0 ? 1 : -1) * 11.18 / Math.sqrt(A); return 15.75 * A - 17.8 * Math.pow(A, 2 / 3) - 0.711 * Z * Z / Math.pow(A, 1 / 3) - 23.7 * (A - 2 * Z) * (A - 2 * Z) / A + d; };
  const M = (A, Z) => Z * 938.783 + (A - Z) * 939.565 - B(A, Z), mmin = [];
  for (let A = 2; A <= 262; A++) { let m = 1e9; for (let Z = 1; Z < A && Z <= 104; Z++) m = Math.min(m, M(A, Z)); mmin[A] = m; }
  const cells = [{ Z: 1, N: 0, A: 1, k: 's' }];
  for (let Z = 1; Z <= 100; Z++) for (let N = 1; N <= 160; N++) {
    const A = Z + N, m = M(A, Z); if (m - mmin[A] > 26) continue; let k;
    if (M(A, Z + 1) < m) k = 'm'; else if (Z > 1 && M(A, Z - 1) < m) k = 'p';
    else { const Qa = A > 8 ? m - M(A - 4, Z - 2) - (2 * 938.783 + 2 * 939.565 - 28.296) : -1; k = (Qa > 3.5 || Z > 83) ? 'a' : 's'; }
    cells.push({ Z: Z, N: N, A: A, k: k });
  }
  cells.sort((a, b) => a.A - b.A); return cells;
}

/* ---------- animations ---------- */
const A = {};

A.intro = {
  init(s) { s.tr = []; s.na = 0; s.nb = 0.3; s.nm = 1.5; },
  draw(s, t, dt) {
    const cx = 200, cy = 136;
    if (dt > 0) {
      s.na -= dt; s.nb -= dt; s.nm -= dt;
      if (s.na <= 0) { s.na = 0.3 + Math.random() * 0.5; const a = Math.random() * TAU, len = 36 + Math.random() * 8; s.tr.push({ k: 'a', t0: t, life: 2.8, pts: [[cx + 7 * Math.cos(a), cy + 7 * Math.sin(a)], [cx + (7 + len) * Math.cos(a), cy + (7 + len) * Math.sin(a)]] }); }
      if (s.nb <= 0) { s.nb = 0.45 + Math.random() * 0.7; let a = Math.random() * TAU, x = cx + 7 * Math.cos(a), y = cy + 7 * Math.sin(a); const pts = [[x, y]]; for (let i = 0; i < 14; i++) { a += (Math.random() - 0.5) * 1.1; const l = 9 + Math.random() * 9; x += l * Math.cos(a); y += l * Math.sin(a); if (x < 12 || x > 388 || y < 12 || y > 258) break; pts.push([x, y]); } if (pts.length > 1) s.tr.push({ k: 'b', t0: t, life: 2.4, pts: pts }); }
      if (s.nm <= 0) { s.nm = 3 + Math.random() * 3; const x = 40 + Math.random() * 320, a = (Math.random() - 0.5) * 0.8; s.tr.push({ k: 'm', t0: t, life: 2.2, pts: [[x - 128 * Math.tan(a), 9], [x + 128 * Math.tan(a), 263]] }); }
    }
    s.tr = s.tr.filter(q => t - q.t0 < q.life);
    g.save(); rrect(8, 8, 384, 256, 10); g.strokeStyle = C.line; g.lineWidth = 1; g.stroke(); g.clip();
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (const q of s.tr) {
      const age = t - q.t0, grow = Math.min(1, age / (q.k === 'a' ? 0.12 : 0.25));
      g.globalAlpha = Math.max(0, 1 - Math.pow(age / q.life, 2)) * (q.k === 'm' ? 0.7 : 1);
      polyPart(q.pts, grow); g.strokeStyle = q.k === 'a' ? C.alpha : q.k === 'b' ? C.beta : C.muted;
      g.lineWidth = q.k === 'a' ? 3.4 + age * 0.6 : 1 + age * 0.35; g.stroke();
    }
    g.restore(); g.globalAlpha = 1; g.lineCap = 'butt';
    circle(cx, cy, 6, C.ink); txt(L.source, cx, cy + 17, { size: 9, align: 'center', color: C.muted });
    const items = [[C.alpha, 3.4, L.aTrack], [C.beta, 1.2, L.bTrack], [C.muted, 1.2, L.mu]];
    let w = 0; const ws = items.map(it => tw(it[2], 9.5) + 26); ws.forEach(v => w += v); let x = 200 - w / 2 + 4;
    items.forEach((it, i) => { line(x, 282, x + 14, 282, it[0], it[1]); txt(it[2], x + 18, 285.5, { size: 9.5 }); x += ws[i]; });
  }
};

A.atom = {
  init(s) { s.n = [mkNuc(6, 6, 11), mkNuc(6, 7, 12), mkNuc(6, 8, 13)]; },
  draw(s, t) {
    const k = Math.floor(t / 3.2) % 3, An = 12 + k, xs = [72, 200, 328], names = [L.c12, L.c13, L.c14];
    const w = nucLabel(200, 62, An, 6, 'C', 40, C.ink, 'center');
    txt('A = ' + An + ' ' + L.nucleons, 200 - w / 2 - 10, 42, { align: 'right', size: 11, color: C.muted });
    txt('Z = 6 ' + L.protons, 200 - w / 2 - 10, 66, { align: 'right', size: 11, color: C.proton });
    txt('N = A − Z = ' + (An - 6) + ' ' + L.neutrons, 200 + w / 2 + 10, 54, { size: 11, color: C.muted });
    for (let i = 0; i < 3; i++) {
      const sel = i === k;
      drawNuc(s.n[i], xs[i], 162, sel ? 9.6 : 8.4, t, 0.5, sel ? 1 : 0.4);
      txt(names[i], xs[i], 228, { align: 'center', size: 11.5, w: 600, alpha: sel ? 1 : 0.6 });
      txt(i < 2 ? L.stable : L.radio + ' · ' + fmt(5700) + ' ' + L.years, xs[i], 243, { align: 'center', size: 10, color: i < 2 ? C.good : C.beta, alpha: sel ? 1 : 0.7 });
    }
    const wl = tw(L.proton, 10) + tw(L.neutron, 10) + 46; let x = 200 - wl / 2;
    circle(x + 4, 279, 4, C.proton); txt(L.proton, x + 12, 282.5, { size: 10 }); x += tw(L.proton, 10) + 30;
    circle(x + 4, 279, 4, C.neutron); txt(L.neutron, x + 12, 282.5, { size: 10 });
  }
};

A.stability = {
  init(s) { if (!chart) chart = buildChart(); },
  draw(s, t) {
    const c = 2.2, X = N => 40 + N * c, Y = Z => 262 - Z * c, amax = t * 70, col = { s: C.ink, m: C.beta, p: C.betap, a: C.alpha };
    line(40, 262, 394, 262, C.muted, 1); line(40, 262, 40, 36, C.muted, 1);
    for (let n = 0; n <= 150; n += 50) { line(X(n), 262, X(n), 265, C.muted, 1); txt(String(n), X(n), 274, { size: 8.5, fam: 'm', align: 'center', color: C.muted }); }
    for (let z = 20; z <= 100; z += 20) { line(37, Y(z), 40, Y(z), C.muted, 1); txt(String(z), 35, Y(z) + 3, { size: 8.5, fam: 'm', align: 'right', color: C.muted }); }
    txt(L.axN, 394, 290, { size: 10, align: 'right', color: C.muted }); txt(L.axZ, 6, 22, { size: 10, color: C.muted });
    line(X(0), Y(0), X(100), Y(100), C.muted, 0.8, [3, 3]); txt('N = Z', X(100) - 6, Y(100) + 4, { size: 9, align: 'right', color: C.muted });
    for (const q of chart) { if (q.A > amax) break; g.fillStyle = col[q.k]; g.fillRect(X(q.N), Y(q.Z) - c, c - 0.25, c - 0.25); }
    const leg = [[C.ink, L.stable], [C.beta, 'β⁻'], [C.betap, L.bplus], [C.alpha, 'α']];
    leg.forEach((it, i) => { g.fillStyle = it[0]; g.fillRect(58, 42 + i * 15, 8, 8); txt(it[1], 71, 49.5 + i * 15, { size: 10 }); });
    txt(L.model, 392, 250, { size: 9, align: 'right', color: C.muted });
    if (t > 4.2) {
      const ph = Math.floor((t - 4.2) / 3.6) % 3, pul = 5 + 1.5 * Math.sin(t * 6);
      const ex = [[80, 50, -1, 1, C.beta, L.tooN, 246, 172, 'left'], [60, 50, 1, -1, C.betap, L.tooP, 58, 122, 'left'], [146, 92, -2, -2, C.alpha, L.tooH, 392, 132, 'right']][ph];
      const x = X(ex[0]) + c / 2, y = Y(ex[1]) - c / 2;
      circle(x, y, pul, null, ex[4], 1.6);
      arrow(x, y, x + ex[2] * 11, y - ex[3] * 11, C.ink, 1.6, 5);
      txt(ex[5], ex[6], ex[7], { size: 11, w: 600, color: ex[4], align: ex[8] });
    }
  }
};

A.alpha = {
  init(s) { s.p = mkNuc(88, 138, 5); s.d = mkNuc(86, 136, 6); },
  draw(s, t) {
    const T = 8.5, u = t % T, cx = 118, cy = 124, r = 2.7, R = r * 1.03 * Math.sqrt(226), te = 2.6, out = u > te;
    const rec = out ? -5 * (1 - Math.exp(-(u - te) * 3)) : 0;
    drawNuc(out ? s.d : s.p, cx + rec, cy, r, t, 0.5);
    const ax = out ? cx + R - 9 + (u - te) * 92 : cx + (R - 9) * Math.sin(u / te * Math.PI * 4.5);
    if (out) { g.globalAlpha = 0.35; line(cx + R, cy, Math.min(ax - 9, 400), cy, C.alpha, 3); g.globalAlpha = 1; }
    if (ax < 415) {
      circle(ax, cy, 8.2, C.stage, C.alpha, 1.8);
      [[-2.7, -2.7, 1], [2.7, 2.7, 1], [2.7, -2.7, 0], [-2.7, 2.7, 0]].forEach(q => circle(ax + q[0], cy + q[1], 2.7, q[2] ? C.proton : C.neutron, C.stage, 0.4));
      if (out) { txt('α', ax, cy - 14, { size: 13, w: 600, color: C.alpha, align: 'center' }); if (ax > 215 && ax < 340) txt(L.speed, ax, cy + 22, { size: 9, color: C.muted, align: 'center' }); }
    }
    nucLabel(cx + rec, cy - R - 12, out ? 222 : 226, out ? 86 : 88, out ? 'Rn' : 'Ra', 19, C.ink, 'center');
    const a2 = out ? ease((u - te) / 0.6) * 0.8 + 0.2 : 0.2;
    eqn([[226, 88, 'Ra'], '→', [222, 86, 'Rn'], '+', [4, 2, 'He', C.alpha]], 200, 250, 19, 1, a2);
    const a3 = out ? ease((u - te - 0.5) / 0.6) : 0;
    if (a3 > 0) txt('A' + colon() + '226 = 222 + 4      Z' + colon() + '88 = 86 + 2', 200, 281, { size: 10, fam: 'm', color: C.muted, align: 'center', alpha: a3 });
  }
};

A.beta = {
  init(s) { s.mode = s.mode || 'm'; this.reset(s); },
  reset(s) {
    const m = s.mode === 'm'; s.Q = m ? 156.5 : 633.5; s.Zp = m ? 6 : 9; s.An = m ? 14 : 18; s.r = m ? 8.5 : 7.4;
    s.nu = mkNuc(s.Zp, s.An - s.Zp, m ? 21 : 22); let k = 0, bx = -1e9;
    s.nu.forEach((q, i) => { if (q.p !== m && q.x > bx) { bx = q.x; k = i; } }); s.k = k;
    s.h = new Array(16).fill(0); s.acc = 0; s.tl = 0; s.cyc = -1; s.wmax = 0;
    for (let i = 1; i < 200; i++) s.wmax = Math.max(s.wmax, this.w(s.Q * i / 200, s.Q)); s.wmax *= 1.02;
  },
  w(T, Q) { return Math.sqrt(T * T + 1022 * T) * (T + 511) * (Q - T) * (Q - T); },
  sample(s) { for (;;) { const T = Math.random() * s.Q; if (Math.random() * s.wmax < this.w(T, s.Q)) return T; } },
  draw(s, t, dt) {
    const m = s.mode === 'm', T = 7.5, cx = 95, cy = 112, r = s.r, R = r * 1.03 * Math.sqrt(s.An);
    s.tl += dt; const cyc = Math.floor(s.tl / T), u = s.tl - cyc * T;
    if (cyc !== s.cyc) { s.cyc = cyc; s.E = this.sample(s); s.ae = -0.45 + Math.random() * 0.4; s.an = Math.PI + (Math.random() - 0.5) * 1.1; s.done = false; }
    s.acc += dt * 9; while (s.acc > 1) { s.acc--; s.h[Math.min(15, Math.floor(this.sample(s) / s.Q * 16))]++; }
    const q = s.nu[s.k], px = cx + q.x * r * 1.03, py = cy + q.y * r * 1.03, f = ease((u - 1.5) / 0.6);
    const from = m ? C.neutron : C.proton, to = m ? C.proton : C.neutron, te = 1.9;
    drawNuc(s.nu, cx, cy, r, t, 0.4, 1, i => i === s.k ? mix(from, to, f) : null);
    if (u < 2.3) circle(px, py, r + 2 + Math.sin(t * 8), null, C.ink, 1.4);
    const after = u > 2.1;
    nucLabel(cx, cy - R - 12, s.An, after ? (m ? 7 : 8) : s.Zp, after ? (m ? 'N' : 'O') : (m ? 'C' : 'F'), 19, C.ink, 'center');
    const ecol = m ? C.beta : C.betap;
    if (u > te) {
      const v = u - te;
      if (!s.done) { s.done = true; s.bin = Math.min(15, Math.floor(s.E / s.Q * 16)); s.h[s.bin]++; }
      // neutrino
      const nx = px + Math.cos(s.an) * 150 * v, ny = py + Math.sin(s.an) * 150 * v;
      if (nx > -10) { line(px, py, nx, ny, C.nu, 1, [2, 3]); circle(nx, ny, 2.2, C.nu); txt(m ? 'ν̄' : 'ν', nx + 2, ny - 6, { size: 11, color: C.nu, w: 600 }); }
      if (m) {
        const ex = px + Math.cos(s.ae) * 125 * v, ey = py + Math.sin(s.ae) * 125 * v;
        if (ex < 410) { g.globalAlpha = 0.4; line(px, py, ex, ey, ecol, 1); g.globalAlpha = 1; circle(ex, ey, 3.2, ecol); txt('e⁻', ex + 5, ey - 5, { size: 11, color: ecol, w: 600 }); }
      } else {
        const tx = 300, ty = 74, dist = Math.hypot(tx - px, ty - py), ta = dist / 125;
        if (v < ta) { const ff = v / ta, ex = px + (tx - px) * ff, ey = py + (ty - py) * ff; g.globalAlpha = 0.4; line(px, py, ex, ey, ecol, 1); g.globalAlpha = 1; circle(ex, ey, 3.2, ecol); txt('e⁺', ex + 4, ey - 6, { size: 11, color: ecol, w: 600 }); circle(tx + 5, ty, 3, C.beta); txt('e⁻', tx + 11, ty + 4, { size: 10, color: C.beta }); }
        else {
          const w = v - ta, d = w * 150, al = Math.max(0, 1 - w / 1.6);
          if (w < 0.25) circle(tx, ty, 4 + w * 60, null, C.gamma, 2 * (1 - w / 0.25));
          if (al > 0) {
            g.globalAlpha = al;
            for (const sg of [1, -1]) { const ux = 0.9 * sg, uy = 0.43 * sg, hx = tx + ux * (d + 4), hy = ty + uy * (d + 4); wavy(hx - ux * 20, hy - uy * 20, hx, hy, 3, 7, -w * 30, C.gamma, 1.6); }
            txt('γ 511 keV', tx + 14, ty - 26, { size: 9.5, color: C.gamma }); txt(L.annih, tx - 12, ty + 30, { size: 9, color: C.muted, align: 'center' });
            g.globalAlpha = 1;
          }
        }
      }
      // energy sharing bar
      const a = ease((u - te - 0.2) / 0.5), fe = s.E / s.Q, bx = 20, bw = 165;
      g.globalAlpha = a; txt(L.shared + ' · ' + fmt(s.Q, 0) + ' keV', bx, 199, { size: 9.5, color: C.muted });
      g.fillStyle = ecol; g.fillRect(bx, 205, bw * fe, 9); g.fillStyle = C.nu; g.fillRect(bx + bw * fe, 205, bw * (1 - fe), 9);
      txt((m ? 'e⁻ ' : 'e⁺ ') + fmt(s.E, 0) + ' keV', bx, 227, { size: 10, color: ecol, w: 600 });
      txt((m ? 'ν̄ ' : 'ν ') + fmt(s.Q - s.E, 0) + ' keV', bx + bw, 227, { size: 10, color: C.nu, w: 600, align: 'right' });
      g.globalAlpha = 1;
    }
    txt(m ? 'n → p + e⁻ + ν̄' : 'p → n + e⁺ + ν', 102, 258, { size: 13, w: 600, align: 'center' });
    eqn(m ? [[14, 6, 'C'], '→', [14, 7, 'N'], '+', 'e⁻', '+', 'ν̄'] : [[18, 9, 'F'], '→', [18, 8, 'O'], '+', 'e⁺', '+', 'ν'], 102, 284, 13);
    // spectrum
    const x0 = 224, x1 = 386, yb = 262, hmax = Math.max.apply(null, s.h) || 1, bw2 = (x1 - x0) / 16;
    txt(L.many, (x0 + x1) / 2, 166, { size: 9.5, color: C.muted, align: 'center' });
    for (let i = 0; i < 16; i++) { const hh = s.h[i] / hmax * 84; g.fillStyle = ecol; g.globalAlpha = (u > te && i === s.bin) ? 1 : 0.55; g.fillRect(x0 + i * bw2 + 0.6, yb - hh, bw2 - 1.2, hh); }
    g.globalAlpha = 1; line(x0, yb, x1, yb, C.muted, 1);
    txt('0', x0, 274, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); txt(fmt(s.Q, 0), x1, 274, { size: 8.5, fam: 'm', color: C.muted, align: 'center' });
    txt(m ? L.eE : L.eP, (x0 + x1) / 2, 288, { size: 9, color: C.muted, align: 'center' });
  }
};

A.gamma = {
  init(s) { s.n = mkNuc(55, 82, 31); },
  draw(s, t) {
    const T = 9.5, u = t % T, ph = u < 2 ? 0 : u < 2.8 ? 1 : u < 5.6 ? 2 : u < 6.2 ? 3 : 4;
    const lv = (x1, x2, y, on) => { if (on) { g.globalAlpha = 0.25; line(x1, y, x2, y, C.accent, 7); g.globalAlpha = 1; } line(x1, y, x2, y, on ? C.accent : C.ink, 2); };
    lv(28, 150, 62, ph === 0); lv(200, 345, 140, ph === 2); lv(200, 345, 250, ph === 4);
    nucLabel(30, 52, 137, 55, 'Cs', 14, C.ink); txt(fmt(30.05, 2) + ' ' + L.years, 150, 52, { size: 9.5, color: C.muted, align: 'right' });
    nucLabel(202, 130, '137m', 56, 'Ba', 14, C.ink); txt(fmt(2.55, 2) + ' min', 345, 130, { size: 9.5, color: C.muted, align: 'right' });
    txt('662 keV', 350, 143, { size: 9, fam: 'm', color: C.muted });
    nucLabel(202, 240, 137, 56, 'Ba', 14, C.ink); txt(L.stable, 345, 240, { size: 9.5, color: C.good, align: 'right' }); txt('0 keV', 350, 253, { size: 9, fam: 'm', color: C.muted });
    arrow(140, 62, 214, 138, C.beta, 1.8, 6); txt('β⁻ (94 %)', 186, 92, { size: 10.5, color: C.beta, w: 600 });
    wavy(272, 142, 272, 240, 3, 9, 0, C.gamma, 1.6); arrow(272, 238, 272, 249, C.gamma, 1.6, 6); txt('γ', 282, 199, { size: 12, color: C.gamma, w: 600 });
    if (ph === 1) { const f = (u - 2) / 0.8; circle(140 + 74 * f, 62 + 76 * f, 4, C.beta); }
    if (ph === 3) { const f = (u - 5.6) / 0.6; circle(272, 142 + 106 * f, 4, C.gamma); }
    // the nucleus itself
    const cx = 92, cy = 178, r = 2.9, R = r * 1.03 * Math.sqrt(137), exc = ph === 2 || ph === 3, d = exc ? 0.07 * Math.sin(t * 11) : 0;
    g.save(); g.translate(cx, cy); g.scale(1 + d, 1 - d); drawNuc(s.n, 0, 0, r, t, exc ? 0.9 : 0.35); g.restore();
    if (exc) circle(cx, cy, R + 5 + 2 * Math.sin(t * 5), null, C.gamma, 1);
    const lab = ph < 2 ? [137, 55, 'Cs'] : ph < 4 ? ['137m', 56, 'Ba'] : [137, 56, 'Ba'];
    nucLabel(cx, cy + R + 24, lab[0], lab[1], lab[2], 15, C.ink, 'center');
    txt(ph < 2 ? L.radio : ph < 4 ? L.excited : L.ground, cx, cy + R + 40, { size: 9.5, color: ph < 2 ? C.beta : ph < 4 ? C.gamma : C.good, align: 'center' });
    const ux = 0.75, uy = 0.66, sx = cx + ux * R, sy = cy + uy * R;
    if (u > 2.2 && u < 4) { const v = (u - 2.2) * 120; circle(sx + ux * v, sy + uy * v, 3.2, C.beta); txt('e⁻', sx + ux * v + 5, sy + uy * v - 4, { size: 10.5, color: C.beta, w: 600 }); const nx = cx - R - v * 1.2; if (nx > -5) { circle(nx, cy + 12, 2.2, C.nu); txt('ν̄', nx - 2, cy + 5, { size: 10.5, color: C.nu, w: 600 }); } }
    if (u > 5.8 && (u - 5.8) * 100 < 104) { const v = (u - 5.8) * 100, hx = sx + ux * (v + 22), hy = sy + uy * (v + 22); wavy(hx - ux * 24, hy - uy * 24, hx, hy, 3.4, 7, -u * 30, C.gamma, 1.8); txt('γ 662 keV', hx + 4, hy - 10, { size: 10, color: C.gamma, w: 600 }); }
  }
};

A.law = {
  init(s) { s.T = 4; this.reset(s); },
  reset(s) { s.al = new Uint8Array(400).fill(1); s.fl = new Float32Array(400); s.n = 400; s.tl = 0; s.hist = [[0, 400]]; s.hold = 0; },
  draw(s, t, dt) {
    if (dt > 0) {
      if (s.tl < 5 * s.T) { s.tl = Math.min(5 * s.T, s.tl + dt); const p = 1 - Math.pow(0.5, dt / s.T); for (let i = 0; i < 400; i++) if (s.al[i] && Math.random() < p) { s.al[i] = 0; s.fl[i] = 1; s.n--; } s.hist.push([s.tl / s.T, s.n]); }
      else { s.hold += dt; if (s.hold > 3) this.reset(s); }
      for (let i = 0; i < 400; i++) if (s.fl[i] > 0) s.fl[i] -= dt * 2.2;
    }
    const gx = 16, gy = 40, c = 8.7;
    for (let i = 0; i < 400; i++) {
      const x = gx + (i % 20) * c + c / 2, y = gy + Math.floor(i / 20) * c + c / 2;
      circle(x, y, 3.2, s.al[i] ? C.accent : C.line);
      if (s.fl[i] > 0) circle(x, y, 3.2 + (1 - s.fl[i]) * 7, null, C.alpha, 1.6 * s.fl[i]);
    }
    txt('N = ' + s.n, 16, 26, { size: 15, fam: 'm', w: 500 }); txt('/ 400', 16 + tw('N = ' + s.n, 15, 'm', 500) + 6, 26, { size: 11, fam: 'm', color: C.muted });
    txt('t = ' + fmt(s.tl / s.T, 1) + ' T½', 388, 26, { size: 15, fam: 'm', w: 500, align: 'right' });
    circle(21, 229, 3.2, C.accent); txt(L.parent, 29, 232.5, { size: 9.5 }); circle(21, 243, 3.2, C.line); txt(L.daughter, 29, 246.5, { size: 9.5 });
    const x0 = 230, x1 = 388, y0 = 212, y1 = 46, X = h => x0 + h / 5 * (x1 - x0), Y = n => y0 - n / 400 * (y0 - y1);
    line(x0, y0, x1, y0, C.muted, 1); line(x0, y0, x0, y1, C.muted, 1);
    for (let k = 1; k <= 5; k++) { line(X(k), y0, X(k), y1, C.line, 0.7); txt(String(k), X(k), y0 + 11, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); }
    [['N₀', 400], ['N₀/2', 200], ['N₀/4', 100], ['N₀/8', 50]].forEach(q => { line(x0, Y(q[1]), x1, Y(q[1]), C.line, 0.7, [2, 3]); txt(q[0], x0 - 4, Y(q[1]) + 3, { size: 8.5, color: C.muted, align: 'right' }); });
    txt('t / T½', x1, y0 + 24, { size: 9, color: C.muted, align: 'right' });
    g.beginPath(); for (let i = 0; i <= 100; i++) { const h = i / 20; i ? g.lineTo(X(h), Y(400 * Math.pow(0.5, h))) : g.moveTo(X(h), Y(400)); } g.strokeStyle = C.muted; g.lineWidth = 1; g.setLineDash([4, 3]); g.stroke(); g.setLineDash([]);
    g.beginPath(); s.hist.forEach((q, i) => i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1]))); g.strokeStyle = C.accent; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke();
    const lastP = s.hist[s.hist.length - 1]; circle(X(lastP[0]), Y(lastP[1]), 3, C.accent);
    for (let k = 1; k <= 5; k++) {
      const bx = 22 + (k - 1) * 73, on = s.tl >= k * s.T - 1e-6;
      rrect(bx, 262, 64, 22, 5); g.fillStyle = on ? C.accent : 'transparent'; if (on) g.fill(); g.strokeStyle = on ? C.accent : C.line; g.lineWidth = 1; g.stroke();
      txt(k + ' T½ → 1/' + Math.pow(2, k), bx + 32, 277, { size: 9, fam: 'm', align: 'center', color: on ? C.stage : C.muted });
    }
  }
};

A.quantum = {
  DT: 1.2e-4, TMAX: 14,
  init(s) { s.mode = s.mode || 0; s.curves = [null, null]; this.reset(s); },
  reset(s) {
    const dx = 0.025, n = 400, b = s.mode ? 0.4 : 0.25; s.dx = dx; s.n = n; s.b = b; s.V0 = 20;
    s.V = new Float64Array(n); s.R = new Float64Array(n); s.I = new Float64Array(n); s.m = new Float64Array(n);
    for (let i = 0; i < n; i++) { const x = i * dx; s.V[i] = (x >= 1 && x < 1 + b - 1e-9) ? s.V0 : 0; s.R[i] = x < 1 ? Math.SQRT2 * Math.sin(Math.PI * x) : 0; s.m[i] = x > 7 ? 1 - 0.004 * Math.pow((x - 7) / 3, 2) : 1; }
    s.na = Math.round((1 + b) / dx); s.ts = 0; s.P = 1; s.curve = [[0, 1]]; s.hold = 0; s.curves[s.mode] = s.curve;
    this.kick(s, this.DT / 2, true);
  },
  kick(s, h, onlyI) {
    const R = s.R, I = s.I, V = s.V, n = s.n, c = 0.5 / (s.dx * s.dx);
    if (!onlyI) for (let i = 1; i < n - 1; i++) R[i] += h * (-c * (I[i + 1] - 2 * I[i] + I[i - 1]) + V[i] * I[i]);
    const hi = onlyI ? h : this.DT; for (let i = 1; i < n - 1; i++) I[i] -= hi * (-c * (R[i + 1] - 2 * R[i] + R[i - 1]) + V[i] * R[i]);
  },
  draw(s, t, dt) {
    if (dt > 0) {
      if (s.ts < this.TMAX) {
        const k = Math.round(dt * 1.3 / this.DT), R = s.R, I = s.I, m = s.m, n = s.n;
        for (let j = 0; j < k; j++) { this.kick(s, this.DT, false); for (let i = 280; i < n; i++) { R[i] *= m[i]; I[i] *= m[i]; } }
        s.ts += k * this.DT; let p = 0; for (let i = 0; i < s.na; i++) p += R[i] * R[i] + I[i] * I[i]; s.P = p * s.dx; s.curve.push([s.ts, s.P]);
      } else { s.hold += dt; if (s.hold > 2) this.reset(s); }
    }
    const X = x => 28 + x * 64, y0 = 236, yV = y0 - 96, xb1 = X(1), xb2 = X(1 + s.b), dx = s.dx, R = s.R, I = s.I;
    // probability bar
    txt(L.pin, 28, 17, { size: 10, color: C.muted }); txt(fmt(s.P * 100, 0) + ' %', 386, 18, { size: 13, fam: 'm', w: 500, align: 'right' });
    g.fillStyle = C.line; g.fillRect(28, 23, 358, 7); g.fillStyle = C.accent; g.fillRect(28, 23, 358 * clamp(s.P, 0, 1), 7);
    // barrier, well, energy
    g.fillStyle = C.line; g.globalAlpha = 0.7; g.fillRect(xb1, yV, xb2 - xb1, 96); g.globalAlpha = 1;
    for (let y = 70; y < y0; y += 9) line(28, y, 21, y + 7, C.muted, 1);
    // |psi|^2
    const dens = i => R[i] * R[i] + I[i] * I[i], iB = s.na, iE = Math.floor(5.6 / dx);
    const area = (i1, i2, sc, col) => {
      g.beginPath(); g.moveTo(X(i1 * dx), y0); for (let i = i1; i <= i2; i++) g.lineTo(X(i * dx), y0 - Math.min(92, dens(i) * sc)); g.lineTo(X(i2 * dx), y0); g.closePath();
      g.fillStyle = col; g.globalAlpha = 0.3; g.fill(); g.globalAlpha = 1;
      g.beginPath(); for (let i = i1; i <= i2; i++) { const yy = y0 - Math.min(92, dens(i) * sc); i === i1 ? g.moveTo(X(i * dx), yy) : g.lineTo(X(i * dx), yy); } g.strokeStyle = col; g.lineWidth = 1.6; g.stroke();
    };
    area(0, iB, 40, C.accent); area(iB, iE, 400, C.alpha);
    g.beginPath(); g.moveTo(28, 62); g.lineTo(28, y0); g.lineTo(xb1, y0); g.lineTo(xb1, yV); g.lineTo(xb2, yV); g.lineTo(xb2, y0); g.lineTo(388, y0); g.strokeStyle = C.ink; g.lineWidth = 1.8; g.lineJoin = 'miter'; g.stroke();
    const yE = y0 - 4.93 / 20 * 96; line(28, yE, 388, yE, C.muted, 0.8, [3, 3]); txt('E', 384, yE - 4, { size: 10, color: C.muted, align: 'right', w: 600 });
    txt('V', xb2 + 4, yV + 9, { size: 10, color: C.muted, w: 600 });
    txt(L.barrier, (xb1 + xb2) / 2, yV - 6, { size: 10, align: 'center', w: 600 });
    txt(L.well, X(0.5), y0 + 14, { size: 10, align: 'center', color: C.accent, w: 600 });
    txt(L.outside + ' (|ψ|² ' + L.zoom + ')', X(3.4), y0 + 14, { size: 10, align: 'center', color: C.alpha, w: 600 });
    txt('|ψ|²', X(0.5), y0 - 92, { size: 10, align: 'center', color: C.accent });
    // P(t) curves
    const px0 = 262, px1 = 384, py0 = 118, py1 = 52, PX = q => px0 + q / this.TMAX * (px1 - px0), PY = p => py0 - p * (py0 - py1);
    line(px0, py0, px1, py0, C.muted, 1); line(px0, py0, px0, py1 - 4, C.muted, 1);
    txt('P', px0 - 5, py1 + 2, { size: 9, color: C.muted, align: 'right' }); txt(L.time, px1, py0 + 10, { size: 9, color: C.muted, align: 'right' });
    line(px0, PY(0.5), px1, PY(0.5), C.line, 0.7, [2, 3]); txt('½', px0 - 5, PY(0.5) + 3, { size: 9, color: C.muted, align: 'right' });
    [0, 1].forEach(mo => {
      const cu = s.curves[mo]; if (!cu || cu.length < 2) return; const col = mo ? C.gamma : C.alpha;
      g.beginPath(); cu.forEach((q, i) => i ? g.lineTo(PX(q[0]), PY(q[1])) : g.moveTo(PX(q[0]), PY(q[1]))); g.strokeStyle = col; g.lineWidth = mo === s.mode ? 2 : 1.2; g.globalAlpha = mo === s.mode ? 1 : 0.6; g.stroke(); g.globalAlpha = 1;
      const e = cu[cu.length - 1]; txt(mo ? L.thick : L.thin, Math.min(PX(e[0]) + 3, px1 - 2), PY(e[1]) + (mo ? -5 : 11), { size: 9, color: col, w: 600, align: PX(e[0]) > px1 - 30 ? 'right' : 'left' });
    });
  }
};

A.chain = {
  init(s) {},
  draw(s, t) {
    const ch = D.chain, n = ch.length, stepT = 1.35, u = t % (n * stepT + 3.5), k = Math.min(n - 1, Math.floor(u / stepT)), f = ease((u - k * stepT) / 0.5);
    const X = N => 44 + (N - 124) * 15, Y = Z => 44 + (92 - Z) * 17, sym = ['Pb', 'Bi', 'Po', 'At', 'Rn', 'Fr', 'Ra', 'Ac', 'Th', 'Pa', 'U'];
    g.strokeStyle = C.line; g.lineWidth = 0.5; g.beginPath();
    for (let i = 0; i <= 23; i++) { g.moveTo(44 + i * 15, 44); g.lineTo(44 + i * 15, 231); } for (let j = 0; j <= 11; j++) { g.moveTo(44, 44 + j * 17); g.lineTo(389, 44 + j * 17); } g.stroke();
    for (let z = 82; z <= 92; z++) { txt(sym[z - 82], 6, Y(z) + 12, { size: 9, w: 600 }); txt(String(z), 40, Y(z) + 12, { size: 8, fam: 'm', color: C.muted, align: 'right' }); }
    for (let N = 124; N <= 146; N += 2) txt(String(N), X(N) + 7.5, 242, { size: 8, fam: 'm', color: C.muted, align: 'center' });
    txt('Z', 40, 38, { size: 9.5, color: C.muted, align: 'right' }); txt('N', 392, 254, { size: 9.5, color: C.muted, align: 'right' });
    const cen = i => [X(ch[i][1] - ch[i][2]) + 7.5, Y(ch[i][2]) + 8.5], colOf = m => m === 'a' ? C.alpha : m === 'b' ? C.beta : C.ink;
    let na = 0, nb = 0;
    for (let i = 0; i <= k; i++) {
      const c = cen(i), mo = ch[i][3], a = i === k ? f : 1; g.globalAlpha = a;
      g.fillStyle = colOf(mo); g.fillRect(c[0] - 7, c[1] - 8, 14, 16);
      txt(String(ch[i][1]), c[0], c[1] + 2.6, { size: 7, fam: 'm', w: 500, align: 'center', color: mo === 'a' ? '#1d1500' : mo === 'b' ? C['accent-ink'] : C.stage });
      g.globalAlpha = 1; if (i < k) { mo === 'a' ? na++ : nb++; }
    }
    for (let i = 0; i < k; i++) { const p = cen(i), q = cen(i + 1), a = i === k - 1 ? f : 1, dxx = q[0] - p[0], dyy = q[1] - p[1], l = Math.hypot(dxx, dyy), ux = dxx / l, uy = dyy / l; g.globalAlpha = a; arrow(p[0] + ux * 9, p[1] + uy * 9, q[0] - ux * 9, q[1] - uy * 9, C.ink, 1.1, 4); g.globalAlpha = 1; }
    const p0 = cen(Math.max(0, k - 1)), p1 = cen(k), tx = p0[0] + (p1[0] - p0[0]) * f, ty = p0[1] + (p1[1] - p0[1]) * f;
    g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(tx - 9, ty - 10, 18, 20);
    // info on the current nuclide
    g.fillStyle = C.stage; g.fillRect(45, 45, 206, 66); g.fillRect(250, 164, 138, 62);
    const cu = ch[k], w = nucLabel(54, 86, cu[4] || cu[1], cu[2], cu[0], 24, C.ink);
    txt('T½', 64 + w, 70, { size: 9, color: C.muted }); txt(L.hl[k], 64 + w, 84, { size: 10.5, w: 600 });
    txt(cu[3] === 'a' ? '→ α' : cu[3] === 'b' ? '→ β⁻' : '', 64 + w, 99, { size: 11, w: 600, color: colOf(cu[3]) });
    g.fillStyle = C.alpha; g.fillRect(258, 170, 9, 9); txt('α' + colon() + 'Z − 2, N − 2', 272, 178, { size: 9.5 });
    g.fillStyle = C.beta; g.fillRect(258, 186, 9, 9); txt('β⁻' + colon() + 'Z + 1, N − 1', 272, 194, { size: 9.5 });
    txt(na + ' α + ' + nb + ' β⁻', 258, 216, { size: 13, fam: 'm', w: 500, color: k === n - 1 ? C.ink : C.muted });
  }
};

A.matter = {
  init(s) { s.p = []; s.ta = 0; s.tb = 0.2; s.tg = 0.1; s.ge = 0; s.gp = 0; },
  draw(s, t, dt) {
    const ya = 86, yb = 150, yg = 214;
    if (dt > 0) {
      s.ta -= dt; s.tb -= dt; s.tg -= dt;
      if (s.ta <= 0) { s.ta = 0.55 + Math.random() * 0.3; s.p.push({ k: 'a', x: 36, y: ya + (Math.random() - 0.5) * 16, stop: 116, f: 1 }); }
      if (s.tb <= 0) { s.tb = 0.4 + Math.random() * 0.3; s.p.push({ k: 'b', x: 36, y: yb + (Math.random() - 0.5) * 16, stop: 206 + Math.random() * 9, f: 1 }); }
      if (s.tg <= 0) { s.tg = 0.32 + Math.random() * 0.25; s.p.push({ k: 'g', x: 36, y: yg + (Math.random() - 0.5) * 18, stop: Math.random() < 0.713 ? 302 + Math.random() * 26 : 1e9, f: 1, c: false }); }
      for (const q of s.p) {
        if (q.x < q.stop) { q.x += dt * (q.k === 'a' ? 80 : q.k === 'b' ? 150 : 210); if (q.k === 'b') q.y = clamp(q.y + (Math.random() - 0.5) * 60 * dt, yb - 14, yb + 14); }
        else q.f -= dt * 4;
        if (q.k === 'g' && !q.c && (q.x >= q.stop || q.x > 332)) { q.c = true; s.ge++; if (q.stop > 1e8) s.gp++; }
      }
      s.p = s.p.filter(q => q.f > 0 && q.x < 420);
    }
    rrect(10, 58, 24, 184, 5); g.fillStyle = C.line; g.fill(); g.strokeStyle = C.muted; g.lineWidth = 1; g.stroke();
    txt(L.source, 22, 256, { size: 9, color: C.muted, align: 'center' });
    txt('α', 22, ya + 4, { size: 13, w: 600, color: C.alpha, align: 'center' }); txt('β⁻', 22, yb + 4, { size: 12, w: 600, color: C.beta, align: 'center' }); txt('γ', 22, yg + 4, { size: 13, w: 600, color: C.gamma, align: 'center' });
    g.fillStyle = C.muted; g.fillRect(119, 50, 2.5, 200); g.fillStyle = C.neutron; g.fillRect(204, 50, 13, 200); g.fillStyle = C.ink; g.globalAlpha = 0.8; g.fillRect(300, 50, 30, 200); g.globalAlpha = 1;
    txt(L.paper, 120, 42, { size: 9.5, align: 'center' }); txt(L.alu, 210, 42, { size: 9.5, align: 'center' }); txt(L.lead, 310, 42, { size: 9.5, align: 'center' });
    for (const q of s.p) {
      g.globalAlpha = Math.max(0, q.f);
      if (q.k === 'a') { g.globalAlpha *= 0.35; line(Math.max(36, q.x - 16), q.y, q.x, q.y, C.alpha, 3.4); g.globalAlpha = Math.max(0, q.f); circle(q.x, q.y, 4, C.alpha); if (q.f < 1) circle(q.x, q.y, 4 + (1 - q.f) * 8, null, C.alpha, 1); }
      else if (q.k === 'b') { g.globalAlpha *= 0.4; line(Math.max(36, q.x - 12), q.y, q.x, q.y, C.beta, 1); g.globalAlpha = Math.max(0, q.f); circle(q.x, q.y, 2.4, C.beta); }
      else wavy(Math.max(36, q.x - 18), q.y, q.x, q.y, 3.2, 8, -q.x * 0.7, C.gamma, 1.6);
    }
    g.globalAlpha = 1;
    txt(L.pass, 368, 42, { size: 9, color: C.muted, align: 'center' });
    txt('0 %', 368, ya + 4, { size: 12, fam: 'm', w: 500, align: 'center', color: C.alpha }); txt('0 %', 368, yb + 4, { size: 12, fam: 'm', w: 500, align: 'center', color: C.beta });
    txt(s.ge >= 8 ? fmt(s.gp / s.ge * 100, 0) + ' %' : '…', 368, yg + 4, { size: 12, fam: 'm', w: 500, align: 'center', color: C.gamma });
    txt('γ' + colon() + s.gp + ' / ' + s.ge, 368, yg + 18, { size: 8.5, fam: 'm', align: 'center', color: C.muted });
  }
};

A.detect = {
  init(s) { s.p = []; s.pl = []; s.fl = []; s.N = 0; s.tc = 0; s.next = 0.3; },
  draw(s, t, dt) {
    const sx = 46, sy = 100;
    if (dt > 0) {
      s.tc += dt; s.next -= dt;
      while (s.next <= 0) { s.next += -Math.log(1 - Math.random()) / 6; const a = (Math.random() - 0.5) * 1.24, hit = Math.abs(104 * Math.tan(a)) < 24; const dIn = 104 / Math.cos(a), dWall = Math.abs(a) > 1e-4 ? 25 / Math.abs(Math.sin(a)) : 1e9, dMax = Math.min(276 / Math.cos(a), dWall); s.p.push({ a: a, d: 8, hit: hit, stop: hit ? dIn + 2 + Math.random() * Math.min(130, Math.max(0, dMax - dIn - 2)) : 1e9, f: 1 }); }
      for (const q of s.p) {
        q.d += dt * 170; const y = sy + Math.sin(q.a) * q.d;
        if (q.hit && q.d >= q.stop) { q.f = 0; s.N++; s.pl.push(s.tc); s.fl.push({ x: sx + Math.cos(q.a) * q.d, y: y, t: 0 }); }
        else if (!q.hit && (y < 34 || y > 148 || q.d > 98)) q.f -= dt * 5;
      }
      s.p = s.p.filter(q => q.f > 0); s.pl = s.pl.filter(p => s.tc - p < 9);
      for (const q of s.fl) q.t += dt; s.fl = s.fl.filter(q => q.t < 0.22);
    }
    circle(sx, sy, 7, C.ink); txt(L.source, sx, sy + 20, { size: 9, color: C.muted, align: 'center' });
    rrect(150, 72, 180, 56, 9); g.fillStyle = C.surface; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.stroke();
    line(150, 78, 150, 122, C.accent, 3); line(162, 100, 352, 100, C.ink, 1.1);
    txt(L.tube, 240, 64, { size: 9.5, color: C.muted, align: 'center' });
    rrect(352, 84, 42, 32, 5); g.fillStyle = C.ink; g.fill(); txt(String(s.N), 373, 105, { size: 13, fam: 'm', w: 500, color: C.stage, align: 'center' });
    txt(L.counter, 373, 78, { size: 9, color: C.muted, align: 'center' });
    for (const q of s.p) { const x = sx + Math.cos(q.a) * q.d, y = sy + Math.sin(q.a) * q.d; g.globalAlpha = q.f * (q.hit ? 1 : 0.6); circle(x, y, 2.6, q.hit ? C.beta : C.muted); }
    g.globalAlpha = 1;
    for (const q of s.fl) { const a = 1 - q.t / 0.22; g.globalAlpha = a; for (let i = -2; i <= 2; i++) line(q.x + i * 3, q.y, q.x + i * 6, 100, C.alpha, 1.2); circle(q.x, 100, 3 + q.t * 40, null, C.alpha, 1.5); g.globalAlpha = 1; }
    // pulse trace
    rrect(20, 156, 360, 56, 6); g.strokeStyle = C.line; g.lineWidth = 1; g.stroke();
    g.beginPath(); g.moveTo(24, 202); const xs = s.pl.map(p => 376 - (s.tc - p) / 8 * 352).filter(x => x > 24).sort((a, b) => a - b);
    for (const x of xs) { g.lineTo(x, 202); g.lineTo(x, 168); g.quadraticCurveTo(x + 2, 200, Math.min(376, x + 9), 202); }
    g.lineTo(376, 202); g.strokeStyle = C.accent; g.lineWidth = 1.4; g.lineJoin = 'round'; g.stroke();
    const N = s.N, T = s.tc;
    txt('N = ' + N + ' ' + L.counts + ' · t = ' + fmt(T, 0) + ' s', 20, 236, { size: 12, fam: 'm' });
    if (N > 0) {
      txt(L.rate + ' = ' + fmt(N / T, 2) + ' ± ' + fmt(Math.sqrt(N) / T, 2) + ' s⁻¹', 20, 258, { size: 13.5, w: 600 });
      txt(L.rel + colon() + '1/√N = ' + fmt(100 / Math.sqrt(N), N > 400 ? 1 : 0) + ' %', 20, 279, { size: 11, color: C.muted });
    }
  }
};

A.around = {
  init(s) { const r = rng(77); s.rank = []; for (let i = 0; i < 200; i++) s.rank.push(i); for (let i = 199; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const v = s.rank[i]; s.rank[i] = s.rank[j]; s.rank[j] = v; } s.auto = true; s.age = 0; s.tl = 0; },
  draw(s, t, dt) {
    if (s.auto) { s.tl += dt; s.age = Math.round(25000 * (1 - Math.cos(s.tl * 0.22)) / 100) * 100; const el = $('age'); if (el && dt > 0) el.value = s.age; }
    const f = Math.pow(0.5, s.age / 5700), left = Math.round(200 * f);
    txt(L.ageL + colon() + fmt(s.age) + ' ' + L.years, 20, 24, { size: 13, w: 600 });
    txt(L.remain + colon() + fmt(f * 100, f < 0.1 ? 1 : 0) + ' %', 380, 24, { size: 13, w: 600, color: C.beta, align: 'right' });
    for (let i = 0; i < 200; i++) circle(27.2 + (i % 25) * 14.4, 44 + Math.floor(i / 25) * 12.6, 4.2, s.rank[i] < left ? C.beta : C.line);
    const x0 = 48, x1 = 380, y0 = 258, y1 = 162, X = a => x0 + a / 50000 * (x1 - x0), Y = v => y0 - v * (y0 - y1);
    line(x0, y0, x1, y0, C.muted, 1); line(x0, y0, x0, y1 - 4, C.muted, 1);
    [[1, '100 %'], [0.5, '50 %'], [0.25, '25 %']].forEach(q => { line(x0, Y(q[0]), x1, Y(q[0]), C.line, 0.7, [2, 3]); txt(q[1], x0 - 4, Y(q[0]) + 3, { size: 8.5, fam: 'm', color: C.muted, align: 'right' }); });
    for (let k = 1; k <= 8; k++) { line(X(k * 5700), y0, X(k * 5700), y0 + 3, C.muted, 1); txt(String(k), X(k * 5700), y0 + 12, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); }
    txt(L.halfLives + ' (T½ = ' + fmt(5700) + ' ' + L.years + ')', x1, y0 + 27, { size: 9.5, color: C.muted, align: 'right' });
    txt(L.limit + ' ≈ ' + fmt(50000) + ' ' + L.years, x1, y1 + 6, { size: 9.5, color: C.muted, align: 'right' });
    g.beginPath(); for (let i = 0; i <= 100; i++) { const a = i * 500; i ? g.lineTo(X(a), Y(Math.pow(0.5, a / 5700))) : g.moveTo(X(0), Y(1)); } g.strokeStyle = C.beta; g.lineWidth = 2; g.stroke();
    line(X(s.age), y0, X(s.age), Y(f), C.ink, 0.8, [3, 2]); line(x0, Y(f), X(s.age), Y(f), C.ink, 0.8, [3, 2]); circle(X(s.age), Y(f), 4.5, C.beta, C.stage, 1.5);
  }
};

/* ---------- second batch of animations ---------- */

A.binding = {
  init(s) {},
  draw(s, t) {
    const dat = D.binding, X = a => 46 + a / 245 * 340, Y = b => 246 - b / 9 * 198;
    for (let b = 2; b <= 8; b += 2) { line(46, Y(b), 388, Y(b), C.line, 0.7, [2, 3]); txt(String(b), 42, Y(b) + 3, { size: 8.5, fam: 'm', color: C.muted, align: 'right' }); }
    line(46, 246, 388, 246, C.muted, 1); line(46, 246, 46, 40, C.muted, 1);
    for (let a = 50; a <= 200; a += 50) { line(X(a), 246, X(a), 249, C.muted, 1); txt(String(a), X(a), 259, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); }
    txt(L.axB, 6, 22, { size: 10, color: C.muted }); txt(L.axA, 388, 288, { size: 10, color: C.muted, align: 'right' });
    const n = Math.min(dat.length, Math.floor(t * 9) + 1), all = n === dat.length;
    g.beginPath(); for (let i = 0; i < n; i++) i ? g.lineTo(X(dat[i][0]), Y(dat[i][1])) : g.moveTo(X(dat[i][0]), Y(dat[i][1])); g.strokeStyle = C.accent; g.lineWidth = 1.6; g.lineJoin = 'round'; g.stroke();
    for (let i = 0; i < n; i++) circle(X(dat[i][0]), Y(dat[i][1]), 2.4, C.accent, C.stage, 0.6);
    if (all) {
      const t2 = Math.max(0, t - dat.length / 9), a = ease(t2 / 0.8), lab = dat.filter(q => q[2]), q = lab[Math.floor(t2 / 2.3) % lab.length], x = X(q[0]), y = Y(q[1]), right = x > 300;
      g.globalAlpha = a;
      arrow(X(22), Y(3.2), X(40), Y(6.6), C.alpha, 2, 6); txt(L.fus, X(44), Y(3.2) + 3, { size: 11, w: 600, color: C.alpha });
      arrow(X(232), Y(6.2), X(160), Y(7.2), C.betap, 2, 6); txt(L.fis, X(196), Y(5.6), { size: 11, w: 600, color: C.betap, align: 'center' });
      txt(L.most, X(59), Y(8.8) - 9, { size: 9.5, w: 600, align: 'center' });
      g.globalAlpha = 1;
      circle(x, y, 5.5 + Math.sin(t * 6), null, C.ink, 1.6);
      txt(q[2] + '  ' + fmt(q[1], 2) + ' MeV', right ? x - 8 : x + 9, y + 17, { size: 11, w: 600, align: right ? 'right' : 'left' });
    }
  }
};

A.capture = {
  init(s) { s.p = mkNuc(26, 29, 41); s.d = mkNuc(25, 30, 42); },
  draw(s, t) {
    const T = 11, u = t % T, cx = 132, cy = 146, rK = 40, rL = 76, wK = 1.9, wL = 0.75, after = u >= 3, aK = t * wK, aL = t * wL;
    const el = (r, a, col) => circle(cx + r * Math.cos(a), cy + r * Math.sin(a), 3.1, col || C.beta, C.stage, 0.6);
    circle(cx, cy, rK, null, C.line, 1); circle(cx, cy, rL, null, C.line, 1);
    txt('K', cx + rK * 0.71 + 4, cy - rK * 0.71 - 3, { size: 9, color: C.muted }); txt('L', cx + rL * 0.71 + 4, cy - rL * 0.71 - 3, { size: 9, color: C.muted });
    drawNuc(after ? s.d : s.p, cx, cy, 2.5, t, 0.3);
    if (u >= 3 && u < 3.45) circle(cx, cy, 20 + (u - 3) * 70, null, C.nu, 2.2 * (1 - (u - 3) / 0.45));
    el(rK, aK + Math.PI);
    if (u < 2) el(rK, aK);
    else if (u < 3) { const f = u - 2; g.globalAlpha = 0.5; circle(cx, cy, rK * (1 - ease(f)), null, C.beta, 0.8); g.globalAlpha = 1; el(rK * (1 - ease(f)), aK + f * 3); }
    else if (u < 5) { g.setLineDash([2, 2]); circle(cx + rK * Math.cos(aK), cy + rK * Math.sin(aK), 3.4, null, C.muted, 1); g.setLineDash([]); }
    const a5 = (t - (u - 5)) * wL;
    for (let i = 1; i < 8; i++) el(rL, aL + i * Math.PI / 4);
    if (u < 5) el(rL, aL);
    else { const f = ease((u - 5) / 0.8), aa = a5 + (u - 5) * wK; el(rL - (rL - rK) * f, aa); }
    if (u >= 3 && u < 5.4) { const v = (u - 3) * 120, nx = cx - 0.75 * (20 + v), ny = cy - 0.66 * (20 + v); line(cx - 15, cy - 13, nx, ny, C.nu, 1, [2, 3]); circle(nx, ny, 2.3, C.nu); txt('ν', nx + 5, ny - 3, { size: 12, w: 600, color: C.nu }); }
    if (u >= 5.8 && u < 7.4) {
      const ax = a5 + 0.8 * wK, ux = Math.cos(ax), uy = Math.sin(ax), v = (u - 5.8) * 75, hx = cx + ux * (rK + 24 + v), hy = cy + uy * (rK + 24 + v), al = 1 - (u - 5.8) / 1.6;
      g.globalAlpha = al; wavy(hx - ux * 22, hy - uy * 22, hx, hy, 3, 6, -u * 30, C.gamma, 1.7); g.globalAlpha = 1;
    }
    nucLabel(14, 36, 55, after ? 25 : 26, after ? 'Mn' : 'Fe', 21, C.ink);
    const step = u < 2 ? 0 : u < 3 ? 1 : u < 5 ? 2 : u < 8 ? 3 : 4;
    [[L.s1, C.beta], [L.s2, C.nu], [L.s3, C.gamma]].forEach((q, i) => {
      const on = step === i + 1, y = 100 + i * 24; circle(250, y - 3.5, 3.5, on ? q[1] : C.line);
      txt(q[0], 259, y, { size: 9.5, w: on ? 600 : 400, color: on ? C.ink : C.muted });
    });
    if (step === 3) txt('X ' + fmt(5.9, 1) + ' keV', 259, 166, { size: 10, w: 600, color: C.gamma });
    eqn([[55, 26, 'Fe'], '+', 'e⁻', '→', [55, 25, 'Mn'], '+', 'ν'], 200, 284, 14, 3, after ? 1 : 0.3);
  }
};

A.equil = {
  init(s) { s.mode = s.mode || 0; this.reset(s); },
  reset(s) {
    s.st = new Uint8Array(1000); s.c = [1000, 0, 0]; s.tl = 0; s.hold = 0;
    if (s.mode === 0) { s.TB = 2.2; s.TA = 88; s.W = 17.6; s.unit = 2.2; } else { s.TA = 3; s.TB = 12; s.W = 15; s.unit = 3; }
  },
  draw(s, t, dt) {
    const lA = Math.LN2 / s.TA, lB = Math.LN2 / s.TB, st2 = s.st, c = s.c;
    if (dt > 0) {
      if (s.tl < s.W) {
        const d = Math.min(dt, s.W - s.tl), pA = 1 - Math.exp(-lA * d), pB = 1 - Math.exp(-lB * d); s.tl += d;
        for (let i = 0; i < 1000; i++) { if (st2[i] === 0) { if (Math.random() < pA) { st2[i] = 1; c[0]--; c[1]++; } } else if (st2[i] === 1 && Math.random() < pB) { st2[i] = 2; c[1]--; c[2]++; } }
      } else { s.hold += dt; if (s.hold > 3) this.reset(s); }
    }
    const cols = [C.accent, C.alpha, C.line];
    for (let k = 2; k >= 0; k--) { g.fillStyle = cols[k]; g.beginPath(); for (let i = 0; i < 1000; i++) if (st2[i] === k) { const x = 18.4 + (i % 40) * 4.75, y = 46.4 + Math.floor(i / 40) * 4.75; g.moveTo(x + 1.9, y); g.arc(x, y, k === 1 ? 2.2 : 1.9, 0, TAU); } g.fill(); }
    [[L.par, 0], [L.dau, 1], [L.stb, 2]].forEach((q, i) => { circle(21, 180.5 + i * 15, 3.4, cols[q[1]]); txt(q[0] + colon() + fmt(c[q[1]]), 29, 184 + i * 15, { size: 10.5 }); });
    const aA = x => Math.exp(-lA * x), aB = x => lB / (lB - lA) * (Math.exp(-lA * x) - Math.exp(-lB * x));
    const x0 = 240, x1 = 388, y0 = 200, y1 = 56, X = x => x0 + x / s.W * (x1 - x0), Y = v => y0 - v / 1.15 * (y0 - y1);
    line(x0, y0, x1, y0, C.muted, 1); line(x0, y0, x0, y1, C.muted, 1);
    [[1, 'A₀'], [0.5, 'A₀/2']].forEach(q => { line(x0, Y(q[0]), x1, Y(q[0]), C.line, 0.7, [2, 3]); txt(q[1], x0 - 4, Y(q[0]) + 3, { size: 8.5, color: C.muted, align: 'right' }); });
    for (let k = 1; k * s.unit <= s.W + 1e-6; k++) { line(X(k * s.unit), y0, X(k * s.unit), y0 + 3, C.muted, 1); txt(String(k), X(k * s.unit), y0 + 12, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); }
    txt(s.mode ? L.tA : L.tB, x1, y0 + 26, { size: 9, color: C.muted, align: 'right' });
    [[aA, C.accent], [aB, C.alpha]].forEach(q => {
      g.beginPath(); for (let i = 0; i <= 80; i++) { const x = i / 80 * s.W; i ? g.lineTo(X(x), Y(q[0](x))) : g.moveTo(X(x), Y(q[0](x))); } g.strokeStyle = q[1]; g.lineWidth = 1; g.globalAlpha = 0.4; g.setLineDash([3, 3]); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
      g.beginPath(); for (let i = 0; i <= 80; i++) { const x = i / 80 * s.tl; i ? g.lineTo(X(x), Y(q[0](x))) : g.moveTo(X(x), Y(q[0](x))); } g.lineWidth = 2.2; g.stroke(); circle(X(s.tl), Y(q[0](s.tl)), 3, q[1]);
    });
    line(x0 + 2, 26, x0 + 16, 26, C.accent, 2.2); txt(L.eqA, x0 + 21, 29.5, { size: 9.5 }); line(x0 + 2, 40, x0 + 16, 40, C.alpha, 2.2); txt(L.eqB, x0 + 21, 43.5, { size: 9.5 });
    const ok = s.mode === 0 && s.tl > 6.5 * s.TB;
    txt(s.mode ? L.noEq : ok ? L.eqOK : L.eqGrow, 16, 254, { size: 12, w: 600, color: ok ? C.good : C.ink });
    txt(L.ratio + colon() + fmt(aB(s.tl) / aA(s.tl), 2), 16, 274, { size: 11, fam: 'm', color: C.muted });
  }
};

A.waves = {
  init(s) { s.mode = s.mode || 2; this.reset(s); },
  reset(s) { s.h = new Uint16Array(115); s.hits = []; s.N = 0; s.tl = 0; s.acc = 0; s.hold = 0; s.lh = null; },
  I(y, two) { const u = y / 95, sc = Math.abs(u) < 1e-6 ? 1 : Math.sin(Math.PI * u) / (Math.PI * u), c = two ? Math.cos(Math.PI * y / 24) : 1; return sc * sc * c * c; },
  draw(s, t, dt) {
    const two = s.mode === 2, cy = 140;
    if (dt > 0) {
      if (s.N < 4000) {
        s.tl += dt; s.acc += dt * Math.min(160, 1.5 * Math.exp(s.tl / 2.6));
        while (s.acc >= 1) { s.acc--; let y; do { y = (Math.random() * 2 - 1) * 114.9; } while (Math.random() > this.I(y, two)); s.N++; s.h[Math.floor((y + 115) / 2)]++; if (s.hits.length < 2600) s.hits.push([285 + Math.random() * 12, cy + y]); s.lh = [cy + y, s.tl]; }
      } else { s.hold += dt; if (s.hold > 3.5) this.reset(s); }
    }
    const slits = two ? [129, 151] : [140], ph = (t * 26) % 13;
    g.save(); g.beginPath(); g.rect(24, 20, 104, 240); g.clip(); g.strokeStyle = C.accent; g.lineWidth = 1.2;
    for (let r = ph; r < 125; r += 13) { g.globalAlpha = 0.22; g.beginPath(); g.arc(24, cy, r, -1.2, 1.2); g.stroke(); }
    g.restore(); g.save(); g.beginPath(); g.rect(133, 20, 151, 240); g.clip(); g.strokeStyle = C.accent; g.lineWidth = 1.1;
    for (const ys of slits) for (let r = ph; r < 190; r += 13) { g.globalAlpha = 0.2 * (1 - r / 200); g.beginPath(); g.arc(133, ys, r, -1.35, 1.35); g.stroke(); }
    g.restore(); g.globalAlpha = 1;
    g.fillStyle = C.ink; let y0 = 20; for (const ys of slits) { g.fillRect(128, y0, 5, ys - 3.5 - y0); y0 = ys + 3.5; } g.fillRect(128, y0, 5, 260 - y0);
    circle(24, cy, 5, C.ink); txt(L.source, 14, cy + 18, { size: 9, color: C.muted });
    g.fillStyle = C.surface; g.fillRect(284, 22, 14, 236); g.strokeStyle = C.line; g.lineWidth = 1; g.strokeRect(284, 22, 14, 236);
    g.fillStyle = C.ink; g.globalAlpha = 0.85; for (const q of s.hits) g.fillRect(q[0], q[1] - 0.6, 1.3, 1.3); g.globalAlpha = 1;
    if (s.lh && s.tl - s.lh[1] < 0.3 && s.N < 60) circle(291, s.lh[0], 3 + (s.tl - s.lh[1]) * 30, null, C.alpha, 1.6);
    let mx = 1; for (let i = 0; i < 115; i++) if (s.h[i] > mx) mx = s.h[i];
    g.fillStyle = C.accent; for (let i = 0; i < 115; i++) if (s.h[i]) g.fillRect(302, cy - 115 + i * 2, s.h[i] / mx * 86, 1.7);
    txt(two ? L.slit2 : L.slit1, 130, 14, { size: 9.5, align: 'center', color: C.muted }); txt(L.screen, 291, 14, { size: 9.5, align: 'center', color: C.muted });
    txt('N = ' + fmt(s.N) + ' ' + L.npart, 16, 288, { size: 12, fam: 'm' });
  }
};

A.levels = {
  init(s) { s.n = 1; s.wait = 1; s.ph = []; s.cnt = {}; s.tr = null; s.up = null; },
  draw(s, t, dt) {
    const yn = n => 240 - 11.5 * n * n;
    if (dt > 0) {
      s.wait -= dt;
      if (s.wait <= 0) {
        if (s.n === 1) { s.n = Math.random() < 0.6 ? 3 : 4; s.up = { to: s.n, t: 0.6 }; s.wait = 1.4; }
        else { const m = 1 + Math.floor(Math.random() * (s.n - 1)), E = s.n * s.n - m * m; s.ph.push({ x: 232, y: (yn(s.n) + yn(m)) / 2, E: E }); s.cnt[E] = (s.cnt[E] || 0) + 1; s.tr = { from: s.n, to: m, t: 0.9 }; s.n = m; s.wait = m === 1 ? 1.7 : 1.4; }
      }
      for (const p of s.ph) { p.x += dt * 96; p.y -= dt * 72; } s.ph = s.ph.filter(p => p.x < 430 && p.y > -30);
      if (s.tr && (s.tr.t -= dt) <= 0) s.tr = null; if (s.up && (s.up.t -= dt) <= 0) s.up = null;
    }
    for (let k = 1; k <= 4; k++) {
      const y = yn(k), on = k === s.n; line(40, y, 200, y, on ? C.accent : C.line, on ? 2 : 1, on ? [] : [4, 3]);
      g.beginPath(); for (let i = 0; i <= 80; i++) { const x = 40 + i * 2, yy = y - 9 * Math.sin(k * Math.PI * i / 80) * Math.cos(t * 0.9 * k * k); i ? g.lineTo(x, yy) : g.moveTo(x, yy); }
      g.strokeStyle = on ? C.accent : C.muted; g.lineWidth = on ? 2 : 1; g.globalAlpha = on ? 1 : 0.7; g.stroke(); g.globalAlpha = 1;
      txt('n = ' + k, 35, y + 3, { size: 9, color: on ? C.ink : C.muted, align: 'right', w: on ? 600 : 400 });
      txt(k === 1 ? 'E₁' : (k * k) + ' E₁', 205, y + 3, { size: 9, fam: 'm', color: on ? C.ink : C.muted });
    }
    g.beginPath(); g.moveTo(40, 28); g.lineTo(40, 240); g.lineTo(200, 240); g.lineTo(200, 28); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.lineJoin = 'miter'; g.stroke();
    if (s.up) { g.globalAlpha = s.up.t / 0.6; arrow(62, yn(1) - 4, 62, yn(s.up.to) + 4, C.accent, 2, 6); g.globalAlpha = 1; }
    if (s.tr) { g.globalAlpha = s.tr.t / 0.9; arrow(150, yn(s.tr.from) + 4, 150, yn(s.tr.to) - 4, C.gamma, 2.2, 6); g.globalAlpha = 1; }
    for (const p of s.ph) { wavy(p.x - 0.8 * 26, p.y + 0.6 * 26, p.x, p.y, 3.2, clamp(48 / p.E, 3.5, 16), -t * 25, C.gamma, 1.7); txt('γ ' + p.E + ' E₁', p.x + 5, p.y + 3, { size: 9.5, w: 600, color: C.gamma }); }
    const X = e => 262 + e / 16 * 122; let mx = 1; for (const e in s.cnt) mx = Math.max(mx, s.cnt[e]);
    txt(L.spec, 262, 204, { size: 9.5, color: C.muted }); line(262, 262, 388, 262, C.muted, 1);
    [3, 5, 7, 8, 12, 15].forEach(e => { const h = (s.cnt[e] || 0) / mx * 44; g.fillStyle = C.gamma; g.fillRect(X(e) - 1.8, 262 - h, 3.6, h); txt(String(e), X(e), 272, { size: 7.5, fam: 'm', color: C.muted, align: 'center' }); });
    txt(L.eph + ' (E₁)', 388, 287, { size: 9, color: C.muted, align: 'right' });
  }
};

A.uncert = {
  init(s) {},
  draw(s, t) {
    const u = t % 11.5, tau = clamp(u - 1.5, 0, 8);
    txt(L.pos, 135, 20, { size: 10, color: C.muted, align: 'center' }); txt(L.mom, 335, 20, { size: 10, color: C.muted, align: 'center' });
    [[0.5, 132, L.narrow], [2, 252, L.wide]].forEach(r => {
      const s0 = r[0], yb = r[1], sx = s0 * Math.sqrt(1 + Math.pow(tau / (2 * s0 * s0), 2)), sp = 1 / (2 * s0);
      const gauss = (x0, x1, lo, hi, sig, amp, col) => {
        g.beginPath(); g.moveTo(x0, yb); for (let i = 0; i <= 115; i++) { const v = lo + (hi - lo) * i / 115; g.lineTo(x0 + (x1 - x0) * i / 115, yb - amp * Math.exp(-v * v / (2 * sig * sig))); } g.lineTo(x1, yb); g.closePath();
        g.fillStyle = col; g.globalAlpha = 0.28; g.fill(); g.globalAlpha = 1; g.strokeStyle = col; g.lineWidth = 1.6; g.stroke(); line(x0, yb, x1, yb, C.muted, 1);
      };
      gauss(20, 250, -10, 10, sx, 62 * s0 / sx, C.accent); gauss(285, 385, -3, 3, sp, 62, C.alpha);
      txt(r[2], 20, yb - 80, { size: 11, w: 600 });
      txt('Δx = ' + fmt(sx, 1), 250, yb - 80, { size: 10.5, fam: 'm', color: C.accent, align: 'right' }); txt('Δp = ' + fmt(sp, 2), 385, yb - 80, { size: 10.5, fam: 'm', color: C.alpha, align: 'right' });
      txt('Δx · Δp = ' + fmt(sx * sp, 2) + ' ħ', 135, yb + 15, { size: 10, fam: 'm', color: tau === 0 ? C.ink : C.muted, align: 'center' });
    });
  }
};

A.gn = {
  init(s) {
    const d = D.alphas, m = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
    d.forEach(r => { const v = [(r[2] - 2) / Math.sqrt(r[3]), r[2] - 2, 1], y = Math.log10(r[4]); for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) m[i][j] += v[i] * v[j]; m[i][3] += v[i] * y; } });
    for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) { const f = m[j][i] / m[i][i]; for (let k = i; k < 4; k++) m[j][k] -= f * m[i][k]; }
    const p = [0, 0, 0]; for (let i = 2; i >= 0; i--) { let v = m[i][3]; for (let j = i + 1; j < 3; j++) v -= m[i][j] * p[j]; p[i] = v / m[i][i]; } s.p = p;
  },
  draw(s, t) {
    const d = D.alphas, X = e => 74 + (e - 3.8) / 5.2 * 310, Y = l => 250 - (l + 7.5) / 26 * 214, logs = [-6, -3, 0, 4.9365, 7.4991, 13.4991, 16.4991];
    logs.forEach((l, i) => { line(74, Y(l), 384, Y(l), C.line, 0.7, [2, 3]); txt(L.tu[i], 70, Y(l) + 3, { size: 8.5, color: C.muted, align: 'right' }); });
    line(74, 250, 384, 250, C.muted, 1); line(74, 250, 74, 36, C.muted, 1);
    for (let e = 4; e <= 9; e++) { line(X(e), 250, X(e), 253, C.muted, 1); txt(String(e), X(e), 263, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); }
    txt(L.axE, 384, 288, { size: 10, color: C.muted, align: 'right' }); txt(L.axT, 6, 22, { size: 10, color: C.muted });
    const n = Math.min(d.length, Math.floor(t / 0.42) + 1), all = n === d.length, t2 = t - d.length * 0.42;
    if (all) {
      const a = ease(t2 / 1.2); g.save(); g.beginPath(); g.rect(74, 36, 310, 214); g.clip(); g.globalAlpha = a;
      [82, 90].forEach(zd => { g.beginPath(); for (let i = 0; i <= 60; i++) { const e = 3.85 + i * 5.15 / 60, l = s.p[0] * zd / Math.sqrt(e) + s.p[1] * zd + s.p[2]; i ? g.lineTo(X(e), Y(l)) : g.moveTo(X(e), Y(l)); } g.strokeStyle = C.muted; g.lineWidth = 1.2; g.setLineDash([4, 3]); g.stroke(); g.setLineDash([]); });
      g.restore(); g.globalAlpha = a;
      txt('E × ' + fmt(2.2, 1) + '  →  T½ ÷ 10²⁴', 382, 54, { size: 11.5, w: 600, align: 'right' }); txt(L.gam, 382, 69, { size: 9, color: C.muted, align: 'right' });
      g.globalAlpha = 1;
    }
    for (let i = 0; i < n; i++) {
      const r = d[i], x = X(r[3]), y = Y(Math.log10(r[4])), pop = i === n - 1 && !all ? 1 + 0.8 * (1 - ((t / 0.42) % 1)) : 1;
      circle(x, y, 3.6 * pop, C.accent, C.stage, 0.8);
      if (r[5]) nucLabel(x + r[5] * 7, y + 4 + (r[6] || 0), r[1], null, r[0], 10.5, C.ink, r[5] > 0 ? 'left' : 'right');
    }
  }
};

A.weak = {
  init(s) {},
  draw(s, t) {
    const u = t % 10.5, cx = 110, cy = 118, te = 2.6, tw2 = te + 0.9, f = ease((u - te) / 0.5), done = u > te + 0.25;
    circle(cx, cy, 45, C.surface, mix(C.neutron, C.proton, f), 2.6);
    const q = [-90, 150, 30].map((a, i) => { const r = a * Math.PI / 180; return [cx + 22 * Math.cos(r) + 2.5 * Math.sin(t * 3.1 + i * 2), cy + 22 * Math.sin(r) + 2.5 * Math.cos(t * 2.7 + i * 1.3)]; });
    g.globalAlpha = 0.5; [[0, 1], [1, 2], [2, 0]].forEach(p => wavy(q[p[0]][0], q[p[0]][1], q[p[1]][0], q[p[1]][1], 1.6, 6, t * 8, C.muted, 1)); g.globalAlpha = 1;
    q.forEach((p, i) => { const up = i === 0 || (i === 2 && f > 0.5); circle(p[0], p[1], 11, i === 2 ? mix(C.neutron, C.proton, f) : i === 0 ? C.proton : C.neutron, C.stage, 1); txt(up ? 'u' : 'd', p[0], p[1] + 4, { size: 12, w: 600, color: C.stage, align: 'center' }); });
    if (u < te) circle(q[2][0], q[2][1], 14 + Math.sin(t * 8), null, C.ink, 1.3);
    txt((done ? L.pro + ' (u u d)' : L.neu + ' (u d d)'), cx, cy + 64, { size: 12, w: 600, align: 'center' });
    txt(L.charge + colon() + (done ? '+⅔ +⅔ −⅓ = +1' : '+⅔ −⅓ −⅓ = 0'), cx, cy + 80, { size: 10, fam: 'm', color: C.muted, align: 'center' });
    const sx = cx + 50, sy = cy + 10, px = 256, py = 104;
    if (u > te && u < tw2 + 0.7) {
      const gf = clamp((u - te) / 0.9, 0, 1), al = u > tw2 ? 1 - (u - tw2) / 0.7 : 1, ex = sx + (px - sx) * gf, ey = sy + (py - sy) * gf;
      g.globalAlpha = al; wavy(sx, sy, ex, ey, 4, 12, -u * 14, C.accent, 2); txt('W⁻', (sx + ex) / 2, (sy + ey) / 2 - 10, { size: 13, w: 600, color: C.accent, align: 'center' }); g.globalAlpha = 1;
    }
    if (u > tw2) {
      const v = (u - tw2) * 105, c = Math.cos(0.55), sn = Math.sin(0.55);
      if (u < tw2 + 0.35) circle(px, py, 4 + (u - tw2) * 50, null, C.accent, 1.5);
      const ex = px + c * v, ey = py - sn * v, nx = px + c * v * 1.15, ny = py + sn * v * 1.15;
      if (ex < 410) { g.globalAlpha = 0.4; line(px, py, ex, ey, C.beta, 1); g.globalAlpha = 1; circle(ex, ey, 3.4, C.beta); txt('e⁻', ex + 5, ey - 5, { size: 12, w: 600, color: C.beta }); }
      if (nx < 410) { line(px, py, nx, ny, C.nu, 1, [2, 3]); circle(nx, ny, 2.4, C.nu); txt('ν̄', nx + 5, ny + 10, { size: 12, w: 600, color: C.nu }); }
    }
    txt('d → u + W⁻', 200, 260, { size: 13.5, w: 600, align: 'center', alpha: u > te ? 1 : 0.25 });
    txt('W⁻ → e⁻ + ν̄', 200, 284, { size: 13.5, w: 600, align: 'center', alpha: u > tw2 ? 1 : 0.25 });
  }
};

A.gspec = {
  E0: 661.66,
  init(s) { s.h = new Float64Array(180); s.N = 0; s.ev = []; s.next = 0.2; s.acc = 0; s.hold = 0; s.lab = null; },
  kn() { const al = this.E0 / 511; for (;;) { const c = Math.random() * 2 - 1, P = 1 / (1 + al * (1 - c)); if (Math.random() < P * P * (P + 1 / P - (1 - c * c)) / 2) return [c, P]; } },
  phys() {
    if (Math.random() < 0.3) return { k: 't' }; if (Math.random() < 0.05) return { k: 'p', E: this.E0 };
    const q = this.kn(), abs = Math.random() < 0.25; return { k: 'c', c: q[0], P: q[1], abs: abs, E: abs ? this.E0 : this.E0 * (1 - q[1]) };
  },
  add(s, E) { const b = Math.floor((E + (Math.random() + Math.random() + Math.random() + Math.random() - 2) * 2.08) / 4); if (b >= 0 && b < 180) { s.h[b]++; s.N++; } },
  draw(s, t, dt) {
    const sx = 26, sy = 82;
    if (dt > 0) {
      if (s.N < 90000) {
        s.acc += dt * 550; while (s.acc >= 1) { s.acc--; const e = this.phys(); if (e.E) this.add(s, e.E); }
        s.next -= dt; if (s.next <= 0) { s.next = 0.62; const e = this.phys(); e.xi = 172 + Math.random() * 120; e.yi = 54 + Math.random() * 56; e.d = 0; e.age = 0; e.sg = Math.random() < 0.5 ? -1 : 1; e.d2 = 0; e.stop2 = 22 + Math.random() * 24; e.hit = false; s.ev.push(e); }
      } else { s.hold += dt; if (s.hold > 4) this.init(s); }
      for (const e of s.ev) {
        const L0 = Math.hypot(e.xi - sx, e.yi - sy);
        if (!e.hit) { e.d += dt * 240; if (e.k !== 't' && e.d >= L0) { e.hit = true; e.d = L0; this.add(s, e.E); s.lab = [e.k, 0]; } else if (e.k === 't' && e.d >= L0 && !e.lab) { e.lab = true; s.lab = ['t', 0]; } }
        else { e.age += dt; if (e.k === 'c' && (!e.abs || e.d2 < e.stop2)) e.d2 += dt * 240; }
      }
      s.ev = s.ev.filter(e => e.k === 't' ? e.d < 460 : e.age < 1.5); if (s.lab) s.lab[1] += dt;
    }
    rrect(150, 36, 180, 92, 6); g.fillStyle = C.line; g.globalAlpha = 0.5; g.fill(); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 1.4; g.stroke();
    txt(L.det, 150, 29, { size: 9, color: C.muted }); circle(sx, sy, 6, C.ink); txt(L.source, sx - 10, sy + 20, { size: 9, color: C.muted });
    const burst = (x, y, a) => { g.globalAlpha = a; for (let i = 0; i < 6; i++) { const an = i * 1.047 + 0.3; line(x + 2 * Math.cos(an), y + 2 * Math.sin(an), x + 8 * Math.cos(an), y + 8 * Math.sin(an), C.beta, 1.4); } circle(x, y, 2.4, C.beta); g.globalAlpha = 1; };
    for (const e of s.ev) {
      const L0 = Math.hypot(e.xi - sx, e.yi - sy), ux = (e.xi - sx) / L0, uy = (e.yi - sy) / L0, a = Math.max(0, 1 - e.age / 1.5);
      if (!e.hit) { const d0 = Math.max(8, e.d - 22); wavy(sx + ux * d0, sy + uy * d0, sx + ux * e.d, sy + uy * e.d, 3, 7, -e.d * 0.9, C.gamma, 1.6); continue; }
      if (e.k === 'p') burst(e.xi, e.yi, a);
      else {
        const th = Math.acos(e.c) * e.sg, vx = ux * Math.cos(th) - uy * Math.sin(th), vy = ux * Math.sin(th) + uy * Math.cos(th);
        g.globalAlpha = a; line(e.xi, e.yi, e.xi + (ux - vx * e.P) * 9, e.yi + (uy - vy * e.P) * 9, C.beta, 1.8); circle(e.xi, e.yi, 2.2, C.beta);
        const hx = e.xi + vx * e.d2, hy = e.yi + vy * e.d2, d0 = Math.max(0, e.d2 - 24);
        wavy(e.xi + vx * d0, e.yi + vy * d0, hx, hy, 3, Math.min(17, 7 / e.P), -e.d2 * 0.6, C.gamma, 1.4); g.globalAlpha = 1;
        if (e.abs && e.d2 >= e.stop2) burst(hx, hy, a);
      }
    }
    if (s.lab && s.lab[1] < 1.6) { const k = s.lab[0]; txt(k === 't' ? L.thru : k === 'p' ? L.photo : L.compton, 240, 143, { size: 10.5, w: 600, align: 'center', color: k === 't' ? C.muted : C.ink }); }
    const x0 = 44, x1 = 388, yb = 262, X = e => x0 + e / 720 * (x1 - x0); let mx = 1; for (let i = 0; i < 180; i++) if (s.h[i] > mx) mx = s.h[i];
    const lm = Math.log10(mx + 1); g.fillStyle = C.accent; for (let i = 0; i < 180; i++) if (s.h[i]) { const hh = Math.log10(s.h[i] + 1) / lm * 92; g.fillRect(X(i * 4), yb - hh, 1.95, hh); }
    line(x0, yb, x1, yb, C.muted, 1); for (let e = 0; e <= 600; e += 200) { line(X(e), yb, X(e), yb + 3, C.muted, 1); txt(String(e), X(e), yb + 12, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); }
    txt(L.axEk, x1, 288, { size: 9.5, color: C.muted, align: 'right' }); txt(L.logc, x0, 160, { size: 8.5, color: C.muted });
    if (s.N > 3000) {
      txt(L.peak, X(662) - 6, 172, { size: 9.5, w: 600, align: 'right' });
      line(X(477.3), 184, X(477.3), 196, C.ink, 1); txt(L.edge, X(477.3) - 4, 190, { size: 9, align: 'right' }); txt(L.cont, X(200), 196, { size: 9, color: C.muted, align: 'center' });
    }
  }
};

A.fission = {
  init(s) { s.mode = s.mode || 0; this.reset(s); },
  reset(s) {
    const n = s.mode ? 100 : 12; s.nu = []; let guard = 0;
    while (s.nu.length < n && guard++ < 8000) { const x = 60 + Math.random() * 322, y = 44 + Math.random() * 204; if (s.nu.every(q => Math.hypot(q.x - x, q.y - y) > 17)) s.nu.push({ x: x, y: y, on: true }); }
    let first = s.nu[0]; for (const q of s.nu) if (q.x < first.x) first = q;
    s.ne = [{ x: -8, y: first.y, vx: 95, vy: 0, g: 0 }]; s.fr = []; s.fl = []; s.nf = 0; s.gen = 0; s.tl = 0; s.hold = 0;
  },
  draw(s, t, dt) {
    if (dt > 0) {
      s.tl += dt;
      if (s.tl > 0.7) {
        const born = [];
        for (const n of s.ne) {
          n.x += n.vx * dt; n.y += n.vy * dt;
          for (const q of s.nu) if (q.on && Math.hypot(q.x - n.x, q.y - n.y) < 7) {
            q.on = false; n.dead = true; s.nf++; s.gen = Math.max(s.gen, n.g + 1); s.fl.push({ x: q.x, y: q.y, t: 0 });
            const a = Math.random() * TAU; s.fr.push({ x: q.x, y: q.y, vx: 13 * Math.cos(a), vy: 13 * Math.sin(a), t: 0 }, { x: q.x, y: q.y, vx: -13 * Math.cos(a), vy: -13 * Math.sin(a), t: 0 });
            const k = Math.random() < 0.42 ? 3 : 2; for (let i = 0; i < k; i++) { const b = Math.random() * TAU; born.push({ x: q.x + 9 * Math.cos(b), y: q.y + 9 * Math.sin(b), vx: 95 * Math.cos(b), vy: 95 * Math.sin(b), g: n.g + 1 }); }
            break;
          }
        }
        s.ne = s.ne.filter(n => !n.dead && n.x > -12 && n.x < 412 && n.y > -12 && n.y < 312).concat(born);
      }
      for (const f of s.fr) { f.t += dt; if (f.t < 0.5) { f.x += f.vx * dt; f.y += f.vy * dt; } } for (const f of s.fl) f.t += dt; s.fl = s.fl.filter(f => f.t < 0.45);
      if (!s.ne.length) { s.hold += dt; if (s.hold > 3.2) this.reset(s); }
    }
    for (const q of s.nu) if (q.on) circle(q.x, q.y, 5.6, C.accent, C.stage, 0.8);
    for (const f of s.fr) circle(f.x, f.y, 3.5, C.neutron, C.stage, 0.6);
    for (const f of s.fl) circle(f.x, f.y, 6 + f.t * 45, null, C.alpha, 2.4 * (1 - f.t / 0.45));
    for (const n of s.ne) { g.globalAlpha = 0.4; line(n.x - n.vx * 0.09, n.y - n.vy * 0.09, n.x, n.y, C.ink, 1); g.globalAlpha = 1; circle(n.x, n.y, 2.1, C.ink); }
    txt(L.fiss + colon() + s.nf + '    ' + L.gen + colon() + s.gen + '    ' + L.free + colon() + s.ne.length, 14, 24, { size: 10.5, fam: 'm' });
    const msg = !s.ne.length && s.nf < 12 ? L.dies : s.nf >= 12 ? L.grows : '';
    if (msg) txt(msg, 200, 284, { size: 12, w: 600, align: 'center', color: s.nf >= 12 ? C.betap : C.ink });
    circle(14, 280, 4, C.accent); txt('²³⁵U', 21, 283.5, { size: 9, color: C.muted });
  }
};

/* ---------- third batch: intuition against experiment, and the evidence ---------- */

A.strange = {
  init(s) { s.mode = s.mode || 0; this.reset(s); },
  reset(s) { s.h = [new Uint16Array(94), new Uint16Array(94)]; s.hits = [[], []]; s.balls = []; s.N = 0; s.tl = 0; s.acc = 0; s.hold = 0; },
  pick(k, look) {
    for (;;) {
      const y = (Math.random() * 2 - 1) * 93.9; let p;
      if (k === 0) { const a = (y - 24) / 11, b = (y + 24) / 11; p = 0.5 * (Math.exp(-a * a / 2) + Math.exp(-b * b / 2)); }
      else { const u = y / 78, sc = Math.abs(u) < 1e-6 ? 1 : Math.sin(Math.PI * u) / (Math.PI * u), c = look ? 1 : Math.cos(Math.PI * y / 21); p = sc * sc * c * c; }
      if (Math.random() < p) return y;
    }
  },
  draw(s, t, dt) {
    const cy = 150, look = s.mode === 1;
    if (dt > 0) {
      if (s.N < 3000) {
        s.tl += dt; const rate = Math.min(140, 1.5 * Math.exp(s.tl / 2.6)); s.acc += dt * rate;
        while (s.acc >= 1) {
          s.acc--; s.N++;
          for (let k = 0; k < 2; k++) { const y = this.pick(k, look); s.h[k][Math.floor((y + 94) / 2)]++; if (s.hits[k].length < 2200) s.hits[k].push([Math.random() * 10, y]); if (k === 0 && s.balls.length < 14) s.balls.push({ y: y, t: 0 }); }
        }
      } else { s.hold += dt; if (s.hold > 3.5) this.reset(s); }
      for (const b of s.balls) b.t += dt / 0.45; s.balls = s.balls.filter(b => b.t < 1);
    }
    const ph = (t * 24) % 11;
    for (let k = 0; k < 2; k++) {
      const ox = k ? 210 : 10, wx = ox + 60, scx = ox + 118;
      txt(k ? L.real : L.intu, ox + 90, 20, { size: 10.5, w: 600, align: 'center' }); txt(k ? L.realSub : L.intuSub, ox + 90, 34, { size: 9, color: C.muted, align: 'center' });
      if (k) {
        g.save(); g.beginPath(); g.rect(ox + 10, 52, 50, 196); g.clip(); g.strokeStyle = C.accent; g.lineWidth = 1;
        for (let r = ph; r < 70; r += 11) { g.globalAlpha = 0.22; g.beginPath(); g.arc(ox + 10, cy, r, -1.3, 1.3); g.stroke(); }
        g.restore(); g.save(); g.beginPath(); g.rect(wx + 4, 52, scx - wx - 4, 196); g.clip(); g.strokeStyle = C.accent; g.lineWidth = 1;
        for (const ys of [cy - 11, cy + 11]) for (let r = ph; r < 110; r += 11) { g.globalAlpha = 0.2 * (1 - r / 120); g.beginPath(); g.arc(wx + 4, ys, r, -1.4, 1.4); g.stroke(); }
        g.restore(); g.globalAlpha = 1;
      } else {
        for (const b of s.balls) {
          const up = b.y < 0, sx = ox + 10, mx = wx + 2, my = cy + (up ? -11 : 11), ex = scx + 5, ey = cy + b.y, f1 = (mx - sx) / (ex - sx), f = b.t;
          const x = f < f1 ? sx + (mx - sx) * f / f1 : mx + (ex - mx) * (f - f1) / (1 - f1), y = f < f1 ? cy + (my - cy) * f / f1 : my + (ey - my) * (f - f1) / (1 - f1);
          circle(x, y, 2.3, C.proton);
        }
      }
      g.fillStyle = C.ink; g.fillRect(wx, 52, 4, cy - 14 - 52); g.fillRect(wx, cy - 8, 4, 16); g.fillRect(wx, cy + 14, 4, 248 - cy - 14);
      if (k && look) { g.fillStyle = C.alpha; g.fillRect(wx + 5, cy - 14.5, 7, 7); g.fillRect(wx + 5, cy + 7.5, 7, 7); circle(wx + 8.5, cy - 11, 1.4, C.ink); circle(wx + 8.5, cy + 11, 1.4, C.ink); }
      circle(ox + 10, cy, 4, C.ink);
      g.fillStyle = C.surface; g.fillRect(scx, 54, 12, 192); g.strokeStyle = C.line; g.lineWidth = 1; g.strokeRect(scx, 54, 12, 192);
      g.fillStyle = C.ink; g.globalAlpha = 0.85; for (const q of s.hits[k]) g.fillRect(scx + 1 + q[0], cy + q[1] - 0.6, 1.3, 1.3); g.globalAlpha = 1;
      let mx2 = 1; for (let i = 0; i < 94; i++) if (s.h[k][i] > mx2) mx2 = s.h[k][i];
      g.fillStyle = k ? C.accent : C.proton; for (let i = 0; i < 94; i++) if (s.h[k][i]) g.fillRect(scx + 15, cy - 94 + i * 2, s.h[k][i] / mx2 * 44, 1.7);
    }
    line(200, 10, 200, 256, C.line, 1);
    txt('N = ' + fmt(s.N), 200, 268, { size: 9, fam: 'm', color: C.muted, align: 'center' });
    txt(look ? L.str1 : L.str0, 200, 288, { size: 11.5, w: 600, align: 'center', color: look ? C.alpha : C.ink });
  }
};

A.proof = {
  init(s) {},
  draw(s, t) {
    const u = t % 19.5, str = '1' + fmt(1.5, 1).charAt(1) + '001 159 652 18', n = Math.min(str.length, Math.floor(u * 3.2)), n2 = Math.min(str.length, Math.max(0, Math.floor(u * 3.2 - 1.5)));
    txt(L.gTitle, 16, 26, { size: 11.5, w: 600 });
    txt(L.calc, 16, 57, { size: 10.5, color: C.muted }); txt(str.slice(0, n), 96, 58, { size: 17, fam: 'm', w: 500 });
    txt(L.meas, 16, 87, { size: 10.5, color: C.muted }); txt(str.slice(0, n2), 96, 88, { size: 17, fam: 'm', w: 500 });
    if (n2 > 0) line(96, 94, 96 + tw(str.slice(0, n2), 17, 'm', 500), 94, C.good, 2.2);
    if (n2 === str.length) txt('12 ' + L.same, 96, 114, { size: 11.5, w: 600, color: C.good });
    const X = y => 30 + (y - 1900) / 130 * 340, items = [1913, 1928, 1947, 1960, 1982, 2019], t3 = u - 6.4;
    arrow(26, 192, 380, 192, C.muted, 1, 5);
    items.forEach((yr, i) => {
      const a = ease((t3 - i * 0.9) / 0.5); if (a <= 0) return; const x = X(yr), up = i % 2 === 0;
      g.globalAlpha = a; line(x, up ? 188 : 196, x, up ? 177 : 207, C.muted, 1); circle(x, 192, 4, C.accent, C.stage, 1);
      txt(String(yr), x, up ? 159 : 219, { size: 9.5, fam: 'm', w: 500, align: 'center' }); txt(L.tl[i], x, up ? 171 : 231, { size: 9, align: 'center' });
      g.globalAlpha = 1;
    });
    const a = ease((t3 - 5.6) / 0.6); if (a > 0) txt(L.zero, 200, 272, { size: 11.5, w: 600, align: 'center', alpha: a });
  }
};

/* ---------- fourth batch: why nuclei are stable or not; detecting and identifying ---------- */
const SYM = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm'.split(' ');
// liquid-drop mass (MeV); pair = +1 even-even, -1 odd-odd, 0 none, null = from A and Z
function semfM(An, Z, pair) {
  if (pair == null) pair = An % 2 ? 0 : (Z % 2 ? -1 : 1);
  const B = 15.75 * An - 17.8 * Math.pow(An, 2 / 3) - 0.711 * Z * Z / Math.pow(An, 1 / 3) - 23.7 * (An - 2 * Z) * (An - 2 * Z) / An + pair * 11.18 / Math.sqrt(An);
  return Z * 938.783 + (An - Z) * 939.565 - B;
}
function gauss() { let u = 0; while (u === 0) u = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * Math.random()); }
function poisson(mu) { if (mu > 30) return Math.max(0, Math.round(mu + Math.sqrt(mu) * gauss())); const l = Math.exp(-mu); let k = 0, p = 1; do { k++; p *= Math.random(); } while (p > l); return k - 1; }

A.forces = {
  init(s) { s.auto = true; s.A = 4; s.tl = 0; s.cache = {}; },
  draw(s, t, dt) {
    if (s.auto) { s.tl += dt; s.A = Math.round(4 + (1 - Math.cos(s.tl * 0.33)) / 2 * 246); const el = $('forcesA'); if (el && dt > 0) el.value = s.A; }
    const An = s.A, Z = Math.max(1, Math.round(An / (1.98 + 0.0155 * Math.pow(An, 2 / 3)))), a3 = Math.pow(An, 1 / 3);
    const strong = 15.75 - 17.8 / a3, coul = 0.711 * Z * Z / (An * a3), asym = 23.7 * (An - 2 * Z) * (An - 2 * Z) / (An * An), net = strong - coul - asym;
    let c = s.cache[An];
    if (!c) { const nu = mkNuc(Z, An - Z, An); let lo = null, hi = null; nu.forEach(q => { if (q.p) { if (!lo || q.x < lo.x) lo = q; if (!hi || q.x > hi.x) hi = q; } }); c = s.cache[An] = { nu: nu, lo: lo, hi: hi }; }
    const cx = 100, cy = 150, r = Math.min(9, 64 / (1.03 * Math.sqrt(An))), P = q => [cx + q.x * r * 1.03, cy + q.y * r * 1.03];
    drawNuc(c.nu, cx, cy, r, t, 0.3);
    const p0 = P(c.nu[0]); circle(p0[0], p0[1], r * 2.5, null, C.accent, 1.8);
    if (c.lo !== c.hi) { const a = P(c.lo), b = P(c.hi), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l; line(a[0], a[1], b[0], b[1], C.betap, 1, [3, 3]); arrow(a[0], a[1], a[0] - ux * 16, a[1] - uy * 16, C.betap, 2, 6); arrow(b[0], b[1], b[0] + ux * 16, b[1] + uy * 16, C.betap, 2, 6); }
    nucLabel(16, 38, An, Z, SYM[Z - 1], 21, C.ink);
    circle(22, 256, 5, null, C.accent, 1.8); txt(L.fRange, 32, 259.5, { size: 9.5, color: C.accent });
    txt(fmt(Z * (Z - 1) / 2) + ' ' + L.fPairs, 16, 280, { size: 9.5, color: C.betap });
    const x0 = 228, k = 10; txt(L.perNuc, x0, 36, { size: 9.5, color: C.muted });
    [[L.fStrong, strong, C.accent, '+', 62], [L.fElec, coul, C.betap, '−', 104], [L.fAsym, asym, C.neutron, '−', 146]].forEach(q => {
      txt(q[0], x0, q[4], { size: 9.5 }); g.fillStyle = q[2]; g.fillRect(x0, q[4] + 5, Math.max(1, q[1] * k), 11); txt(q[3] + fmt(q[1], 1), x0 + q[1] * k + 5, q[4] + 14.5, { size: 10, fam: 'm', color: C.muted });
    });
    line(x0, 178, 388, 178, C.line, 1); txt('= ' + L.fNet, x0, 196, { size: 10, w: 600 }); g.fillStyle = C.ink; g.fillRect(x0, 201, Math.max(1, net * k), 13); txt(fmt(net, 1), x0 + net * k + 5, 211.5, { size: 11, fam: 'm', w: 500 });
  }
};

A.pauli = {
  init(s) { s.mode = s.mode || 0; this.reset(s); },
  reset(s) { const c = [[4, 8, 0], [8, 4, 0], [10, 10, 2]][s.mode]; s.Z = c[0]; s.N = c[1]; s.sh = c[2]; s.tl = 0; },
  next(s) { if (Math.floor((s.N - 1) / 2) > s.sh + Math.floor(s.Z / 2)) return -1; if (s.sh + Math.floor((s.Z - 1) / 2) > Math.floor(s.N / 2)) return 1; return 0; },
  draw(s, t, dt) {
    const d = 21, yb = 250, xp = 118, xn = 282, T = 3;
    if (dt > 0) { s.tl += dt; const k0 = this.next(s); if (k0 !== 0) { if (s.tl >= T) { if (k0 < 0) { s.N--; s.Z++; } else { s.Z--; s.N++; } s.tl = 0; } } else if (s.tl > 4.5) this.reset(s); }
    const kind = this.next(s), u = s.tl, slot = (x, i, sh) => [x + (i % 2 ? 13 : -13), yb - 11 - (sh + Math.floor(i / 2)) * d];
    [[xp, s.sh], [xn, 0]].forEach(q => {
      const y0 = yb - q[1] * d; if (q[1]) { g.fillStyle = C.line; g.fillRect(q[0] - 38, y0, 76, q[1] * d); }
      for (let l = 0; l < 9 - q[1]; l++) line(q[0] - 34, y0 - 3 - l * d, q[0] + 34, y0 - 3 - l * d, C.line, 1);
      g.beginPath(); g.moveTo(q[0] - 38, 56); g.lineTo(q[0] - 38, y0); g.lineTo(q[0] + 38, y0); g.lineTo(q[0] + 38, 56); g.strokeStyle = C.ink; g.lineWidth = 2; g.lineJoin = 'miter'; g.stroke();
    });
    if (s.sh) txt(L.pCoul, xp, yb + 14, { size: 9, color: C.muted, align: 'center' });
    const mvFrom = kind < 0 ? slot(xn, s.N - 1, 0) : kind > 0 ? slot(xp, s.Z - 1, s.sh) : null, mvTo = kind < 0 ? slot(xp, s.Z, s.sh) : kind > 0 ? slot(xn, s.N, 0) : null;
    for (let i = 0; i < s.Z - (kind > 0 ? 1 : 0); i++) { const p = slot(xp, i, s.sh); circle(p[0], p[1], 7, C.proton, C.stage, 0.8); }
    for (let i = 0; i < s.N - (kind < 0 ? 1 : 0); i++) { const p = slot(xn, i, 0); circle(p[0], p[1], 7, C.neutron, C.stage, 0.8); }
    const topP = yb - 3 - (s.sh + Math.ceil(s.Z / 2)) * d, topN = yb - 3 - Math.ceil(s.N / 2) * d, eq = kind === 0;
    line(xp - 46, topP, xp + 46, topP, eq ? C.good : C.accent, 1.6, [4, 3]); line(xn - 46, topN, xn + 46, topN, eq ? C.good : C.accent, 1.6, [4, 3]);
    if (mvFrom) {
      const f = ease((u - 1) / 1), x = mvFrom[0] + (mvTo[0] - mvFrom[0]) * f, y = mvFrom[1] + (mvTo[1] - mvFrom[1]) * f - Math.sin(Math.PI * f) * 8;
      circle(x, y, 7, mix(kind < 0 ? C.neutron : C.proton, kind < 0 ? C.proton : C.neutron, f), C.stage, 0.8);
      if (u < 1) circle(x, y, 10 + Math.sin(t * 8), null, C.ink, 1.4);
      arrow(200, Math.min(mvFrom[1], mvTo[1] - 6), 200, mvTo[1], C.alpha, 2, 6); txt('E', 206, (mvFrom[1] + mvTo[1]) / 2 + 3, { size: 11, w: 600, color: C.alpha });
      if (u > 1.5) { const v = (u - 1.5) * 90, col = kind < 0 ? C.beta : C.betap; circle(200 + v * 0.5, mvFrom[1] - 10 - v, 3, col); txt(kind < 0 ? 'e⁻' : 'e⁺', 206 + v * 0.5, mvFrom[1] - 10 - v, { size: 11, w: 600, color: col }); circle(200 - v * 0.6, mvFrom[1] - 10 - v * 0.9, 2.2, C.nu); txt(kind < 0 ? 'ν̄' : 'ν', 186 - v * 0.6, mvFrom[1] - 8 - v * 0.9, { size: 11, w: 600, color: C.nu }); }
    }
    txt(L.protons + ' · Z = ' + s.Z, xp, 40, { size: 11.5, w: 600, align: 'center', color: C.proton }); txt(L.neutrons + ' · N = ' + s.N, xn, 40, { size: 11.5, w: 600, align: 'center' });
    txt(kind < 0 ? L.pBm : kind > 0 ? L.pBp : L.pOK, 200, 286, { size: 11.5, w: 600, align: 'center', color: eq ? C.good : C.ink });
  }
};

A.valley = {
  init(s) { s.mode = s.mode || 0; this.reset(s); },
  reset(s) {
    const An = s.mode ? 64 : 101; s.An = An; let zm = 2; for (let Z = 2; Z < An; Z++) if (semfM(An, Z) < semfM(An, zm)) zm = Z;
    s.zs = []; for (let Z = zm - 4; Z <= zm + 4; Z++) s.zs.push(Z); s.m0 = semfM(An, zm); s.m = s.zs.map(Z => semfM(An, Z) - s.m0);
    const n = s.zs.length; s.runs = [[0, 1], [n - 1, -1]]; for (let i = 1; i < n - 1; i++) if (s.m[i] > s.m[i - 1] && s.m[i] > s.m[i + 1]) s.runs.push([i, 1], [i, -1]);
    s.ri = 0; s.pos = 0; s.tl = 0; s.mx = Math.max.apply(null, s.m);
  },
  draw(s, t, dt) {
    const n = s.zs.length, X = i => 72 + i * 38, Y = m => 232 - m / s.mx * 178, run = s.runs[s.ri], dir = run[1], to = s.pos + dir, can = to >= 0 && to < n && s.m[to] < s.m[s.pos];
    if (dt > 0) { s.tl += dt; if (can) { if (s.tl >= 1.4) { s.pos = to; s.tl = 0; } } else if (s.tl > 1.6) { s.ri = (s.ri + 1) % s.runs.length; s.pos = s.runs[s.ri][0]; s.tl = 0; } }
    line(52, 232, 388, 232, C.muted, 1); line(52, 232, 52, 44, C.muted, 1); txt(L.vMass, 6, 22, { size: 10, color: C.muted });
    for (let m = 0; m <= s.mx; m += 10) { line(49, Y(m), 52, Y(m), C.muted, 1); txt(String(m), 46, Y(m) + 3, { size: 8.5, fam: 'm', color: C.muted, align: 'right' }); }
    const z0 = s.zs[0];
    (s.mode ? [1, -1] : [0]).forEach(pr => { g.save(); g.beginPath(); g.rect(52, 40, 336, 192); g.clip(); g.beginPath(); for (let i = 0; i <= 80; i++) { const zf = z0 - 0.3 + i / 80 * (n - 0.4), y = Y(semfM(s.An, zf, pr) - s.m0); i ? g.lineTo(X(zf - z0), y) : g.moveTo(X(zf - z0), y); } g.strokeStyle = C.muted; g.lineWidth = 1; g.setLineDash([4, 3]); g.stroke(); g.setLineDash([]); g.restore(); });
    if (s.mode) { txt('↑ ' + L.vOO, 384, 54, { size: 9.5, color: C.muted, align: 'right' }); txt('↓ ' + L.vEE, 384, 68, { size: 9.5, color: C.muted, align: 'right' }); }
    for (let i = 0; i < n; i++) {
      const dn = i < n - 1 && s.m[i + 1] < s.m[i], up = i > 0 && s.m[i - 1] < s.m[i], st = !dn && !up;
      circle(X(i), Y(s.m[i]), 5.5, st ? C.ink : dn ? C.beta : C.betap, dn && up ? C.betap : C.stage, dn && up ? 2.4 : 1);
      txt(SYM[s.zs[i] - 1], X(i), 254, { size: 10.5, w: 600, align: 'center' }); txt(String(s.zs[i]), X(i), 266, { size: 8.5, fam: 'm', color: C.muted, align: 'center' });
    }
    txt('Z', 388, 282, { size: 9.5, color: C.muted, align: 'right' });
    const f = can ? ease((s.tl - 0.3) / 1) : 0, bx = X(s.pos) + (can ? (X(to) - X(s.pos)) * f : 0), by = Y(s.m[s.pos]) + (can ? (Y(s.m[to]) - Y(s.m[s.pos])) * f - Math.sin(Math.PI * f) * 14 : 0);
    circle(bx, by, 9 + Math.sin(t * 7), null, C.ink, 2);
    if (can) txt(dir > 0 ? 'β⁻' : L.bplus, (X(s.pos) + X(to)) / 2, Math.min(Y(s.m[s.pos]), Y(s.m[to])) - 14, { size: 11, w: 600, align: 'center', color: dir > 0 ? C.beta : C.betap });
    const pi = f > 0.5 ? to : s.pos, zc = s.zs[pi], stable = !((pi < n - 1 && s.m[pi + 1] < s.m[pi]) || (pi > 0 && s.m[pi - 1] < s.m[pi]));
    const w = nucLabel(200, 62, s.An, zc, SYM[zc - 1], 20, C.ink, 'center'); txt(stable ? L.stable : L.radio, 200, 80, { size: 10, align: 'center', color: stable ? C.good : C.beta });
  }
};

A.detectors = {
  init(s) { s.mode = s.mode || 0; this.reset(s); },
  reset(s) { s.h = new Uint16Array(60); s.tl = 0; s.acc = 0; s.pl = []; s.ev = null; s.next = 0.3; },
  hOf(s) { return 1 + gauss() * [0.045, 0.03, 0.0009][s.mode]; },
  put(s, h) { const b = Math.floor((h - 0.7) / 0.01); if (b >= 0 && b < 60) s.h[b]++; },
  draw(s, t, dt) {
    const m = s.mode;
    if (dt > 0) {
      s.tl += dt; s.acc += dt * 30; while (s.acc >= 1) { s.acc--; this.put(s, this.hOf(s)); }
      s.next -= dt; if (s.next <= 0) { s.next = 2; s.ev = { t: 0, y: 78 + Math.random() * 44, len: 55 + Math.random() * 60, h: this.hOf(s), done: false }; }
      if (s.ev) { s.ev.t += dt; if (!s.ev.done && s.ev.t > 0.95) { s.ev.done = true; s.pl.push([s.tl, s.ev.h]); this.put(s, s.ev.h); } }
      s.pl = s.pl.filter(p => s.tl - p[0] < 7);
    }
    rrect(110, 48, 180, 104, 5); g.fillStyle = m === 1 ? C.alpha : C.line; g.globalAlpha = m === 0 ? 0.25 : m === 1 ? 0.14 : 0.6; g.fill(); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 1.4; g.stroke();
    txt(m === 0 ? L.dGas : m === 1 ? L.dScin : L.dSemi, 110, 41, { size: 9.5, color: C.muted });
    if (m !== 1) { line(116, 53, 284, 53, C.proton, 3); line(116, 147, 284, 147, C.beta, 3); txt('+', 296, 57, { size: 12, w: 600, color: C.proton }); txt('−', 296, 151, { size: 12, w: 600, color: C.beta }); }
    else { rrect(292, 66, 76, 68, 5); g.fillStyle = C.surface; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.2; g.stroke(); for (let k = 0; k < 5; k++) line(304 + k * 13, 78 + (k % 2) * 30, 304 + k * 13, 92 + (k % 2) * 30, C.muted, 2); txt(L.dPmt, 330, 60, { size: 9, color: C.muted, align: 'center' }); }
    const e = s.ev;
    if (e && e.t < 1.9) {
      const u = e.t, xin = Math.min(120 + e.len, 40 + u * 700);
      if (u < 0.35) wavy(Math.max(30, xin - 40), e.y, Math.min(xin, 112), e.y, 3, 7, -u * 40, C.gamma, 1.6);
      if (xin > 112) { g.globalAlpha = Math.max(0, 1 - u / 1.2); line(112, e.y, xin, e.y, C.ink, 1); g.globalAlpha = 1; }
      const nC = [9, 13, 26][m], v = u - 0.25;
      if (v > 0) for (let i = 0; i < nC; i++) {
        const x = 120 + e.len * (i + 0.5) / nC, y = e.y + Math.sin(i * 7.3) * 3;
        if (m === 1) { const a = i * 2.4 + 0.5, d = v * 170, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d; if (px > 112 && px < 290 && py > 50 && py < 150) circle(px, py, 1.7, C.alpha); }
        else { const fe = clamp(v / (m ? 0.3 : 0.45), 0, 1), fi = clamp(v / (m ? 0.3 : 1.1), 0, 1); if (fe < 1) circle(x + 2, y + (55 - y) * fe, m ? 1.5 : 1.9, C.beta); if (fi < 1) circle(x - 2, y + (145 - y) * fi, m ? 1.5 : 1.9, C.proton); }
      }
      if (m === 1 && v > 0.3) for (let k = 0; k < 5; k++) { const a = clamp((v - 0.3 - k * 0.07) / 0.1, 0, 1); if (a <= 0) continue; const cnt = Math.min(8, 1 << k); g.globalAlpha = a * Math.max(0, 1 - (v - 0.9) / 0.5); for (let j = 0; j < cnt; j++) circle(298 + k * 13 + 6, 100 + (j - (cnt - 1) / 2) * 6, 1.6, C.beta); g.globalAlpha = 1; }
    }
    const info = [[L.dPairs, 30000], [L.dPhot, 38000], [L.dEh, 340000]][m];
    txt(info[0] + colon() + '≈ ' + fmt(info[1]) + ' ' + L.dPer, 200, 172, { size: 10.5, w: 600, align: 'center' });
    txt(L.dSignal, 20, 194, { size: 9, color: C.muted }); g.beginPath(); g.moveTo(20, 254);
    s.pl.map(p => [185 - (s.tl - p[0]) / 7 * 165, p[1]]).filter(p => p[0] > 20).sort((a, b) => a[0] - b[0]).forEach(p => { g.lineTo(p[0], 254); g.lineTo(p[0], 254 - p[1] * 46); g.quadraticCurveTo(p[0] + 2, 250, Math.min(185, p[0] + 10), 254); });
    g.lineTo(185, 254); g.strokeStyle = C.accent; g.lineWidth = 1.4; g.lineJoin = 'round'; g.stroke();
    txt(L.dHist, 215, 194, { size: 9, color: C.muted }); let mx = 1; for (let i = 0; i < 60; i++) if (s.h[i] > mx) mx = s.h[i];
    g.fillStyle = C.accent; for (let i = 0; i < 60; i++) if (s.h[i]) g.fillRect(215 + i * 2.83, 254 - s.h[i] / mx * 52, 2.5, s.h[i] / mx * 52); line(215, 254, 385, 254, C.muted, 1);
    txt('E', 215 + 30 * 2.83, 266, { size: 9, fam: 'm', color: C.muted, align: 'center' }); line(215 + 30 * 2.83, 254, 215 + 30 * 2.83, 257, C.muted, 1);
  }
};

A.ident = {
  lines: [[351.9, '²¹⁴Pb', 0.8, 0, 0], [583.2, '²⁰⁸Tl', 0.55, -1, 1], [609.3, '²¹⁴Bi', 0.9, 0, 0], [661.7, '¹³⁷Cs', 1, 1, 1], [911.2, '²²⁸Ac', 0.5, 0, 0], [1460.8, '⁴⁰K', 1.2, 0, 0]],
  init(s) { s.mode = s.mode || 0; this.reset(s); },
  reset(s) { s.h = new Float64Array(400); s.N = 0; s.acc = 0; s.hold = 0; s.tid = 0; },
  sample(s) {
    if (Math.random() < 0.72) return -Math.log(1 - Math.random()) * 420;
    let r = Math.random() * 4.95, l = this.lines[0]; for (const q of this.lines) { if (r < q[2]) { l = q; break; } r -= q[2]; }
    const fw = s.mode ? 1 + 0.0007 * l[0] : 46 * Math.sqrt(l[0] / 662); return l[0] + gauss() * fw / 2.355;
  },
  draw(s, t, dt) {
    if (dt > 0) {
      if (s.N < 70000) { s.acc += dt * 1100; while (s.acc >= 1) { s.acc--; const b = Math.floor(this.sample(s) / 4); if (b >= 0 && b < 400) { s.h[b]++; s.N++; } } if (s.N > 6000) s.tid += dt; }
      else { s.hold += dt; if (s.hold > 5) this.reset(s); }
    }
    const x0 = 44, x1 = 388, yb = 250, X = e => x0 + e / 1600 * (x1 - x0); let mx = 1; for (let i = 0; i < 400; i++) if (s.h[i] > mx) mx = s.h[i];
    const lm = Math.log10(mx + 1); g.fillStyle = C.accent; for (let i = 0; i < 400; i++) if (s.h[i]) { const hh = Math.log10(s.h[i] + 1) / lm * 146; g.fillRect(X(i * 4), yb - hh, 0.95, hh); }
    line(x0, yb, x1, yb, C.muted, 1); for (let e = 0; e <= 1600; e += 400) { line(X(e), yb, X(e), yb + 3, C.muted, 1); txt(String(e), X(e), yb + 12, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); }
    txt(L.axEg, x1, 288, { size: 9.5, color: C.muted, align: 'right' }); txt(L.logc, x0, 288, { size: 8.5, color: C.muted });
    txt(s.mode ? L.idGe : L.idNaI, 16, 24, { size: 11.5, w: 600 }); txt('N = ' + fmt(s.N), 388, 24, { size: 10.5, fam: 'm', color: C.muted, align: 'right' });
    this.lines.forEach((q, i) => {
      const a = ease((s.tid - i * 0.9) / 0.5); if (a <= 0) return; const x = X(q[0]), y = q[4] ? 92 : 76, blob = !s.mode && (i === 1 || i === 2 || i === 3);
      g.globalAlpha = a;
      if (blob) { if (i === 2) { line(X(555), 86, X(700), 86, C.ink, 1); line(X(555), 86, X(555), 92, C.ink, 1); line(X(700), 86, X(700), 92, C.ink, 1); txt('?', X(627), 80, { size: 16, w: 600, align: 'center', color: C.bad }); } }
      else { if (!q[4]) { line(x, y + 4, x, 98, C.muted, 1); txt(fmt(Math.round(q[0])), x, y - 12, { size: 8, fam: 'm', color: C.muted, align: 'center' }); } txt(q[1], x + q[3] * 3, y, { size: 10.5, w: 600, align: q[3] < 0 ? 'right' : q[3] > 0 ? 'left' : 'center' }); }
      g.globalAlpha = 1;
    });
  }
};

A.aspec = {
  lines: [[4.198, 0.79, 0], [4.151, 0.21, 0], [4.775, 0.72, 1], [4.722, 0.28, 1], [5.304, 0.8, 2]],
  names: [['²³⁸U', 4.198], ['²³⁴U', 4.775], ['²¹⁰Po', 5.304]],
  init(s) { s.mode = s.mode || 0; s.dots = []; const r = rng(9); for (let i = 0; i < 70; i++) s.dots.push([66 + r() * 140, 44 + r() * 80]); this.reset(s); },
  reset(s) { s.h = new Float64Array(280); s.N = 0; s.acc = 0; s.p = []; s.next = 0; s.hold = 0; },
  sample(s) {
    let r = Math.random() * 2.8, l = this.lines[0]; for (const q of this.lines) { if (r < q[1]) { l = q; break; } r -= q[1]; }
    let E = l[0] + gauss() * 0.0085; if (Math.random() < 0.25) E += Math.log(1 - Math.random()) * 0.02;
    if (s.mode) E -= Math.max(0.3, 0.95 * Math.pow(5 / l[0], 0.8) + gauss() * 0.15); return E;
  },
  draw(s, t, dt) {
    if (dt > 0) {
      if (s.N < 45000) { s.acc += dt * 650; while (s.acc >= 1) { s.acc--; const b = Math.floor((this.sample(s) - 3) / 0.01); if (b >= 0 && b < 280) { s.h[b]++; s.N++; } } }
      else { s.hold += dt; if (s.hold > 4) this.reset(s); }
      s.next -= dt; if (s.next <= 0) { s.next = 0.2; s.p.push({ x: 62, y: 64 + Math.random() * 40, v: 230 }); }
      for (const q of s.p) { if (s.mode) { q.v = Math.max(90, q.v - dt * 160); q.y += gauss() * 10 * dt; } q.x += q.v * dt; } s.p = s.p.filter(q => q.x < 208);
    }
    rrect(40, 36, 190, 96, 8); g.fillStyle = C.surface; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.4; g.stroke();
    if (s.mode) { g.fillStyle = C.muted; g.globalAlpha = 0.5; for (const q of s.dots) g.fillRect(q[0], q[1], 1.6, 1.6); g.globalAlpha = 1; }
    g.fillStyle = C.alpha; g.fillRect(56, 58, 5, 52); g.fillStyle = C.ink; g.fillRect(209, 54, 6, 60);
    txt(L.source, 58, 126, { size: 8.5, color: C.muted, align: 'center' }); txt(L.aDet, 224, 126, { size: 8.5, color: C.muted, align: 'right' });
    txt(s.mode ? L.aAir : L.aVac, 40, 29, { size: 9.5, w: 600 });
    for (const q of s.p) { g.globalAlpha = 0.35; line(Math.max(62, q.x - 12), q.y, q.x, q.y, C.alpha, 2.6); g.globalAlpha = 1; circle(q.x, q.y, 2.6, C.alpha); }
    this.names.forEach((q, i) => { txt(q[0], 250, 62 + i * 20, { size: 11, w: 600 }); txt(fmt(q[1], 2) + ' MeV', 296, 62 + i * 20, { size: 10, fam: 'm', color: C.muted }); });
    const x0 = 44, x1 = 388, yb = 258, X = e => x0 + (e - 3) / 2.8 * (x1 - x0); let mx = 1; for (let i = 0; i < 280; i++) if (s.h[i] > mx) mx = s.h[i];
    g.fillStyle = C.alpha; for (let i = 0; i < 280; i++) if (s.h[i]) { const hh = s.h[i] / mx * 76; g.fillRect(X(3 + i * 0.01), yb - hh, 1.3, hh); }
    line(x0, yb, x1, yb, C.muted, 1); for (let e = 3; e <= 5.5; e += 0.5) { line(X(e), yb, X(e), yb + 3, C.muted, 1); txt(fmt(e, 1), X(e), yb + 12, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); }
    txt(L.axEa, x1, 288, { size: 9.5, color: C.muted, align: 'right' });
    if (s.N > 2500) { if (s.mode) txt(L.aSmear, X(3.9), 166, { size: 10.5, w: 600, align: 'center', color: C.bad }); else this.names.forEach(q => txt(q[0], X(q[1]) - 4, 172, { size: 10.5, w: 600, align: 'center' })); }
  }
};

A.halflife = {
  cand: [['¹³⁷ᵐBa', 2.55], ['²⁰⁸Tl', 3.05], ['²¹⁴Pb', 27]],
  init(s) { this.reset(s); },
  reset(s) { s.tl = 0; s.pts = []; s.hold = 0; s.fit = null; },
  fitNow(s) {
    let sw = 0, sx = 0, sy = 0, sxx = 0, sxy = 0, n = 0;
    for (const p of s.pts) { const c = p[1] - 6; if (c <= 2) continue; const w = c * c / p[1], y = Math.log(c); sw += w; sx += w * p[0]; sy += w * y; sxx += w * p[0] * p[0]; sxy += w * p[0] * y; n++; }
    const det = sw * sxx - sx * sx; if (n < 5 || det <= 0) { s.fit = null; return; }
    const b = (sw * sxy - sx * sy) / det, a = (sy - b * sx) / sw, sb = Math.sqrt(sw / det); if (b >= 0) { s.fit = null; return; }
    s.fit = { a: a, b: b, T: -Math.LN2 / b, sT: Math.LN2 / (b * b) * sb };
  },
  draw(s, t, dt) {
    const lam = Math.LN2 / 2.552, tmax = 12;
    if (dt > 0) {
      if (s.tl < tmax) { s.tl = Math.min(tmax, s.tl + dt / 1.5); while (s.pts.length < Math.floor(s.tl * 3 + 1e-9)) { const tm = (s.pts.length + 0.5) / 3; s.pts.push([tm, poisson(950 * Math.exp(-lam * tm) + 6)]); this.fitNow(s); } }
      else { s.hold += dt; if (s.hold > 7) this.reset(s); }
    }
    const x0 = 52, x1 = 268, yb = 238, X = m => x0 + m / tmax * (x1 - x0), Y = n => yb - (Math.log10(Math.max(n, 3.2)) - 0.5) / 2.7 * 192;
    line(x0, yb, x1, yb, C.muted, 1); line(x0, yb, x0, 40, C.muted, 1);
    [10, 100, 1000].forEach(v => { line(x0, Y(v), x1, Y(v), C.line, 0.7, [2, 3]); txt(fmt(v), x0 - 4, Y(v) + 3, { size: 8.5, fam: 'm', color: C.muted, align: 'right' }); });
    for (let m = 2; m <= 12; m += 2) { line(X(m), yb, X(m), yb + 3, C.muted, 1); txt(String(m), X(m), yb + 12, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); }
    txt(L.hTime, x1, yb + 26, { size: 9.5, color: C.muted, align: 'right' }); txt(L.hCounts, 6, 24, { size: 10, color: C.muted });
    if (s.fit) { g.save(); g.beginPath(); g.rect(x0, 40, x1 - x0, yb - 40); g.clip(); g.beginPath(); for (let i = 0; i <= 48; i++) { const m = i / 4, y = Y(6 + Math.exp(s.fit.a + s.fit.b * m)); i ? g.lineTo(X(m), y) : g.moveTo(X(m), y); } g.strokeStyle = C.alpha; g.lineWidth = 1.8; g.stroke(); g.restore(); }
    for (const p of s.pts) { const sd = Math.sqrt(Math.max(p[1], 1)); line(X(p[0]), Y(p[1] - sd), X(p[0]), Y(p[1] + sd), C.accent, 1); circle(X(p[0]), Y(p[1]), 2.3, C.accent); }
    line(X(s.tl), yb, X(s.tl), yb - 5, C.ink, 1.5);
    txt('t = ' + fmt(s.tl, 1) + ' min', 284, 40, { size: 10.5, fam: 'm', color: C.muted });
    txt('T½ =', 284, 70, { size: 10.5, color: C.muted });
    txt(s.fit ? fmt(s.fit.T, 2) + ' ± ' + fmt(s.fit.sT, 2) + ' min' : '…', 284, 90, { size: 13, w: 600 });
    txt(L.hCand, 284, 128, { size: 9.5, color: C.muted });
    const end = s.tl >= tmax && s.fit; let best = -1; if (end) { let bd = 1e9; this.cand.forEach((q, i) => { const dd = Math.abs(q[1] - s.fit.T); if (dd < bd) { bd = dd; best = i; } }); if (bd > 3 * s.fit.sT + 0.05) best = -1; }
    this.cand.forEach((q, i) => { const on = i === best; txt(q[0], 284, 148 + i * 20, { size: 11, w: on ? 600 : 400, color: on ? C.good : C.ink }); txt(fmt(q[1], q[1] < 10 ? 2 : 0) + ' min' + (on ? '  ✓' : ''), 330, 148 + i * 20, { size: 10, fam: 'm', color: on ? C.good : C.muted }); });
  }
};

/* ---------- fifth batch: the instruments, one by one ---------- */
function pulseTrace(pl, now, x0, x1, yb, amp, win, col) {
  g.beginPath(); g.moveTo(x0, yb);
  pl.map(p => [x1 - (now - p[0]) / win * (x1 - x0), p[1]]).filter(p => p[0] > x0).sort((a, b) => a[0] - b[0]).forEach(p => { g.lineTo(p[0], yb); g.lineTo(p[0], yb - p[1] * amp); g.quadraticCurveTo(p[0] + 2, yb - 3, Math.min(x1, p[0] + 10), yb); });
  g.lineTo(x1, yb); g.strokeStyle = col || C.accent; g.lineWidth = 1.4; g.lineJoin = 'round'; g.stroke();
}
function histBars(h, x0, yb, w, hmax, col, log) {
  let mx = 1; for (let i = 0; i < h.length; i++) if (h[i] > mx) mx = h[i]; const bw = w / h.length, lm = Math.log10(mx + 1);
  g.fillStyle = col; for (let i = 0; i < h.length; i++) if (h[i]) { const hh = (log ? Math.log10(h[i] + 1) / lm : h[i] / mx) * hmax; g.fillRect(x0 + i * bw, yb - hh, Math.max(0.9, bw - 0.4), hh); }
  line(x0, yb, x0 + w, yb, C.muted, 1);
}
function wl2rgb(w) {
  let r = 0, gr = 0, b = 0;
  if (w < 440) { r = (440 - w) / 60; b = 1; } else if (w < 490) { gr = (w - 440) / 50; b = 1; } else if (w < 510) { gr = 1; b = (510 - w) / 20; } else if (w < 580) { r = (w - 510) / 70; gr = 1; } else if (w < 645) { r = 1; gr = (645 - w) / 65; } else r = 1;
  const f = w < 420 ? 0.45 + 0.55 * (w - 380) / 40 : w > 700 ? 0.45 + 0.55 * (780 - w) / 80 : 1, c = v => Math.round(255 * Math.min(1, Math.max(0, v)) * f);
  return 'rgb(' + c(r) + ',' + c(gr) + ',' + c(b) + ')';
}
function plasma(x, y, rx, ry, t) {
  const k = 1 + 0.06 * Math.sin(t * 17) + 0.04 * Math.sin(t * 29);
  [[1.25, C.accent, 0.22], [0.85, C.alpha, 0.55], [0.45, '#ffffff', 0.9]].forEach(q => { g.globalAlpha = q[2]; g.fillStyle = q[1]; g.beginPath(); g.ellipse(x, y, rx * q[0] * k, ry * q[0] * k, 0, 0, TAU); g.fill(); }); g.globalAlpha = 1;
}

A.gasbeta = {
  init(s) { s.h = new Uint16Array(60); s.pl = []; s.tl = 0; s.ev = []; s.next = 0.4; s.acc = 0; },
  amp(a) { return a ? clamp(0.8 + gauss() * 0.07, 0.5, 1.15) : clamp(0.15 + gauss() * 0.05, 0.03, 0.4); },
  put(s, v) { const b = Math.floor(v / 0.02); if (b >= 0 && b < 60) s.h[b]++; },
  draw(s, t, dt) {
    if (dt > 0) {
      s.tl += dt; s.acc += dt * 25; while (s.acc >= 1) { s.acc--; this.put(s, this.amp(Math.random() < 0.3)); }
      s.next -= dt; if (s.next <= 0) { s.next = 0.85; const a = Math.random() < 0.35; s.ev.push({ a: a, x: 172 + Math.random() * 56, t: 0, ang: (Math.random() - 0.5) * 0.9, h: this.amp(a), done: false }); }
      for (const e of s.ev) { e.t += dt; if (!e.done && e.t > 0.7) { e.done = true; s.pl.push([s.tl, e.h]); this.put(s, e.h); } }
      s.ev = s.ev.filter(e => e.t < 1.3); s.pl = s.pl.filter(p => s.tl - p[0] < 7);
    }
    g.fillStyle = C.line; g.globalAlpha = 0.3; g.fillRect(110, 56, 180, 74); g.globalAlpha = 1;
    g.beginPath(); g.moveTo(110, 130); g.lineTo(110, 56); g.lineTo(290, 56); g.lineTo(290, 130); g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke(); line(110, 130, 290, 130, C.ink, 1, [3, 2]);
    line(118, 93, 282, 93, C.proton, 1.4);
    arrow(84, 66, 108, 66, C.muted, 1.2, 5); arrow(292, 66, 316, 66, C.muted, 1.2, 5);
    for (let i = 0; i < 7; i++) { const x = 112 + ((t * 30 + i * 26) % 176); circle(x, 64 + Math.sin(i * 2.1) * 3, 1.3, C.muted); }
    txt(L.gGas, 200, 46, { size: 9.5, color: C.muted, align: 'center' }); txt(L.gWire, 200, 86, { size: 9, color: C.proton, align: 'center' }); txt(L.gWin, 296, 133, { size: 9, color: C.muted });
    g.beginPath(); g.moveTo(160, 142); g.lineTo(164, 152); g.lineTo(236, 152); g.lineTo(240, 142); g.strokeStyle = C.ink; g.lineWidth = 1.4; g.stroke(); line(168, 149, 232, 149, C.alpha, 2.5);
    txt(L.gSample, 154, 151, { size: 9, color: C.muted, align: 'right' });
    for (const e of s.ev) {
      const len = e.a ? 30 : 78, ux = Math.sin(e.ang), uy = -Math.cos(e.ang), f = clamp(e.t / 0.22, 0, 1), col = e.a ? C.alpha : C.beta, n = e.a ? 12 : 5;
      g.globalAlpha = Math.max(0, 1 - e.t / 1.1); line(e.x, 148, e.x + ux * len * f, 148 + uy * len * f, col, e.a ? 2.6 : 1); g.globalAlpha = 1;
      if (e.t < 0.25) circle(e.x + ux * len * f, 148 + uy * len * f, e.a ? 3.4 : 2.2, col);
      for (let i = 0; i < n; i++) { const d0 = 20 + (len - 20) * (i + 0.5) / n, px = e.x + ux * d0, py = 148 + uy * d0, fd = clamp((e.t - 0.22) / 0.38, 0, 1); if (e.t > 0.2 && fd < 1 && py < 130) circle(px, py + (93 - py) * fd, 1.5, C.beta); }
      if (e.t > 0.58 && e.t < 0.85) { const a = 1 - (e.t - 0.58) / 0.27, cxx = e.x + ux * (e.a ? 30 : 52); g.globalAlpha = a; circle(cxx, 93, (e.a ? 14 : 6) * (1 - a * 0.5), null, C.alpha, e.a ? 3 : 1.6); g.globalAlpha = 1; }
    }
    txt(L.dSignal, 20, 196, { size: 9, color: C.muted }); pulseTrace(s.pl, s.tl, 20, 185, 256, 50, 7);
    txt(L.dHist, 215, 196, { size: 9, color: C.muted }); histBars(s.h, 215, 256, 170, 46, C.accent);
    txt('β', 215 + 170 * 0.15 / 1.2, 270, { size: 11, w: 600, color: C.beta, align: 'center' }); txt('α', 215 + 170 * 0.8 / 1.2, 270, { size: 11, w: 600, color: C.alpha, align: 'center' });
    line(215 + 170 * 0.45 / 1.2, 204, 215 + 170 * 0.45 / 1.2, 256, C.muted, 1, [3, 3]);
  }
};

A.nai = {
  init(s) { s.h = new Uint16Array(60); s.pl = []; s.tl = 0; s.ev = null; s.next = 0.4; s.acc = 0; },
  amp() { return clamp(0.85 + gauss() * 0.045, 0.4, 1.19); },
  put(s, v) { const b = Math.floor(v / 0.02); if (b >= 0 && b < 60) s.h[b]++; },
  draw(s, t, dt) {
    if (dt > 0) {
      s.tl += dt; s.acc += dt * 25; while (s.acc >= 1) { s.acc--; this.put(s, this.amp()); }
      s.next -= dt; if (s.next <= 0) { s.next = 2.3; s.ev = { t: 0, x: 62 + Math.random() * 46, y: 88 + Math.random() * 36, h: this.amp(), done: false }; }
      if (s.ev) { s.ev.t += dt; if (!s.ev.done && s.ev.t > 1.3) { s.ev.done = true; s.pl.push([s.tl, s.ev.h]); this.put(s, s.ev.h); } }
      s.pl = s.pl.filter(p => s.tl - p[0] < 7);
    }
    rrect(36, 64, 96, 84, 5); g.fillStyle = C.alpha; g.globalAlpha = 0.16; g.fill(); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 1.4; g.stroke(); txt(L.nCrys, 36, 56, { size: 9.5, w: 600 });
    rrect(132, 70, 222, 72, 8); g.fillStyle = C.surface; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.4; g.stroke(); line(137, 76, 137, 136, C.gamma, 3.5);
    const dy = k => [166 + k * 24, k % 2 ? 128 : 84]; for (let k = 0; k < 7; k++) { const p = dy(k); line(p[0] - 8, p[1] + (k % 2 ? 3 : -3), p[0] + 8, p[1] + (k % 2 ? -3 : 3), C.muted, 2.5); }
    line(340, 86, 340, 126, C.ink, 3);
    txt(L.nCath, 137, 157, { size: 9, color: C.gamma, align: 'center' }); txt(L.nDyn, 238, 157, { size: 9, color: C.muted, align: 'center' }); txt(L.nAnode, 340, 157, { size: 9, color: C.muted, align: 'center' });
    const e = s.ev;
    if (e && e.t < 1.7) {
      const u = e.t;
      if (u < 0.2) { const hx = 4 + (e.x - 4) * u / 0.2; wavy(Math.max(4, hx - 26), e.y, hx, e.y, 3, 7, -u * 40, C.gamma, 1.6); }
      if (u > 0.18 && u < 0.3) circle(e.x, e.y, 3 + (u - 0.18) * 80, null, C.alpha, 2);
      if (u > 0.2 && u < 0.75) for (let i = 0; i < 16; i++) { const a = i * 0.3927 + 0.2, d = (u - 0.2) * 190, px = e.x + Math.cos(a) * d, py = e.y + Math.sin(a) * d; if (px > 38 && px < 136 && py > 66 && py < 146) circle(px, py, 1.6, C.alpha); }
      if (u > 0.5) {
        const st = (u - 0.5) / 0.09, k = Math.floor(st), f = st - k, pts = [[137, 106]].concat([0, 1, 2, 3, 4, 5, 6].map(dy)).concat([[340, 106]]);
        if (k < pts.length - 1) { const a = pts[k], b = pts[k + 1], cnt = Math.min(14, 2 << k); for (let j = 0; j < cnt; j++) { const o = (j - (cnt - 1) / 2) * 1.6; circle(a[0] + (b[0] - a[0]) * f + o * 0.5, a[1] + (b[1] - a[1]) * f + o, 1.5, C.beta); } }
        else if (u < 1.5) circle(340, 106, 4 + (u - 1.3) * 30, null, C.beta, 1.5);
      }
    }
    txt(L.dSignal, 20, 196, { size: 9, color: C.muted }); pulseTrace(s.pl, s.tl, 20, 185, 256, 48, 7);
    txt(L.dHist, 215, 196, { size: 9, color: C.muted }); histBars(s.h, 215, 256, 170, 46, C.accent);
    txt('662 keV', 215 + 170 * 0.85 / 1.2, 270, { size: 9, fam: 'm', color: C.muted, align: 'center' });
  }
};

A.hpge = {
  init(s) { s.mode = s.mode || 0; this.reset(s); },
  reset(s) { s.h = new Uint16Array(60); s.pl = []; s.tl = 0; s.ev = null; s.next = 0.4; s.acc = 0; },
  amp(s) { return s.mode ? clamp(0.85 + gauss() * 0.2, 0.05, 1.19) : 0.85 + gauss() * 0.003; },
  put(s, v) { const b = Math.floor(v / 0.02); if (b >= 0 && b < 60) s.h[b]++; },
  draw(s, t, dt) {
    const warm = s.mode === 1;
    if (dt > 0) {
      s.tl += dt; s.acc += dt * 25; while (s.acc >= 1) { s.acc--; this.put(s, this.amp(s)); if (warm) this.put(s, Math.abs(gauss()) * 0.25); }
      s.next -= dt; if (s.next <= 0) { s.next = 1.9; s.ev = { t: 0, x: 92 + Math.random() * 90, y: 76 + Math.random() * 30, h: this.amp(s), done: false }; }
      if (s.ev) { s.ev.t += dt; if (!s.ev.done && s.ev.t > 0.6) { s.ev.done = true; s.pl.push([s.tl, s.ev.h]); this.put(s, s.ev.h); } }
      s.pl = s.pl.filter(p => s.tl - p[0] < 6);
    }
    rrect(60, 52, 150, 78, 4); g.fillStyle = C.line; g.globalAlpha = 0.65; g.fill(); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 1.4; g.stroke();
    line(66, 56, 204, 56, C.proton, 3); line(66, 126, 204, 126, C.beta, 3); txt('+' + fmt(3000) + ' V', 66, 46, { size: 9.5, fam: 'm', color: C.proton }); txt(L.hCrys, 135, 95, { size: 9.5, color: C.muted, align: 'center' });
    g.fillStyle = C.alpha; g.fillRect(126, 130, 18, 36); rrect(86, 164, 98, 62, 8); g.fillStyle = C.surface; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.4; g.stroke();
    if (!warm) { g.save(); rrect(86, 164, 98, 62, 8); g.clip(); g.fillStyle = C.accent; g.globalAlpha = 0.3; g.beginPath(); g.moveTo(86, 184); for (let x = 86; x <= 184; x += 4) g.lineTo(x, 182 + 1.8 * Math.sin(x * 0.2 + t * 3)); g.lineTo(184, 230); g.lineTo(86, 230); g.closePath(); g.fill(); g.restore(); g.globalAlpha = 1; g.fillStyle = C.alpha; g.fillRect(126, 164, 18, 40); }
    txt(warm ? L.hWarm : L.hLN, 135, 242, { size: 9.5, w: 600, color: warm ? C.bad : C.accent, align: 'center' });
    if (warm) for (let i = 0; i < 34; i++) { const x = 64 + ((i * 53.7) % 142), ph = (t * (0.9 + (i % 5) * 0.25) + i * 0.37) % 1, y0 = 60 + ((i * 29.3) % 62); circle(x, i % 2 ? y0 + (58 - y0) * ph : y0 + (124 - y0) * ph, 1.4, i % 2 ? C.beta : C.proton); }
    const e = s.ev;
    if (e && e.t < 1.2) {
      const u = e.t; if (u < 0.2) { const hx = 6 + (e.x - 6) * u / 0.2; wavy(Math.max(6, hx - 26), e.y, hx, e.y, 3, 7, -u * 40, C.gamma, 1.6); }
      const v = clamp((u - 0.2) / 0.28, 0, 1); if (u > 0.2 && v < 1) for (let i = 0; i < 22; i++) { const x = e.x + Math.sin(i * 12.9) * 9, y = e.y + Math.cos(i * 7.7) * 6; circle(x + 1.5, y + (58 - y) * v, 1.5, C.beta); circle(x - 1.5, y + (124 - y) * v, 1.5, C.proton); }
    }
    line(210, 91, 230, 91, C.ink, 1.2); g.beginPath(); g.moveTo(230, 81); g.lineTo(248, 91); g.lineTo(230, 101); g.closePath(); g.strokeStyle = C.ink; g.lineWidth = 1.3; g.stroke(); line(248, 91, 262, 91, C.ink, 1.2);
    rrect(262, 52, 130, 70, 5); g.strokeStyle = C.line; g.lineWidth = 1; g.stroke(); txt(L.dSignal, 262, 46, { size: 9, color: C.muted });
    if (warm) { g.beginPath(); for (let x = 266; x <= 388; x += 2.5) { const y = 112 - Math.abs(gauss()) * 9; x === 266 ? g.moveTo(x, y) : g.lineTo(x, y); } g.strokeStyle = C.bad; g.lineWidth = 1; g.globalAlpha = 0.7; g.stroke(); g.globalAlpha = 1; }
    pulseTrace(s.pl, s.tl, 266, 388, 112, 46, 6);
    txt(L.hSpec, 262, 146, { size: 9, color: C.muted }); histBars(s.h, 262, 232, 130, 76, C.accent);
    txt('662 keV', 262 + 130 * 0.85 / 1.2, 246, { size: 9, fam: 'm', color: C.muted, align: 'center' });
  }
};

A.lsc = {
  init(s) { s.mode = s.mode || 0; this.reset(s); },
  reset(s) { s.Q = s.mode ? 156.5 : 18.6; s.h = new Uint16Array(64); s.ev = null; s.next = 0.3; s.acc = 0; s.N = 0; s.wmax = 0; for (let i = 1; i < 200; i++) s.wmax = Math.max(s.wmax, A.beta.w(s.Q * i / 200, s.Q)); s.wmax *= 1.02; },
  sample(s) { for (;;) { const T = Math.random() * s.Q; if (Math.random() * s.wmax < A.beta.w(T, s.Q)) return T; } },
  draw(s, t, dt) {
    const LX = e => Math.log10(e / 0.5) / Math.log10(600);
    if (dt > 0) {
      s.acc += dt * 160; while (s.acc >= 1) { s.acc--; const b = Math.floor(LX(this.sample(s)) * 64); if (b >= 0 && b < 64) s.h[b]++; }
      s.next -= dt; if (s.next <= 0) { s.next = 1.25; const real = Math.random() < 0.75; s.ev = { t: 0, real: real, side: Math.random() < 0.5 ? -1 : 1, x: 184 + Math.random() * 32, y: 90 + Math.random() * 38, done: false }; }
      if (s.ev) { s.ev.t += dt; if (!s.ev.done && s.ev.t > 0.62) { s.ev.done = true; if (s.ev.real) s.N++; } }
    }
    rrect(30, 42, 340, 104, 8); g.fillStyle = C.surface; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
    g.fillStyle = C.alpha; g.globalAlpha = 0.28; g.fillRect(178, 82, 44, 54); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 1.3; g.strokeRect(178, 62, 44, 74); g.fillStyle = C.ink; g.fillRect(174, 54, 52, 9);
    txt(L.lVial, 200, 34, { size: 9.5, color: C.muted, align: 'center' });
    const e = s.ev, lit = (side) => e && e.t > 0.12 && e.t < 0.5 && (e.real || e.side === side);
    [-1, 1].forEach(sd => { const x = sd < 0 ? 52 : 240; rrect(x, 78, 108, 44, 6); g.fillStyle = C.stage; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.3; g.stroke(); line(sd < 0 ? 158 : 242, 82, sd < 0 ? 158 : 242, 118, lit(sd) ? C.alpha : C.gamma, 3.5); txt(L.dPmt, x + 54, 104, { size: 8.5, color: C.muted, align: 'center' }); });
    g.strokeStyle = C.muted; g.lineWidth = 1.2; g.beginPath(); g.moveTo(106, 122); g.lineTo(106, 165); g.lineTo(166, 165); g.moveTo(294, 122); g.lineTo(294, 165); g.lineTo(234, 165); g.stroke();
    let res = 0;
    if (e && e.t < 1.2) {
      const u = e.t;
      if (e.real && u < 0.4) { circle(e.x, e.y, 2 + u * 20, null, C.beta, 1.5 * (1 - u / 0.4)); for (let i = 0; i < 12; i++) { const a = i * 0.5236 + 0.3, d = u * 150, px = e.x + Math.cos(a) * d, py = e.y + Math.sin(a) * d; if (px > 160 && px < 240 && py > 64 && py < 136) circle(px, py, 1.5, C.alpha); } }
      if (u > 0.2 && u < 0.62) { const f = (u - 0.2) / 0.42; [-1, 1].forEach(sd => { if (!e.real && e.side !== sd) return; const x0 = sd < 0 ? 106 : 294, d = f * 103, px = d < 43 ? x0 : x0 - sd * (d - 43), py = d < 43 ? 122 + d : 165; circle(px, py, 3, C.accent); }); }
      if (u > 0.62) res = e.real ? 1 : -1;
    }
    rrect(166, 160, 68, 24, 5); g.fillStyle = res > 0 ? C.good : res < 0 ? C.bad : C.stage; g.globalAlpha = res ? 0.25 : 1; g.fill(); g.globalAlpha = 1; g.strokeStyle = res > 0 ? C.good : res < 0 ? C.bad : C.ink; g.lineWidth = 1.4; g.stroke();
    txt(L.lCoin, 200, 176, { size: 9.5, w: 600, align: 'center' });
    if (res) txt(res > 0 ? '✓ ' + L.lYes : '✗ ' + L.lNo, 242, 182, { size: 10, w: 600, color: res > 0 ? C.good : C.bad });
    txt('N = ' + s.N, 158, 182, { size: 10.5, fam: 'm', align: 'right' });
    histBars(s.h, 44, 262, 344, 56, C.beta);
    [1, 10, 100].forEach(v => { const x = 44 + LX(v) * 344; line(x, 262, x, 265, C.muted, 1); txt(String(v), x, 274, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); });
    txt((s.mode ? '¹⁴C' : '³H') + ' · E max = ' + fmt(s.Q, 1) + ' keV', 44, 204, { size: 10.5, w: 600 }); txt(L.lAxis, 388, 288, { size: 9.5, color: C.muted, align: 'right' });
  }
};

A.icpoes = {
  lines: [[393.4, 'Ca', 1], [396.8, 'Ca', 0.8], [422.7, 'Ca', 0.55], [407.8, 'Sr', 0.9], [421.6, 'Sr', 0.7], [460.7, 'Sr', 0.5], [589.3, 'Na', 1], [766.5, 'K', 0.7], [769.9, 'K', 0.6]],
  labels: [[395.1, 'Ca', 0], [407.8, 'Sr', 1], [422.7, 'Ca', 0], [460.7, 'Sr', 1], [589.3, 'Na', 0], [768.2, 'K', 0]],
  init(s) {},
  draw(s, t) {
    const X = w => 44 + (w - 380) / 400 * 344, gx = 262, gy = 92;
    g.strokeStyle = C.ink; g.lineWidth = 1.4; g.strokeRect(48, 104, 36, 62); line(60, 104, 60, 166, C.muted, 1); line(72, 104, 72, 166, C.muted, 1);
    for (let k = 0; k < 3; k++) { line(42, 110 + k * 9, 48, 110 + k * 9, C.alpha, 3); line(84, 110 + k * 9, 90, 110 + k * 9, C.alpha, 3); }
    for (let i = 0; i < 6; i++) { const ph = (t * 0.9 + i / 6) % 1; circle(66 + Math.sin(i * 3.1) * 3, 166 - ph * 66, 1.5, C.accent); }
    line(20, 186, 66, 166, C.muted, 1.4); g.fillStyle = C.stage; g.globalAlpha = 0.9; g.fillRect(8, 184, tw(L.oMist, 9) + 8, 12); g.globalAlpha = 1; txt(L.oMist, 12, 193.5, { size: 9, color: C.muted });
    plasma(66, 78, 15, 30, t); txt(L.oPlasma, 92, 44, { size: 9.5, w: 600 });
    g.globalAlpha = 0.55; line(84, 80, gx, gy, C.alpha, 3); g.globalAlpha = 1; line(170, 70, 170, 82, C.ink, 2.5); line(170, 90, 170, 102, C.ink, 2.5);
    g.save(); g.translate(gx, gy); g.rotate(-0.45); g.fillStyle = C.muted; g.fillRect(-4, -24, 8, 48); for (let k = -20; k <= 20; k += 5) line(-4, k, 4, k, C.stage, 1); g.restore(); txt(L.oGrat, gx + 14, 70, { size: 9.5, color: C.muted });
    for (const q of this.lines) { g.globalAlpha = 0.55 * q[2]; line(gx, gy + 6, X(q[0]), 198, wl2rgb(q[0]), 1.2); }
    g.globalAlpha = 1; g.fillStyle = '#0b1016'; g.fillRect(44, 198, 344, 30);
    for (const q of this.lines) { g.globalAlpha = q[2] * (0.8 + 0.2 * Math.sin(t * 9 + q[0])); g.fillStyle = wl2rgb(q[0]); g.fillRect(X(q[0]) - 1.2, 199, 2.4, 28); }
    g.globalAlpha = 1; for (let w = 400; w <= 700; w += 100) { line(X(w), 228, X(w), 232, C.muted, 1); txt(String(w), X(w), 241, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); }
    for (const q of this.labels) { const y = q[2] ? 270 : 257; line(X(q[0]), 229, X(q[0]), y - 9, C.muted, 0.7); txt(q[1], X(q[0]), y, { size: 10.5, w: 600, align: 'center' }); }
    txt(L.oWl, 388, 288, { size: 9.5, color: C.muted, align: 'right' });
  }
};

A.icpms = {
  masses: [[238, 0.992742, 0.5], [235, 0.007204, 0.3], [234, 0.000054, 0.2]],
  init(s) { s.ions = []; s.acc = 0; s.tl = 0; s.cnt = { 238: 0, 235: 0, 234: 0 }; },
  draw(s, t, dt) {
    const sel = this.masses[Math.floor(s.tl / 5) % 3][0], colOf = m => m === 238 ? C.accent : m === 235 ? C.alpha : C.betap;
    if (dt > 0) {
      s.tl += dt; if (s.tl > 45) { s.tl = 0; s.cnt = { 238: 0, 235: 0, 234: 0 }; }
      s.acc += dt * 13; while (s.acc >= 1) { s.acc--; let r = Math.random(), m = 238; for (const q of this.masses) { if (r < q[2]) { m = q[0]; break; } r -= q[2]; } s.ions.push({ x: 58, y0: 84 + Math.random() * 12, m: m, ph: Math.random() * TAU, sg: Math.random() < 0.5 ? -1 : 1 }); }
      for (const q of s.ions) q.x += dt * 150; s.ions = s.ions.filter(q => { if (q.x > 352) return false; if (q.m !== sel && q.x > 150 && 3 * Math.exp((q.x - 150) / 30) > 17) return false; return true; });
      for (const q of this.masses) if (q[0] === sel) s.cnt[sel] += dt * 2e5 * q[1];
    }
    plasma(42, 90, 24, 13, t); txt(L.mPlasma, 14, 62, { size: 9, color: C.muted });
    rrect(98, 56, 290, 68, 8); g.strokeStyle = C.muted; g.lineWidth = 1; g.setLineDash([4, 3]); g.stroke(); g.setLineDash([]); txt(L.mVac, 384, 49, { size: 9, color: C.muted, align: 'right' });
    g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.moveTo(82, 62); g.lineTo(98, 87); g.moveTo(82, 118); g.lineTo(98, 93); g.moveTo(106, 70); g.lineTo(118, 87.5); g.moveTo(106, 110); g.lineTo(118, 92.5); g.stroke(); txt(L.mCones, 100, 138, { size: 9, color: C.muted, align: 'center' });
    g.fillStyle = C.muted; g.fillRect(150, 66, 150, 7); g.fillRect(150, 107, 150, 7); txt(L.mQuad, 225, 49, { size: 9.5, w: 600, align: 'center' });
    g.globalAlpha = 0.5; for (let x = 156; x < 300; x += 12) { const a = Math.sin(t * 14 + x * 0.3) * 5; line(x, 76, x, 76 + Math.abs(a), a > 0 ? C.proton : C.beta, 1.5); line(x, 104, x, 104 - Math.abs(a), a > 0 ? C.beta : C.proton, 1.5); } g.globalAlpha = 1;
    g.fillStyle = C.ink; g.fillRect(352, 72, 14, 36); txt(L.mDetI, 359, 138, { size: 9, color: C.muted, align: 'center' });
    for (const q of s.ions) {
      let y = q.y0; if (q.x > 76) y = 90 + (q.y0 - 90) * Math.max(0, 1 - (q.x - 76) / 40);
      if (q.x > 150) y = 90 + (q.m === sel ? 4 * Math.sin((q.x - 150) * 0.22 + q.ph) * Math.min(1, (q.x - 150) / 20) * (q.x > 300 ? Math.max(0, 1 - (q.x - 300) / 30) : 1) : q.sg * 3 * Math.exp((q.x - 150) / 30) * Math.abs(Math.sin((q.x - 150) * 0.22 + q.ph)));
      circle(q.x, y, 2.2, colOf(q.m));
    }
    txt(L.mSel + colon() + sel + ' u', 225, 138, { size: 10.5, w: 600, color: colOf(sel), align: 'center' });
    const X = m => 74 + (m - 233) * 50; txt(L.mSpec, 44, 172, { size: 9.5, color: C.muted }); line(44, 258, 388, 258, C.muted, 1);
    for (let m = 233; m <= 239; m++) { line(X(m), 258, X(m), 261, C.muted, 1); txt(String(m), X(m), 271, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); }
    for (const q of this.masses) { const c = s.cnt[q[0]], hh = c > 0 ? Math.log10(c + 1) / 7 * 62 : 0; g.fillStyle = colOf(q[0]); g.fillRect(X(q[0]) - 7, 258 - hh, 14, hh); if (c >= 1) txt(fmt(Math.round(c)), X(q[0]), 252 - hh, { size: 8.5, fam: 'm', align: 'center' }); if (q[0] === sel) circle(X(q[0]), 280, 2.5, colOf(sel)); }
    txt(L.mAxis, 388, 288, { size: 9.5, color: C.muted, align: 'right' });
  }
};

/* ---------- sixth batch: detectors in more depth ---------- */

A.gasregions = {
  init(s) { s.auto = true; s.V = 0; s.tl = 0; s.ev = null; s.next = 0.3; s.last = { a: 2, b: 2 }; s.k = 0; },
  logQ(V, n0) {
    const l0 = Math.log10(n0);
    if (V < 100) return l0 + Math.log10(Math.max(V, 4) / 100);
    if (V < 350) return l0;
    if (V < 900) { const lin = l0 + (V - 350) / 550 * 4.5; if (V < 700) return lin; const w = (V - 700) / 200; return lin * (1 - w) + 9.5 * w; }
    if (V < 1300) return 9.5 + (V - 900) / 400 * 0.15;
    return 9.65 + (V - 1300) / 200 * 1.4;
  },
  region(V) { return V < 100 ? 0 : V < 350 ? 1 : V < 900 ? 2 : V < 1300 ? 3 : 4; },
  draw(s, t, dt) {
    if (s.auto) { s.tl += dt; s.V = Math.round((750 - 750 * Math.cos(s.tl * 0.16)) / 10) * 10; const el = $('grV'); if (el && dt > 0) el.value = s.V; }
    const V = s.V, reg = this.region(V), wy = 99;
    if (dt > 0) { s.next -= dt; if (s.next <= 0) { s.next = 1.6; s.k++; s.ev = { a: s.k % 2 === 0, t: 0, x: 60 + Math.random() * 100, done: false }; } if (s.ev) { s.ev.t += dt; if (!s.ev.done && s.ev.t > 0.75) { s.ev.done = true; s.last[s.ev.a ? 'a' : 'b'] = this.logQ(V, s.ev.a ? 1e5 : 1e3); } } }
    g.fillStyle = C.line; g.globalAlpha = 0.3; g.fillRect(24, 58, 170, 82); g.globalAlpha = 1; g.strokeStyle = C.ink; g.lineWidth = 1.5; g.strokeRect(24, 58, 170, 82); line(30, wy, 188, wy, C.proton, 1.4);
    if (reg === 4) { g.globalAlpha = 0.5 + 0.3 * Math.sin(t * 40); line(30, wy, 188, wy, C.alpha, 9); g.globalAlpha = 1; for (let i = 0; i < 5; i++) { const x = 34 + ((t * 97 + i * 31) % 150); line(x, wy, x + (Math.sin(t * 50 + i) * 8), i % 2 ? 60 : 138, C.alpha, 1); } }
    txt(L.grV + colon() + fmt(V) + ' V', 24, 48, { size: 12, w: 600 });
    const e = s.ev;
    if (e && e.t < 1.4) {
      const col = e.a ? C.alpha : C.beta, n = e.a ? 12 : 5, f = clamp(e.t / 0.15, 0, 1);
      g.globalAlpha = Math.max(0, 1 - e.t / 1.2); line(e.x, 60, e.x, 60 + 78 * f, col, e.a ? 2.6 : 1); g.globalAlpha = 1;
      const D = clamp(70 / Math.max(V, 25), 0.18, 2.2), fd = clamp((e.t - 0.15) / D, 0, 1);
      for (let i = 0; i < n; i++) { const y0 = 64 + 70 * (i + 0.5) / n, lost = reg === 0 && ((i * 37) % 100) > V * 0.7; if (lost && fd > 0.35) continue; if (e.t > 0.15 && fd < 1) circle(e.x + Math.sin(i * 5) * 2, y0 + (wy - y0) * fd, 1.6, C.beta); }
      if (fd >= 1 && e.t - 0.15 - D < 0.35) { const a = 1 - (e.t - 0.15 - D) / 0.35; g.globalAlpha = a; if (reg === 2) circle(e.x, wy, 3 + (V - 350) / 550 * 10, null, C.alpha, 2.4); if (reg === 3) line(30, wy, 188, wy, C.alpha, 8); g.globalAlpha = 1; }
    }
    txt(L.grPulse, 24, 162, { size: 9, color: C.muted });
    [['a', 'α', C.alpha, 62], ['b', 'β', C.beta, 122]].forEach(q => { const h = clamp((s.last[q[0]] - 2) / 9.5, 0, 1) * 84; g.fillStyle = q[2]; g.fillRect(q[3], 262 - h, 34, h); txt(q[1], q[3] + 17, 277, { size: 12, w: 600, color: q[2], align: 'center' }); }); line(40, 262, 180, 262, C.muted, 1);
    const X = v => 222 + v / 1500 * 164, Y = l => 240 - (l - 2) / 9.6 * 180, b = [0, 100, 350, 900, 1300, 1500];
    g.fillStyle = C.accent; g.globalAlpha = 0.12; g.fillRect(X(b[reg]), 58, X(b[reg + 1]) - X(b[reg]), 182); g.globalAlpha = 1;
    for (let i = 1; i < 5; i++) line(X(b[i]), 58, X(b[i]), 240, C.line, 0.8, [2, 3]);
    ['I', 'II', 'III', 'IV', 'V'].forEach((r, i) => txt(r, (X(b[i]) + X(b[i + 1])) / 2, 53, { size: 9, fam: 'm', w: i === reg ? 600 : 400, color: i === reg ? C.ink : C.muted, align: 'center' }));
    line(222, 240, 386, 240, C.muted, 1); line(222, 240, 222, 58, C.muted, 1);
    [[1e5, C.alpha, 'α'], [1e3, C.beta, 'β']].forEach(q => { g.beginPath(); for (let v = 4; v <= 1500; v += 8) { const y = Math.max(60, Y(this.logQ(v, q[0]))); v === 4 ? g.moveTo(X(v), y) : g.lineTo(X(v), y); } g.strokeStyle = q[1]; g.lineWidth = 1.8; g.stroke(); circle(X(V), Math.max(60, Y(this.logQ(Math.max(V, 4), q[0]))), 3.2, q[1], C.stage, 1); txt(q[2], X(210), Y(Math.log10(q[0])) - 5, { size: 10, w: 600, color: q[1] }); });
    line(X(V), 58, X(V), 240, C.ink, 0.8);
    [0, 500, 1000, 1500].forEach(v => txt(v === 1500 ? '1500 V' : String(v), X(v), 251, { size: 8, fam: 'm', color: C.muted, align: v === 1500 ? 'right' : 'center' }));
    txt(L.grNames[reg], 304, 272, { size: 11, w: 600, align: 'center', color: reg === 4 ? C.bad : C.ink });
  }
};

A.junction = {
  init(s) { s.auto = true; s.V = 0; s.tl = 0; s.ev = []; s.next = 0.4; s.hist = []; },
  draw(s, t, dt) {
    if (s.auto) { s.tl += dt; s.V = Math.round((2000 - 2000 * Math.cos(s.tl * 0.17)) / 50) * 50; const el = $('jV'); if (el && dt > 0) el.value = s.V; }
    const x0 = 40, x1 = 360, xj = 66, frac = Math.sqrt(s.V / 4000), xd = xj + Math.max(4, (x1 - xj) * frac);
    if (dt > 0) { s.next -= dt; if (s.next <= 0) { s.next = 0.8; const x = 76 + Math.random() * 276, ok = x < xd; s.ev.push({ x: x, y: 78 + Math.random() * 54, t: 0, ok: ok }); s.hist.push(ok ? 1 : 0); if (s.hist.length > 20) s.hist.shift(); } for (const e of s.ev) e.t += dt; s.ev = s.ev.filter(e => e.t < 1.3); }
    g.fillStyle = C.proton; g.globalAlpha = 0.3; g.fillRect(x0, 60, xj - x0, 90); g.fillStyle = C.beta; g.globalAlpha = 0.14; g.fillRect(xd, 60, x1 - xd, 90); g.globalAlpha = 1;
    g.strokeStyle = C.ink; g.lineWidth = 1.5; g.strokeRect(x0, 60, x1 - x0, 90); line(xj, 60, xj, 150, C.muted, 1); line(xd, 60, xd, 150, C.accent, 1.5, [4, 3]);
    line(x0, 62, x0, 148, C.beta, 4); line(x1, 62, x1, 148, C.proton, 4); txt('−', 26, 110, { size: 14, w: 600, color: C.beta }); txt('+', 366, 110, { size: 14, w: 600, color: C.proton });
    txt('+' + fmt(s.V) + ' V', x1, 50, { size: 11, fam: 'm', w: 500, color: C.proton, align: 'right' });
    for (let i = 0; i < 40; i++) { const fx = ((i * 0.6180339) % 1), x = xj + 6 + fx * (x1 - xj - 12); if (x < xd + 4) continue; circle(x + Math.sin(t * 3 + i) * 2.5, 68 + ((i * 29.7) % 74) + Math.cos(t * 2.3 + i * 2) * 2.5, 1.7, C.beta); }
    if (xd - xj > 70) { txt(L.jDep, (xj + xd) / 2, 54, { size: 9.5, w: 600, color: C.accent, align: 'center' }); for (let x = xj + 20; x < xd - 24; x += 46) arrow(x + 18, 142, x, 142, C.accent, 1, 4); }
    if (x1 - xd > 60) txt(L.jFree, (xd + x1) / 2, 166, { size: 9, color: C.beta, align: 'center' });
    for (const e of s.ev) {
      const u = e.t; if (u < 0.15) { const hx = 4 + (e.x - 4) * u / 0.15; wavy(Math.max(4, hx - 24), e.y, hx, e.y, 3, 7, -u * 40, C.gamma, 1.6); continue; }
      const v = (u - 0.15) / 0.4;
      for (let i = 0; i < 7; i++) { const ox = Math.sin(i * 9.1) * 6, oy = Math.cos(i * 5.3) * 6; if (e.ok) { if (v < 1) { circle(e.x + ox + (x1 - e.x) * v * 0.9, e.y + oy, 1.6, C.beta); circle(e.x + ox - (e.x - xj) * v, e.y + oy, 1.6, C.proton); } } else { g.globalAlpha = Math.max(0, 1 - v * 0.8); circle(e.x + ox + 1.5, e.y + oy, 1.6, C.beta); circle(e.x + ox - 1.5, e.y + oy, 1.6, C.proton); g.globalAlpha = 1; } }
      if (u > 0.3) txt(e.ok ? '✓' : '✗', e.x, e.y - 12, { size: 13, w: 600, align: 'center', color: e.ok ? C.good : C.bad, alpha: Math.max(0, 1 - (u - 0.3) / 1) });
    }
    const okN = s.hist.reduce((a, b) => a + b, 0);
    txt(L.jFrac + colon() + fmt(frac * 100, 0) + ' %', 40, 196, { size: 11.5, w: 600, color: C.accent });
    txt(L.jDet + colon() + okN + ' / ' + s.hist.length, 40, 216, { size: 11, fam: 'm' });
    txt('✓ ' + L.jOK, 40, 244, { size: 10, color: C.good }); txt('✗ ' + L.jLost, 40, 260, { size: 10, color: C.bad });
    const px0 = 274, px1 = 386, py0 = 262, py1 = 196; line(px0, py0, px1, py0, C.muted, 1); line(px0, py0, px0, py1 - 4, C.muted, 1);
    g.beginPath(); for (let i = 0; i <= 50; i++) { const v = i / 50; i ? g.lineTo(px0 + v * (px1 - px0), py0 - Math.sqrt(v) * (py0 - py1)) : g.moveTo(px0, py0); } g.strokeStyle = C.accent; g.lineWidth = 1.8; g.stroke();
    circle(px0 + s.V / 4000 * (px1 - px0), py0 - frac * (py0 - py1), 3.5, C.accent, C.stage, 1); txt('V', px1, py0 + 12, { size: 9, color: C.muted, align: 'right' }); txt('∝ √V', px0 + 8, py1 + 4, { size: 9.5, color: C.muted });
  }
};

A.mca = {
  init(s) { s.h = new Uint16Array(32); s.p = []; s.fly = []; s.next = 0.2; s.acc = 0; s.last = null; },
  pick() { const r = Math.random(); return clamp(Math.round(r < 0.5 ? 21 + gauss() * 0.45 : r < 0.7 ? 11 + gauss() * 0.4 : 1.5 + Math.random() * 18), 0, 31); },
  draw(s, t, dt) {
    const yb0 = 140, k = 2.8, xa = 232, X = c => 44 + c * 10.75, hb = 262, sc = () => { let m = 6; for (let i = 0; i < 32; i++) if (s.h[i] > m) m = s.h[i]; return 62 / m; };
    if (dt > 0) {
      s.acc += dt * 10; while (s.acc >= 1) { s.acc--; s.h[this.pick()]++; }
      s.next -= dt; if (s.next <= 0) { s.next = 0.55 + Math.random() * 0.5; s.p.push({ x: 24, c: this.pick(), done: false }); }
      for (const q of s.p) { q.x += dt * 75; if (!q.done && q.x >= xa) { q.done = true; s.last = [q.c, 0]; s.fly.push({ c: q.c, t: 0, y0: yb0 - q.c * k }); } }
      s.p = s.p.filter(q => q.x < 262); for (const f of s.fly) { f.t += dt / 0.5; if (f.t >= 1 && !f.in) { f.in = true; s.h[f.c]++; } } s.fly = s.fly.filter(f => f.t < 1); if (s.last) s.last[1] += dt;
    }
    rrect(20, 44, 232, 104, 6); g.strokeStyle = C.line; g.lineWidth = 1; g.stroke(); txt(L.mcAmp, 20, 37, { size: 9.5, color: C.muted });
    g.save(); g.beginPath(); g.rect(22, 46, 228, 100); g.clip(); g.beginPath(); g.moveTo(22, yb0);
    s.p.slice().sort((a, b) => a.x - b.x).forEach(q => { g.lineTo(q.x - 16, yb0); g.quadraticCurveTo(q.x - 14, yb0 - q.c * k * 0.2, q.x, yb0 - q.c * k); g.lineTo(q.x + 3, yb0); });
    g.lineTo(250, yb0); g.strokeStyle = C.accent; g.lineWidth = 1.5; g.lineJoin = 'round'; g.stroke(); g.restore();
    line(xa, 48, xa, 144, C.muted, 1, [3, 3]);
    line(266, yb0, 266, yb0 - 32 * k, C.ink, 1.2); for (let c = 0; c <= 32; c += 4) { line(266, yb0 - c * k, c % 8 ? 270 : 273, yb0 - c * k, C.ink, 1); if (c % 8 === 0) txt(String(c), 277, yb0 - c * k + 3, { size: 8, fam: 'm', color: C.muted }); }
    if (s.last && s.last[1] < 1.2) { const y = yb0 - s.last[0] * k, a = Math.max(0, 1 - s.last[1] / 1.2); g.globalAlpha = a; line(xa, y, 266, y, C.alpha, 1.2, [3, 2]); circle(266, y, 3, C.alpha); g.globalAlpha = 1; }
    txt(L.mcMeas, 300, 60, { size: 9.5, color: C.muted });
    if (s.last) { txt(L.mcCh + ' ' + s.last[0], 300, 84, { size: 14, fam: 'm', w: 500 }); txt('→ ' + fmt(s.last[0] * 31.5, 0) + ' keV', 300, 104, { size: 12, fam: 'm', color: C.muted }); }
    const f2 = sc(); for (const f of s.fly) { const e = ease(f.t), x = 266 + (X(f.c) + 4.5 - 266) * e, y = f.y0 + (hb - s.h[f.c] * f2 - 4 - f.y0) * e; g.fillStyle = C.alpha; g.fillRect(x - 4, y - 3, 8, 6); }
    txt(L.mcSpec, 44, 180, { size: 9.5, color: C.muted }); g.fillStyle = C.accent; for (let i = 0; i < 32; i++) if (s.h[i]) g.fillRect(X(i), hb - s.h[i] * f2, 9.6, s.h[i] * f2);
    line(44, hb, 388, hb, C.muted, 1); for (let c = 0; c < 32; c += 8) txt(String(c), X(c) + 5, hb + 11, { size: 8, fam: 'm', color: C.muted, align: 'center' });
    txt(L.mcCh, 388, hb + 24, { size: 9, color: C.muted, align: 'right' });
    if (s.h[21] > 4) txt('662 keV', X(21) + 5, hb - s.h[21] * f2 - 5, { size: 8.5, fam: 'm', align: 'center' }); if (s.h[11] > 3) txt('352 keV', X(11) + 5, hb - s.h[11] * f2 - 5, { size: 8.5, fam: 'm', align: 'center' });
  }
};

A.effic = {
  init(s) { s.auto = true; s.d = 3; s.tl = 0; s.p = []; s.acc = 0; s.out = []; },
  draw(s, t, dt) {
    if (s.auto) { s.tl += dt; s.d = Math.round((1 + 5.5 * (1 - Math.cos(s.tl * 0.22))) * 2) / 2; const el = $('efD'); if (el && dt > 0) el.value = s.d; }
    const d = s.d, sx = 56, sy = 108, k = 16, fx = sx + d * k, G = 0.5 * (1 - d / Math.sqrt(d * d + 9)), cone = Math.atan(3 / d);
    if (dt > 0) {
      s.acc += dt * 45; while (s.acc >= 1) { s.acc--; const hit = Math.random() < G; let a; if (hit) a = (Math.random() * 2 - 1) * cone * 0.97; else { do { a = Math.random() * TAU - Math.PI; } while (Math.abs(a) < cone); } const det = hit && Math.random() < 0.45; const rIn = d * k / Math.cos(a), rWall = Math.abs(a) > 1e-4 ? 46.8 / Math.abs(Math.sin(a)) : 1e9, rMax = Math.min((d * k + 36) / Math.cos(a), rWall); s.p.push({ a: a, r: 6, hit: hit, det: det, stop: det ? rIn + Math.random() * Math.max(2, Math.min(34, rMax - rIn)) : 1e9, f: 1 }); s.out.push(det ? 2 : hit ? 1 : 0); if (s.out.length > 400) s.out.shift(); }
      for (const q of s.p) { if (q.r < q.stop) q.r += dt * 230; else q.f -= dt * 5; } s.p = s.p.filter(q => q.f > 0 && q.r < 420);
    }
    g.save(); g.beginPath(); g.rect(0, 0, 400, 186); g.clip();
    g.globalAlpha = 0.12; g.fillStyle = C.accent; g.beginPath(); g.moveTo(sx, sy); g.lineTo(fx, sy - 48); g.lineTo(fx, sy + 48); g.closePath(); g.fill(); g.globalAlpha = 1;
    rrect(fx, sy - 48, 40, 96, 4); g.fillStyle = C.line; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.stroke();
    for (const q of s.p) { const x = sx + Math.cos(q.a) * q.r, y = sy + Math.sin(q.a) * q.r; g.globalAlpha = q.f * (q.hit ? 1 : 0.45); circle(x, y, q.r >= q.stop ? 2.2 + (1 - q.f) * 6 : 1.9, q.det ? C.good : q.hit ? C.accent : C.muted); }
    g.globalAlpha = 1; g.restore(); circle(sx, sy, 5, C.ink);
    line(sx, sy + 62, fx, sy + 62, C.muted, 1); line(sx, sy + 58, sx, sy + 66, C.muted, 1); line(fx, sy + 58, fx, sy + 66, C.muted, 1); txt(fmt(d, 1) + ' cm', (sx + fx) / 2, sy + 76, { size: 10, fam: 'm', align: 'center' });
    const n = s.out.length || 1, nh = s.out.filter(v => v > 0).length, nd = s.out.filter(v => v === 2).length;
    txt(L.efGeo + colon() + fmt(G * 100, 1) + ' %', 16, 212, { size: 11.5, w: 600, color: C.accent });
    txt(L.efTot + colon() + fmt(G * 45, 1) + ' %', 16, 230, { size: 11.5, w: 600, color: C.good });
    txt(L.efEm + ' ' + n + ' · ' + L.efHit + ' ' + nh, 16, 252, { size: 9.5, fam: 'm', color: C.muted });
    txt(L.efDet + ' ' + nd + '  →  ' + fmt(nd / n * 100, 1) + ' %', 16, 270, { size: 10, fam: 'm' });
    const px0 = 262, px1 = 386, py0 = 262, py1 = 200, PX = v => px0 + (v - 1) / 11 * (px1 - px0), PY = v => py0 - v / 0.35 * (py0 - py1);
    line(px0, py0, px1, py0, C.muted, 1); line(px0, py0, px0, py1 - 4, C.muted, 1);
    [[1, C.accent], [0.45, C.good]].forEach(q => { g.beginPath(); for (let v = 1; v <= 12; v += 0.25) { const y = PY(0.5 * (1 - v / Math.sqrt(v * v + 9)) * q[0]); v === 1 ? g.moveTo(PX(v), y) : g.lineTo(PX(v), y); } g.strokeStyle = q[1]; g.lineWidth = 1.6; g.stroke(); circle(PX(d), PY(G * q[0]), 3, q[1], C.stage, 1); });
    txt(L.efDist + ' (cm)', px1, py0 + 12, { size: 9, color: C.muted, align: 'right' }); txt('1', px0, py0 + 12, { size: 8, fam: 'm', color: C.muted, align: 'center' }); txt('12', px1, py0 + 24, { size: 8, fam: 'm', color: C.muted, align: 'right' });
  }
};

A.background = {
  init(s) { s.mode = s.mode || 0; this.reset(s); },
  reset(s) { s.G = 0; s.B = 0; s.ts = 0; s.rays = []; s.acc = 0; s.mu = 1; s.hold = 0; },
  draw(s, t, dt) {
    const sh = s.mode === 1, b = sh ? 0.4 : 8, sig = 0.15, T = 1200, cx = 105, cy = 128;
    if (dt > 0) {
      if (s.ts < T) { const d = Math.min(dt * 20, T - s.ts); s.ts += d; s.G += poisson((sig + b) * d); s.B += poisson(b * d); } else { s.hold += dt; if (s.hold > 5) this.reset(s); }
      s.acc += dt * 11; while (s.acc >= 1) { s.acc--; const a = Math.random() * TAU; s.rays.push({ a: a, r: 150, stop: sh && Math.random() > 0.06 ? 66 + Math.random() * 10 : 16, f: 1, mu: false }); }
      s.mu -= dt; if (s.mu <= 0) { s.mu = 1.2 + Math.random() * 1.5; s.rays.push({ mu: true, x: 40 + Math.random() * 130, t: 0 }); }
      for (const q of s.rays) { if (q.mu) q.t += dt; else if (q.r > q.stop) q.r -= dt * 170; else q.f -= dt * 4; } s.rays = s.rays.filter(q => q.mu ? q.t < 0.7 : q.f > 0);
    }
    if (sh) { g.fillStyle = C.ink; g.globalAlpha = 0.8; g.fillRect(cx - 62, cy - 62, 124, 124); g.globalAlpha = 1; g.fillStyle = C.stage; g.fillRect(cx - 40, cy - 40, 80, 80); txt(L.bgLead, cx, cy + 56, { size: 9.5, w: 600, color: C.stage, align: 'center' }); }
    rrect(cx - 24, cy - 8, 48, 34, 4); g.fillStyle = C.line; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.5; g.stroke(); g.fillStyle = C.alpha; g.fillRect(cx - 14, cy - 17, 28, 7);
    g.save(); g.beginPath(); g.rect(0, 0, 206, 300); g.clip();
    for (const q of s.rays) {
      if (q.mu) { const a = 1 - q.t / 0.7; g.globalAlpha = a; line(q.x - 20, 20, q.x + 12, 270, C.betap, 1.4); g.globalAlpha = 1; continue; }
      const x = cx + Math.cos(q.a) * q.r, y = cy + 5 + Math.sin(q.a) * q.r; g.globalAlpha = q.f * 0.9; wavy(x + Math.cos(q.a) * 14, y + Math.sin(q.a) * 14, x, y, 2.4, 6, q.r * 0.5, C.gamma, 1.2); if (q.r <= q.stop) circle(x, y, 2 + (1 - q.f) * 5, null, C.gamma, 1); g.globalAlpha = 1;
    }
    g.restore(); g.fillStyle = C.stage; g.globalAlpha = 0.85; g.fillRect(10, 12, Math.max(tw(L.bgWall, 9), tw(L.bgMu, 9)) + 8, 30); g.globalAlpha = 1; txt(L.bgWall, 14, 22, { size: 9, color: C.gamma }); txt(L.bgMu, 14, 36, { size: 9, color: C.betap });
    const x0 = 218, net = s.G - s.B, u = Math.sqrt(s.G + s.B), Lc = 1.645 * Math.sqrt(2 * s.B), mx = Math.max(s.G, s.B, 1), yes = s.ts > 20 && net > Lc;
    txt(L.bgT + colon() + fmt(s.ts / 60, 1) + ' min', x0, 36, { size: 10.5, fam: 'm', color: C.muted });
    [[L.bgSample, s.G, C.accent, 56], [L.bgBlank, s.B, C.muted, 92]].forEach(q => { txt(q[0], x0, q[3], { size: 10 }); g.fillStyle = q[2]; g.fillRect(x0, q[3] + 5, Math.max(1, q[1] / mx * 120), 10); txt(fmt(q[1]), x0 + q[1] / mx * 120 + 5, q[3] + 14, { size: 9.5, fam: 'm', color: C.muted }); });
    txt(L.bgNet + ' = ' + fmt(net) + ' ± ' + fmt(u, 0), x0, 142, { size: 13, w: 600 });
    const span = Math.max(Math.abs(net) + 2.5 * u, Lc * 1.6, 10), NX = v => 300 + v / span * 84, ya = 186;
    line(x0, ya, 388, ya, C.muted, 1); line(NX(0), ya - 5, NX(0), ya + 5, C.ink, 1.2); txt('0', NX(0), ya + 16, { size: 8.5, fam: 'm', color: C.muted, align: 'center' });
    line(NX(Lc), ya - 12, NX(Lc), ya + 5, C.bad, 1.2, [3, 2]); txt(L.bgThr, NX(Lc), ya - 16, { size: 8.5, color: C.bad, align: 'center' });
    line(Math.max(x0, NX(net - u)), ya, Math.min(388, NX(net + u)), ya, yes ? C.good : C.ink, 3); circle(clamp(NX(net), x0, 388), ya, 4.5, yes ? C.good : C.ink, C.stage, 1);
    txt(yes ? L.bgYes : L.bgNo, x0, 232, { size: 12, w: 600, color: yes ? C.good : C.muted });
    txt('± ' + fmt(u / Math.max(Math.abs(net), 1) * 100, 0) + ' %', x0, 252, { size: 10, fam: 'm', color: C.muted, alpha: net > 0 ? 1 : 0 });
  }
};

A.deadtime = {
  init(s) { s.auto = true; s.lg = 2; s.tl = 0; s.ev = []; s.tm = 0; s.nextA = 0; s.deadU = -1; },
  draw(s, t, dt) {
    if (s.auto) { s.tl += dt; s.lg = Math.round((2 + 1.5 * (1 - Math.cos(s.tl * 0.2))) * 20) / 20; const el = $('dtN'); if (el && dt > 0) el.value = s.lg; }
    const n = Math.pow(10, s.lg), tau = 1e-4, m = n / (1 + n * tau), win = 3e-3;
    if (dt > 0) { s.tm += dt * 1.0e-3; let guard = 0; while (s.nextA < s.tm && guard++ < 2000) { const c = s.nextA >= s.deadU; if (c) s.deadU = s.nextA + tau; s.ev.push([s.nextA, c]); s.nextA += -Math.log(1 - Math.random()) / n; } if (s.nextA < s.tm) s.nextA = s.tm; s.ev = s.ev.filter(e => s.tm - e[0] < win + tau); }
    const X = tt => 380 - (s.tm - tt) / win * 360;
    g.save(); g.beginPath(); g.rect(20, 50, 360, 70); g.clip();
    for (const e of s.ev) if (e[1]) { g.fillStyle = C.muted; g.globalAlpha = 0.28; g.fillRect(X(e[0]), 62, tau / win * 360, 46); g.globalAlpha = 1; }
    for (const e of s.ev) line(X(e[0]), e[1] ? 62 : 84, X(e[0]), 108, e[1] ? C.ink : C.bad, e[1] ? 1.6 : 1.2);
    g.restore(); line(20, 108, 380, 108, C.muted, 1); line(20, 130, 20 + tau / win * 360, 130, C.muted, 3); txt('τ = 100 µs', 38, 133.5, { size: 9, fam: 'm', color: C.muted });
    txt(L.dtTrue + colon() + fmt(n, 0) + ' /s', 20, 28, { size: 11.5, w: 600 }); txt(L.dtMeas + colon() + fmt(m, 0) + ' /s', 200, 28, { size: 11.5, w: 600, color: C.accent });
    txt(L.dtLost + colon() + fmt((1 - m / n) * 100, 0) + ' %', 380, 44, { size: 10.5, fam: 'm', color: C.bad, align: 'right' });
    const PX = l => 70 + (l - 2) / 3 * 300, PY = l => 262 - (l - 2) / 3 * 104;
    line(70, 262, 372, 262, C.muted, 1); line(70, 262, 70, 154, C.muted, 1);
    [2, 3, 4, 5].forEach(l => { txt('10' + '²³⁴⁵'[l - 2], PX(l), 274, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); txt('10' + '²³⁴⁵'[l - 2], 64, PY(l) + 3, { size: 8.5, fam: 'm', color: C.muted, align: 'right' }); });
    line(PX(2), PY(2), PX(5), PY(5), C.muted, 1, [4, 3]); txt(L.dtIdeal, PX(4.6) - 6, PY(4.75), { size: 9, color: C.muted, align: 'right' });
    line(70, PY(4), 372, PY(4), C.bad, 0.8, [2, 3]); txt('1/τ', 374, PY(4) + 3, { size: 9, fam: 'm', color: C.bad });
    g.beginPath(); for (let l = 2; l <= 5.001; l += 0.05) { const nn = Math.pow(10, l), y = PY(Math.log10(nn / (1 + nn * tau))); l === 2 ? g.moveTo(PX(l), y) : g.lineTo(PX(l), y); } g.strokeStyle = C.accent; g.lineWidth = 2; g.stroke();
    circle(PX(s.lg), PY(Math.log10(m)), 4, C.accent, C.stage, 1.2);
    txt(L.dtAx, 372, 290, { size: 9.5, color: C.muted, align: 'right' }); txt(L.dtAy, 76, 162, { size: 9.5, color: C.muted });
  }
};

/* ---------- seventh batch: everyday analogies for the quantum part ---------- */
function supNum(n) { return String(n).replace(/[-0-9]/g, ch => ch === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+ch]); }
function sci(lg, d) { const e = Math.floor(lg), m = Math.pow(10, lg - e); return fmt(m, d == null ? 1 : d) + '×10' + supNum(e); }
function beep(st) {
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const ac = beep.ac || (beep.ac = new AC()); if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), gn = ac.createGain(), n = 160, T = Math.max(0.03, 9 * st), cur = new Float32Array(n);
    for (let i = 0; i < n; i++) { const tau = (i / (n - 1) - 0.5) * T; cur[i] = 0.5 * Math.exp(-tau * tau / (4 * st * st)); } cur[0] = 0; cur[n - 1] = 0;
    o.frequency.value = 440; gn.gain.value = 0; gn.gain.setValueCurveAtTime(cur, ac.currentTime + 0.03, T); o.connect(gn); gn.connect(ac.destination); o.start(ac.currentTime + 0.02); o.stop(ac.currentTime + T + 0.08);
  } catch (e) {}
}

A.shadows = {
  init(s) {},
  draw(s, t) {
    const u = t % 12, ph = u < 4 ? 0 : u < 8 ? 1 : 2, cx = 200, cy = 122, w = 30, h = 80, ry = 9;
    const frame = (x, on, title, sub) => { rrect(x, 70, 100, 104, 8); g.fillStyle = C.surface; g.fill(); g.strokeStyle = on ? C.accent : C.line; g.lineWidth = on ? 2.4 : 1.2; g.stroke(); txt(title, x + 50, 60, { size: 10, w: 600, align: 'center', color: on ? C.ink : C.muted }); txt(sub, x + 50, 192, { size: 10.5, w: 600, align: 'center', color: on ? C.accent : C.muted }); };
    frame(22, ph !== 1, L.shSide, L.shWave); frame(278, ph !== 0, L.shTop, L.shPart);
    g.globalAlpha = ph === 1 ? 0.3 : 1; g.fillStyle = C.ink; g.fillRect(72 - w * 0.8, 122 - h * 0.45, w * 1.6, h * 0.9); g.globalAlpha = ph === 0 ? 0.3 : 1; circle(328, 122, w * 0.95, C.ink); g.globalAlpha = 1;
    g.setLineDash([3, 3]); g.strokeStyle = C.muted; g.lineWidth = 1; g.globalAlpha = ph === 1 ? 0.25 : 0.9;
    g.beginPath(); g.moveTo(cx - w, cy - h / 2); g.lineTo(124, cy - h * 0.45 + 0); g.moveTo(cx - w, cy + h / 2); g.lineTo(124, cy + h * 0.45); g.stroke();
    g.globalAlpha = ph === 0 ? 0.25 : 0.9; g.beginPath(); g.moveTo(cx + w, cy - h / 2); g.lineTo(278, 122 - w * 0.95); g.moveTo(cx + w, cy - h / 2 + 2 * ry); g.lineTo(278, 122 + w * 0.95); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    g.fillStyle = C.line; g.fillRect(cx - w, cy - h / 2, 2 * w, h); g.beginPath(); g.ellipse(cx, cy + h / 2, w, ry, 0, 0, Math.PI); g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
    line(cx - w, cy - h / 2, cx - w, cy + h / 2, C.ink, 1.6); line(cx + w, cy - h / 2, cx + w, cy + h / 2, C.ink, 1.6);
    for (let k = 0; k < 4; k++) { const a = t * 1.2 + k * Math.PI / 2, c = Math.cos(a); if (c > 0) { g.globalAlpha = c * 0.6; line(cx + w * Math.sin(a), cy - h / 2 + ry * c, cx + w * Math.sin(a), cy + h / 2 + ry * c, C.muted, 1.2); g.globalAlpha = 1; } }
    g.beginPath(); g.ellipse(cx, cy - h / 2, w, ry, 0, 0, TAU); g.fillStyle = C.surface; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
    txt(L.shObj, cx, 192, { size: 10.5, w: 600, align: 'center', color: ph === 2 ? C.alpha : C.ink });
    txt(ph === 0 ? L.shRect : ph === 1 ? L.shCirc : L.shBoth, 200, 244, { size: 13, w: 600, align: 'center', color: ph === 2 ? C.alpha : C.ink });
    txt(ph === 2 ? L.shNone : '', 200, 266, { size: 11, align: 'center', color: C.muted });
  }
};

A.ball = {
  init(s) { s.mode = s.mode || 0; this.reset(s); },
  reset(s) { s.tl = 0; s.cyc = -1; s.cnt = [[0, 0], [0, 0]]; s.pass = [false, false]; s.found = [[], []]; s.qx = 60; s.pos = [0.3, 0]; s.prev = [0.3, 0]; s.ph = []; },
  draw(s, t, dt) {
    const m = s.mode; s.tl += dt;
    line(200, 30, 200, 250, C.line, 1); txt(L.bOur, 100, 22, { size: 11, w: 600, align: 'center' }); txt(L.bQ, 300, 22, { size: 11, w: 600, align: 'center', color: C.accent });
    if (m === 0) {
      const T = 1.7, cyc = Math.floor(s.tl / T), u = s.tl - cyc * T;
      if (cyc !== s.cyc) { if (s.cyc >= 0) for (let k = 0; k < 2; k++) s.cnt[k][s.pass[k] ? 1 : 0]++; s.cyc = cyc; s.pass = [false, Math.random() < 0.16]; }
      for (let k = 0; k < 2; k++) {
        const ox = k ? 205 : 10, gy = 226, wx = ox + 116; line(ox + 6, gy, ox + 184, gy, C.muted, 1.2);
        g.fillStyle = C.ink; g.globalAlpha = 0.85; g.fillRect(wx, 116, 13, 110); g.globalAlpha = 1;
        circle(ox + 16, 176, 6, C.muted); line(ox + 16, 182, ox + 16, 208, C.muted, 2.5); line(ox + 16, 208, ox + 10, gy, C.muted, 2.5); line(ox + 16, 208, ox + 22, gy, C.muted, 2.5); line(ox + 16, 190, ox + 28, 180, C.muted, 2.5);
        let x, y, a = 1; const f1 = clamp(u / 0.6, 0, 1), f2 = clamp((u - 0.6) / 0.8, 0, 1);
        if (u < 0.6) { x = ox + 30 + (wx - 8 - ox - 30) * f1; y = 176 - Math.sin(f1 * Math.PI) * 14; }
        else if (s.pass[k]) { x = wx - 8 + 84 * f2; y = 176 + f2 * f2 * 42; a = x < wx + 16 ? 0.45 : 1; }
        else { x = wx - 8 - 70 * f2; y = 176 + f2 * f2 * 42; }
        if (u < 1.45) { g.globalAlpha = a; circle(x, Math.min(y, gy - 6), 6, k ? C.accent : C.proton, C.stage, 1); g.globalAlpha = 1; }
        txt(L.bBounce + colon() + s.cnt[k][0], ox + 95, 248, { size: 10, fam: 'm', align: 'center', color: C.muted }); txt(L.bThrough + colon() + s.cnt[k][1], ox + 95, 264, { size: 10.5, fam: 'm', w: 500, align: 'center', color: s.cnt[k][1] ? C.accent : C.muted });
      }
    } else if (m === 1) {
      const T = 3.2, cyc = Math.floor(s.tl / T), u = s.tl - cyc * T, open = u > 1.7;
      if (cyc !== s.cyc) { s.cyc = cyc; let x; do { x = Math.random(); } while (Math.random() > Math.pow(Math.sin(Math.PI * x), 2)); s.qx = x; s.logged = false; }
      if (open && !s.logged) { s.logged = true; s.found[0].push(0.3); s.found[1].push(s.qx); for (const f of s.found) if (f.length > 36) f.shift(); }
      for (let k = 0; k < 2; k++) {
        const ox = k ? 205 : 10, gx = ox + 20, gw = 150, car = xf => { const x = gx + 6 + xf * (gw - 46), y = 168; rrect(x, y, 34, 14, 4); g.fillStyle = k ? C.accent : C.proton; g.fill(); rrect(x + 7, y - 8, 18, 9, 3); g.fill(); circle(x + 8, y + 15, 4, C.ink); circle(x + 26, y + 15, 4, C.ink); };
        g.strokeStyle = C.ink; g.lineWidth = 1.6; g.strokeRect(gx, 112, gw, 76); g.beginPath(); g.moveTo(gx - 6, 112); g.lineTo(gx + gw / 2, 92); g.lineTo(gx + gw + 6, 112); g.stroke();
        if (open) car(k ? s.qx : 0.3);
        else {
          g.fillStyle = C.ink; g.globalAlpha = 0.14; g.fillRect(gx + 1, 113, gw - 2, 74); g.globalAlpha = 1; for (let y = 122; y < 188; y += 11) line(gx + 2, y, gx + gw - 2, y, C.line, 1);
          if (k) { g.beginPath(); g.moveTo(gx + 6, 184); for (let i = 0; i <= 40; i++) g.lineTo(gx + 6 + i / 40 * (gw - 12), 184 - 44 * Math.pow(Math.sin(Math.PI * i / 40), 2)); g.lineTo(gx + gw - 6, 184); g.closePath(); g.fillStyle = C.accent; g.globalAlpha = 0.35 + 0.1 * Math.sin(t * 5); g.fill(); g.globalAlpha = 1; txt('?', gx + gw / 2, 160, { size: 20, w: 600, align: 'center', color: C.accent }); }
          else { g.globalAlpha = 0.35; car(0.3); g.globalAlpha = 1; }
        }
        txt(open ? L.bOpen : L.bClosed, ox + 95, 82, { size: 10, align: 'center', color: C.muted });
        line(gx, 246, gx + gw, 246, C.muted, 1); const cols = {}; for (const f of s.found[k]) { const b = Math.round(f * 12); cols[b] = (cols[b] || 0) + 1; circle(gx + 10 + b / 12 * (gw - 20), 246 - cols[b] * 5 + 1, 2.3, k ? C.accent : C.proton); }
        txt(L.bFound, ox + 95, 262, { size: 9.5, align: 'center', color: C.muted });
      }
    } else {
      const T = 1.5, cyc = Math.floor(s.tl / T), u = s.tl - cyc * T, f = ease(u / 0.6);
      if (cyc !== s.cyc) { s.cyc = cyc; s.prev = s.pos.slice(); let n; do { n = Math.floor(Math.random() * 4); } while (n === s.pos[1]); if (n < s.pos[1]) s.ph.push({ x: 228 + n * 38 + 28, y: 208 - n * 30 - 22, t: 0 }); s.pos = [0.05 + Math.random() * 0.9, n]; }
      for (const p of s.ph) p.t += dt; s.ph = s.ph.filter(p => p.t < 1);
      const p = s.prev[0] + (s.pos[0] - s.prev[0]) * f, rx = 24 + p * 150, ryy = 222 - p * 112; line(24, 222, 174, 110, C.ink, 2); line(24, 222, 180, 222, C.muted, 1); circle(rx - 4, ryy - 7, 7, C.proton, C.stage, 1);
      g.beginPath(); g.moveTo(224, 222); for (let i = 0; i < 4; i++) { g.lineTo(224 + i * 38, 222 - i * 30); g.lineTo(224 + (i + 1) * 38, 222 - i * 30); } g.lineTo(376, 222); g.strokeStyle = C.ink; g.lineWidth = 2; g.lineJoin = 'miter'; g.stroke();
      const sx = i => 243 + i * 38, sy = i => 215 - i * 30, bx = sx(s.prev[1]) + (sx(s.pos[1]) - sx(s.prev[1])) * f, by = sy(s.prev[1]) + (sy(s.pos[1]) - sy(s.prev[1])) * f - Math.sin(Math.PI * f) * 16;
      circle(bx, by, 7, C.accent, C.stage, 1);
      for (const q of s.ph) { g.globalAlpha = 1 - q.t; wavy(q.x + q.t * 40, q.y - q.t * 40, q.x + 18 + q.t * 40, q.y - 18 - q.t * 40, 3, 6, -q.t * 20, C.gamma, 1.6); g.globalAlpha = 1; }
      txt(L.bAny, 100, 252, { size: 10.5, align: 'center', color: C.muted }); txt(L.bOnly, 300, 252, { size: 10.5, align: 'center', color: C.accent });
    }
  }
};

A.scale = {
  P: [[-30.04, 6], [-26.18, 3], [-23.92, 2.3], [-18, 0], [-9, -3], [-0.37, 1.44]],
  init(s) { s.auto = true; s.lm = -30; s.tl = 0; },
  draw(s, t, dt) {
    if (s.auto) { s.tl += dt; s.lm = Math.round((-30 + (1 - Math.cos(s.tl * 0.17)) / 2 * 29.6) * 5) / 5; const el = $('scM'); if (el && dt > 0) el.value = s.lm; }
    const P = this.P, lm = clamp(s.lm, P[0][0], P[5][0]); let i = 0; while (i < 4 && lm > P[i + 1][0]) i++; const fr = (lm - P[i][0]) / (P[i + 1][0] - P[i][0]), lv = P[i][1] + (P[i + 1][1] - P[i][1]) * fr, lw = -33.179 - lm - lv;
    let ni = 0; P.forEach((p, k) => { if (Math.abs(p[0] - lm) < Math.abs(P[ni][0] - lm)) ni = k; });
    const sp = 48 * Math.pow(10, (lw + 9.1) * 0.35), V = Math.exp(-Math.pow(2.2 / sp, 2));
    txt(L.scFr, 30, 30, { size: 9.5, color: C.muted }); g.fillStyle = '#0b1016'; g.fillRect(30, 38, 340, 46);
    for (let x = 0; x < 340; x += 2) { const y = (x - 170) / 110, env = Math.exp(-y * y), I = env * (1 + V * Math.cos(TAU * (x - 170) / sp)) / 2; g.globalAlpha = clamp(I * 1.15, 0, 1); g.fillStyle = C.alpha; g.fillRect(30 + x, 39, 2, 44); } g.globalAlpha = 1;
    if (V < 0.06) txt(L.scNo, 200, 100, { size: 10.5, w: 600, align: 'center', color: C.bad });
    txt(L.scNames[ni], 30, 132, { size: 15, w: 600 });
    txt(L.scMass + colon() + sci(lm) + ' kg', 30, 154, { size: 11.5, fam: 'm', color: C.muted });
    txt('λ = ' + sci(lw) + ' m', 30, 176, { size: 13.5, fam: 'm', w: 500, color: C.accent });
    const X = l => 30 + (l + 36) / 28 * 340; line(30, 236, 370, 236, C.muted, 1);
    for (let l = -36; l <= -8; l += 4) { line(X(l), 236, X(l), 241, C.muted, 1); txt('10' + supNum(l), X(l), 253, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); }
    [[-10, L.scAtom], [-15, L.scNuc]].forEach(q => { line(X(q[0]), 212, X(q[0]), 236, C.ink, 1, [3, 2]); txt(q[1], X(q[0]), 207, { size: 9.5, align: 'center' }); });
    const xm = X(clamp(lw, -36, -8)); g.beginPath(); g.moveTo(xm, 234); g.lineTo(xm - 6, 222); g.lineTo(xm + 6, 222); g.closePath(); g.fillStyle = C.accent; g.fill(); txt('λ', xm, 218, { size: 11, w: 600, color: C.accent, align: 'center' });
    txt(L.scWl + ', m', 370, 276, { size: 9.5, color: C.muted, align: 'right' });
  }
};

A.music = {
  init(s) { s.auto = true; s.lg = -2; s.tl = 0; },
  draw(s, t, dt) {
    if (s.auto) { s.tl += dt; s.lg = Math.round((-2.3 + 0.7 * Math.cos(s.tl * 0.3)) * 20) / 20; const el = $('muD'); if (el && dt > 0) el.value = s.lg; }
    const st = Math.pow(10, s.lg), sf = 1 / (4 * Math.PI * st), cy = 84;
    line(30, cy, 370, cy, C.line, 1); g.beginPath();
    for (let i = 0; i <= 680; i++) { const tau = (i / 680 - 0.5) * 0.12, y = cy - 36 * Math.exp(-tau * tau / (4 * st * st)) * Math.sin(TAU * 440 * tau); i ? g.lineTo(30 + i / 2, y) : g.moveTo(30, y); }
    g.strokeStyle = C.accent; g.lineWidth = 1.3; g.stroke();
    [-50, 0, 50].forEach(v => txt(String(v), 30 + (v + 60) / 120 * 340, 134, { size: 8.5, fam: 'm', color: C.muted, align: 'center' })); txt(L.muT, 370, 146, { size: 9.5, color: C.muted, align: 'right' });
    txt('Δt = ' + fmt(st * 1000, st < 0.01 ? 1 : 0) + ' ms', 30, 30, { size: 13, fam: 'm', w: 500, color: C.accent });
    const X = f => 30 + (f - 300) / 280 * 340, yb = 250; g.beginPath(); g.moveTo(30, yb); for (let f = 300; f <= 580; f += 1) g.lineTo(X(f), yb - 68 * Math.exp(-(f - 440) * (f - 440) / (2 * sf * sf))); g.lineTo(370, yb); g.closePath();
    g.fillStyle = C.gamma; g.globalAlpha = 0.3; g.fill(); g.globalAlpha = 1; g.strokeStyle = C.gamma; g.lineWidth = 1.6; g.stroke(); line(30, yb, 370, yb, C.muted, 1);
    [311.1, 329.6, 349.2, 370, 392, 415.3, 440, 466.2, 493.9, 523.3, 554.4].forEach(f => line(X(f), yb, X(f), yb + (f === 440 ? 7 : 4), C.muted, 1));
    txt('440 Hz', X(440), yb + 18, { size: 9, fam: 'm', align: 'center' }); txt('300', 30, yb + 18, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); txt('580', 370, yb + 18, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }); txt(L.muF, 370, 288, { size: 9.5, color: C.muted, align: 'right' });
    txt('Δf = ' + fmt(sf, sf < 10 ? 1 : 0) + ' Hz', 30, 176, { size: 13, fam: 'm', w: 500, color: C.gamma });
    txt(sf < 7 ? L.muNote : sf > 22 ? L.muClick : L.muMid, 370, 176, { size: 11.5, w: 600, align: 'right', color: sf < 7 ? C.good : sf > 22 ? C.bad : C.muted });
    txt('Δt · Δf = ' + fmt(1 / (4 * Math.PI), 2), 370, 30, { size: 11, fam: 'm', color: C.muted, align: 'right' });
  }
};

A.entangle = {
  seq: [0, 15, 22.5, 30, 45, 60, 67.5, 75, 90],
  init(s) { s.auto = true; s.th = 0; s.tl = 0; s.acc = 0; s.vis = []; s.vn = 0; s.bins = {}; },
  draw(s, t, dt) {
    if (s.auto) { s.tl += dt; s.th = this.seq[Math.floor(s.tl / 4) % 9]; const el = $('enT'); if (el && dt > 0) el.value = s.th; }
    const th = s.th, r = th * Math.PI / 180, pq = Math.pow(Math.cos(r), 2), bin = s.bins[th] || (s.bins[th] = { n: 0, k: 0 });
    if (dt > 0) {
      s.acc += dt * 70; while (s.acc >= 1) { s.acc--; bin.n++; if (Math.random() < pq) bin.k++; }
      s.vn -= dt; if (s.vn <= 0) { s.vn = 0.42; const a = Math.random() < 0.5, same = Math.random() < pq; s.vis.push({ t: 0, a: a, b: same ? a : !a }); }
      for (const v of s.vis) v.t += dt; s.vis = s.vis.filter(v => v.t < 0.95);
    }
    const y0 = 80; rrect(184, y0 - 12, 32, 24, 5); g.fillStyle = C.ink; g.fill(); txt(L.enSrc, 200, y0 + 28, { size: 9, color: C.muted, align: 'center' });
    [[84, 0, L.enA], [316, r, L.enB]].forEach(q => { circle(q[0], y0, 17, C.surface, C.ink, 1.5); line(q[0] - 15 * Math.sin(q[1]), y0 - 15 * Math.cos(q[1]), q[0] + 15 * Math.sin(q[1]), y0 + 15 * Math.cos(q[1]), C.accent, 2.4); txt(q[2], q[0], y0 - 26, { size: 11, w: 600, align: 'center' }); });
    let la = null, lb = null;
    for (const v of s.vis) { if (v.t < 0.5) { const f = v.t / 0.5; circle(200 - 100 * f, y0, 3, C.gamma); circle(200 + 100 * f, y0, 3, C.gamma); } else { la = v.a; lb = v.b; } }
    [[40, la], [360, lb]].forEach(q => circle(q[0], y0, 9, q[1] == null ? C.line : q[1] ? C.good : C.muted, C.ink, 1));
    txt('θ = ' + fmt(th, th % 1 ? 1 : 0) + '°', 316, y0 + 34, { size: 10.5, fam: 'm', align: 'center', color: C.accent });
    txt(L.enSame + colon() + (bin.n ? fmt(bin.k / bin.n * 100, 0) : '–') + ' %', 200, 132, { size: 12, w: 600, align: 'center' });
    const x0 = 64, x1 = 372, yb = 262, yt = 160, X = a => x0 + a / 90 * (x1 - x0), Y = p => yb - p * (yb - yt);
    line(x0, yb, x1, yb, C.muted, 1); line(x0, yb, x0, yt - 4, C.muted, 1);
    [[0, '0'], [0.5, '50 %'], [1, '100 %']].forEach(q => txt(q[1], x0 - 5, Y(q[0]) + 3, { size: 8.5, fam: 'm', color: C.muted, align: 'right' })); [0, 45, 90].forEach(a => txt(a + '°', X(a), yb + 12, { size: 8.5, fam: 'm', color: C.muted, align: 'center' }));
    line(X(0), Y(1), X(90), Y(0), C.muted, 1.2, [4, 3]); g.beginPath(); for (let a = 0; a <= 90; a += 1.5) { const y = Y(Math.pow(Math.cos(a * Math.PI / 180), 2)); a ? g.lineTo(X(a), y) : g.moveTo(X(0), y); } g.strokeStyle = C.accent; g.lineWidth = 2; g.stroke();
    line(250, 168, 266, 168, C.accent, 2); txt(L.enQ, 270, 171.5, { size: 9.5 }); line(250, 182, 266, 182, C.muted, 1.2, [4, 3]); txt(L.enC, 270, 185.5, { size: 9.5, color: C.muted });
    for (const k in s.bins) { const b = s.bins[k]; if (b.n < 40) continue; const p = b.k / b.n, e = Math.sqrt(p * (1 - p) / b.n), on = +k === th; line(X(+k), Y(p - e), X(+k), Y(p + e), C.ink, 1); circle(X(+k), Y(p), on ? 4.5 : 3.2, on ? C.alpha : C.ink, C.stage, 1); }
    txt(L.enAx, x1, 288, { size: 9.5, color: C.muted, align: 'right' });
  }
};

/* ---------- eighth batch: what a particle is, what a wave is, the wave function ---------- */

A.particle = {
  init(s) { s.b = [{ x: 70, y: 110, vx: 92, vy: 58, tr: [] }, { x: 190, y: 200, vx: -64, vy: 74, tr: [] }]; s.hit = 0; },
  draw(s, t, dt) {
    const x0 = 20, x1 = 236, y0 = 44, y1 = 252, r = 9;
    if (dt > 0) {
      for (const b of s.b) { b.x += b.vx * dt; b.y += b.vy * dt; if (b.x < x0 + r) { b.x = x0 + r; b.vx = Math.abs(b.vx); } if (b.x > x1 - r) { b.x = x1 - r; b.vx = -Math.abs(b.vx); } if (b.y < y0 + r) { b.y = y0 + r; b.vy = Math.abs(b.vy); } if (b.y > y1 - r) { b.y = y1 - r; b.vy = -Math.abs(b.vy); } b.tr.push([b.x, b.y]); if (b.tr.length > 70) b.tr.shift(); }
      const a = s.b[0], c = s.b[1], dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy);
      if (d < 2 * r && d > 0) { const nx = dx / d, ny = dy / d, rel = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny; if (rel < 0) { a.vx += rel * nx; a.vy += rel * ny; c.vx -= rel * nx; c.vy -= rel * ny; s.hit = 0.4; } const o = (2 * r - d) / 2; a.x -= nx * o; a.y -= ny * o; c.x += nx * o; c.y += ny * o; }
      s.hit = Math.max(0, s.hit - dt);
    }
    g.strokeStyle = C.ink; g.lineWidth = 1.6; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
    s.b.forEach((b, i) => { const col = i ? C.accent : C.proton; g.beginPath(); b.tr.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.strokeStyle = col; g.lineWidth = 1; g.globalAlpha = 0.45; g.setLineDash([2, 3]); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; circle(b.x, b.y, r, col, C.stage, 1); });
    if (s.hit > 0) { const mx = (s.b[0].x + s.b[1].x) / 2, my = (s.b[0].y + s.b[1].y) / 2; circle(mx, my, 10 + (0.4 - s.hit) * 50, null, C.alpha, 2.5 * s.hit / 0.4); }
    const b = s.b[0], X = 250; circle(X + 5, 58, 5, C.proton);
    txt(L.pcPos, X + 16, 62, { size: 10, color: C.muted }); txt('x = ' + fmt((b.x - x0) / 40, 1) + ' m   y = ' + fmt((y1 - b.y) / 40, 1) + ' m', X, 80, { size: 10.5, fam: 'm' });
    txt(L.pcSpeed, X, 104, { size: 10, color: C.muted }); txt(fmt(Math.hypot(b.vx, b.vy) / 40, 1) + ' m/s', X, 122, { size: 10.5, fam: 'm' });
    [L.pcOne, L.pcTraj, L.pcCount, L.pcColl].forEach((q, i) => { g.fillStyle = C.accent; g.fillRect(X, 150 + i * 26, 6, 6); const w = q.split('|'); txt(w[0], X + 12, 157 + i * 26, { size: 9.5 }); if (w[1]) txt(w[1], X + 12, 168 + i * 26, { size: 9.5 }); });
  }
};

A.wave = {
  init(s) { s.mode = s.mode || 0; this.reset(s); },
  reset(s) { s.tl = 0; },
  draw(s, t, dt) {
    const m = s.mode; s.tl += dt;
    if (m === 0) {
      const yb = 128, Aa = 30, lam = 86, v = 46, Yf = x => yb - Aa * Math.sin(TAU * (x - v * s.tl) / lam);
      line(30, yb, 370, yb, C.line, 1, [3, 3]); g.beginPath(); for (let x = 30; x <= 370; x += 2) x === 30 ? g.moveTo(x, Yf(x)) : g.lineTo(x, Yf(x)); g.strokeStyle = C.accent; g.lineWidth = 2.4; g.stroke();
      const cr = 30 + ((v * s.tl + lam / 4 - 30) % lam + lam) % lam + lam, c1 = cr > 370 - lam ? cr - lam : cr;
      line(c1, yb - Aa - 12, c1 + lam, yb - Aa - 12, C.ink, 1); line(c1, yb - Aa - 16, c1, yb - Aa - 8, C.ink, 1); line(c1 + lam, yb - Aa - 16, c1 + lam, yb - Aa - 8, C.ink, 1); txt(L.wvLam, c1 + lam / 2, yb - Aa - 18, { size: 10, w: 600, align: 'center' });
      line(382, yb, 382, yb - Aa, C.alpha, 1.6); line(378, yb - Aa, 386, yb - Aa, C.alpha, 1.6); line(378, yb, 386, yb, C.alpha, 1.6); txt(L.wvAmp, 388, yb + Aa + 18, { size: 10, w: 600, color: C.alpha, align: 'right' });
      line(210, yb - Aa - 4, 210, yb + Aa + 4, C.muted, 1, [2, 3]); circle(210, Yf(210) - 5, 7, C.proton, C.stage, 1);
      arrow(250, 196, 320, 196, C.accent, 2, 7); txt(L.wvDir, 285, 214, { size: 10.5, w: 600, color: C.accent, align: 'center' });
      txt(L.wvCork, 200, 252, { size: 11, align: 'center' }); line(204, 240, 210, 176, C.proton, 0.8, [2, 2]);
    } else if (m === 1) {
      const T = 5.2, cyc = Math.floor(s.tl / T), u = (s.tl - cyc * T) / T, neg = cyc % 2 === 1, yb = 150, xa = 40 + u * 320, xb = 360 - u * 320, G = (x, c) => 34 * Math.exp(-(x - c) * (x - c) / 500), close = Math.abs(xa - xb) < 30;
      line(30, yb, 370, yb, C.line, 1, [3, 3]);
      [[xa, 1, C.proton], [xb, neg ? -1 : 1, C.beta]].forEach(q => { g.beginPath(); for (let x = 30; x <= 370; x += 2) { const y = yb - q[1] * G(x, q[0]); x === 30 ? g.moveTo(x, y) : g.lineTo(x, y); } g.strokeStyle = q[2]; g.lineWidth = 1.2; g.globalAlpha = 0.6; g.setLineDash([4, 3]); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; });
      g.beginPath(); for (let x = 30; x <= 370; x += 2) { const y = yb - G(x, xa) - (neg ? -1 : 1) * G(x, xb); x === 30 ? g.moveTo(x, y) : g.lineTo(x, y); } g.strokeStyle = C.ink; g.lineWidth = 2.4; g.stroke();
      arrow(xa - 8, 60, xa + 16, 60, C.proton, 1.6, 5); arrow(xb + 8, 72, xb - 16, 72, C.beta, 1.6, 5);
      txt(close ? (neg ? L.wvCancel : L.wvAdd) : u > 0.55 ? L.wvAfter : '', 200, 248, { size: 12, w: 600, align: 'center', color: close ? C.alpha : C.ink });
    } else {
      const sx = [178, 222], sy = 46, k = TAU / 26, w = 5.2;
      for (let y = 40; y < 252; y += 5) for (let x = 30; x < 370; x += 5) { let v = 0; for (const q of sx) { const r = Math.hypot(x + 2.5 - q, y + 2.5 - sy); v += Math.sin(k * r - w * s.tl) / Math.sqrt(1 + r / 40); } g.globalAlpha = clamp(0.5 + v * 0.42, 0, 1); g.fillStyle = C.accent; g.fillRect(x, y, 5, 5); }
      g.globalAlpha = 1; for (const q of sx) circle(q, sy, 4, C.ink, C.stage, 1); txt(L.wvSrc, 200, 32, { size: 10, w: 600, align: 'center' }); txt(L.wvCalm, 200, 274, { size: 11, w: 600, align: 'center' });
    }
  }
};

A.wavefn = {
  init(s) { s.mode = s.mode || 2; this.reset(s); },
  reset(s) { s.h = new Uint16Array(40); s.N = 0; s.fl = []; s.next = 0.8; s.user = false; },
  measure(s, k) { const n = s.mode; for (let i = 0; i < k; i++) { let x; do { x = Math.random(); } while (Math.random() > Math.pow(Math.sin(n * Math.PI * x), 2)); s.h[Math.min(39, Math.floor(x * 40))]++; s.N++; if (i === k - 1 || k === 1) s.fl.push({ x: x, t: 0 }); } },
  draw(s, t, dt) {
    const n = s.mode, x0 = 40, x1 = 360, X = v => x0 + v * (x1 - x0), co = Math.cos(t * 1.5 * n * n);
    if (dt > 0) { s.next -= dt; if (s.next <= 0) { s.next = s.user ? 1.6 : 0.7; this.measure(s, 1); } for (const f of s.fl) f.t += dt; s.fl = s.fl.filter(f => f.t < 0.9); }
    line(x0, 40, x0, 264, C.ink, 2); line(x1, 40, x1, 264, C.ink, 2);
    txt(L.wfPsi, x0 + 6, 38, { size: 9.5, w: 600, color: C.accent }); line(x0, 78, x1, 78, C.line, 1, [3, 3]);
    g.beginPath(); for (let i = 0; i <= 160; i++) { const v = i / 160, y = 78 - 30 * Math.sin(n * Math.PI * v) * co; i ? g.lineTo(X(v), y) : g.moveTo(X(v), y); } g.strokeStyle = C.accent; g.lineWidth = 2.2; g.stroke();
    txt(L.wfProb, x0 + 6, 124, { size: 9.5, w: 600, color: C.alpha }); g.beginPath(); g.moveTo(x0, 178); for (let i = 0; i <= 160; i++) { const v = i / 160; g.lineTo(X(v), 178 - 46 * Math.pow(Math.sin(n * Math.PI * v), 2)); } g.lineTo(x1, 178); g.closePath(); g.fillStyle = C.alpha; g.globalAlpha = 0.35; g.fill(); g.globalAlpha = 1; g.strokeStyle = C.alpha; g.lineWidth = 1.8; g.stroke();
    if (n > 1) for (let k = 1; k < n; k++) { const xn = X(k / n); line(xn, 182, xn, 190, C.bad, 1.2); if (k === 1) txt(L.wfNever, xn, 199, { size: 8.5, color: C.bad, align: 'center' }); }
    txt(L.wfFound + colon() + fmt(s.N), x0 + 6, 214, { size: 9.5, w: 600 }); let mx = 4; for (let i = 0; i < 40; i++) if (s.h[i] > mx) mx = s.h[i];
    g.fillStyle = C.ink; for (let i = 0; i < 40; i++) if (s.h[i]) { const hh = s.h[i] / mx * 44; g.fillRect(X(i / 40) + 0.6, 264 - hh, 6.8, hh); }
    if (s.N > 60) { g.beginPath(); for (let i = 0; i <= 160; i++) { const v = i / 160, y = 264 - Math.min(48, 2 * Math.pow(Math.sin(n * Math.PI * v), 2) * s.N / 40 / mx * 44); i ? g.lineTo(X(v), y) : g.moveTo(X(v), y); } g.strokeStyle = C.alpha; g.lineWidth = 1.4; g.setLineDash([4, 3]); g.stroke(); g.setLineDash([]); }
    line(x0, 264, x1, 264, C.muted, 1);
    for (const f of s.fl) { const a = 1 - f.t / 0.9, xx = X(f.x); g.globalAlpha = a; line(xx, 44, xx, 264, C.proton, 1.2); circle(xx, 178 - 46 * Math.pow(Math.sin(n * Math.PI * f.x), 2) + (86 + 46 * Math.pow(Math.sin(n * Math.PI * f.x), 2) - 6) * ease(f.t / 0.6), 4, C.proton); g.globalAlpha = 1; }
  }
};

/* ---------- page: text, controls, navigation ---------- */
function rich(s) {
  return s.replace(/\{(\d+m?),(-?\d+),([^}]+)\}/g, (m, a, z, x) => '<span class="nuc"><span class="az"><span>' + a + '</span><span>' + z + '</span></span>' + x + '</span>')
          .replace(/\{(\d+m?)([A-Z][a-z]?)\}/g, (m, a, x) => '<span class="nuc"><sup>' + a + '</sup>' + x + '</span>');
}
function btn(id, label, pressed, fn) { const b = document.createElement('button'); b.type = 'button'; b.id = id; b.textContent = label; if (pressed != null) b.setAttribute('aria-pressed', String(pressed)); b.addEventListener('click', fn); return b; }
function prestep() {
  if (!cur || !reduce || !paused) return;
  prepare();
  for (let k = 0; k < 110; k++) { tt += 1 / 30; g.clearRect(0, 0, VW, VH); cur.draw(st, tt, 1 / 30); }
}
function buildControls() {
  const box = $('controls'), id = D.order[idx], focusId = box.contains(document.activeElement) ? document.activeElement.id : null; box.textContent = '';
  box.appendChild(btn('pp', paused ? U.play : U.pause, null, () => { paused = !paused; buildControls(); }));
  if (id === 'beta') ['m', 'p'].forEach(mo => box.appendChild(btn('beta-' + mo, mo === 'm' ? 'β⁻' : 'β⁺', st.mode === mo, () => { st.mode = mo; A.beta.reset(st); prestep(); buildControls(); })));
  if (id === 'law') box.appendChild(btn('law-restart', U.restart, null, () => { A.law.reset(st); prestep(); }));
  const sl = { gasregions: ['grV', U.volt, 0, 1500, 10, 'V'], junction: ['jV', U.jvolt, 0, 4000, 50, 'V'], effic: ['efD', U.dist, 1, 12, 0.5, 'd'], deadtime: ['dtN', U.rate, 2, 5, 0.05, 'lg'],
    scale: ['scM', U.mass, -30, -0.4, 0.2, 'lm'], music: ['muD', U.dur, -3, -1.6, 0.05, 'lg'], entangle: ['enT', U.angle, 0, 90, 7.5, 'th'] }[id];
  if (sl) {
    const lab = document.createElement('label'), inp = document.createElement('input'); lab.htmlFor = sl[0]; lab.textContent = sl[1];
    inp.type = 'range'; inp.id = sl[0]; inp.min = sl[2]; inp.max = sl[3]; inp.step = sl[4]; inp.value = st[sl[5]] == null ? sl[2] : st[sl[5]];
    inp.addEventListener('input', () => { st.auto = false; st[sl[5]] = +inp.value; }); lab.appendChild(inp); box.appendChild(lab);
  }
  if (id === 'wavefn') { box.appendChild(btn('wf-m1', U.measure, null, () => { st.user = true; A.wavefn.measure(st, 1); })); box.appendChild(btn('wf-m100', U.measure100, null, () => { st.user = true; A.wavefn.measure(st, 100); })); }
  if (id === 'music') box.appendChild(btn('mu-listen', '♪ ' + U.listen, null, () => beep(Math.pow(10, st.lg))));
  if (id === 'halflife') box.appendChild(btn('hl-restart', U.restart, null, () => { A.halflife.reset(st); prestep(); }));
  if (id === 'forces') {
    const lab = document.createElement('label'), inp = document.createElement('input'); lab.htmlFor = 'forcesA'; lab.textContent = U.sizeA;
    inp.type = 'range'; inp.id = 'forcesA'; inp.min = 4; inp.max = 250; inp.step = 1; inp.value = st.A || 4;
    inp.addEventListener('input', () => { st.auto = false; st.A = +inp.value; }); lab.appendChild(inp); box.appendChild(lab);
  }
  if (id === 'quantum') [0, 1].forEach(mo => box.appendChild(btn('q-' + mo, mo ? U.thick : U.thin, st.mode === mo, () => { st.mode = mo; A.quantum.reset(st); prestep(); buildControls(); })));
  const modes = { equil: [[0, U.shortD], [1, U.longD]], waves: [[2, U.two], [1, U.one]], fission: [[0, U.few], [1, U.many]], strange: [[0, U.noLook], [1, U.look]],
    pauli: [[0, U.tooN], [1, U.tooP], [2, U.heavy]], valley: [[0, U.oddA], [1, U.evenA]], detectors: [[0, U.mGas], [1, U.mScin], [2, U.mSemi]],
    ident: [[0, U.dNaI], [1, U.dGe]], aspec: [[0, U.vac], [1, U.air]], hpge: [[0, U.cold], [1, U.warm]], lsc: [[0, U.h3], [1, U.c14]], background: [[0, U.noShield], [1, U.shield]], ball: [[0, U.wall], [1, U.garage], [2, U.stairs]],
    wave: [[0, U.m1], [1, U.m2], [2, U.m3]], wavefn: [[1, 'n = 1'], [2, 'n = 2'], [3, 'n = 3']] }[id];
  if (modes) modes.forEach(q => box.appendChild(btn(id + '-' + q[0], q[1], st.mode === q[0], () => { st.mode = q[0]; A[id].reset(st); prestep(); buildControls(); })));
  if (id === 'detect') box.appendChild(btn('det-reset', U.reset, null, () => { A.detect.init(st); prestep(); }));
  if (id === 'around') {
    const lab = document.createElement('label'), inp = document.createElement('input'); lab.htmlFor = 'age'; lab.textContent = U.age;
    inp.type = 'range'; inp.id = 'age'; inp.min = 0; inp.max = 50000; inp.step = 100; inp.value = st.age || 0;
    inp.addEventListener('input', () => { st.auto = false; st.age = +inp.value; }); lab.appendChild(inp); box.appendChild(lab);
  }
  if (focusId) { const el = $(focusId); if (el) el.focus(); }
}
function renderQuiz() {
  const box = $('quiz'), qs = D[lang].ch.quiz.q; box.textContent = ''; box.className = 'quiz';
  qs.forEach((q, i) => {
    const d = document.createElement('div'); d.className = 'q'; const h = document.createElement('h3'); h.textContent = (i + 1) + '. ' + q.q; d.appendChild(h);
    const o = document.createElement('div'); o.className = 'opts'; d.appendChild(o);
    q.o.forEach((opt, j) => {
      const b = btn('q' + i + '-' + j, opt, null, () => { if (quizAns[i] == null) { quizAns[i] = j; renderQuiz(); } });
      if (quizAns[i] != null) { b.disabled = true; if (j === q.a) b.className = 'ok'; else if (j === quizAns[i]) b.className = 'no'; }
      o.appendChild(b);
    });
    if (quizAns[i] != null) { const p = document.createElement('p'), ok = quizAns[i] === q.a; p.innerHTML = '<b class="' + (ok ? 'ok' : 'no') + '">' + (ok ? U.right : U.wrong) + '</b> '; p.appendChild(document.createTextNode(q.e)); d.appendChild(p); }
    box.appendChild(d);
  });
  if (qs.every((q, i) => quizAns[i] != null)) { const p = document.createElement('p'); p.className = 'score'; p.textContent = U.score + colon() + qs.filter((q, i) => quizAns[i] === q.a).length + ' / ' + qs.length; box.appendChild(p); }
}
function renderText() {
  const id = D.order[idx], ch = D[lang].ch[id], n = D.order.length, quiz = id === 'quiz';
  document.documentElement.lang = lang;
  document.title = lang === 'fr' ? 'La radioactivité — Cours animé' : lang === 'da' ? 'Radioaktivitet — Animeret kursus' : 'Radioactivity animated course';
  const hpgeLink = document.querySelector('.hpge-link');
  if (hpgeLink) hpgeLink.title = lang === 'fr' ? 'Comment fonctionne un détecteur HPGe' : lang === 'da' ? 'Sådan fungerer en HPGe-detektor' : 'How an HPGe detector works';
  $('brand').textContent = U.brand; $('sub').textContent = U.sub;
  const nEl = $('note'); if (nEl) nEl.textContent = lang === 'fr' ? 'Illustratif et simplifié. Conçu pour se faire une intuition, pas pour réviser un examen.' : lang === 'da' ? 'Illustrativt og forenklet. Lavet for at give en intuitiv fornemmelse, ikke til eksamenslæsning.' : 'Illustrative and simplified. Built to get an intuitive feel, not to study for an exam.';
  const part = D.parts ? D.parts.findIndex(p => p.indexOf(id) >= 0) : -1;
  $('eyebrow').textContent = (part >= 0 ? D[lang].parts[part] + ' · ' : '') + U.chapter + ' ' + (idx + 1) + ' ' + U.of + ' ' + n;
  $('title').textContent = ch.title; $('lead').textContent = ch.lead;
  const cards = ch.cards || null;
  $('stage').hidden = quiz || !!cards; $('text').hidden = quiz; $('quiz').hidden = !quiz; $('cards').hidden = !cards; $('chapter').classList.toggle('noStage', quiz || !!cards);
  if (quiz) renderQuiz();
  else {
    if (cards) {
      const box = $('cards'); box.textContent = '';
      cards.forEach(c => { const d = document.createElement('div'); d.className = 'card'; const h = document.createElement('h3'); h.textContent = c[0]; d.appendChild(h);
        [[U.cRad, c[1]], [U.cEn, c[2]], [U.cUse, c[3]]].forEach(q => { const p = document.createElement('p'), b = document.createElement('span'); b.textContent = q[0]; p.appendChild(b); p.appendChild(document.createTextNode(q[1])); d.appendChild(p); }); box.appendChild(d); });
    } else { $('cap').textContent = ch.cap; cv.setAttribute('aria-label', ch.cap); }
    $('anaw').hidden = !ch.ana; if (ch.ana) { $('anak').textContent = U.ana; $('ana').innerHTML = rich(ch.ana[0]); $('anal').textContent = U.anaLim; $('anat').innerHTML = rich(ch.ana[1]); }
    $('morew').hidden = !ch.more; if (ch.more) { $('mores').textContent = U.more; $('more').innerHTML = ch.more.map(p => '<li>' + rich(p) + '</li>').join(''); }
    $('keys').textContent = U.keys; $('factk').textContent = U.fact;
    $('points').innerHTML = ch.points.map(p => '<li>' + rich(p) + '</li>').join(''); $('fact').innerHTML = rich(ch.fact);
    if (!cards) buildControls();
  }
  $('prev').textContent = '← ' + U.prev; $('prev').disabled = idx === 0;
  $('next').textContent = idx === n - 1 ? U.start : U.next + ' →';
  const pr = $('prog'); pr.setAttribute('aria-label', U.chapters);
  if (!pr.children.length) D.order.forEach((cid, i) => { const b = document.createElement('button'); b.type = 'button'; b.id = 'go-' + cid; b.addEventListener('click', () => go(i)); pr.appendChild(b); });
  Array.prototype.forEach.call(pr.children, (b, i) => { b.title = D[lang].ch[D.order[i]].title; b.setAttribute('aria-label', (i + 1) + '. ' + b.title); b.className = (i < idx ? 'done' : '') + (i && D.parts && D.parts.some(p => p[0] === D.order[i]) ? ' ps' : ''); i === idx ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  const toc = $('toc'); toc.setAttribute('aria-label', U.toc || U.chapters); toc.textContent = '';
  (D.parts || [D.order]).forEach((p, pi) => {
    const og = document.createElement('optgroup'); og.label = D.parts ? (pi + 1) + '. ' + D[lang].parts[pi] : U.chapters;
    p.forEach(cid => { const o = document.createElement('option'), k = D.order.indexOf(cid); o.value = cid; o.textContent = (k + 1) + ' · ' + D[lang].ch[cid].title; og.appendChild(o); });
    toc.appendChild(og);
  });
  toc.value = id;
}
function setLang(l) { if (!D[l]) return; lang = l; L = D[l].cv; U = D[l].ui; try { localStorage.setItem('radio-lang', l); } catch (e) {} renderText(); }
function go(i, keepScroll) {
  idx = clamp(i, 0, D.order.length - 1); const id = D.order[idx]; cur = A[id] || null; const mw = $('morew'); if (mw) mw.open = false; st = {}; tt = 0; paused = false;
  if (cur) { cur.init(st); if (reduce) { paused = true; prestep(); } }
  renderText();
  if (location.hash.slice(1) !== id) { try { history.replaceState(null, '', '#' + id); } catch (e) { location.hash = id; } }
  if (!keepScroll) window.scrollTo(0, 0);
}
function prepare() { g.setTransform(scale, 0, 0, scale, 0, 0); }
function resize() {
  const w = cv.clientWidth || 400, dpr = Math.min(window.devicePixelRatio || 1, 2.5), W = Math.round(w * dpr), H = Math.round(w * 0.75 * dpr);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } scale = cv.width / VW;
}
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
  if (cur && !$('stage').hidden) { const d = paused ? 0 : dt; tt += d; prepare(); g.clearRect(0, 0, VW, VH); cur.draw(st, tt, d); }
  requestAnimationFrame(frame);
}

function start(saved) {
  readColors();
  try { const l = localStorage.getItem('radio-lang'); if (l && D[l]) lang = l; else lang = 'en'; } catch (e) {}
  if (saved && D[saved.lang]) lang = saved.lang;
  L = D[lang].cv; U = D[lang].ui;
  let i = D.order.indexOf(location.hash.slice(1)); if (i < 0) i = saved && saved.idx != null ? saved.idx : 0;
  resize(); go(i, true);
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  $('toc').addEventListener('change', e => { const j = D.order.indexOf(e.target.value); if (j >= 0) go(j); });
  $('prev').addEventListener('click', () => go(idx - 1));
  $('next').addEventListener('click', () => go(idx === D.order.length - 1 ? 0 : idx + 1));
  addEventListener('keydown', e => { if (e.altKey || e.ctrlKey || e.metaKey) return; if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; if (e.key === 'ArrowRight' && idx < D.order.length - 1) go(idx + 1); if (e.key === 'ArrowLeft' && idx > 0) go(idx - 1); });
  addEventListener('hashchange', () => { const j = D.order.indexOf(location.hash.slice(1)); if (j >= 0 && j !== idx) go(j); });
  addEventListener('resize', resize); if (window.ResizeObserver) new ResizeObserver(resize).observe(cv);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', readColors);
  new MutationObserver(readColors).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(readColors);
  const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => ({ lang: lang, idx: idx }));
  requestAnimationFrame(frame);
}
const hot = window.claude && window.claude.hot;
if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
})();
