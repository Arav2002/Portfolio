import { useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue } from 'framer-motion'

/** 3D ring carousel. Drag to spin, auto-rotates, arrows step one card. */
export default function CircularCarousel({ items, renderItem, cardWidth = 250, cardHeight = 300 }) {
  const n = items.length
  const step = 360 / n
  const rot = useMotionValue(0)
  const [paused, setPaused] = useState(false)
  const drag = useRef(null)
  const radius = Math.round((cardWidth / 2 / Math.tan(Math.PI / n)) * 1.5)

  useEffect(() => {
    if (paused) return
    let raf, last = performance.now()
    const tick = (t) => {
      rot.set(rot.get() - (t - last) * 0.012)
      last = t
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [paused, rot])

  const snapTo = (deg) => animate(rot, deg, { type: 'spring', stiffness: 90, damping: 20 })
  const stepBy = (dir) => snapTo(Math.round(rot.get() / step) * step + dir * step)

  const down = (e) => { drag.current = { x: e.clientX, r: rot.get() }; setPaused(true); e.currentTarget.setPointerCapture(e.pointerId) }
  const move = (e) => { if (drag.current) rot.set(drag.current.r + (e.clientX - drag.current.x) * 0.35) }
  const up = () => { if (drag.current) { drag.current = null; snapTo(Math.round(rot.get() / step) * step) } }

  return (
    <div className="relative">
      <div
        className="relative mx-auto touch-pan-y cursor-grab active:cursor-grabbing select-none [perspective:1400px]"
        style={{ height: cardHeight + 60 }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => !drag.current && setPaused(false)}
      >
        <motion.div
          className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]"
          style={{ width: cardWidth, height: cardHeight, marginLeft: -cardWidth / 2, marginTop: -cardHeight / 2, rotateY: rot }}
        >
          {items.map((it, i) => (
            <div
              key={i}
              className="absolute inset-0 [backface-visibility:hidden]"
              style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
            >
              {renderItem(it, i)}
            </div>
          ))}
        </motion.div>
      </div>
      <div className="mt-6 flex justify-center gap-3">
        {[['‹', -1, 'Previous'], ['›', 1, 'Next']].map(([s, d, l]) => (
          <button
            key={l} aria-label={l} onClick={() => { setPaused(true); stepBy(d) }}
            className="size-11 rounded-full border border-line bg-surface text-xl text-ink hover:bg-brand hover:text-brand-ink transition-colors cursor-pointer"
          >{s}</button>
        ))}
      </div>
    </div>
  )
}
