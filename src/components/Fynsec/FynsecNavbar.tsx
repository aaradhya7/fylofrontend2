import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Menu, X, Sun, Moon, LogOut, User } from 'lucide-react'
import { getLenis } from '../../hooks/useLenis'
import { useAuth } from '../../context/AuthContext'

const ease = [0.22, 1, 0.36, 1] as const

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/about' },
]

interface FynsecNavbarProps {
  isDark: boolean
  onToggleTheme: () => void
}

export function FynsecNavbar({ isDark, onToggleTheme }: FynsecNavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    navigate('/')
    setMobileOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const location = useLocation()

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    setMobileOpen(false)
    if (href.includes('#')) {
      e.preventDefault()
      const [path, hash] = href.split('#')
      const targetPath = path || '/'

      const scrollToElement = () => {
        const el = document.getElementById(hash)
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

      if (location.pathname === targetPath) {
        // Already on the right page, just scroll
        scrollToElement()
      } else {
        // Navigate to the page first, then scroll after render
        navigate(targetPath + '#' + hash)
      }
    }
  }

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.1, ease }}
      >
        <nav
          className={`
            relative flex items-center justify-between gap-6
            mx-4 px-3 h-14 rounded-full
            transition-all duration-500 ease-out
            ${scrolled
              ? 'w-full max-w-3xl backdrop-blur-xl bg-white/70 dark:bg-neutral-900/70 shadow-glass border border-black/[0.06] dark:border-white/[0.08]'
              : 'w-full max-w-4xl backdrop-blur-sm bg-white/40 dark:bg-neutral-900/30 border border-transparent'
            }
          `}
        >
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 pl-2 shrink-0"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-fynsec-ink dark:bg-white flex items-center justify-center">
                <Shield className="w-5 h-5 text-fynsec-neon" />
              </div>
              <span className="font-satoshi text-lg font-bold tracking-widest text-fynsec-ink dark:text-white uppercase">
                FYLO
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`
                  relative px-4 py-2 text-[13px] font-medium
                  transition-colors duration-300 group
                  ${location.pathname === link.href.split('#')[0] ? 'text-fynsec-ink dark:text-white' : 'text-fynsec-muted dark:text-neutral-400 hover:text-fynsec-ink dark:hover:text-white'}
                `}
              >
                {link.label}
                <span className="absolute bottom-1 left-4 right-4 h-px bg-fynsec-ink dark:bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out" />
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 pr-1">
            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className="fynsec-theme-toggle shrink-0"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <span className="fynsec-theme-toggle__thumb">
                {isDark ? (
                  <Moon className="w-[10px] h-[10px] text-fynsec-panel" />
                ) : (
                  <Sun className="w-[10px] h-[10px] text-white" />
                )}
              </span>
            </button>

            {isAuthenticated && user ? (
              /* ── Logged-in state ── */
              <div className="hidden sm:flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/10 border border-fynsec-neon/20">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.displayName} className="w-6 h-6 rounded-full object-cover" />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-fynsec-neon/20 flex items-center justify-center">
                      <User className="w-3.5 h-3.5 text-fynsec-neon" />
                    </div>
                  )}
                  <span className="text-[13px] font-medium text-fynsec-ink dark:text-white max-w-[100px] truncate">
                    {user.displayName}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-red-50 dark:hover:bg-red-500/10 text-fynsec-muted hover:text-red-500 transition-colors"
                  aria-label="Log out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              /* ── Logged-out state ── */
              <>
                <Link
                  to="/login"
                  className="hidden sm:block text-[13px] font-medium text-fynsec-muted dark:text-neutral-400 hover:text-fynsec-ink dark:hover:text-white px-3 py-2 transition-colors duration-300"
                >
                  Login
                </Link>
                <MagneticButton href="/signup" onClick={(e: React.MouseEvent) => handleNavClick(e, '/signup')}>
                  Get Started
                </MagneticButton>
              </>
            )}

            {/* Mobile Menu */}
            <button
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-[18px] h-[18px]" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[100] bg-white dark:bg-neutral-950 flex flex-col"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease }}
          >
            <div className="flex items-center justify-between px-6 h-16">
              <span className="font-satoshi font-bold text-lg tracking-tight">FYNSEC</span>
              <button
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5, ease }}
                >
                  <Link
                    to={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-3xl font-satoshi font-bold tracking-tight text-fynsec-ink dark:text-white hover:text-fynsec-muted transition-colors block"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5, ease }}
                className="mt-4"
              >
                {isAuthenticated && user ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-fynsec-neon/10 border border-fynsec-neon/20">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.displayName} className="w-7 h-7 rounded-full object-cover" />
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-fynsec-neon/20 flex items-center justify-center">
                          <User className="w-4 h-4 text-fynsec-neon" />
                        </div>
                      )}
                      <span className="text-base font-medium text-fynsec-ink dark:text-white">
                        {user.displayName}
                      </span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 text-red-500 hover:text-red-600 font-medium text-base transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Log out
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/signup"
                    onClick={(e) => handleNavClick(e, '/signup')}
                    className="fynsec-btn-magnetic fynsec-btn-primary text-base px-10 py-4"
                  >
                    Get Started
                  </Link>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ── Small Magnetic Button used in navbar ── */
function MagneticButton({ children, href, onClick }: { children: React.ReactNode; href: string; onClick: (e: React.MouseEvent) => void }) {
  const ref = useRef<HTMLAnchorElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (window.matchMedia('(hover: none)').matches || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.15
    const y = (e.clientY - rect.top - rect.height / 2) * 0.15
    ref.current.style.transform = `translate(${x}px, ${y}px)`
  }

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <Link
      ref={ref as any}
      to={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="
        hidden sm:inline-flex items-center gap-1.5
        px-5 py-2 rounded-full
        bg-fynsec-panel dark:bg-white
        text-white dark:text-fynsec-panel
        text-[13px] font-semibold
        hover:scale-[1.03]
        transition-all duration-300 ease-out
        will-change-transform
      "
    >
      {children}
    </Link>
  )
}
