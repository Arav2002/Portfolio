import { techLogos } from '../data/portfolio'
import LogoLoop from '../components/ui/LogoLoop'

export default function Marquee() {
  return (
    <section aria-label="Technologies" className="border-y border-line bg-surface py-3">
      <LogoLoop logos={techLogos.slice(0, 10)} duration={42} showNames />
      <LogoLoop logos={techLogos.slice(10)} reverse duration={48} showNames />
    </section>
  )
}
