import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Smartphone, Monitor, Tablet, Globe, Check, ArrowRight, Download, Zap, Wifi, AtSign, Link2 } from 'lucide-react'
import { useLenis } from '../../hooks/useLenis'
import { useMousePosition } from '../../hooks/useMousePosition'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { FynsecNavbar } from './FynsecNavbar'
import { FynsecHero } from './FynsecHero'
import { FynsecPartners } from './FynsecPartners'
import { FynsecFeatures } from './FynsecFeatures'
import { FynsecAppDashboard } from './App/FynsecAppDashboard'
import { FynsecFooter } from './FynsecFooter'
import '../../styles/fynsec-landing.css'

const ease = [0.22, 1, 0.36, 1] as const

/* ── How It Works Steps ── */
const howItWorksSteps = [
  {
    mode: 'Direct Share',
    modeIcon: Zap,
    modeColor: 'text-blue-400',
    steps: [
      { label: 'Select Files', desc: 'Pick any file from your device' },
      { label: 'Generate Code', desc: 'Get a 6-char code or QR' },
      { label: 'Share Code', desc: 'Send code to receiver' },
      { label: 'Transfer!', desc: 'Real-time P2P streaming' },
    ],
  },
  {
    mode: 'Nearby Share',
    modeIcon: Wifi,
    modeColor: 'text-fynsec-neon',
    steps: [
      { label: 'Discover', desc: 'Auto-detect nearby devices' },
      { label: 'Pair Once', desc: 'Trust the device' },
      { label: 'Drop Files', desc: 'Select files to transfer' },
      { label: 'Instant!', desc: 'No approval needed' },
    ],
  },
  {
    mode: 'Username Share',
    modeIcon: AtSign,
    modeColor: 'text-purple-400',
    steps: [
      { label: 'Search @user', desc: 'Find by username' },
      { label: 'Send Request', desc: 'Attach files to request' },
      { label: 'Accept/Reject', desc: 'Receiver decides' },
      { label: 'Transfer!', desc: 'Secure delivery' },
    ],
  },
  {
    mode: 'Link Share',
    modeIcon: Link2,
    modeColor: 'text-emerald-400',
    steps: [
      { label: 'Upload', desc: 'Upload to cloud storage' },
      { label: 'Generate Link', desc: 'Get shareable URL' },
      { label: 'Share', desc: 'Anyone with link downloads' },
      { label: 'Manage', desc: 'Track, expire, revoke' },
    ],
  },
]

function HowItWorks() {
  const [activeMode, setActiveMode] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.2, once: true })

  return (
    <section ref={ref} className="fynsec-section py-24 relative z-10 border-t border-fynsec-line dark:border-white/[0.04]">
      <div className="fynsec-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
            <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">📋 How It Works</span>
          </div>
          <h2 className="font-satoshi text-3xl md:text-5xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
            Simple. Fast. Secure.
          </h2>
          <p className="text-fynsec-muted dark:text-neutral-400 max-w-2xl mx-auto text-[15px]">
            Choose your sharing mode and follow a simple flow. Every mode is optimized for its use case.
          </p>
        </motion.div>

        {/* Mode Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, delay: 0.2, ease }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex bg-neutral-100 dark:bg-white/[0.03] p-1.5 rounded-xl border border-fynsec-line dark:border-white/[0.05] gap-1 overflow-x-auto">
            {howItWorksSteps.map((item, i) => {
              const Icon = item.modeIcon
              return (
                <button
                  key={i}
                  onClick={() => setActiveMode(i)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-[13px] font-bold transition-all duration-300 whitespace-nowrap ${
                    activeMode === i
                      ? 'bg-white dark:bg-[#161618] text-fynsec-ink dark:text-white shadow-sm'
                      : 'text-fynsec-muted dark:text-neutral-500 hover:text-fynsec-ink dark:hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${activeMode === i ? item.modeColor : ''}`} />
                  {item.mode}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Active Steps */}
        <motion.div
          key={activeMode}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {howItWorksSteps[activeMode].steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease }}
              className="relative"
            >
              <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 text-center h-full hover:border-fynsec-neon/30 transition-all duration-300 hover:-translate-y-1">
                <div className="w-10 h-10 rounded-full bg-fynsec-neon/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-[14px] font-bold text-fynsec-neon">{i + 1}</span>
                </div>
                <div className="font-satoshi font-bold text-[15px] text-fynsec-ink dark:text-white mb-1">{step.label}</div>
                <div className="text-[12px] text-fynsec-muted dark:text-neutral-500">{step.desc}</div>
              </div>
              {/* Connector arrow */}
              {i < 3 && (
                <div className="hidden md:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10 text-fynsec-line dark:text-white/[0.15]">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export function FynsecPage() {
  const [isDark, setIsDark] = useState(false)
  const mouse = useMousePosition()
  const scrollProgress = useScrollProgress()

  useLenis()

  /* Sync dark mode class on <html> and page background */
  useEffect(() => {
    const html = document.documentElement
    if (isDark) {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }

    /* Set page background */
    html.style.background = isDark ? '#0a0a0b' : '#F8F7F4'

    return () => {
      html.classList.remove('dark')
      html.style.background = ''
    }
  }, [isDark])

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
        style={{
          left: mouse.x,
          top: mouse.y,
        }}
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
        <FynsecHero />

        <div className="max-w-[1360px] mx-auto px-6 md:px-10 lg:px-16 py-4">
          <hr className="fynsec-divider" />
        </div>

        <FynsecPartners />

        <FynsecFeatures />

        <HowItWorks />

        <div className="h-8 md:h-16" />

        <FynsecAppDashboard />

        {/* Platform Section */}
        <section className="fynsec-section py-20 relative z-10 border-t border-fynsec-line dark:border-white/[0.04]">
          <div className="fynsec-container">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
                <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">🌍 Cross Platform</span>
              </div>
              <h2 className="font-satoshi text-3xl md:text-4xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
                Works Everywhere
              </h2>
              <p className="text-fynsec-muted dark:text-neutral-400 max-w-2xl mx-auto text-[15px]">
                Phone ↔ Laptop ↔ Tablet — any combination, any OS. True cross-platform file sharing.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-4xl mx-auto">
              {[
                { icon: Smartphone, label: 'Android' },
                { icon: Smartphone, label: 'iOS' },
                { icon: Monitor, label: 'Windows' },
                { icon: Monitor, label: 'macOS' },
                { icon: Monitor, label: 'Linux' },
                { icon: Globe, label: 'Web' },
                { icon: Tablet, label: 'Tablet' },
              ].map((plat, i) => (
                <motion.div
                  key={plat.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="flex flex-col items-center gap-3 p-6 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl min-w-[110px] shadow-sm hover:border-fynsec-neon/40 hover:-translate-y-1 transition-all duration-300 cursor-default"
                >
                  <plat.icon className="w-7 h-7 text-fynsec-ink dark:text-white" strokeWidth={1.5} />
                  <span className="text-[12px] font-bold text-fynsec-muted dark:text-neutral-400">{plat.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Download buttons */}
            <div className="flex flex-wrap justify-center gap-3 mt-12">
              {['Web App', 'Desktop', 'Mobile'].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-fynsec-ink dark:bg-white text-white dark:text-fynsec-ink text-[13px] font-bold hover:opacity-90 transition-opacity"
                >
                  <Download className="w-4 h-4" />
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section id="pricing" className="fynsec-section py-20 relative z-10 border-t border-fynsec-line dark:border-white/[0.04]">
          <div className="fynsec-container">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
                <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">💎 Plans</span>
              </div>
              <h2 className="font-satoshi text-3xl md:text-4xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
                Free Forever. Premium When Ready.
              </h2>
              <p className="text-fynsec-muted dark:text-neutral-400 max-w-2xl mx-auto text-[15px]">
                Direct Share and Nearby Share are unlimited and free. Upgrade for cloud storage, extended links, and ecosystem features.
              </p>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8 max-w-5xl mx-auto justify-center">
              
              {/* Free */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex-1 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] p-10 rounded-3xl shadow-sm hover:shadow-card-hover transition-shadow"
              >
                <div className="text-xl font-bold text-fynsec-ink dark:text-white mb-2">Free</div>
                <div className="text-[14px] text-fynsec-muted dark:text-neutral-500 mb-6">Everything you need to share files</div>
                <div className="mb-8 flex items-end gap-2">
                  <span className="text-5xl font-bold text-fynsec-ink dark:text-white font-satoshi">$0</span>
                  <span className="text-[14px] text-fynsec-muted dark:text-neutral-500 font-medium mb-1">/ forever</span>
                </div>
                <a href="#fynsec-app" onClick={(e) => { e.preventDefault(); document.querySelector('#fynsec-app')?.scrollIntoView({ behavior: 'smooth' }) }} className="fynsec-btn-magnetic fynsec-btn-secondary w-full justify-center mb-8">
                  Start Sharing
                </a>
                <div className="space-y-4">
                  {[
                    'Unlimited Direct Sharing',
                    'Unlimited Nearby Sharing',
                    'Basic Username Share',
                    '10 GB max file size',
                    'Link sharing — 2 day expiry',
                    '10 active links'
                  ].map(feat => (
                    <div key={feat} className="flex items-center gap-3 text-[14px] text-fynsec-muted dark:text-neutral-400">
                      <Check className="w-5 h-5 text-fynsec-neon flex-shrink-0" />
                      {feat}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Premium */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex-1 bg-[#111113] border border-fynsec-neon/30 p-10 rounded-3xl relative overflow-hidden shadow-2xl"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-fynsec-neon/20 blur-[50px] rounded-full pointer-events-none" />
                <div className="absolute top-0 right-0 bg-fynsec-neon text-[#0a0a0b] text-[11px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-bl-xl">
                  Popular
                </div>
                
                <div className="text-xl font-bold text-white mb-2">Premium</div>
                <div className="text-[14px] text-neutral-400 mb-6">For power users and teams</div>
                <div className="mb-8 flex items-end gap-2">
                  <span className="text-5xl font-bold text-white font-satoshi">$9</span>
                  <span className="text-[14px] text-neutral-400 font-medium mb-1">/ month</span>
                </div>
                <a href="#" className="fynsec-btn-magnetic fynsec-btn-primary w-full justify-center mb-8">
                  Go Premium
                </a>
                <div className="space-y-4 relative z-10">
                  {[
                    'Everything in Free',
                    '100GB+ file size',
                    'Links: 7/30/90 days or never expire',
                    'Password protected links',
                    '1TB cloud storage',
                    'Clipboard, Notification & Photo Sync',
                    'Unlimited transfer history'
                  ].map(feat => (
                    <div key={feat} className="flex items-center gap-3 text-[14px] text-neutral-300">
                      <Check className="w-5 h-5 text-fynsec-neon flex-shrink-0" />
                      {feat}
                    </div>
                  ))}
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        <FynsecFooter />
      </main>
    </div>
  )
}
