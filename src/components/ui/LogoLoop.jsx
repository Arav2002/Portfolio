/**
 * Infinite, seamless logo marquee. Hovering the strip pauses it; hovering a logo shows its name in a tooltip.
 * Item: { name, src, href?, round?, darkTile?, invertDark? }.  `showNames` prints the name beside each logo.
 */
export default function LogoLoop({ logos, reverse = false, duration = 40, size = 44, showNames = false }) {
  const row = [...logos, ...logos]
  return (
    <div className="loop-wrap relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div className={`loop-track flex w-max items-center gap-10 pb-3 pt-10 sm:gap-14 ${reverse ? 'rev' : ''}`} style={{ '--dur': `${duration}s` }}>
        {row.map((l, i) => {
          const Tag = l.href ? 'a' : 'div'
          const linkProps = l.href ? { href: l.href, target: '_blank', rel: 'noreferrer' } : {}
          return (
            <Tag key={i} {...linkProps} aria-label={l.name} aria-hidden={i >= logos.length} tabIndex={i >= logos.length ? -1 : undefined} className="group relative flex shrink-0 items-center gap-3">
              <span
                role="tooltip"
                className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2.5 py-1 text-xs font-medium text-bg opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100"
              >
                {l.name}
              </span>
              <span>
                <img
                  src={l.src}
                  alt={l.name}
                  loading="lazy"
                  style={{ height: size }}
                  className={`w-auto transition-transform duration-300 group-hover:scale-110 ${l.round ? 'rounded-full object-cover' : 'object-contain'} ${l.invertDark ? 'dark:invert' : ''}`}
                  {...(l.round ? { style: { height: size, width: size } } : {})}
                />
              </span>
              {showNames && <span className="hidden font-display text-sm font-semibold sm:block">{l.name}</span>}
            </Tag>
          )
        })}
      </div>
    </div>
  )
}
