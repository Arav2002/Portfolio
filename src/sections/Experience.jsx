import { FaArrowUpRightFromSquare } from 'react-icons/fa6'
import { experience } from '../data/portfolio'
import SectionHeading from '../components/ui/SectionHeading'
import PinnedStack from '../components/ui/PinnedStack'
import Img from '../components/ui/Img'

function RoleCard({ job }) {
  return (
    <article className="grid overflow-hidden rounded-2xl lg:h-full border border-line bg-surface shadow-xl shadow-brand/15 md:grid-cols-[2fr_3fr]">
      <div className="relative h-40 shrink-0 sm:h-52 md:h-auto">
        <Img src={job.img} w={700} className="absolute inset-0 h-full w-full" alt="" />
      </div>
      <div className="flex min-h-0 flex-col overflow-hidden p-5 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <a href={job.href} target="_blank" rel="noreferrer" aria-label={`${job.company} website`} className="flex h-12 items-center">
            <img src={job.logo} alt={job.company} className="h-full w-auto max-w-[11rem] object-contain" />
          </a>
          <div className="flex items-center gap-3">
            <p className="font-display text-xs font-bold uppercase tracking-widest text-brand">{job.period}</p>
            {job.current && <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">Current</span>}
          </div>
        </div>
        <h3 className="font-display text-xl font-extrabold sm:text-2xl">{job.role}</h3>
        <a href={job.href} target="_blank" rel="noreferrer" className="mt-1 inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand hover:underline">
          {job.company} <FaArrowUpRightFromSquare className="text-xs" aria-hidden />
        </a>
        <p className="mt-3 text-sm text-muted">{job.summary}</p>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed">
          {job.points.map((p) => (
            <li key={p} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />{p}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {job.tech.map((t) => <span key={t} className="rounded-md bg-surface-2 px-2 py-1 text-xs font-medium">{t}</span>)}
        </div>
      </div>
    </article>
  )
}

export default function Experience() {
  return (
    <section id="experience">
      <PinnedStack
        header={<SectionHeading title="Where I’ve shipped real products." className="!mb-0 md:!mb-0" />}
        items={experience.map((job) => <RoleCard key={job.company} job={job} />)}
      />
    </section>
  )
}
