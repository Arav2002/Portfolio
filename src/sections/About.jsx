import { FaArrowRight, FaDownload, FaEnvelope, FaGithub, FaLinkedinIn, FaLocationDot, FaPhone } from 'react-icons/fa6'
import { profile } from '../data/portfolio'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import TiltedCard from '../components/ui/TiltedCard'
import Img from '../components/ui/Img'
import Designation from '../components/ui/Designation'
import SpecularButton from '../components/ui/SpecularButton'
import { scrollToId } from '../hooks/useSmoothScroll'

const facts = [
  { Icon: FaLocationDot, label: 'Based in', value: profile.location },
  { Icon: FaEnvelope, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { Icon: FaPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
]

export default function About() {
  return (
    <section id="about" className="section-y">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal x={-40} y={0}>
          <div className="mx-auto grid max-w-xl grid-cols-5 grid-rows-6 gap-4 sm:gap-5" style={{ aspectRatio: '1 / 1' }}>
            <div className="col-span-3 row-span-4">
              <TiltedCard max={6} className="overflow-hidden rounded-2xl shadow-xl shadow-brand/15">
                <Img src="teamFlat" w={800} alt="Team collaborating around laptops" className="h-full w-full" />
              </TiltedCard>
            </div>
            <div className="col-span-2 col-start-4 row-span-3 row-start-2">
              <TiltedCard max={8} className="overflow-hidden rounded-2xl shadow-xl shadow-brand/15">
                <Img src="codeBright" w={600} alt="Source code on a monitor" className="h-full w-full" />
              </TiltedCard>
            </div>
            <div className="col-span-4 col-start-2 row-span-2 row-start-5">
              <TiltedCard max={6} className="overflow-hidden rounded-2xl shadow-xl shadow-brand/15">
                <Img src="laptopDesk" w={800} alt="Laptop on a clean desk" className="h-full w-full" />
              </TiltedCard>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="font-display text-2xl font-bold sm:text-3xl">I’m a <Designation /></p>
          </Reveal>
          <SectionHeading title="Engineer by craft, product owner by habit." className="!mb-4 !mt-3 md:!mb-5" />
          <Reveal delay={0.1}>
            <p className="text-xl font-medium leading-relaxed">{profile.summary}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              I’m <strong className="text-ink">{profile.name}</strong>, who joined <strong className="text-ink">{profile.company}</strong> in {profile.joined}.
              Before that I led product development for three live multi-tenant SaaS products at JBB Softech, and independently built an
              enterprise HRMS with Microsoft Entra ID SSO and a multi-account AWS platform that controls real cloud billing and infrastructure.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              I’m most comfortable owning the whole stack — schema, REST API, cloud deployment, security and production support — and I care about
              shipping things that stay reliable once real users depend on them.
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <SpecularButton onClick={() => scrollToId('projects')}>View my work <FaArrowRight /></SpecularButton>
              <SpecularButton variant="ghost" href={profile.resume} target="_blank" rel="noreferrer"><FaDownload /> Resume</SpecularButton>
              {[[FaGithub, profile.github, 'GitHub'], [FaLinkedinIn, profile.linkedin, 'LinkedIn']].map(([Icon, href, l]) => (
                <a key={l} href={href} target="_blank" rel="noreferrer" aria-label={l}
                  className="grid size-11 place-items-center rounded-xl border border-line bg-surface transition-colors hover:bg-brand hover:text-brand-ink">
                  <Icon />
                </a>
              ))}
            </div>
          </Reveal>

          <dl className="mt-7 divide-y divide-line border-y border-line">
            {facts.map(({ Icon, label, value, href }) => (
              <Reveal key={label}>
                <div className="flex items-center gap-4 py-3.5">
                  <Icon className="w-5 text-brand" aria-hidden />
                  <dt className="w-24 text-base font-medium text-muted">{label}</dt>
                  <dd className="min-w-0 flex-1 truncate text-base font-semibold">{href ? <a href={href} className="transition-colors hover:text-brand">{value}</a> : value}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
