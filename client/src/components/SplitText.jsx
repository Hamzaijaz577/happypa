import { useEffect, useRef, useState } from 'react'

/**
 * Splits `text` into words and reveals them with a staggered rise-and-fade
 * the first time the element scrolls into view. Words are separated by real
 * (breakable) space text-nodes — not nested inside the animated spans — so
 * the heading wraps normally on narrow screens instead of overflowing.
 * Respects prefers-reduced-motion via the global rule in index.css.
 */
export default function SplitText({
  text,
  as: Tag = 'span',
  className = '',
  wordClassName = '',
  stagger = 55,
  startDelay = 0,
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const words = text.split(' ')

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.unobserve(node)
        }
      },
      { threshold: 0.4 }
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  const parts = []
  words.forEach((word, i) => {
    parts.push(
      <span key={`w-${i}`} className="inline-block overflow-hidden align-bottom">
        <span
          className={`inline-block transition-all ease-out ${wordClassName} ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-[110%] opacity-0'
          }`}
          style={{
            transitionDuration: '650ms',
            transitionDelay: visible ? `${startDelay + i * stagger}ms` : '0ms',
          }}
        >
          {word}
        </span>
      </span>
    )
    // A real, breakable space as its own text node between word boxes —
    // this is what lets the browser wrap the line on small screens.
    if (i < words.length - 1) parts.push(' ')
  })

  return (
    <Tag ref={ref} className={className}>
      {parts}
    </Tag>
  )
}
