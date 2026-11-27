import { useState } from 'react'
import { FaEnvelope, FaGithub, FaLinkedinIn, FaPaperPlane, FaRegClock } from 'react-icons/fa6'
import { profile } from '../data/portfolio'
import Reveal from '../components/ui/Reveal'
import Lanyard from '../components/ui/Lanyard'
import SpecularButton from '../components/ui/SpecularButton'
import avatar from '../assets/images/arav.jpeg'

const field =
  'w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/25'
const label = 'mb-1.5 block text-sm font-semibold'
const topics = ['Job opportunity', 'Project work', 'Collaboration', 'Just saying hi']

const links = [
  [FaEnvelope, 'Email', `mailto:${profile.email}`],
  [FaLinkedinIn, 'LinkedIn', profile.linkedin],
  [FaGithub, 'GitHub', profile.github],
]

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', topic: topics[0], message: '' })
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }))

  // Opens the visitor's mail client with the message prefilled — no backend or third-party service involved.
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`${f.topic} — ${f.name}`)
    const body = encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section-y overflow-hidden">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.6rem]">Let’s build something reliable.</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">Have a product, a role or a problem worth solving? Send a note — or grab the badge and say hi.</p>
          </div>
        </Reveal>

        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-lg shadow-brand/10 sm:p-8">
              <div className="mb-5 flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-extrabold">Send a message</h3>
                <p className="flex items-center gap-2 text-sm text-muted"><FaRegClock aria-hidden /> Replies within a day</p>
              </div>
              <form onSubmit={submit} className="flex flex-1 flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className={label}>Name</label>
                    <input id="c-name" required className={field} placeholder="Your name" value={f.name} onChange={set('name')} autoComplete="name" />
                  </div>
                  <div>
                    <label htmlFor="c-email" className={label}>Email</label>
                    <input id="c-email" required type="email" className={field} placeholder="you@company.com" value={f.email} onChange={set('email')} autoComplete="email" />
                  </div>
                </div>
                <div>
                  <span className={label}>What is it about?</span>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((t) => (
                      <button type="button" key={t} onClick={() => setF((s) => ({ ...s, topic: t }))}
                        className={`cursor-pointer rounded-lg border px-3.5 py-2 text-sm font-medium transition ${f.topic === t ? 'border-brand bg-brand text-brand-ink' : 'border-line bg-bg hover:border-brand'}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-1 flex-col">
                  <label htmlFor="c-msg" className={label}>Message</label>
                  <textarea id="c-msg" required className={`${field} min-h-32 flex-1 resize-none`} placeholder="Tell me a little about what you need…" value={f.message} onChange={set('message')} />
                </div>
                <SpecularButton type="submit" className="w-full">Send message <FaPaperPlane /></SpecularButton>
              </form>
              <div className="mt-5 grid gap-3 border-t border-line pt-5 sm:grid-cols-3">
                {links.map(([Icon, text, href]) => (
                  <a key={text} href={href} target="_blank" rel="noreferrer"
                    className="flex min-w-0 items-center justify-center gap-2.5 rounded-xl border border-line bg-bg px-3 py-3 text-sm font-medium transition hover:border-brand hover:text-brand">
                    <Icon className="shrink-0" aria-hidden /> <span className="truncate">{text}</span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="h-full" x={30} y={0}>
            <div className="grid h-full min-h-[34rem] place-items-start justify-items-center overflow-hidden rounded-2xl border border-line bg-surface-2/70 px-4 pt-6">
              <Lanyard height={540}>
                <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-brand/25">
                  <div className="flex h-9 items-center justify-center bg-brand">
                    <div className="h-2 w-16 rounded-full bg-black/25" />
                  </div>
                  <div className="p-4">
                    <div className="aspect-square overflow-hidden rounded-xl bg-[#e4dcf7]">
                      <img src={avatar} alt="" draggable={false} className="h-full w-full object-cover object-top mix-blend-multiply" />
                    </div>
                    <p className="mt-3 font-display text-xl font-extrabold leading-tight">{profile.name}</p>
                    <p className="font-medium text-brand">{profile.role}</p>
                    <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-[11px] font-bold uppercase tracking-widest text-muted">
                      <span>ID · 2026</span><span>Chennai, IN</span>
                    </div>
                  </div>
                </div>
              </Lanyard>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
