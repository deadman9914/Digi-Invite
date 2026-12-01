import { fmtDate, fmtTime } from './util'
const W = 1080, H = 1350
let seed = 1
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(',')})` }
const rgba = (h, a) => `rgba(${rgb(h).join(',')},${a})`
const FW = { 'Playfair Display': 700, Cinzel: 600, 'Cormorant Garamond': 600, 'DM Serif Display': 400, 'Abril Fatface': 400, 'Bebas Neue': 400, Fredoka: 600, 'Josefin Sans': 600 }
const hw = (f) => FW[f] || 700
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

// Draws the invitation described by `d` ({ s: style, t: texts }) onto a 1080x1350 canvas.
export async function render(cv, d) {
  const t = d.t, s = { ...DEF, ...d.s }
  s.fl = s.fl || s.acc; s.acc2 = s.acc2 || s.bg1
  const me = (cv._r = (cv._r || 0) + 1)
  try { await Promise.all([`${hw(s.hf)} 40px "${s.hf}"`, `64px "${s.nf}"`, `400 20px "${s.bf}"`, `600 20px "${s.bf}"`].map((f) => document.fonts.load(f))) } catch { /* use fallback fonts */ }
  if (cv._r !== me) return
  const c = cv.getContext('2d'); c.clearRect(0, 0, W, H); c.globalAlpha = 1
  const lay = s.lay, bg = BG[s.bgk] || BG.grad, orn = D[s.orn] || D.none, bandH = 650
  let ax = W / 2, al = 'center', mw = 820, ink = s.ink, acc = s.acc, soft = s.soft, sa = 1, y = s.ty, ns = 1, by = H - 150

  if (lay === 'split') { c.fillStyle = s.card; c.fillRect(0, 0, W, H); c.save(); c.beginPath(); c.rect(0, 0, W, bandH); c.clip(); bg(c, s); orn(c, s); c.restore(); c.fillStyle = s.acc; c.fillRect(0, bandH, W, 8) }
  else { bg(c, s); orn(c, s) }
  c.globalAlpha = 1

  if (lay === 'arch') {
    const x0 = 150, x1 = W - 150, r = (x1 - x0) / 2, top = 160, bot = H - 150
    const path = (i) => { c.beginPath(); c.moveTo(x0 + i, bot - i); c.lineTo(x0 + i, top + r); c.arc(W / 2, top + r, r - i, Math.PI, 0); c.lineTo(x1 - i, bot - i); c.closePath() }
    c.save(); c.shadowColor = 'rgba(0,0,0,.28)'; c.shadowBlur = 40; c.shadowOffsetY = 12; c.fillStyle = s.card; path(0); c.fill(); c.restore()
    c.strokeStyle = s.acc2; c.lineWidth = 4; path(0); c.stroke(); c.lineWidth = 1.5; path(16); c.stroke()
    ink = s.dark; acc = s.acc2; soft = s.dark; sa = .7; mw = 560; y = 350; ns = .78; by = bot - 90
  }
  if (lay === 'left') { ax = 130; al = 'left'; mw = 660; y = Math.max(s.ty, 190); ns = .8; c.fillStyle = s.acc; c.fillRect(84, 120, 8, H - 240) }

  if (s.frame === 'beads') { c.fillStyle = s.acc; for (let x = 54; x <= W - 54; x += 26) { c.beginPath(); c.arc(x, 54, 5, 0, 7); c.fill(); c.beginPath(); c.arc(x, H - 54, 5, 0, 7); c.fill() } for (let v = 54; v <= H - 54; v += 26) { c.beginPath(); c.arc(54, v, 5, 0, 7); c.fill(); c.beginPath(); c.arc(W - 54, v, 5, 0, 7); c.fill() } }
  else if (s.frame !== 'none' && lay !== 'arch') {
    c.strokeStyle = s.acc; c.lineWidth = s.frame === 'double' ? 6 : 4; c.strokeRect(40, 40, W - 80, H - 80)
    if (s.frame === 'double') { c.lineWidth = 2; c.strokeRect(62, 62, W - 124, H - 124); c.fillStyle = s.acc; [[62, 62], [W - 62, 62], [62, H - 62], [W - 62, H - 62]].forEach(([x, v]) => { c.beginPath(); c.moveTo(x, v - 14); c.lineTo(x + 14, v); c.lineTo(x, v + 14); c.lineTo(x - 14, v); c.fill() }) }
  }

  c.textBaseline = 'alphabetic'
  const put = (str, font, col, lh, w = mw, sp = '0px', up = false, a = 1) => {
    if (!str) return
    c.font = font; c.fillStyle = col; c.letterSpacing = sp; c.textAlign = al; c.globalAlpha = a
    wrap(c, up ? str.toUpperCase() : str, w).forEach((l) => { c.fillText(l, ax, y); y += lh })
    c.letterSpacing = '0px'; c.globalAlpha = 1
  }
  put(t.tag, `600 24px "${s.bf}"`, acc, 34, mw - 40, '5px', true); y += 26
  put(t.head, `${hw(s.hf)} ${lay === 'left' ? 58 : 64}px "${s.hf}"`, ink, lay === 'left' ? 70 : 78, mw); y += 8
  const n = (t.names || '').length
  if (s.nm === 'caps') put(t.names, `${hw(s.hf)} ${n <= 14 ? 104 : n <= 24 ? 80 : 60}px "${s.hf}"`, acc, n <= 14 ? 112 : n <= 24 ? 88 : 68, mw, '6px', true)
  else put(t.names, `${Math.round((n <= 14 ? 130 : n <= 24 ? 100 : 74) * ns)}px "${s.nf}"`, acc, Math.round((n <= 14 ? 140 : n <= 24 ? 112 : 86) * ns), mw)
  y += 4
  if (lay === 'split') { y = Math.max(y + 10, bandH + 84); ink = s.dark; acc = s.acc2; soft = s.dark; sa = .7 }

  y += 6; c.strokeStyle = acc; c.fillStyle = acc; c.lineWidth = 2; c.beginPath()
  if (al === 'left') { c.moveTo(ax, y); c.lineTo(ax + 220, y); c.stroke() }
  else { c.moveTo(W / 2 - 170, y); c.lineTo(W / 2 - 18, y); c.moveTo(W / 2 + 18, y); c.lineTo(W / 2 + 170, y); c.stroke(); c.beginPath(); c.moveTo(W / 2, y - 9); c.lineTo(W / 2 + 9, y); c.lineTo(W / 2, y + 9); c.lineTo(W / 2 - 9, y); c.fill() }
  y += 44
  put(t.msg, `400 30px "${s.bf}"`, ink, 44, mw - 40); y += 22

  if (lay === 'left' && t.date) {
    const dd = new Date(t.date + 'T00:00'), day = String(dd.getDate())
    c.textAlign = 'left'; c.font = `${hw(s.hf)} 170px "${s.hf}"`; c.fillStyle = acc; c.fillText(day, ax, y + 120)
    const dw = c.measureText(day).width
    c.font = `600 34px "${s.bf}"`; c.letterSpacing = '6px'; c.fillStyle = ink
    c.fillText(dd.toLocaleDateString('en-IN', { month: 'long' }).toUpperCase() + ' ' + dd.getFullYear(), ax + dw + 30, y + 52)
    c.fillText(dd.toLocaleDateString('en-IN', { weekday: 'long' }).toUpperCase(), ax + dw + 30, y + 100); c.letterSpacing = '0px'; y += 160
    put(fmtTime(t.time), `600 34px "${s.bf}"`, ink, 48, mw, '3px'); y += 10
  } else if (t.date || t.time) {
    put(fmtDate(t.date), `${hw(s.hf)} 44px "${s.hf}"`, acc, 58, mw + 40); put(fmtTime(t.time), `600 34px "${s.bf}"`, ink, 48, mw, '3px'); y += 14
  }
  put(t.venue, `600 34px "${s.bf}"`, ink, 46, mw); put(t.addr, `400 26px "${s.bf}"`, soft, 38, mw - 40, '0px', false, sa)

  const base = (str, font, col, a = 1) => { c.font = font; c.fillStyle = col; c.textAlign = al; c.globalAlpha = a; c.fillText(str, ax, by); c.globalAlpha = 1; by -= 44 }
  if (t.rsvp) base('RSVP: ' + t.rsvp, `600 26px "${s.bf}"`, ink)
  if (t.dress) base('Dress code: ' + t.dress, `400 26px "${s.bf}"`, soft, sa)
  if (t.host) base('Hosted by ' + t.host, `italic 400 27px "${s.bf}"`, soft, sa)
}
