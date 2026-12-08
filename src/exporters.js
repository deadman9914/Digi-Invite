import { drawFrame, makeBase, prepare, render, fam, DURATION } from './render'
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c }

export async function posterBlob(design) { const cv = mk(1080, 1350); await render(cv, design); return new Promise((r) => cv.toBlob(r, 'image/png')) }

// Animated GIF (plays everywhere, including WhatsApp). 60 frames, loops forever.
export async function exportGif(design, onProgress) {
  const { GIFEncoder, quantize, applyPalette } = await import('gifenc')
  await prepare(design)
  const full = mk(1080, 1350), fc = full.getContext('2d'), base = makeBase(design)
  const w = 450, h = 563, sm = mk(w, h), sc = sm.getContext('2d'), gif = GIFEncoder(), n = 60
  for (let i = 0; i < n; i++) {
    drawFrame(fc, design, (i / n) * DURATION, base)
    sc.drawImage(full, 0, 0, w, h)
    const { data } = sc.getImageData(0, 0, w, h), palette = quantize(data, 256)
    gif.writeFrame(applyPalette(data, palette), w, h, { palette, delay: Math.round((DURATION * 1000) / n) })
    onProgress?.((i + 1) / n)
    if (i % 4 === 3) await new Promise((r) => setTimeout(r, 0))
  }
  gif.finish()
  return new Blob([gif.bytes()], { type: 'image/gif' })
}

// Video recorded from the card as it plays (MP4 where the browser can, otherwise WebM). Takes about DURATION seconds in real time.
export async function exportVideo(design, onProgress) {
  if (!window.MediaRecorder) throw new Error('Video recording is not supported in this browser. Try Chrome, or download the GIF instead.')
  await prepare(design)
  const cv = mk(720, 900), c = cv.getContext('2d'), full = mk(1080, 1350), fc = full.getContext('2d'), base = makeBase(design)
  const mime = ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find((m) => MediaRecorder.isTypeSupported(m))
  const rec = new MediaRecorder(cv.captureStream(30), mime ? { mimeType: mime, videoBitsPerSecond: 4000000 } : undefined), chunks = []
  rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data) }
  const stopped = new Promise((r) => { rec.onstop = r })
  rec.start()
  const t0 = performance.now()
  await new Promise((resolve) => {
    const loop = (now) => {
      const t = (now - t0) / 1000
      drawFrame(fc, design, Math.min(t, DURATION), base); c.drawImage(full, 0, 0, 720, 900); onProgress?.(Math.min(1, t / DURATION))
      if (t >= DURATION + 0.2) resolve(); else requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  })
  rec.stop(); await stopped
  const type = mime || 'video/webm'
  return { blob: new Blob(chunks, { type }), ext: type.includes('mp4') ? 'mp4' : 'webm' }
}

// 1200x630 picture used when the link is shared (WhatsApp, Facebook...): the card on the left, the key words on the right.
export async function ogBlob(design) {
  await prepare(design)
  const s = design.s, t = design.t
  const full = mk(1080, 1350); drawFrame(full.getContext('2d'), design, null)
  const cv = mk(1200, 630), c = cv.getContext('2d')
  const g = c.createLinearGradient(0, 0, 1200, 630); g.addColorStop(0, s.bg1); g.addColorStop(1, s.bg2); c.fillStyle = g; c.fillRect(0, 0, 1200, 630)
  const h = 570, w = Math.round((h * 1080) / 1350)
  c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 40; c.shadowOffsetY = 12; c.drawImage(full, 80, 30, w, h); c.restore()
  const x = 80 + w + 70, mw = 1200 - x - 60; let y = 200
  const line = (str, spec, col, lh, max = 3) => {
    if (!str) return
    c.font = spec.replace(/@(hf|nf|bf)/g, (_, r) => fam(str, r, s)); c.fillStyle = col; c.textAlign = 'left'
    let l = '', out = []
    str.split(' ').forEach((wd) => { const tl = l ? l + ' ' + wd : wd; if (c.measureText(tl).width > mw && l) { out.push(l); l = wd } else l = tl }); out.push(l)
    out.slice(0, max).forEach((ln) => { c.fillText(ln, x, y); y += lh })
  }
  line(t.tag, `600 24px @bf`, s.acc, 34, 2); y += 14
  line(t.head, `600 54px @hf`, s.ink, 64, 2); y += 4
  line(t.names, `84px @nf`, s.acc, 96, 2); y += 10
  const when = [t.date && new Date(t.date + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }), t.venue].filter(Boolean).join(' · ')
  line(when, `600 28px @bf`, s.ink, 40, 3)
  return new Promise((r) => cv.toBlob(r, 'image/jpeg', 0.88))
}
