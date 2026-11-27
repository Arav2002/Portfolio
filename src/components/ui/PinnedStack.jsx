import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import useMediaQuery from '../../hooks/useMediaQuery'

function Layer({ i, n, progress, children }) {
  const seg = 1 / Math.max(1, n - 1)
  const inStart = (i - 1) * seg
  const inEnd = inStart + seg * 0.75
  const outStart = i * seg
  const outEnd = outStart + seg * 0.75
  const enter = useTransform(progress, i === 0 ? [0, 1] : [inStart, inEnd], i === 0 ? [0, 0] : [112, 0], { clamp: true })
  const y = useTransform(enter, (v) => `${v}%`)
  const scale = useTransform(progress, i === n - 1 ? [0, 1] : [outStart, outEnd], i === n - 1 ? [1, 1] : [1, 0.955], { clamp: true })
  return (
    <motion.div style={{ y, scale, zIndex: i, top: i * 14 }} className="absolute inset-x-0 h-[calc(100%-2.5rem)] origin-top">
      {children}
    </motion.div>
  )
}

/**
 * The section pins in the viewport with its heading visible; the cards then slide up and stack one by one.
 */
export default function PinnedStack({ header, items }) {
  const ref = useRef(null)
  const n = items.length
  const pinned = useMediaQuery('(min-width: 1024px) and (min-height: 720px)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  if (!pinned) {
    return (
      <div className="container-x section-y">
        {header}
        <div className="mt-6 space-y-5">{items.map((node, i) => <div key={i}>{node}</div>)}</div>
      </div>
    )
  }
  return (
    <div ref={ref} style={{ height: `${100 + (n - 1) * 85}vh` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col pt-[4.75rem]">
        <div className="container-x pb-5 pt-3 sm:pt-5">{header}</div>
        <div className="container-x min-h-0 flex-1 pb-6">
          <div className="relative mx-auto h-full max-h-[34rem] w-full">
            {items.map((node, i) => (
              <Layer key={i} i={i} n={n} progress={scrollYProgress}>{node}</Layer>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
