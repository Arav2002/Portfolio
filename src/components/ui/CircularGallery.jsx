import { useEffect, useRef } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'

const rad = (d) => (d * Math.PI) / 180

function Slot({ i, n, pos, cardWidth, radius, step, onHover, children }) {
  const wrap = (v) => ((((i - v) % n) + n + n / 2) % n) - n / 2
  const rotate = useTransform(pos, (v) => wrap(v) * step)
  const opacity = useTransform(pos, (v) => Math.max(0, Math.min(1, (n / 2 - 0.2 - Math.abs(wrap(v))) * 1.6)))
  return (
    <motion.div className="absolute left-1/2 top-0" onMouseEnter={() => onHover(true)} onMouseLeave={() => onHover(false)} style={{ rotate, opacity, width: cardWidth, marginLeft: -cardWidth / 2, transformOrigin: `50% ${radius}px` }}>
      {children}
    </motion.div>
  )
}

/**
 * Cards fan out on a true circular arc: bottom-left, over the top-centre, down to bottom-right.
 * `center` renders inside the hollow of the arc. Drag to move, or let it drift.
 */
export default function CircularGallery({ items, renderItem, center, cardWidth = 230, cardHeight = 300, radius = 1100, step = 14, visibleSlots = 3.5 }) {
  const n = items.length
  const pos = useMotionValue(0)
  const drag = useRef(null)
  const paused = useRef(false)
  const chord = radius * rad(step)
  const drop = radius * (1 - Math.cos(rad(step * visibleSlots)))

  useEffect(() => {
    let raf, last = performance.now()
    const tick = (t) => {
      if (!paused.current) pos.set(pos.get() - (t - last) * 0.00026)
      last = t
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [pos])

  const down = (e) => { drag.current = { x: e.clientX, p: pos.get() }; paused.current = true; e.currentTarget.setPointerCapture(e.pointerId) }
  const move = (e) => { if (drag.current) pos.set(drag.current.p - (e.clientX - drag.current.x) / chord) }
  const hoverCard = (on) => { if (on) paused.current = true; else if (!drag.current) paused.current = false }
  const up = () => {
    if (!drag.current) return
    drag.current = null
    animate(pos, Math.round(pos.get()), { type: 'spring', stiffness: 120, damping: 22 })
    setTimeout(() => { paused.current = false }, 1800)
  }

  return (
    <div
      className="relative touch-pan-y cursor-grab select-none overflow-hidden active:cursor-grabbing"
      style={{ height: cardHeight + drop * 0.8 }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      {items.map((it, i) => (
        <Slot key={i} i={i} n={n} pos={pos} cardWidth={cardWidth} radius={radius} step={step} onHover={hoverCard}>{renderItem(it, i)}</Slot>
      ))}
      {center && (
        <div style={{ top: cardHeight + drop * 0.12 }} className="pointer-events-none absolute inset-x-0 z-10 flex justify-center px-4 text-center">
          <div className="pointer-events-auto max-w-md">{center}</div>
        </div>
      )}
    </div>
  )
}
