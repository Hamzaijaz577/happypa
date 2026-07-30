import { useLayoutEffect, useRef, useState } from 'react'

// The width the whole site is designed at (matches the max-w-6xl / desktop
// breakpoints used throughout the pages). Anything narrower than this gets
// scaled down as one piece instead of reflowing into a separate layout.
const DESIGN_WIDTH = 1280

/**
 * Renders its children at a fixed "desktop" width and scales the whole
 * block down (via CSS transform) to fit the real screen when it's narrower
 * than DESIGN_WIDTH. This is what makes every page look exactly like the
 * laptop layout on a phone — just smaller — instead of Tailwind swapping
 * in a different mobile arrangement (stacked nav, single columns, etc.).
 *
 * On screens >= DESIGN_WIDTH (real laptops/desktops) the scale is 1, so
 * nothing changes from a normal, unscaled render.
 */
export default function DesktopScale({ children }) {
  const innerRef = useRef(null)
  const [scale, setScale] = useState(1)
  const [naturalHeight, setNaturalHeight] = useState(0)
  const [isNarrow, setIsNarrow] = useState(
    typeof window !== 'undefined' ? window.innerWidth < DESIGN_WIDTH : false
  )

  useLayoutEffect(() => {
    const recalc = () => {
      const w = window.innerWidth
      setIsNarrow(w < DESIGN_WIDTH)
      setScale(Math.min(1, w / DESIGN_WIDTH))
      if (innerRef.current) {
        setNaturalHeight(innerRef.current.scrollHeight)
      }
    }

    recalc()
    window.addEventListener('resize', recalc)

    // Recalculate whenever the content's actual (unscaled) height changes —
    // images finishing loading, the intro loader unmounting, route changes,
    // reveal animations, etc. — so the page never leaves blank space or
    // clips content below.
    const ro = new ResizeObserver(recalc)
    if (innerRef.current) ro.observe(innerRef.current)

    return () => {
      window.removeEventListener('resize', recalc)
      ro.disconnect()
    }
  }, [])

  // Real laptop/desktop screens (the vast majority are wider than 1280px):
  // render completely normally, full width, no wrapper — this is what lets
  // the site's own full-bleed section backgrounds and centered max-w-6xl
  // containers fill the screen the way they were designed to.
  if (!isNarrow) return <>{children}</>

  // Narrow (phone/tablet) screens: render the same fixed 1280px "desktop"
  // canvas and shrink it down to fit, so the layout matches the laptop
  // version exactly, just smaller.
  return (
    <div style={{ position: 'relative', width: '100%', height: naturalHeight * scale || 'auto' }}>
      <div
        ref={innerRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: DESIGN_WIDTH,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        {children}
      </div>
    </div>
  )
}
