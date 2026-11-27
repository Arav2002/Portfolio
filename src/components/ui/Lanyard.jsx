import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/** Draggable ID badge on a rope. Drag it around — it snaps back with a wobble and the rope follows. */
export default function Lanyard({ children, height = 600 }) {
  const dx = useMotionValue(0)
  const dy = useMotionValue(0)
  const sx = useSpring(dx, { stiffness: 110, damping: 8, mass: 1 })
  const sy = useSpring(dy, { stiffness: 110, damping: 10, mass: 1 })
  const rotate = useTransform(sx, (v) => v * 0.07)

  const path = useTransform([sx, sy], ([px, py]) => {
    const endY = 64 + py
    return `M0 -30 C ${px * 0.1} ${endY * 0.35}, ${px * 0.6} ${endY * 0.7}, ${px} ${endY}`
  })

  return (
    <div className="relative mx-auto w-full max-w-sm" style={{ height }}>
      <div className="absolute left-1/2 top-0 h-0 w-0">
        <svg className="absolute overflow-visible" width="1" height="1" aria-hidden>
          <motion.path d={path} fill="none" stroke="var(--brand)" strokeWidth="7" strokeLinecap="round" />
          <motion.path d={path} fill="none" stroke="rgba(255,255,255,.5)" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" />
        </svg>
        <div className="absolute -left-4 -top-9 h-4 w-8 rounded-sm bg-ink/70" />
      </div>

      <motion.div
        drag
        dragSnapToOrigin
        dragElastic={0.4}
        dragMomentum={false}
        style={{ x: dx, y: dy, rotate, transformOrigin: '50% 0%' }}
        className="absolute left-1/2 top-[60px] -ml-[8.5rem] w-[17rem] cursor-grab touch-none select-none active:cursor-grabbing"
      >
        <div className="mx-auto -mb-1 h-5 w-11 rounded-t-md bg-gradient-to-b from-zinc-200 to-zinc-500 shadow" />
        {children}
      </motion.div>
    </div>
  )
}
