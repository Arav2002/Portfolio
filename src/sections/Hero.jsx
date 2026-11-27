import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import cutout from '../assets/images/arav-cutout.webp'
import { profile } from '../data/portfolio'

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const nameY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -30])

  return (
    <section id="home" ref={ref} className="relative isolate h-[100svh] min-h-[34rem] overflow-hidden pt-[4.5rem]">
      <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 size-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-[110px]" />

      <div className="relative h-full">
        <motion.div
          aria-hidden
          style={{ y: nameY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease }}
          className="pointer-events-none absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2 select-none text-center font-display font-extrabold leading-[0.86] tracking-tight"
        >
          <div className="text-[clamp(2.6rem,12.5vw,11rem)] text-ink">{profile.firstName}</div>
          <div className="text-[clamp(2.6rem,12.5vw,11rem)] text-brand/30">{profile.lastName}</div>
        </motion.div>
        <h1 className="sr-only">{profile.name}</h1>

        <motion.img
          src={cutout}
          alt={`${profile.name} portrait`}
          style={{ y: photoY }}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="absolute bottom-0 left-1/2 z-10 h-[94%] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-[0_20px_30px_rgba(91,63,212,0.25)]"
          fetchPriority="high"
        />
      </div>
    </section>
  )
}
