import { drawFrame, makeBase, prepare, render, DURATION } from './render'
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
