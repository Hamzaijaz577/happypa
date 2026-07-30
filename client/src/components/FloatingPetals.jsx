import { useMemo } from 'react'

// A single teardrop petal, shaped after the marks in the Happy Petals logo.
function Petal({ fill }) {
  return (
    <svg viewBox="0 0 40 60" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M20 2C30 16 36 30 30 44C26 54 22 58 20 58C18 58 14 54 10 44C4 30 10 16 20 2Z"
        fill={fill}
      />
    </svg>
  )
}

/**
 * Ambient decoration: a handful of petals gently drifting from top to bottom,
 * swaying and rotating as they fall, looping forever. Pure CSS animation
 * (see `drift` keyframes in tailwind.config.js) — no JS ticking, so it stays
 * light even with several on screen. Disabled automatically for
 * prefers-reduced-motion via the global rule in index.css.
 */
export default function FloatingPetals({ count = 9, tone = 'light', className = '' }) {
  const petals = useMemo(() => {
    const colors =
      tone === 'light'
        ? ['#F6B9C0', '#FBF6EF', '#E3C29A']
        : ['#7C4FC7', '#B08FC4', '#C9946B']
    return Array.from({ length: count }).map((_, i) => {
      const left = (i * 97 + 13) % 100
      const size = 14 + ((i * 37) % 20)
      const duration = 16 + ((i * 11) % 14)
      const delay = -(i * 3.4) % duration
      const rot0 = (i * 53) % 360
      const rot1 = rot0 + 200 + ((i * 29) % 160)
      const sway = ((i % 2 === 0 ? 1 : -1) * (30 + ((i * 17) % 60)))
      const peakOpacity = tone === 'light' ? 0.35 : 0.5
      return {
        id: i,
        left,
        size,
        duration,
        delay,
        rot0,
        rot1,
        sway,
        peakOpacity,
        fill: colors[i % colors.length],
      }
    })
  }, [count, tone])

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {petals.map((p) => (
        <div
          key={p.id}
          className={`absolute top-0 ${p.id % 2 === 1 ? 'hidden sm:block' : ''}`}
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 1.5}px`,
            animationName: 'drift',
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            '--x': `${p.sway}px`,
            '--r0': `${p.rot0}deg`,
            '--r1': `${p.rot1}deg`,
            '--peak-o': p.peakOpacity,
          }}
        >
          <Petal fill={p.fill} />
        </div>
      ))}
    </div>
  )
}
