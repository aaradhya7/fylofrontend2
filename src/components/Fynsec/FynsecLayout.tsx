import { useState, useEffect } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'

function AnimatedOutlet() {
  const o = useOutlet()
  const [outlet] = useState(o)
  return <>{outlet}</>
}
import { FynsecNavbar } from './FynsecNavbar'
import { FynsecFooter } from './FynsecFooter'
import { useMousePosition } from '../../hooks/useMousePosition'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { useLenis } from '../../hooks/useLenis'
import '../../styles/fynsec-landing.css'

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

  /* Scroll to top on route change */
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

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
            <AnimatedOutlet />
          </motion.div>
        </AnimatePresence>

        <FynsecFooter />
      </main>
    </div>
  )
}
