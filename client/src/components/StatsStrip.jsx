import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'

const stats = [
  { value: 30, suffix: '+', label: 'Years Working With Flowers' },
  { value: 500, suffix: '+', label: 'Arrangements Designed' },
  { value: 120, suffix: '+', label: 'Weddings & Events' },
  { value: 100, suffix: '%', label: 'Handmade, Every Time' },
]

function CountUp({ value, suffix, active }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!active) return
    let raf
    const duration = 1400
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setN(Math.round(eased * value))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, value])

  return (
    <span>
      {n}
      {suffix}
    </span>
  )
}

export default function StatsStrip() {
  const ref = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          io.unobserve(node)
        }
      },
      { threshold: 0.5 }
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} className="bg-ivory py-10 md:py-14 border-y border-plum/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 100} className="text-center">
            <p className="font-display text-2xl sm:text-4xl md:text-5xl text-plum">
              <CountUp value={s.value} suffix={s.suffix} active={active} />
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-charcoal/60 leading-snug">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
