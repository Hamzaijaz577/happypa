import { useEffect, useRef } from 'react'

/**
 * A hairline progress bar pinned to the top of the viewport that fills
 * as the visitor scrolls down the page. Reads/writes the DOM directly on
 * scroll (no React state) so it can update every frame without re-rendering
 * the tree.
 */
export default function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement
      const scrollTop = doc.scrollTop || document.body.scrollTop
      const height = doc.scrollHeight - doc.clientHeight
      const pct = height > 0 ? (scrollTop / height) * 100 : 0
      if (barRef.current) barRef.current.style.width = `${pct}%`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent" aria-hidden="true">
      <div
        ref={barRef}
        className="h-full bg-gradient-to-r from-gold via-gold-light to-blush-light transition-[width] duration-150 ease-out"
        style={{ width: '0%' }}
      />
    </div>
  )
}
