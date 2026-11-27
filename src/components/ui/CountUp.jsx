import { useEffect, useRef } from 'react'
import { animate, useInView } from 'framer-motion'

export default function CountUp({ to, suffix = '', duration = 2.2 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  useEffect(() => {
    if (!inView || !ref.current) return
    const c = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix },
    })
    return () => c.stop()
  }, [inView, to, suffix, duration])
  return <span ref={ref}>0{suffix}</span>
}
