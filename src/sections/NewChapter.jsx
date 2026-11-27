import { profile } from '../data/portfolio'
import ScrollExpand from '../components/ui/ScrollExpand'
import Img from '../components/ui/Img'

export default function NewChapter() {
  return (
    <ScrollExpand image={<Img src="skyscraper" w={1600} className="absolute inset-0 h-full w-full" alt="" />}>
      <a href="https://quantictech.ai/" target="_blank" rel="noreferrer" className="block w-full max-w-md rounded-xl bg-surface p-5 text-ink shadow-xl transition hover:-translate-y-0.5">
        <img src="/logos/quantic.webp" alt="" className="mb-3 h-9 w-auto" />
        <h3 className="font-display text-xl font-extrabold leading-snug">Joined {profile.company} as a Software Engineer</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Since {profile.joined}: taking two years of full-stack product work — multi-tenant SaaS, cloud automation and secure auth — into a new team.
        </p>
      </a>
    </ScrollExpand>
  )
}
