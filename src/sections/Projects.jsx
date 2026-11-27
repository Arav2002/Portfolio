import { FaArrowUpRightFromSquare } from 'react-icons/fa6'
import { projects } from '../data/portfolio'
import SectionHeading from '../components/ui/SectionHeading'
import HorizontalScroll from '../components/ui/HorizontalScroll'
import Img from '../components/ui/Img'

function ProjectCard({ p, i, total }) {
  return (
    <article className="flex h-[min(34rem,80svh)] w-[min(88vw,62rem)] shrink-0 flex-col lg:h-[min(26rem,62vh)] overflow-hidden rounded-2xl border border-line bg-surface shadow-lg shadow-brand/10 lg:flex-row">
      <div className="relative h-40 shrink-0 sm:h-52 lg:h-auto lg:w-[46%]">
        <Img src={p.img} w={800} className="absolute inset-0 h-full w-full" alt="" />
        <span className="absolute left-3 top-3 rounded-md bg-surface px-2.5 py-1 font-display text-xs font-bold text-ink">
          {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-center overflow-hidden p-5 sm:p-8 lg:p-10">
        <p className="font-display text-xs font-bold uppercase tracking-widest text-brand">{p.tag}</p>
        <h3 className="mt-2 whitespace-nowrap font-display text-[clamp(1rem,4.6vw,1.5rem)] font-extrabold lg:text-[1.65rem]">
          {p.href ? (
            <a href={p.href} target="_blank" rel="noreferrer" className="">
              {p.logo && <img src={p.logo} alt="" className="mr-2.5 inline-block size-7 object-contain align-middle sm:size-9" />}
              <span>{p.title}</span>
              <FaArrowUpRightFromSquare className="ml-2 inline text-sm text-brand" aria-hidden />
            </a>
          ) : (
            <span className="">
              {p.logo && <img src={p.logo} alt="" className="mr-2.5 inline-block size-7 object-contain align-middle sm:size-9" />}
              {p.title}
            </span>
          )}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:mt-3 sm:text-base">{p.text}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tech.map((t) => <span key={t} className="rounded-md bg-surface-2 px-2 py-1 text-xs font-medium">{t}</span>)}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <HorizontalScroll header={<SectionHeading title="Products I’ve built and owned." className="!mb-0 md:!mb-0" />}>
        {projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} total={projects.length} />)}
      </HorizontalScroll>
    </section>
  )
}
