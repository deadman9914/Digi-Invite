import { useEffect, useRef } from 'react'
import { render } from './render'

export default function CardCanvas({ design, id, className }) {
  const ref = useRef(null)
  useEffect(() => { render(ref.current, design) }, [JSON.stringify(design)])
  return <canvas ref={ref} id={id} className={className} width="1080" height="1350" />
}
