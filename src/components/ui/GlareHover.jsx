import { useRef } from 'react'

/** Glare sweep that follows the pointer across the card. */
export default function GlareHover({ children, className = '', glare = 'rgba(124,92,219,0.10)', size = 280 }) {
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--gx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--gy', `${e.clientY - r.top}px`)
    ref.current.style.setProperty('--go', '1')
  }
  const leave = () => ref.current.style.setProperty('--go', '0')
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`relative overflow-hidden ${className}`}>
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: 'var(--go, 0)',
          background: `radial-gradient(${size}px circle at var(--gx, 50%) var(--gy, 50%), ${glare}, transparent 65%)`,
        }}
      />
    </div>
  )
}
