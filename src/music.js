// Background music for the guest page. The built-in tunes are generated in the browser (no files, no licences);
// a host can also upload their own MP3 instead.
export const PRESETS = { box: 'Music box', pad: 'Soft pad', chimes: 'Sparkle chimes', dhol: 'Festive rhythm' }
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12)
const PENT = [0, 2, 4, 7, 9]

export function createPlayer(x) {
  if (x.music === 'file' && x.musicUrl) {
    const a = new Audio(x.musicUrl); a.loop = true; a.volume = 0.6
    return { start: () => a.play().catch(() => {}), stop: () => a.pause() }
  }
  let ctx, master, timer, step = 0, nextT = 0, seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const tone = (f, t, dur, type, vol, att = 0.01) => {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05)
  }
  const thump = (t) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.16); g.gain.setValueAtTime(0.7, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22); o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.25) }
  const shake = (t, vol) => { const len = ctx.sampleRate * 0.05, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len)
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'highpass'; f.frequency.value = 6000; g.gain.value = vol; s.buffer = b; s.connect(f); f.connect(g); g.connect(master); s.start(t) }
  const tunes = {
    box: { bpm: 90, play: (s, t) => { const q = [72, 76, 79, 84, 79, 76, 72, 67, 69, 72, 76, 81, 76, 72, 69, 64]; tone(hz(q[s % 16]), t, 1.3, 'triangle', 0.22); if (s % 8 === 0) tone(hz(q[s % 16] - 24), t, 2.6, 'sine', 0.16) } },
    pad: { bpm: 60, play: (s, t) => { if (s % 8) return; [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 55, 59]][(s / 8) % 4].forEach((m) => { tone(hz(m), t, 4.6, 'sine', 0.13, 1.2); tone(hz(m + 12), t, 4.6, 'triangle', 0.04, 1.4) }) } },
    chimes: { bpm: 70, play: (s, t) => { if (rnd() < 0.55) tone(hz(72 + PENT[(rnd() * 5) | 0] + (rnd() < 0.4 ? 12 : 0)), t, 2.8, 'sine', 0.14) } },
    dhol: { bpm: 104, play: (s, t) => { const k = s % 16; if ([0, 6, 8, 11].includes(k)) thump(t); shake(t, k % 2 ? 0.07 : 0.12); if (k % 4 === 0) tone(hz(76 + PENT[((s / 4) | 0) % 5]), t, 0.9, 'triangle', 0.1) } },
  }
  const tune = tunes[x.music] || tunes.box
  const tick = () => { while (nextT < ctx.currentTime + 0.15) { tune.play(step, nextT); nextT += 60 / tune.bpm / 2; step++ } }
  return {
    start() { if (ctx) return; ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination); nextT = ctx.currentTime + 0.05; timer = setInterval(tick, 40) },
    stop() { if (!ctx) return; clearInterval(timer); master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4); const c = ctx; ctx = null; setTimeout(() => c.close(), 600) },
  }
}
