import { useLayoutEffect } from 'react'
import { useLocation, Outlet } from 'react-router-dom'

export default function PageTransition() {
  const location = useLocation()

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [location.pathname])

  return (
    <div key={location.pathname} className="animate-page-enter">
      <Outlet />
    </div>
  )
}
