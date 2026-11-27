import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import useMediaQuery from '../../hooks/useMediaQuery'

/**
 * An image that grows to the full page width as you scroll. `children` is the caption card that sits on top
 * of the image, so the photo itself stays untinted.
 */
export default function ScrollExpand({ image, children }) {
  const ref = useRef(null)
  const mobile = useMediaQuery('(max-width: 767px)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useTransform(scrollYProgress, [0.05, 0.6], [0, 1], { clamp: true })
  const width = useTransform(p, [0, 1], [mobile ? '80vw' : '50vw', '100vw'])
  const height = useTransform(p, [0, 1], [mobile ? '50vh' : '52vh', mobile ? '74vh' : '82vh'])
  const radius = useTransform(p, [0, 1], [28, 0])

  return (
    <section ref={ref} className="relative -mt-[6vh] h-[140vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden pt-16">
        <motion.div style={{ width, height, borderRadius: radius }} className="relative shrink-0 overflow-hidden shadow-xl shadow-brand/15">
          {image}
          <div className="absolute inset-x-3 bottom-3 flex justify-center sm:bottom-10">{children}</div>
        </motion.div>
      </div>
    </section>
  )
}
