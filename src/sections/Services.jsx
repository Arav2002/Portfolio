import { FaBolt, FaCloud, FaGlobe, FaMicrochip, FaMobileScreenButton, FaShieldHalved } from 'react-icons/fa6'
import { services } from '../data/portfolio'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import AccordionGallery from '../components/ui/AccordionGallery'

const icons = { web: FaGlobe, mobile: FaMobileScreenButton, cloud: FaCloud, shield: FaShieldHalved, bolt: FaBolt, ai: FaMicrochip }

export default function Services() {
  const items = services.map((s) => ({ ...s, Icon: icons[s.icon] }))
  return (
    <section id="services" className="section-y">
      <div className="container-x">
        <SectionHeading title="Capabilities that cover the whole product." text="From the first schema to the production dashboard. Hover or tap a panel to open it." className="!mb-6 md:!mb-8" />
        <Reveal y={50}>
          <AccordionGallery items={items} />
        </Reveal>
      </div>
    </section>
  )
}
