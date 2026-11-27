import { motion } from 'framer-motion'

const container = (delay, stagger) => ({
  hidden: {},
  show: { transition: { delayChildren: delay, staggerChildren: stagger } },
})
const child = {
  hidden: { y: '110%', rotate: 6 },
  show: { y: 0, rotate: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

/** Masked per-word / per-character reveal. The viewport trigger lives on the parent so clipped children can't block it. */
export default function SplitText({ text, className = '', delay = 0, stagger = 0.04, by = 'char' }) {
  const parts = by === 'word' ? text.split(' ') : Array.from(text)
  return (
    <motion.span
      className={className}
      aria-label={text}
      variants={container(delay, stagger)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      {parts.map((p, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]" aria-hidden>
          <motion.span className="inline-block" variants={child}>
            {p === ' ' ? ' ' : p}
          </motion.span>
          {by === 'word' && i < parts.length - 1 ? ' ' : ''}
        </span>
      ))}
    </motion.span>
  )
}
