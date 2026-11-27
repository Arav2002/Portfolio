import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import useMediaQuery from '../../hooks/useMediaQuery'

/**
 * An image that grows to the full page width as you scroll. The image is laid out once at its final size and
 * revealed with an animated clip-path, so scrolling never triggers a re-layout (smooth on phones).
 * `children` is the caption card on top of the image.
 */
export default function ScrollExpand({ image, children }) {
  const ref = useRef(null)
  const mobile = useMediaQuery('(max-width: 767px)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useTransform(scrollYProgress, [0.05, 0.6], [0, 1], { clamp: true })

  // start size relative to the final box, as a percentage inset per side
  const startW = mobile ? 88 : 50
  const startH = mobile ? 46 : 52
  const endH = mobile ? 56 : 82
  const insetX = (100 - startW) / 2
  const insetY = ((1 - startH / endH) * 100) / 2

  const clip = useTransform(p, (v) => `inset(${insetY * (1 - v)}% ${insetX * (1 - v)}% ${insetY * (1 - v)}% ${insetX * (1 - v)}% round ${28 * (1 - v)}px)`)
  const capBottom = useTransform(p, (v) => `calc(${insetY * (1 - v)}% + ${mobile ? 12 : 40}px)`)

  return (
    <section ref={ref} className="relative -mt-[6svh] h-[140svh]">
      <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden pt-16">
        <div className="relative w-screen" style={{ height: `${endH}svh` }}>
          <motion.div style={{ clipPath: clip, WebkitClipPath: clip }} className="absolute inset-0 overflow-hidden will-change-[clip-path]">
            {image}
          </motion.div>
          <motion.div style={{ bottom: capBottom }} className="absolute inset-x-3 flex justify-center">{children}</motion.div>
        </div>
      </div>
    </section>
  )
}
