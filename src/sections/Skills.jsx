import { FaArrowRight, FaBolt, FaCheck, FaCloud, FaCubes, FaGlobe, FaLaptopCode, FaMicrochip, FaMobileScreenButton, FaPuzzlePiece } from 'react-icons/fa6'
import { serviceOffers, techLogos } from '../data/portfolio'
import { IMG, photo } from '../data/images'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import OrbitImages from '../components/ui/OrbitImages'
import CircularGallery from '../components/ui/CircularGallery'
import Img from '../components/ui/Img'
import useMediaQuery from '../hooks/useMediaQuery'
import { scrollToId } from '../hooks/useSmoothScroll'

const logo = (n) => techLogos.find((t) => t.name === n)
const pic = (name, k) => ({ name, src: photo(IMG[k], 160), photo: true })
const icons = { web: FaGlobe, app: FaLaptopCode, custom: FaPuzzlePiece, erp: FaCubes, mobile: FaMobileScreenButton, cloud: FaCloud, api: FaBolt, ai: FaMicrochip }

const rings = [
  { radius: 94, duration: 64, items: [pic('Code', 'codeBright'), pic('Servers', 'servers'), pic('Mobile', 'phone'), pic('Analytics', 'analytics')] },
  { radius: 70, duration: 46, reverse: true, items: ['React', 'Node.js', 'PostgreSQL', 'Flutter', 'AWS'].map(logo) },
  { radius: 46, duration: 32, items: ['JavaScript', 'Python', 'Docker'].map(logo) },
]
const points = ['React 19, Vite & Tailwind front ends', 'Node/Express APIs with raw-SQL PostgreSQL', 'Flutter apps and AWS-hosted deployments', 'JWT, Entra ID SSO and AES-256-GCM security']

function ServiceCard({ s }) {
  return (
    <div className="flex h-[21rem] flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-lg shadow-brand/15">
      <div className="relative h-28 shrink-0">
        <Img src={s.img} w={500} className="h-full w-full" alt="" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg font-bold leading-tight">{s.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
          {s.tags.map((t) => <span key={t} className="rounded-md bg-surface-2 px-2 py-1 text-xs font-medium">{t}</span>)}
        </div>
      </div>
    </div>
  )
}

export default function Skills() {
  const small = useMediaQuery('(max-width: 639px)')
  return (
    <section id="skills" className="section-y overflow-hidden">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading title="The tools I reach for every day." text="One coherent stack, used end to end — from the database to the browser to the cloud." className="!mb-5 md:!mb-6" />
          <ul className="space-y-3 text-base">
            {points.map((p, i) => (
              <Reveal key={p} delay={i * 0.06}>
                <li className="flex items-start gap-3">
                  <FaCheck className="mt-1 shrink-0 text-brand" aria-hidden /> {p}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal x={30} y={0}>
          <OrbitImages rings={rings}>
            <div className="grid size-[21%] place-items-center rounded-full border-2 border-brand bg-surface text-center shadow-xl shadow-brand/40 ring-4 ring-brand/20">
              <div>
                <p className="font-display text-[7.5cqw] font-extrabold leading-none text-brand">2+</p>
                <p className="mt-0.5 text-[2.4cqw] font-bold uppercase tracking-[0.14em] text-muted">years</p>
              </div>
            </div>
          </OrbitImages>
        </Reveal>
      </div>

      <Reveal className="mt-10 sm:mt-14" y={50}>
        <CircularGallery
          items={serviceOffers}
          cardWidth={small ? 200 : 240}
          cardHeight={small ? 320 : 336}
          radius={small ? 700 : 1100}
          step={small ? 22 : 16}
          visibleSlots={small ? 2 : 3}
          center={
            <div>
              <p className="font-display text-2xl font-extrabold sm:text-3xl">What I can build for you</p>
              <p className="mx-auto mt-2 max-w-sm text-base leading-relaxed text-muted">From a first website to a full ERP — drag the arc to browse the services.</p>
              <button
                onClick={() => scrollToId('contact')}
                className="mt-4 inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-brand px-6 py-3 font-display text-sm font-bold text-brand-ink shadow-lg shadow-brand/25 transition hover:opacity-90"
              >
                Discuss a project <FaArrowRight />
              </button>
            </div>
          }
          renderItem={(s) => <ServiceCard s={s} />}
        />
      </Reveal>
    </section>
  )
}
