import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * Pins the section while vertical scrolling pushes the cards from right to left.
 * The track ends with the last card centred, then the page continues to the next section.
 */
export default function HorizontalScroll({ header, children }) {
  const section = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)

  useEffect(() => {
    const measure = () => {
      const t = track.current
      if (!t || !t.lastElementChild) return
      const last = t.lastElementChild
      setDist(Math.max(0, last.offsetLeft + last.offsetWidth / 2 - window.innerWidth / 2))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    addEventListener('resize', measure)
    return () => { ro.disconnect(); removeEventListener('resize', measure) }
  }, [children])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])

  return (
    <section ref={section} style={{ height: `calc(100svh + ${dist}px)` }} className="relative">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-[4.5rem]">
        <div className="container-x w-full">{header}</div>
        <motion.div
          ref={track}
          style={{ x }}
          className="mt-5 flex w-max items-stretch gap-5 pl-[max(1.25rem,calc((100vw-88rem)/2+1.75rem))] pr-6 will-change-transform sm:gap-6"
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
