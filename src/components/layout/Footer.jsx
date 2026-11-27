import { FaArrowRight, FaArrowUp, FaEnvelope, FaHeart, FaGithub, FaLinkedinIn, FaLocationDot, FaPhone } from 'react-icons/fa6'
import { navLinks, profile } from '../../data/portfolio'
import { scrollToId } from '../../hooks/useSmoothScroll'
import WaveDivider from '../ui/WaveDivider'
import Reveal from '../ui/Reveal'

const heading = 'mb-5 font-display text-sm font-bold uppercase tracking-[0.18em] text-brand'
const text = 'text-base leading-relaxed text-muted'
const link = 'cursor-pointer transition hover:text-brand'

const elsewhere = [
  ['GitHub', profile.github, FaGithub],
  ['LinkedIn', profile.linkedin, FaLinkedinIn],
  ['Email', `mailto:${profile.email}`, FaEnvelope],
]

export default function Footer() {
  return (
    <footer className="relative mt-10 bg-band pt-16">
      <WaveDivider position="top" color="var(--bg)" amp={10} period={72} dur={22} />

      <div className="mx-auto w-full max-w-[88rem] px-6 sm:px-10 lg:px-16">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-line pb-10 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl">Have a product to build?</p>
              <p className="mt-2 text-lg text-muted">Let’s talk about shipping it reliably.</p>
            </div>
            <button
              onClick={() => scrollToId('contact')}
              className="inline-flex w-fit cursor-pointer items-center gap-3 rounded-xl bg-brand px-7 py-4 font-display text-base font-bold text-brand-ink shadow-lg shadow-brand/25 transition hover:opacity-90"
            >
              Start a conversation <FaArrowRight />
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid gap-x-12 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.4fr_1fr]">
            <div>
              <p className="font-display text-2xl font-extrabold">Aravinthan<span className="text-brand">.</span></p>
              <p className={`mt-4 max-w-sm ${text}`}>
                {profile.role} at {profile.company}. Building multi-tenant SaaS, cloud tooling and mobile products from Chennai.
              </p>
            </div>

            <div>
              <p className={heading}>Explore</p>
              <ul className="space-y-3">
                {navLinks.map((l) => (
                  <li key={l.id}><button onClick={() => scrollToId(l.id)} className={`${link} ${text}`}>{l.label}</button></li>
                ))}
              </ul>
            </div>

            <div>
              <p className={heading}>Contact</p>
              <ul className="space-y-4">
                <li className={`flex items-start gap-3.5 ${text}`}><FaLocationDot className="mt-1.5 w-4 shrink-0 text-brand" aria-hidden />{profile.location}</li>
                <li className={`flex items-start gap-3.5 ${text}`}><FaEnvelope className="mt-1.5 w-4 shrink-0 text-brand" aria-hidden /><a href={`mailto:${profile.email}`} className={`break-all ${link}`}>{profile.email}</a></li>
                <li className={`flex items-start gap-3.5 ${text}`}><FaPhone className="mt-1.5 w-4 shrink-0 text-brand" aria-hidden /><a href={`tel:${profile.phone.replace(/\s/g, '')}`} className={link}>{profile.phone}</a></li>
              </ul>
            </div>

            <div>
              <p className={heading}>Elsewhere</p>
              <ul className="space-y-4">
                {elsewhere.map(([name, href, Icon]) => (
                  <li key={name}>
                    <a href={href} target="_blank" rel="noreferrer" className={`flex items-center gap-3.5 ${link} ${text}`}>
                      <Icon className="w-4 shrink-0 text-brand" aria-hidden /> {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[88rem] flex-col items-center justify-between gap-3 px-6 py-5 sm:flex-row sm:px-10 lg:px-16">
          <p className="flex items-center gap-1.5 text-sm text-muted">© {new Date().getFullYear()} {profile.name}. Made with <FaHeart className="text-brand" aria-label="love" /></p>
          <button onClick={() => scrollToId('home')} className={`inline-flex items-center gap-2 text-sm font-medium text-muted ${link}`}>
            Back to top <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  )
}
