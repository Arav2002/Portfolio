import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaBars, FaDownload, FaMoon, FaSun, FaXmark } from 'react-icons/fa6'
import { navLinks, profile } from '../../data/portfolio'
import { scrollToId } from '../../hooks/useSmoothScroll'

/**
 * Glass navigation. Over the hero it floats as a rounded glass bar; once you scroll past the hero it
 * stretches to the full width with rounded lower corners.
 */
export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [full, setFull] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('home')
      setFull(scrollY > (hero ? hero.offsetHeight - 120 : 400))
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    navLinks.forEach((l) => { const el = document.getElementById(l.id); el && io.observe(el) })
    return () => { removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  const go = (id) => { setOpen(false); scrollToId(id) }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center">
      <motion.div
        initial={false}
        animate={{
          width: full ? '100%' : 'min(calc(100% - 1.5rem), 85rem)',
          marginTop: full ? 0 : 12,
          borderRadius: full ? '0px' : '22px',
        }}
        transition={{ type: 'spring', stiffness: 220, damping: 30 }}
        className="pointer-events-auto border border-white/50 bg-white/45 shadow-lg shadow-brand/10 backdrop-blur-xl backdrop-saturate-150 dark:border-white/10 dark:bg-white/5"
      >
        <nav className="flex h-14 items-center justify-between px-4 sm:px-6">
          <button onClick={() => go('home')} className="cursor-pointer font-display text-lg font-extrabold tracking-tight" aria-label="Home">
            Aravinthan<span className="text-brand">.</span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  className={`relative cursor-pointer rounded-lg px-4 py-2 font-display text-sm font-semibold transition-colors ${active === l.id ? 'text-brand-ink' : 'text-ink/70 hover:text-ink'}`}
                >
                  {active === l.id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-[0.7rem] bg-brand" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  <span className="relative">{l.label}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              aria-label="Toggle light / dark mode"
              className="grid size-9 cursor-pointer place-items-center text-lg text-ink transition hover:rotate-12 hover:text-brand"
            >
              {theme === 'dark' ? <FaSun /> : <FaMoon />}
            </button>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="group relative hidden items-center gap-2 overflow-hidden rounded-[0.7rem] bg-brand px-4 py-2 font-display text-sm font-bold text-brand-ink shadow-md shadow-brand/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand/40 active:translate-y-0 sm:inline-flex"
            >
              <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/40 transition-transform duration-700 group-hover:translate-x-[300%]" />
              <FaDownload className="relative transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
              <span className="relative">Resume</span>
            </a>
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open} className="grid size-9 cursor-pointer place-items-center rounded-[0.7rem] border border-line bg-surface/70 lg:hidden">
              {open ? <FaXmark /> : <FaBars />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line lg:hidden">
              <div className="flex flex-col px-5 py-3">
                {navLinks.map((l) => (
                  <button key={l.id} onClick={() => go(l.id)} className={`cursor-pointer py-3 text-left font-display font-semibold ${active === l.id ? 'text-brand' : ''}`}>
                    {l.label}
                  </button>
                ))}
                <a href={profile.resume} target="_blank" rel="noreferrer" className="mt-2 rounded-xl bg-brand py-3 text-center font-display font-bold text-brand-ink sm:hidden">Resume</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  )
}
