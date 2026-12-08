import { fmtDate, fmtTime, locale } from './util'
const W = 1080, H = 1350
let seed = 1
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(',')})` }
const rgba = (h, a) => `rgba(${rgb(h).join(',')},${a})`
const FW = { 'Playfair Display': 700, Cinzel: 600, 'Cormorant Garamond': 600, 'DM Serif Display': 400, 'Abril Fatface': 400, 'Bebas Neue': 400, Fredoka: 600, 'Josefin Sans': 600, 'Noto Serif Telugu': 600, 'Noto Serif Devanagari': 600 }
const hw = (f) => FW[f] || 700
// Hindi (Devanagari) and Telugu text automatically switch to fonts that can draw them
export const scriptOf = (str) => (/[\u0C00-\u0C7F]/.test(str || '') ? 'te' : /[\u0900-\u097F]/.test(str || '') ? 'hi' : null)
const SCR = { te: { hf: 'Noto Serif Telugu', nf: 'Lakki Reddy', bf: 'Noto Sans Telugu' }, hi: { hf: 'Noto Serif Devanagari', nf: 'Kalam', bf: 'Noto Sans Devanagari' } }
export const fam = (str, role, s) => { const f = SCR[scriptOf(str)]?.[role]; return f ? `"${f}","${s[role]}"` : `"${s[role]}"` }
const LBL = { en: ['RSVP: ', 'Dress code: ', 'Hosted by '], hi: ['कृपया उत्तर दें: ', 'पहनावा: ', 'आयोजक: '], te: ['దయచేసి తెలియజేయండి: ', 'వస్త్రధారణ: ', 'ఆహ్వానకర్తలు: '] }

// ---- photos ----
export const READY = {}
export const loadImg = (url) => (!url ? Promise.resolve(null) : READY[url] ? Promise.resolve(READY[url]) : new Promise((res) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => { READY[url] = i; res(i) }; i.onerror = () => res(null); i.src = url }))
const PH = { circle: [330, 330], arch: [300, 390], frame: [340, 410], round: [440, 310] }
const photoBox = (d, s) => { const p = d.p; if (!p || !p.url || p.shape === 'bg' || !READY[p.url]) return null; const [w, h] = PH[p.shape] || PH.circle; return { x: (W - w) / 2, y: s.lay === 'arch' ? 215 : 120, w, h, shape: p.shape || 'circle', p } }
const hasBg = (d) => !!(d.p && d.p.shape === 'bg' && d.p.url && READY[d.p.url])
const cover = (c, img, x, y, w, h, p) => { const k = Math.max(w / img.width, h / img.height) * (p.zoom || 1), iw = img.width * k, ih = img.height * k; c.drawImage(img, x - (iw - w) * (.5 + (p.ox || 0) / 100), y - (ih - h) * (.5 + (p.oy || 0) / 100), iw, ih) }
const shapePath = (c, b) => { const { x, y, w, h } = b; c.beginPath()
  if (b.shape === 'arch') { c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath() }
  else if (b.shape === 'round') { const r = 44; c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath() }
  else c.arc(x + w / 2, y + h / 2, w / 2, 0, 7) }
function drawPhoto(c, s, b) {
  const img = READY[b.p.url]; c.save()
  if (b.shape === 'frame') { // polaroid
    c.translate(b.x + b.w / 2, b.y + b.h / 2); c.rotate(-.04); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 30; c.shadowOffsetY = 10; c.fillStyle = '#ffffff'; c.fillRect(-b.w / 2, -b.h / 2, b.w, b.h)
    c.shadowColor = 'transparent'; c.beginPath(); c.rect(-b.w / 2 + 18, -b.h / 2 + 18, b.w - 36, b.h - 76); c.clip(); cover(c, img, -b.w / 2 + 18, -b.h / 2 + 18, b.w - 36, b.h - 76, b.p)
  } else {
    shapePath(c, b); c.clip(); cover(c, img, b.x, b.y, b.w, b.h, b.p); c.restore(); c.save(); shapePath(c, b); c.strokeStyle = s.acc; c.lineWidth = 7; c.stroke()
  }
  c.restore()
}

const DEF = { lay: 'center', bgk: 'grad', nm: 'script', ty: 172, frame: 'single', card: '#fffaf0', dark: '#3b2a2a', lf: '#6f9a7e', orn: 'none' }
const wrap = (c, s, w) => { const o = []; (s || '').split('\n').forEach((p) => { let l = ''; p.split(' ').forEach((x) => { const t = l ? l + ' ' + x : x; if (c.measureText(t).width > w && l) { o.push(l); l = x } else l = t }); o.push(l) }); return o }

// ---- small drawing helpers ----
const leaf = (c, x, y, len, ang, col) => { c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * .5, -len * .3, len, 0); c.quadraticCurveTo(len * .5, len * .3, 0, 0); c.fill(); c.restore() }
const branch = (c, x, y, ang, len, n, col) => {
  const ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len
  c.save(); c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo((x + ex) / 2 + Math.sin(ang) * len * .12, (y + ey) / 2 - Math.cos(ang) * len * .12, ex, ey); c.stroke()
  for (let i = 1; i <= n; i++) { const p = i / n, px = x + (ex - x) * p, py = y + (ey - y) * p, sz = len * .17 * (1.1 - p * .55); leaf(c, px, py, sz, ang - .9, col); leaf(c, px, py, sz, ang + .9, col) }
  leaf(c, ex, ey, len * .12, ang, col); c.restore()
}
const rose = (c, x, y, r, col, hi) => { c.save(); c.translate(x, y); [1, .78, .58, .4, .24].forEach((k, i) => { c.fillStyle = i % 2 ? hi : col; c.beginPath(); c.arc(0, 0, r * k, 0, 7); c.fill(); c.strokeStyle = 'rgba(0,0,0,.13)'; c.lineWidth = 2; c.beginPath(); c.arc(r * .05 * i, r * .04 * i, r * k * .9, .4, 4.4); c.stroke() }); c.restore() }
const drop = (c, x, y, sz, rot, col) => { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = col; c.beginPath(); c.moveTo(0, -sz); c.bezierCurveTo(sz * .9, -sz * .5, sz * .8, sz * .7, 0, sz * .9); c.bezierCurveTo(-sz * .9, sz * .7, -sz * .6, -sz * .4, 0, -sz); c.fill(); c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.arc(0, sz * .1, sz * .22, 0, 7); c.fill(); c.restore() }
const star = (c, x, y, r) => { c.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr = k % 2 ? r * .35 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) } c.closePath(); c.fill() }

// ---- backgrounds ----
const BG = {
  grad(c, s) { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, s.bg1); g.addColorStop(1, s.bg2); c.fillStyle = g; c.fillRect(0, 0, W, H) },
  solid(c, s) { c.fillStyle = s.bg1; c.fillRect(0, 0, W, H); seed = 4; for (let i = 0; i < 500; i++) { c.fillStyle = rnd() < .5 ? 'rgba(0,0,0,.035)' : 'rgba(255,255,255,.05)'; c.fillRect(rnd() * W, rnd() * H, 2, 2) } },
  sun(c, s) { c.fillStyle = s.bg1; c.fillRect(0, 0, W, H); c.save(); c.translate(W / 2, H * .42); c.fillStyle = s.bg2; for (let i = 0; i < 24; i += 2) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1700, i * Math.PI / 12, (i + 1) * Math.PI / 12); c.closePath(); c.fill() } c.restore() },
  stripe(c, s) { c.fillStyle = s.bg1; c.fillRect(0, 0, W, H); c.save(); c.translate(W / 2, H / 2); c.rotate(-.6); c.fillStyle = s.bg2; for (let x = -1500; x < 1500; x += 150) c.fillRect(x, -1500, 75, 3000); c.restore() },
  dots(c, s) { c.fillStyle = s.bg1; c.fillRect(0, 0, W, H); c.fillStyle = s.bg2; c.globalAlpha = .55; for (let y = 30, r = 0; y < H + 40; y += 60, r++) for (let x = (r % 2) * 30; x < W + 40; x += 60) { c.beginPath(); c.arc(x, y, 11, 0, 7); c.fill() } c.globalAlpha = 1 },
  wash(c, s) { c.fillStyle = s.bg1; c.fillRect(0, 0, W, H); seed = 21;[s.fl, s.acc, s.soft, s.bg2, s.fl, s.lf].forEach((col) => { const x = rnd() * W, y = rnd() * H, r = 320 + rnd() * 320, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, .5)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.fillRect(0, 0, W, H) }) },
}

// ---- decorations ----
const D = {
  mandala(c, s) { [[W / 2, 0, 1], [W / 2, H, -1]].forEach(([x, y, d]) => { c.save(); c.translate(x, y); c.scale(1, d); c.globalAlpha = .17; c.strokeStyle = s.acc; c.lineWidth = 3
    ;[300, 240, 180, 120].forEach((r) => { c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); for (let i = 0; i < 24; i++) { c.save(); c.rotate(i * Math.PI / 12); c.beginPath(); c.ellipse(0, r * .78, r * .1, r * .26, 0, 0, 7); c.stroke(); c.restore() } }); c.restore() }) },
  paisley(c, s) { c.globalAlpha = .9; for (let i = 0; i < 9; i++) { const x = 70 + i * (W - 140) / 8, o = i % 2; drop(c, x, 74 + o * 12, 24, o ? .3 : -.3, s.acc); drop(c, x, H - 74 - o * 12, 24, Math.PI + (o ? .3 : -.3), s.acc) } c.globalAlpha = 1; D.mandala(c, s) },
  bloom(c, s) { [[0, 0, 1, 0], [W, H, 1, Math.PI], [W, 0, .72, Math.PI / 2], [0, H, .72, -Math.PI / 2]].forEach(([x, y, k, a]) => { c.save(); c.translate(x, y); c.rotate(a)
    branch(c, 30, 30, .5, 360 * k, 8, s.lf); branch(c, 30, 30, 1.1, 360 * k, 8, s.lf)
    rose(c, 150 * k, 125 * k, 74 * k, s.fl, mix(s.fl, '#ffffff', .45)); rose(c, 72 * k, 205 * k, 54 * k, mix(s.fl, s.acc, .4), mix(s.fl, '#ffffff', .6)); rose(c, 232 * k, 64 * k, 48 * k, s.acc, mix(s.acc, '#ffffff', .5)); c.restore() }) },
  leaves(c, s) { branch(c, 70, H - 70, -1.45, 560, 13, s.lf); branch(c, W - 70, H - 70, -1.69, 560, 13, s.lf); branch(c, 70, 70, 1.45, 440, 11, s.lf); branch(c, W - 70, 70, 1.69, 440, 11, s.lf) },
  flowers(c, s) { const bloomM = (x, y, r, col) => { c.fillStyle = col; for (let i = 0; i < 10; i++) { c.beginPath(); c.arc(x + Math.cos(i * .628) * r * .62, y + Math.sin(i * .628) * r * .62, r * .42, 0, 7); c.fill() } c.fillStyle = '#7c2d12'; c.beginPath(); c.arc(x, y, r * .28, 0, 7); c.fill() }
    const cols = ['#f59e0b', '#ea580c', '#fbbf24', '#fb923c']; for (let i = 0; i < 14; i++) { bloomM(40 + i * 76, 36 + Math.sin(i) * 14, 34, cols[i % 4]); bloomM(40 + i * 76, H - 36 - Math.sin(i) * 14, 34, cols[(i + 2) % 4]) }
    for (let i = 0; i < 10; i++) { bloomM(36, 150 + i * 105, 30, cols[i % 4]); bloomM(W - 36, 150 + i * 105, 30, cols[(i + 1) % 4]) } },
  notes(c, s) { seed = 5; c.fillStyle = s.acc; c.textAlign = 'center'; for (let i = 0; i < 26; i++) { const l = rnd() < .5, x = l ? 90 + rnd() * 100 : W - 190 + rnd() * 100, y = 100 + rnd() * (H - 200); c.save(); c.globalAlpha = .22 + rnd() * .15; c.translate(x, y); c.rotate((rnd() - .5) * .8); c.font = ((44 + rnd() * 40) | 0) + 'px serif'; c.fillText('♪♫♬'[i % 3], 0, 0); c.restore() } },
  deco(c, s) { c.save(); c.globalAlpha = .28; c.strokeStyle = s.acc; c.lineWidth = 2; [[0, 0, 0], [W, 0, Math.PI / 2], [0, H, -Math.PI / 2], [W, H, Math.PI]].forEach(([x, y, a0]) => { for (let i = 0; i <= 16; i++) { const a = a0 + i * Math.PI / 32; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 380, y + Math.sin(a) * 380); c.stroke() } }); c.restore() },
  confetti(c) { seed = 3; const cols = ['#ffe066', '#ff9ec7', '#4cc9f0', '#80ed99', '#ffffff']; for (let i = 0; i < 150; i++) { const x = rnd() * W, y = rnd() * H; if (x > 130 && x < W - 130 && y > 230 && y < H - 250) continue; c.save(); c.translate(x, y); c.rotate(rnd() * 6); c.fillStyle = cols[i % 5]; c.globalAlpha = .85; if (rnd() < .4) { c.beginPath(); c.arc(0, 0, 7, 0, 7); c.fill() } else c.fillRect(-6, -12, 12, 24); c.restore() } },
  balloons(c, s) { const cols = [s.acc, s.fl, '#4cc9f0', '#80ed99', '#ffd166'];
    [[150, H - 300, 1], [W - 150, H - 300, -1]].forEach(([x, y, f]) => { [[0, 0, 56, 0], [-78 * f, 36, 50, 1], [80 * f, 28, 52, 2], [-34 * f, -80, 48, 3], [44 * f, -86, 46, 4]].forEach(([dx, dy, r, ci]) => {
      const bx = x + dx, by = y + dy; c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(bx, by + r * 1.15); c.quadraticCurveTo(bx + 14 * f, by + r + 80, x, H - 40); c.stroke()
      c.fillStyle = cols[ci]; c.beginPath(); c.ellipse(bx, by, r * .85, r, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(bx, by + r); c.lineTo(bx - 8, by + r + 14); c.lineTo(bx + 8, by + r + 14); c.fill()
      c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(bx - r * .3, by - r * .35, r * .14, r * .26, .5, 0, 7); c.fill() }) }) },
  bunting(c, s) { const cols = [s.acc, s.fl, s.soft, '#ffffff']; c.strokeStyle = s.ink; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 70); c.quadraticCurveTo(W / 2, 190, W, 70); c.stroke()
    for (let i = 1; i <= 13; i++) { const t = i / 14, x = 2 * (1 - t) * t * (W / 2) + t * t * W, y = (1 - t) * (1 - t) * 70 + 2 * (1 - t) * t * 190 + t * t * 70; c.fillStyle = cols[i % 4]; c.beginPath(); c.moveTo(x - 34, y - 2); c.lineTo(x + 34, y - 2); c.lineTo(x, y + 76); c.closePath(); c.fill() } },
  stars(c, s) { seed = 11; c.fillStyle = s.acc; for (let i = 0; i < 46; i++) { const x = rnd() * W, y = rnd() * H; if (x > 150 && x < W - 150 && y > 200 && y < H - 200) continue; c.save(); c.globalAlpha = .4 + rnd() * .5; star(c, x, y, 6 + rnd() * 16); c.restore() } },
  moon(c, s) { D.stars(c, s); c.fillStyle = s.acc; c.beginPath(); c.arc(W - 190, 210, 62, 0, 7); c.fill(); c.fillStyle = mix(s.bg1, s.bg2, .41); c.beginPath(); c.arc(W - 168, 192, 54, 0, 7); c.fill() },
  dots(c, s) { c.fillStyle = s.acc; c.globalAlpha = .12; for (let x = 60; x < W; x += 70) for (let y = 60; y < H; y += 70) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill() } c.globalAlpha = 1 },
  none() {},
}

// ================= animation =================
export const DURATION = 6               // seconds; every motion repeats exactly once per DURATION, so GIFs and videos loop cleanly
const CY = DURATION, TAU = Math.PI * 2
const cyc = (t, k, off = 0) => ((((t * k) / CY + off) % 1) + 1) % 1
const ease = (p) => 1 - Math.pow(1 - p, 3)
const balloonAt = (c, x, y, r, col) => { c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y + r * 1.1); c.quadraticCurveTo(x + 10, y + r * 2, x, y + r * 3); c.stroke(); c.fillStyle = col; c.beginPath(); c.ellipse(x, y, r * .85, r, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(x, y + r); c.lineTo(x - 7, y + r + 12); c.lineTo(x + 7, y + r + 12); c.fill(); c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(x - r * .3, y - r * .35, r * .14, r * .26, .5, 0, 7); c.fill() }
const heart = (c, x, y, sz) => { c.beginPath(); c.moveTo(x, y + sz * .35); c.bezierCurveTo(x - sz, y - sz * .3, x - sz * .5, y - sz, x, y - sz * .45); c.bezierCurveTo(x + sz * .5, y - sz, x + sz, y - sz * .3, x, y + sz * .35); c.fill() }
const glint = (c, x, y, r) => { c.beginPath(); c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r); c.fill() }

export const AN = {
  confetti(c, s, t) { seed = 31; const cols = [s.acc, s.fl, '#ffffff', '#4cc9f0', '#ff9ec7', '#80ed99']; for (let i = 0; i < 90; i++) { const k = 1 + (i % 2), ph = rnd(), x0 = rnd() * W, p = cyc(t, k, ph); c.save(); c.translate(x0 + Math.sin(TAU * (p * 2 + ph)) * 34, -40 + p * (H + 80)); c.rotate(TAU * (p * 3 + ph)); c.fillStyle = cols[i % 6]; c.globalAlpha = .92; c.fillRect(-6, -11, 12, 22); c.restore() } },
  petals(c, s, t) { seed = 41; const cols = [s.fl, s.acc, mix(s.fl, '#ffffff', .5)]; for (let i = 0; i < 38; i++) { const ph = rnd(), x0 = rnd() * W, p = cyc(t, 1, ph), sz = 22 + rnd() * 20; c.save(); c.translate(x0 + Math.sin(TAU * (p * 2 + ph)) * 70, -50 + p * (H + 100)); c.rotate(TAU * (p * 2 + ph)); c.globalAlpha = .85; leaf(c, -sz / 2, 0, sz, 0, cols[i % 3]); c.restore() } },
  bubbles(c, s, t) { seed = 51; for (let i = 0; i < 44; i++) { const ph = rnd(), x0 = rnd() * W, r = 4 + rnd() * 12, p = cyc(t, 1 + (i % 2), ph), x = x0 + Math.sin(TAU * (p * 3 + ph)) * 16, y = H + 30 - p * (H + 80); c.globalAlpha = .55 * Math.min(1, (1 - p) * 3); c.strokeStyle = i % 3 ? s.acc : '#ffffff'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(x - r * .35, y - r * .35, r * .22, 0, 7); c.fill() } c.globalAlpha = 1 },
  hearts(c, s, t) { seed = 61; for (let i = 0; i < 22; i++) { const ph = rnd(), x0 = rnd() * W, sz = 16 + rnd() * 26, p = cyc(t, 1, ph); c.globalAlpha = .75 * Math.sin(Math.PI * p); c.fillStyle = i % 2 ? s.fl : s.acc; heart(c, x0 + Math.sin(TAU * (p * 2 + ph)) * 40, H + 40 - p * (H + 80), sz) } c.globalAlpha = 1 },
  twinkle(c, s, t) { seed = 71; c.fillStyle = s.acc; for (let i = 0; i < 70; i++) { const x = rnd() * W, y = rnd() * H, ph = rnd(), a = .5 + .5 * Math.sin(TAU * (cyc(t, 1 + (i % 3)) + ph)); c.globalAlpha = .15 + a * .85; glint(c, x, y, 5 + a * (6 + (i % 4) * 4)) } c.globalAlpha = 1 },
  fireflies(c, s, t) { seed = 81; for (let i = 0; i < 26; i++) { const x0 = rnd() * W, y0 = rnd() * H, ph = rnd(), x = x0 + Math.sin(TAU * (cyc(t, 1) + ph)) * 70 + Math.sin(TAU * (cyc(t, 2) + ph * 2)) * 30, y = y0 + Math.cos(TAU * (cyc(t, 1) + ph * 3)) * 60, a = .35 + .65 * (.5 + .5 * Math.sin(TAU * (cyc(t, 3) + ph))), g = c.createRadialGradient(x, y, 0, x, y, 26); g.addColorStop(0, rgba(s.acc, a)); g.addColorStop(1, rgba(s.acc, 0)); c.fillStyle = g; c.fillRect(x - 26, y - 26, 52, 52); c.fillStyle = `rgba(255,255,255,${a})`; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill() } },
  fireworks(c, s, t) { const cols = [s.acc, s.fl, '#ffffff']; [[270, 330, 0], [W - 260, 430, .33], [W / 2, 250, .66]].forEach(([x, y, off], b) => { const p = cyc(t, 1, off); if (p > .7) return; const q = p / .7, e = ease(q); c.globalAlpha = Math.max(0, 1 - q * q); for (let i = 0; i < 30; i++) { const a = i * TAU / 30, d = e * (150 + (i % 3) * 30); c.fillStyle = cols[(i + b) % 3]; c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d + q * q * 40, 4 - q * 2, 0, 7); c.fill() } }); c.globalAlpha = 1 },
  balloonsrise(c, s, t) { seed = 91; const cols = [s.acc, s.fl, '#4cc9f0', '#80ed99', '#ffd166', '#ff7eb6']; for (let i = 0; i < 9; i++) { const ph = rnd(), x0 = 90 + rnd() * (W - 180), r = 42 + rnd() * 22, p = cyc(t, 1, ph); balloonAt(c, x0 + Math.sin(TAU * (p * 2 + ph)) * 26, H + 160 - p * (H + 420), r, cols[i % 6]) } },
  notes(c, s, t) { seed = 101; c.fillStyle = s.acc; c.textAlign = 'center'; for (let i = 0; i < 20; i++) { const ph = rnd(), x0 = rnd() * W, p = cyc(t, 1 + (i % 2), ph); c.globalAlpha = .55 * Math.sin(Math.PI * p); c.font = (40 + (i % 4) * 14) + 'px serif'; c.fillText('♪♫♬'[i % 3], x0 + Math.sin(TAU * (p * 2 + ph)) * 40, H + 40 - p * (H + 80)) } c.globalAlpha = 1 },
  spot(c, s, t) { c.globalCompositeOperation = 'lighter'; [[W * .18, 1, s.acc], [W * .82, -1, s.fl]].forEach(([x, f, col]) => { c.save(); c.translate(x, -20); c.rotate(f * Math.sin(TAU * cyc(t, 1)) * .45); const g = c.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, rgba(col, .38)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.beginPath(); c.moveTo(-14, 0); c.lineTo(14, 0); c.lineTo(190, 1500); c.lineTo(-190, 1500); c.closePath(); c.fill(); c.restore() }); c.globalCompositeOperation = 'source-over' },
  shimmer(c, s, t) { c.globalCompositeOperation = 'lighter'; c.translate(-400 + cyc(t, 1) * (W + 800), 0); c.rotate(.35); const g = c.createLinearGradient(-120, 0, 120, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,240,200,.28)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(-120, -400, 240, H + 800); c.globalCompositeOperation = 'source-over' },
  spin(c, s, t) { [[W / 2, 0, 1], [W / 2, H, -1]].forEach(([x, y, d]) => { c.save(); c.translate(x, y); c.scale(1, d); c.globalAlpha = .24; c.strokeStyle = s.acc; c.lineWidth = 3
    ;[300, 240, 180, 120].forEach((r, k) => { c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.save(); c.rotate(cyc(t, 1) * (TAU / 24) * (k % 2 ? -1 : 1)); for (let i = 0; i < 24; i++) { c.save(); c.rotate(i * Math.PI / 12); c.beginPath(); c.ellipse(0, r * .78, r * .1, r * .26, 0, 0, 7); c.stroke(); c.restore() } c.restore() }); c.restore() }) },
  holi(c, s, t) { seed = 111; const cols = [s.acc, s.fl, s.lf, '#ff5d73', '#7c4dff', '#ffd23f']; for (let i = 0; i < 9; i++) { const x = rnd() * W, y = rnd() * H, ph = rnd(), rmax = 130 + rnd() * 120, p = cyc(t, 1, ph); if (p > .75) continue; const q = p / .75, g = c.createRadialGradient(x, y, 0, x, y, rmax * ease(q) + 1); g.addColorStop(0, rgba(cols[i % 6], 0)); g.addColorStop(.6, rgba(cols[i % 6], .45 * (1 - q))); g.addColorStop(1, rgba(cols[i % 6], 0)); c.fillStyle = g; c.fillRect(x - rmax - 10, y - rmax - 10, rmax * 2 + 20, rmax * 2 + 20) } },
}

// ================= drawing =================
const BAND = 650
const style = (ds) => { const s = { ...DEF, ...ds }; s.fl = s.fl || s.acc; s.acc2 = s.acc2 || s.bg1; return s }
const LV = (s, bgp) => {
  const o = { ax: W / 2, al: 'center', mw: 820, ink: s.ink, acc: s.acc, soft: s.soft, sa: 1, y: s.ty, ns: 1, by: H - 150 }
  if (s.lay === 'arch') Object.assign(o, { ink: s.dark, acc: s.acc2, soft: s.dark, sa: .7, mw: 560, y: 350, ns: .78, by: H - 240 })
  if (s.lay === 'left') Object.assign(o, { ax: 130, al: 'left', mw: 660, y: Math.max(s.ty, 190), ns: .8 })
  if (bgp && (s.lay === 'center' || s.lay === 'left')) Object.assign(o, { ink: '#ffffff', acc: mix(s.acc, '#ffffff', .3), soft: '#f2f2f2' })
  return o
}

// everything that does not move: background, decoration, panels, photo, border
function drawBase(c, s, d) {
  const lay = s.lay, bgp = hasBg(d), orn = D[s.orn] || D.none
  const bg = bgp ? (cc) => { cover(cc, READY[d.p.url], 0, 0, W, H, d.p); cc.fillStyle = `rgba(0,0,0,${d.p.ov ?? .45})`; cc.fillRect(0, 0, W, H) } : (BG[s.bgk] || BG.grad)
  if (lay === 'split') { c.fillStyle = s.card; c.fillRect(0, 0, W, H); c.save(); c.beginPath(); c.rect(0, 0, W, BAND); c.clip(); bg(c, s); orn(c, s); c.restore(); c.fillStyle = s.acc; c.fillRect(0, BAND, W, 8) }
  else { bg(c, s); orn(c, s) }
  c.globalAlpha = 1
  if (lay === 'arch') {
    const x0 = 150, x1 = W - 150, r = (x1 - x0) / 2, top = 160, bot = H - 150
    const path = (i) => { c.beginPath(); c.moveTo(x0 + i, bot - i); c.lineTo(x0 + i, top + r); c.arc(W / 2, top + r, r - i, Math.PI, 0); c.lineTo(x1 - i, bot - i); c.closePath() }
    c.save(); c.shadowColor = 'rgba(0,0,0,.28)'; c.shadowBlur = 40; c.shadowOffsetY = 12; c.fillStyle = s.card; path(0); c.fill(); c.restore()
    c.strokeStyle = s.acc2; c.lineWidth = 4; path(0); c.stroke(); c.lineWidth = 1.5; path(16); c.stroke()
  }
  if (lay === 'left') { c.fillStyle = s.acc; c.fillRect(84, 120, 8, H - 240) }
  if (s.frame === 'beads') { c.fillStyle = s.acc; for (let x = 54; x <= W - 54; x += 26) { c.beginPath(); c.arc(x, 54, 5, 0, 7); c.fill(); c.beginPath(); c.arc(x, H - 54, 5, 0, 7); c.fill() } for (let v = 54; v <= H - 54; v += 26) { c.beginPath(); c.arc(54, v, 5, 0, 7); c.fill(); c.beginPath(); c.arc(W - 54, v, 5, 0, 7); c.fill() } }
  else if (s.frame !== 'none' && lay !== 'arch') {
    c.strokeStyle = s.acc; c.lineWidth = s.frame === 'double' ? 6 : 4; c.strokeRect(40, 40, W - 80, H - 80)
    if (s.frame === 'double') { c.lineWidth = 2; c.strokeRect(62, 62, W - 124, H - 124); c.fillStyle = s.acc; [[62, 62], [W - 62, 62], [62, H - 62], [W - 62, H - 62]].forEach(([x, v]) => { c.beginPath(); c.moveTo(x, v - 14); c.lineTo(x + 14, v); c.lineTo(x, v + 14); c.lineTo(x - 14, v); c.fill() }) }
  }
  const box = photoBox(d, s); if (box) drawPhoto(c, s, box)
}
export function makeBase(d) { const oc = document.createElement('canvas'); oc.width = W; oc.height = H; drawBase(oc.getContext('2d'), style(d.s), d); return oc }

// the words; each block fades and slides in one after another (tx = seconds since start; 99 = fully shown)
function drawText(c, d, s, tx) {
  const t = d.t, lang = d.lang || 'en', lbl = LBL[lang] || LBL.en, box = photoBox(d, s), lay = s.lay
  let { ax, al, mw, ink, acc, soft, sa, y, ns, by } = LV(s, hasBg(d)), bi = 0
  const pc = box ? (lay === 'arch' ? .7 : .82) : 1, S = (n) => Math.round(n * pc)
  if (box) y = Math.max(y, box.y + box.h + (lay === 'arch' ? 40 : 54))
  const rv = () => { const p = Math.max(0, Math.min(1, (tx - bi * .3) / .8)); bi++; return ease(p) }
  c.textBaseline = 'alphabetic'
  // spec: '#w 64px @hf' -> heading weight + font; @hf / @nf / @bf pick the right font for the script of `str`
  const fontOf = (str, spec) => spec.replace('#w', hw(SCR[scriptOf(str)]?.hf || s.hf)).replace(/@(hf|nf|bf)/g, (_, r) => fam(str, r, s))
  const put = (str, spec, col, lh, w = mw, sp = '0px', up = false, a = 1) => {
    if (!str) return
    const sc = scriptOf(str), p = rv(), k = sc ? 1.16 : 1
    c.font = fontOf(str, spec); c.fillStyle = col; c.letterSpacing = sc ? '0px' : sp; c.textAlign = al; c.globalAlpha = a * p
    wrap(c, up && !sc ? str.toUpperCase() : str, w).forEach((l) => { c.fillText(l, ax, y + (1 - p) * 26); y += lh * k })
    c.letterSpacing = '0px'; c.globalAlpha = 1
  }
  put(t.tag, `600 ${S(24)}px @bf`, acc, S(34), mw - 40, '5px', true); y += S(26)
  put(t.head, `#w ${S(lay === 'left' ? 58 : 64)}px @hf`, ink, S(lay === 'left' ? 70 : 78), mw); y += S(8)
  const n = (t.names || '').length
  if (s.nm === 'caps') put(t.names, `#w ${S(n <= 14 ? 104 : n <= 24 ? 80 : 60)}px @hf`, acc, S(n <= 14 ? 112 : n <= 24 ? 88 : 68), mw, '6px', true)
  else put(t.names, `${S(Math.round((n <= 14 ? 130 : n <= 24 ? 100 : 74) * ns))}px @nf`, acc, S(Math.round((n <= 14 ? 140 : n <= 24 ? 112 : 86) * ns)), mw)
  y += S(4)
  if (lay === 'split') { y = Math.max(y + 10, BAND + 84); ink = s.dark; acc = s.acc2; soft = s.dark; sa = .7 }

  y += S(6); { const p = rv(); c.globalAlpha = p; c.strokeStyle = acc; c.fillStyle = acc; c.lineWidth = 2; c.beginPath()
    if (al === 'left') { c.moveTo(ax, y); c.lineTo(ax + 220, y); c.stroke() }
    else { c.moveTo(W / 2 - 170, y); c.lineTo(W / 2 - 18, y); c.moveTo(W / 2 + 18, y); c.lineTo(W / 2 + 170, y); c.stroke(); c.beginPath(); c.moveTo(W / 2, y - 9); c.lineTo(W / 2 + 9, y); c.lineTo(W / 2, y + 9); c.lineTo(W / 2 - 9, y); c.fill() }
    c.globalAlpha = 1 }
  y += S(44)
  put(t.msg, `400 ${S(30)}px @bf`, ink, S(44), mw - 40); y += S(22)

  if (lay === 'left' && t.date) {
    const p = rv(), dd = new Date(t.date + 'T00:00'), day = String(dd.getDate()), mon = dd.toLocaleDateString(locale(lang), { month: 'long' }) + ' ' + dd.getFullYear(), wk = dd.toLocaleDateString(locale(lang), { weekday: 'long' }), sc = scriptOf(mon + wk)
    c.globalAlpha = p; c.textAlign = 'left'; c.font = `${hw(s.hf)} ${S(170)}px "${s.hf}"`; c.fillStyle = acc; c.fillText(day, ax, y + S(120) + (1 - p) * 26)
    const dw = c.measureText(day).width
    c.font = fontOf(mon, `600 ${S(34)}px @bf`); c.letterSpacing = sc ? '0px' : '6px'; c.fillStyle = ink
    c.fillText(sc ? mon : mon.toUpperCase(), ax + dw + 30, y + S(52) + (1 - p) * 26); c.fillText(sc ? wk : wk.toUpperCase(), ax + dw + 30, y + S(100) + (1 - p) * 26); c.letterSpacing = '0px'; c.globalAlpha = 1; y += S(160)
    put(fmtTime(t.time, lang), `600 ${S(34)}px @bf`, ink, S(48), mw, '3px'); y += S(10)
  } else if (t.date || t.time) {
    put(fmtDate(t.date, lang), `#w ${S(44)}px @hf`, acc, S(58), mw + 40); put(fmtTime(t.time, lang), `600 ${S(34)}px @bf`, ink, S(48), mw, '3px'); y += S(14)
  }
  put(t.venue, `600 ${S(34)}px @bf`, ink, S(46), mw); put(t.addr, `400 ${S(26)}px @bf`, soft, S(38), mw - 40, '0px', false, sa)

  const base = (str, spec, col, a = 1) => { const p = rv(); c.font = fontOf(str, spec); c.fillStyle = col; c.textAlign = al; c.globalAlpha = a * p; c.fillText(str, ax, by + (1 - p) * 20); c.globalAlpha = 1; by -= 44 }
  if (t.rsvp) base(lbl[0] + t.rsvp, '600 26px @bf', ink)
  if (t.dress) base(lbl[1] + t.dress, '400 26px @bf', soft, sa)
  if (t.host) base(lbl[2] + t.host, 'italic 400 27px @bf', soft, sa)
}

// now = seconds since the animation started; null = a still picture (motion frozen at a pleasant moment)
export function drawFrame(c, d, now = null, base = null) {
  const s = style(d.s), tx = now === null ? 99 : now, ta = now === null ? 3.4 : now
  c.globalAlpha = 1; c.clearRect(0, 0, W, H)
  if (base) c.drawImage(base, 0, 0); else drawBase(c, s, d)
  c.globalAlpha = 1
  if (s.an) s.an.split('+').forEach((k) => { if (AN[k]) { c.save(); AN[k](c, s, ta); c.restore() } })
  drawText(c, d, s, tx)
}

// loads the fonts (including Hindi / Telugu ones when the text needs them) and the photo
export async function prepare(d) {
  const s = style(d.s), lang = d.lang || 'en', strs = Object.values(d.t || {}).filter((v) => typeof v === 'string' && v)
  strs.push((LBL[lang] || []).join(' '), fmtDate(d.t?.date, lang), fmtTime(d.t?.time, lang))
  const jobs = [[`${hw(s.hf)} 40px "${s.hf}"`, 'Aa'], [`64px "${s.nf}"`, 'Aa'], [`400 20px "${s.bf}"`, 'Aa'], [`600 20px "${s.bf}"`, 'Aa']]
  ;['te', 'hi'].forEach((sc) => { const sample = strs.filter((v) => scriptOf(v) === sc).join(' '); if (sample) { const f = SCR[sc]; jobs.push([`${hw(f.hf)} 40px "${f.hf}"`, sample], [`64px "${f.nf}"`, sample], [`400 20px "${f.bf}"`, sample], [`600 20px "${f.bf}"`, sample]) } })
  try { await Promise.all([...jobs.map(([f, tx]) => document.fonts.load(f, tx)), loadImg(d.p?.url)]) } catch { /* use fallback fonts */ }
}

// Draws a still picture of the invitation onto a 1080x1350 canvas.
export async function render(cv, d) {
  const me = (cv._r = (cv._r || 0) + 1)
  await prepare(d)
  if (cv._r !== me) return
  drawFrame(cv.getContext('2d'), d, null)
}
