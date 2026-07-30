import { useRef } from 'react'

const supportsHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

/**
 * Wraps a single interactive child (button/link) and gives it a gentle
 * "magnetic" pull toward the cursor while hovering, springing back to rest
 * on leave. Skipped on touch devices (no real hover/pointer-fine) so a tap
 * never leaves the element nudged off its resting position.
 */
export default function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)

  const handleMove = (e) => {
    if (!supportsHover()) return
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const x = e.clientX - (rect.left + rect.width / 2)
    const y = e.clientY - (rect.top + rect.height / 2)
    node.style.transform = `translate(${x * strength}px, ${y * strength}px)`
  }

  const handleLeave = () => {
    const node = ref.current
    if (!node) return
    node.style.transform = 'translate(0px, 0px)'
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}
