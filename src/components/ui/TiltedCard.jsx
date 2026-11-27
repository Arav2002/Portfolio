import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/** 3D tilt-on-hover card. */
export default function TiltedCard({ children, className = '', max = 12 }) {
  const ref = useRef(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const spring = { stiffness: 220, damping: 18, mass: 0.6 }
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), spring)
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), spring)
  const scale = useSpring(1, spring)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const enter = () => scale.set(1.03)
  const leave = () => { px.set(0.5); py.set(0.5); scale.set(1) }
  return (
    <div ref={ref} onPointerMove={move} onPointerEnter={enter} onPointerLeave={leave} className="[perspective:900px] h-full">
      <motion.div style={{ rotateX: rx, rotateY: ry, scale, transformStyle: 'preserve-3d' }} className={`h-full ${className}`}>
        {children}
      </motion.div>
    </div>
  )
}
