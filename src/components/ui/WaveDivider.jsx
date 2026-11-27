import { useMemo } from 'react'

/**
 * Smooth, continuously drifting sine-wave edge drawn as a CSS mask so the fill can use theme variables.
 * position: 'top' | 'bottom'. `color` is the neighbouring section's colour.
 */
export default function WaveDivider({ position = 'top', color = 'var(--bg)', dur = 16, amp = 9, period = 64 }) {
  const h = amp * 2 + 2
  const mask = useMemo(() => {
    const m = amp + 1
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${period}" height="${h}" viewBox="0 0 ${period} ${h}"><path d="M0 0 V${m} Q${period / 4} ${m - amp * 2} ${period / 2} ${m} T${period} ${m} V0 Z" fill="black"/></svg>`
    return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`
  }, [amp, period, h])

  const flip = position === 'bottom'
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-0 right-0 z-10 overflow-hidden"
      style={{ [position]: -1, height: h, transform: flip ? 'scaleY(-1)' : undefined }}
    >
      <div
        className="wave-mask h-full"
        style={{
          width: `calc(100% + ${period}px)`,
          backgroundColor: color,
          WebkitMaskImage: mask,
          maskImage: mask,
          WebkitMaskSize: `${period}px 100%`,
          maskSize: `${period}px 100%`,
          '--period': `${period}px`,
          '--dur': `${dur}s`,
          animationDirection: flip ? 'reverse' : 'normal',
        }}
      />
    </div>
  )
}
