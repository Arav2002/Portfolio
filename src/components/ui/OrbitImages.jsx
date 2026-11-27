/**
 * Concentric dashed orbits with a glowing dot, circular photos/logos travelling on each ring and a centre badge.
 * rings: [{ radius (% of width), duration (s), reverse, items: [{ name, src, photo? }] }]
 */
export default function OrbitImages({ children, rings }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[27rem] [container-type:inline-size]">
      <div aria-hidden className="absolute inset-[6%] rounded-full bg-brand/15 blur-3xl" />

      {rings.map((ring, ri) => (
        <div
          key={ri}
          className="absolute left-1/2 top-1/2 rounded-full border border-dashed border-brand/55"
          style={{ width: `${ring.radius}%`, height: `${ring.radius}%`, transform: 'translate(-50%,-50%)' }}
        >
          <div className="absolute inset-0" style={{ animation: `spin-slow ${ring.duration}s linear infinite ${ring.reverse ? 'reverse' : 'normal'}` }}>
            {/* glowing marker on the orbit */}
            <span
              aria-hidden
              className="absolute size-[0.6rem] rounded-full bg-brand"
              style={{ left: '50%', top: 0, transform: 'translate(-50%,-50%)', boxShadow: '0 0 0 4px color-mix(in srgb, var(--brand) 25%, transparent), 0 0 14px 3px var(--brand)' }}
            />
            {ring.items.map((it, i) => {
              const a = (i / ring.items.length) * Math.PI * 2 + Math.PI / ring.items.length
              return (
                <div
                  key={it.name}
                  className="absolute"
                  style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%`, transform: 'translate(-50%,-50%)' }}
                >
                  <div
                    style={{ animation: `spin-slow ${ring.duration}s linear infinite ${ring.reverse ? 'normal' : 'reverse'}` }}
                    className="size-[clamp(2.3rem,12.5cqw,3.4rem)] overflow-hidden rounded-full border-2 border-brand bg-white shadow-lg shadow-brand/30 ring-4 ring-brand/15"
                  >
                    <img
                      src={it.src}
                      alt={it.name}
                      title={it.name}
                      loading="lazy"
                      className={it.photo ? 'h-full w-full object-cover' : `h-full w-full object-contain p-[20%] ${it.invertDark ? '' : ''}`}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}

      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  )
}
