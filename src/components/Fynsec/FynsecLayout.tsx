import { useState, useEffect, useRef } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

import { FynsecNavbar } from './FynsecNavbar'
import { FynsecFooter } from './FynsecFooter'
import { useMousePosition } from '../../hooks/useMousePosition'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { useLenis, getLenis } from '../../hooks/useLenis'
import '../../styles/fynsec-landing.css'

/**
 * Freezes the outlet content so AnimatePresence can animate the exit
 * of the OLD page while the new page is waiting to enter.
 * Without this, Outlet immediately renders the new route's content
 * and the old page disappears instantly.
 */
function FrozenOutlet() {
  const outlet = useOutlet()
  const [frozenOutlet] = useState(outlet)
  return <>{frozenOutlet}</>
}

export function FynsecLayout() {
  const [isDark, setIsDark] = useState(true)
  const mouse = useMousePosition()
  const scrollProgress = useScrollProgress()
  const location = useLocation()

  useLenis()

  /* Sync dark mode class on <html> and page background */
  useEffect(() => {
    const html = document.documentElement
    if (isDark) {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }
    html.style.background = isDark ? '#0a0a0b' : '#F8F7F4'

    return () => {
      html.classList.remove('dark')
      html.style.background = ''
    }
  }, [isDark])

  /* Handle scroll on route change — scroll to hash target or top */
  useEffect(() => {
    const hash = location.hash
    if (hash) {
      const scrollToHash = () => {
        const id = hash.replace('#', '')
        const el = document.getElementById(id)
        if (el) {
          const lenis = getLenis()
          if (lenis) {
            lenis.scrollTo(el, { offset: 0, duration: 1.2 })
          } else {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
          return true
        }
        return false
      }
      // Retry with increasing delays to allow page content to fully render
      // (especially important when navigating from another page to /#pricing)
      const timers = [100, 300, 500, 800, 1200].map(delay =>
        setTimeout(scrollToHash, delay)
      )
      return () => timers.forEach(clearTimeout)
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.hash])

  const toggleTheme = () => setIsDark((prev) => !prev)

  return (
    <div className={`fynsec-landing ${isDark ? 'dark' : ''}`} style={{ background: isDark ? '#0a0a0b' : '#F8F7F4' }}>
      {/* Noise overlay */}
      <div className="fynsec-noise" />

      {/* Scroll Progress Indicator */}
      <motion.div
        className="fynsec-scroll-progress"
        style={{ scaleX: scrollProgress }}
      />

      {/* Cursor Following Glow */}
      <div
        className="fynsec-cursor-glow"
        style={{ left: mouse.x, top: mouse.y }}
      />

      {/* Floating Particles */}
      <div className="fynsec-particles">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="fynsec-particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${10 + Math.random() * 15}s`,
              animationDelay: `${Math.random() * 10}s`,
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
            }}
          />
        ))}
      </div>

      {/* Navbar */}
      <FynsecNavbar isDark={isDark} onToggleTheme={toggleTheme} />

      {/* Main Content */}
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <FrozenOutlet />
          </motion.div>
        </AnimatePresence>

        <FynsecFooter />
      </main>
    </div>
  )
}
