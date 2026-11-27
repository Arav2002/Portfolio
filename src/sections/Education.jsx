import { FaArrowUpRightFromSquare, FaCheck } from 'react-icons/fa6'
import { education } from '../data/portfolio'
import SectionHeading from '../components/ui/SectionHeading'
import Reveal from '../components/ui/Reveal'
import ReflectiveCard from '../components/ui/ReflectiveCard'
import Img from '../components/ui/Img'

export default function Education() {
  return (
    <section id="education" className="section-y">
      <div className="container-x">
        <SectionHeading title="Where it started." className="!mb-6 md:!mb-8" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.1} className="h-full md:last:col-span-2 lg:last:col-span-1">
              <ReflectiveCard>
                <div className="relative h-56 shrink-0">
                  <Img src={e.img} w={700} className="h-full w-full" alt="" />
                  {e.logo && (
                    <span className="absolute bottom-3 left-3 grid size-14 place-items-center rounded-xl bg-white shadow">
                      <img src={e.logo} alt="" className={e.round ? 'size-11 rounded-full object-cover' : 'h-8 w-auto max-w-[3rem] object-contain'} />
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-display text-xs font-bold uppercase tracking-widest text-brand">{e.period}</p>
                  <h3 className="mt-2 min-h-[3.5rem] font-display text-xl font-extrabold leading-snug">{e.degree}</h3>
                  <a href={e.href} target="_blank" rel="noreferrer" className="mt-2 flex min-h-[3rem] items-start justify-between gap-3 text-base text-muted hover:text-brand">
                    <span>{e.school}</span> <FaArrowUpRightFromSquare className="mt-1.5 shrink-0 text-xs" aria-hidden />
                  </a>
                  <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
                    {e.points.map((p) => <li key={p} className="flex items-center gap-2.5"><FaCheck className="shrink-0 text-xs text-brand" aria-hidden />{p}</li>)}
                  </ul>
                  <p className="mt-5 w-fit rounded-md bg-surface-2 px-3 py-1.5 text-sm font-bold">{e.grade}</p>
                </div>
              </ReflectiveCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
