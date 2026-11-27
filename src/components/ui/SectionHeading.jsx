import Reveal from './Reveal'
import SplitText from './SplitText'

export default function SectionHeading({ title, text, align = 'left', light = false, className = '' }) {
  const center = align === 'center'
  return (
    <div className={`mb-9 max-w-2xl md:mb-12 ${center ? 'mx-auto text-center' : ''} ${className}`}>
      <h2 className={`font-display text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.6rem] ${light ? 'text-white' : ''}`}>
        <SplitText text={title} by="word" stagger={0.06} />
      </h2>
      {text && (
        <Reveal delay={0.15}>
          <p className={`mt-4 text-base leading-relaxed ${light ? 'text-white/80' : 'text-muted'}`}>{text}</p>
        </Reveal>
      )}
    </div>
  )
}
