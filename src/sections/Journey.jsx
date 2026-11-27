import { partners } from '../data/portfolio'
import SectionHeading from '../components/ui/SectionHeading'
import LogoLoop from '../components/ui/LogoLoop'
import Reveal from '../components/ui/Reveal'

const withSrc = (items) => items.map((p) => ({ ...p, src: p.logo }))

export default function Journey() {
  return (
    <section id="journey" className="section-y overflow-hidden">
      <div className="container-x">
        <SectionHeading title="Teams I’ve built with, places I’ve learned." align="center" className="!mx-auto !mb-2 md:!mb-3" />
      </div>
      <Reveal>
        <LogoLoop logos={withSrc(partners.work)} duration={4.5} size={52} />
        <LogoLoop logos={withSrc(partners.study)} reverse duration={4} size={52} />
      </Reveal>
    </section>
  )
}
