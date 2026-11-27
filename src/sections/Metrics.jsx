import { metrics } from '../data/portfolio'
import WaveDivider from '../components/ui/WaveDivider'
import CountUp from '../components/ui/CountUp'
import Reveal from '../components/ui/Reveal'

export default function Metrics() {
  return (
    <section id="metrics" className="relative bg-band py-24 sm:py-28">
      <WaveDivider position="top" color="var(--bg)" />
      <WaveDivider position="bottom" color="var(--bg)" />

      <div className="container-x relative">
        <Reveal>
          <h2 className="mx-auto mb-12 max-w-xl text-center font-display text-3xl font-extrabold tracking-tight sm:text-4xl">A track record, measured.</h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-5 lg:divide-x lg:divide-line">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.07} className={`text-center lg:px-4 ${i === metrics.length - 1 ? 'col-span-2 lg:col-span-1' : ''}`}>
              <div className="font-display text-5xl font-extrabold text-brand sm:text-6xl">
                <CountUp to={m.value} suffix={m.suffix} />
              </div>
              <p className="mx-auto mt-3 max-w-[11rem] text-sm leading-snug text-muted">{m.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
