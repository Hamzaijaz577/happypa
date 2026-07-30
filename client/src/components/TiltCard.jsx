import { useRef } from 'react'

const supportsHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

/**
 * Wraps a card so it tilts subtly in 3D toward the cursor and shows a soft
 * light glare that follows the pointer — a premium, tactile hover feel on
 * desktop. On touch devices (no real hover/pointer-fine) the effect is
 * skipped entirely so a tap never leaves a card stuck mid-tilt.
 */
export default function TiltCard({ children, className = '', maxTilt = 7 }) {
  const wrapRef = useRef(null)
  const glareRef = useRef(null)

  const handleMove = (e) => {
    if (!supportsHover()) return
    const node = wrapRef.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rotY = (px - 0.5) * (maxTilt * 2)
    const rotX = (0.5 - py) * (maxTilt * 2)
    node.style.setProperty('--tilt-x', `${rotX}deg`)
    node.style.setProperty('--tilt-y', `${rotY}deg`)
    if (glareRef.current) {
      glareRef.current.style.setProperty('--glare-x', `${px * 100}%`)
      glareRef.current.style.setProperty('--glare-y', `${py * 100}%`)
      glareRef.current.style.setProperty('--glare-o', '1')
    }
  }

  const handleLeave = () => {
    const node = wrapRef.current
    if (!node) return
    node.style.setProperty('--tilt-x', '0deg')
    node.style.setProperty('--tilt-y', '0deg')
    if (glareRef.current) glareRef.current.style.setProperty('--glare-o', '0')
  }

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`tilt-card relative ${className}`}
    >
      {children}
      <div ref={glareRef} className="tilt-glare pointer-events-none absolute inset-0 rounded-[inherit]" />
    </div>
  )
}
