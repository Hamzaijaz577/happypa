import { useEffect, useState } from 'react'
import AnimatedLogoMark from './AnimatedLogoMark'

const SESSION_KEY = 'hp-intro-shown'

function shouldPlay() {
  if (typeof window === 'undefined') return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const alreadyShown = sessionStorage.getItem(SESSION_KEY)
  return !reduce && !alreadyShown
}

export default function IntroLoader() {
  // Decided synchronously on first render (before paint) so repeat visits
  // never flash the overlay in and straight back out.
  const [show, setShow] = useState(shouldPlay)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!show) return
    sessionStorage.setItem(SESSION_KEY, '1')
    document.body.style.overflow = 'hidden'

    const leaveTimer = setTimeout(() => setLeaving(true), 1900)
    const hideTimer = setTimeout(() => {
      setShow(false)
      document.body.style.overflow = ''
    }, 2500)

    return () => {
      clearTimeout(leaveTimer)
      clearTimeout(hideTimer)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const dismiss = () => {
    setLeaving(true)
    setShow(false)
    document.body.style.overflow = ''
  }

  if (!show) return null

  return (
    <div
      role="presentation"
      onClick={dismiss}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-plum-radial cursor-pointer transition-opacity duration-500 ease-out ${
        leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <AnimatedLogoMark className="w-24 h-28 sm:w-28 sm:h-32 drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)]" />
      <p className="mt-4 font-display text-xl sm:text-2xl text-ivory tracking-wide opacity-0 animate-fadeInUp [animation-delay:900ms] [animation-fill-mode:forwards]">
        Happy Petals
      </p>
      <p className="mt-1 font-script text-base sm:text-lg text-gold-light opacity-0 animate-fadeInUp [animation-delay:1100ms] [animation-fill-mode:forwards]">
        where petals make happy memories
      </p>
    </div>
  )
}
