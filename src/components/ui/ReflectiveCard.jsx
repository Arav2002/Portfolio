/** Glossy card: a sheen sweeps across on hover and a faded mirror reflection sits underneath. */
export default function ReflectiveCard({ children, className = '' }) {
  return (
    <div className="group relative flex h-full flex-col pb-7">
      <div className={`relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-line bg-surface ${className}`}>
        {children}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full transition-transform duration-[1400ms] ease-out group-hover:translate-x-full"
          style={{ background: 'linear-gradient(115deg, transparent 35%, rgba(255,255,255,.28) 50%, transparent 65%)' }}
        />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-4 bottom-0 h-7 rounded-b-2xl border border-t-0 border-line bg-gradient-to-b from-ink/10 to-transparent opacity-70" />
    </div>
  )
}
