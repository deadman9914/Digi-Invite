import { useEffect, useRef, useState } from 'react'
import { render, prepare, drawFrame, makeBase } from './render'

const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// live = animate always (editor, guest page); hover = animate while the pointer is over it (thumbnails)
export default function CardCanvas({ design, id, className, live = false, hover = false }) {
  const ref = useRef(null), [hot, setHot] = useState(false)
  const run = !!design.s.an && !reduced() && (live || (hover && hot))
  useEffect(() => {
    const cv = ref.current; let raf = 0, dead = false
    if (!run) { render(cv, design); return () => { dead = true } }
    prepare(design).then(() => {
      if (dead) return
      const c = cv.getContext('2d'), base = makeBase(design), t0 = performance.now()
      const loop = (now) => { if (dead) return; drawFrame(c, design, (now - t0) / 1000, base); raf = requestAnimationFrame(loop) }
      raf = requestAnimationFrame(loop)
    })
    return () => { dead = true; cancelAnimationFrame(raf) }
  }, [JSON.stringify(design), run])
  return <canvas ref={ref} id={id} className={className} width="1080" height="1350" onMouseEnter={() => hover && setHot(true)} onMouseLeave={() => setHot(false)} />
}
