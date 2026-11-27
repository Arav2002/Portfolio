import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaArrowLeft, FaArrowRight, FaAward, FaCheck, FaDownload } from 'react-icons/fa6'
import { certifications } from '../data/portfolio'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import Img from '../components/ui/Img'
import useMediaQuery from '../hooks/useMediaQuery'

export default function Certifications() {
  const n = certifications.length
  const [i, setI] = useState(0)
  const [hover, setHover] = useState(false)
  const small = useMediaQuery('(max-width: 639px)')
  const cardW = small ? 280 : 400
  const cardH = small ? 600 : 540
  const gap = small ? 14 : 26

  useEffect(() => {
    if (hover) return
    const t = setInterval(() => setI((v) => (v + 1) % n), 5000)
    return () => clearInterval(t)
  }, [hover, n])

  const go = (d) => setI((v) => (v + d + n) % n)
  const touch = { x: 0, y: 0 }
  const onTouchStart = (e) => { touch.x = e.touches[0].clientX; touch.y = e.touches[0].clientY }
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touch.x
    const dy = e.changedTouches[0].clientY - touch.y
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
  }

  return (
    <section id="certifications" className="section-y overflow-hidden">
      <div className="container-x">
        <SectionHeading title="Credentials I’ve earned." align="center" className="!mx-auto !mb-6 md:!mb-8" />
        <Reveal>
          <div className="relative mx-auto w-full touch-pan-y" style={{ height: cardH + 12 }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
            {certifications.map((c, idx) => {
              const off = ((idx - i + n + n / 2) % n) - n / 2
              const active = off === 0
              return (
                <motion.article
                  key={c.title}
                  initial={false}
                  animate={{ x: off * (cardW + gap), scale: active ? 1 : 0.92, opacity: Math.abs(off) <= 1.5 ? (active ? 1 : 0.55) : 0, zIndex: active ? 2 : 1 }}
                  transition={{ type: 'spring', stiffness: 150, damping: 24 }}
                  onClick={() => !active && setI(idx)}
                  style={{ width: cardW, height: cardH, marginLeft: -cardW / 2 }}
                  className={`absolute left-1/2 top-0 flex flex-col overflow-hidden rounded-2xl border border-line shadow-xl shadow-brand/15 ${active ? 'bg-brand text-brand-ink' : 'cursor-pointer bg-surface text-ink'}`}
                >
                  <Img src={c.img} w={700} className="h-40 w-full shrink-0 sm:h-44" alt="" />
                  <div className="flex flex-1 flex-col p-6">
                    <FaAward className="text-xl opacity-80" aria-hidden />
                    <h3 className="mt-3 font-display text-xl font-extrabold leading-snug">{c.title}</h3>
                    <p className={`mt-1 text-sm font-semibold ${active ? 'opacity-90' : 'text-brand'}`}>{c.issuer}</p>
                    <p className={`mt-3 text-sm leading-relaxed ${active ? 'opacity-85' : 'text-muted'}`}>{c.text}</p>
                    <ul className="mt-3 space-y-1.5 text-sm">
                      {c.skills.slice(0, 3).map((s) => (
                        <li key={s} className="flex items-center gap-2"><FaCheck className="text-xs opacity-80" aria-hidden />{s}</li>
                      ))}
                    </ul>
                    <a
                      href={c.file}
                      download
                      tabIndex={active ? 0 : -1}
                      className={`mt-auto inline-flex w-fit items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition ${active ? 'bg-white text-brand hover:opacity-90' : 'bg-brand text-brand-ink hover:opacity-90'}`}
                    >
                      <FaDownload aria-hidden /> Download certificate
                    </a>
                  </div>
                </motion.article>
              )
            })}
          </div>

          <div className="mt-3 flex items-center justify-center gap-4">
            <button onClick={() => go(-1)} aria-label="Previous" className="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-surface transition hover:bg-brand hover:text-brand-ink"><FaArrowLeft /></button>
            <div className="flex gap-2">
              {certifications.map((c, idx) => (
                <button key={c.title} onClick={() => setI(idx)} aria-label={`Show ${c.title}`} className={`h-2 cursor-pointer rounded-full transition-all ${idx === i ? 'w-8 bg-brand' : 'w-2 bg-ink/25'}`} />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next" className="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-surface transition hover:bg-brand hover:text-brand-ink"><FaArrowRight /></button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
