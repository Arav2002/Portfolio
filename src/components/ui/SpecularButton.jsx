import { useRef } from 'react'
import { motion } from 'framer-motion'

/** Button with a specular highlight that tracks the cursor, plus a slight magnetic pull. */
export default function SpecularButton({ children, href, onClick, variant = 'solid', className = '', ...rest }) {
  const ref = useRef(null)
  const Tag = href ? motion.a : motion.button
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    ref.current.style.setProperty('--sx', `${x}px`)
    ref.current.style.setProperty('--sy', `${y}px`)
    ref.current.style.translate = `${(x - r.width / 2) * 0.1}px ${(y - r.height / 2) * 0.18}px`
  }
  const leave = () => { ref.current.style.translate = '' }
  const styles =
    variant === 'solid'
      ? 'bg-brand text-brand-ink shadow-lg shadow-brand/25'
      : 'border border-ink/20 text-ink bg-surface'
  return (
    <Tag
      ref={ref}
      href={href}
      onClick={onClick}
      onPointerMove={move}
      onPointerLeave={leave}
      whileTap={{ scale: 0.97 }}
      className={`group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-xl px-7 py-3.5 font-display text-sm font-bold transition-[translate] duration-200 ease-out ${styles} ${className}`}
      {...rest}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: 'radial-gradient(90px circle at var(--sx,50%) var(--sy,50%), rgba(255,255,255,.45), transparent 70%)', mixBlendMode: 'overlay' }}
      />
      <span className="relative flex items-center gap-2.5">{children}</span>
    </Tag>
  )
}
