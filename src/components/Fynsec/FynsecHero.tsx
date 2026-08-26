import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Shield, Lock, Eye, Fingerprint, Wifi, ShieldCheck } from 'lucide-react'
import { useMousePosition } from '../../hooks/useMousePosition'
import { getLenis } from '../../hooks/useLenis'

const ease = [0.22, 1, 0.36, 1] as const

export function FynsecHero() {
  const mouse = useMousePosition()
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  /* Parallax factors */
  const px = (mouse.x - (typeof window !== 'undefined' ? window.innerWidth / 2 : 0)) / 40
  const py = (mouse.y - (typeof window !== 'undefined' ? window.innerHeight / 2 : 0)) / 40

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden" id="top">
      {/* Background Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/3 w-[800px] h-[800px] rounded-full bg-fynsec-neon/[0.06] blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full bg-fynsec-blue/[0.04] blur-[120px] pointer-events-none" />
      </div>

      <motion.div
        className="fynsec-container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center py-32 lg:py-0"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        {/* Left: Content */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } }
          }}
          className="flex flex-col"
        >
          {/* Badge */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.7, ease }}
            className="fynsec-badge mb-8 flex items-center gap-2.5 self-start"
          >
            <Shield className="w-3.5 h-3.5 text-fynsec-neon" />
            <span className="text-[12px] font-bold tracking-widest uppercase">File Sharing Platform</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 1, ease }}
            className="font-satoshi text-hero font-bold text-fynsec-ink dark:text-white mb-6 tracking-tight"
          >
            There is a<br />
            Better Way to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fynsec-neon via-emerald-400 to-fynsec-blue">
              Share.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.8, ease }}
            className="text-[17px] md:text-lg text-fynsec-muted dark:text-neutral-400 mb-10 max-w-lg leading-relaxed"
          >
            Four powerful ways to transfer files across any device, any network,
            anywhere in the world. No boundaries, no limits. Secure by default.
          </motion.p>

          {/* Actions */}
          <motion.div
            className="flex flex-col sm:flex-row items-start gap-4"
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.8, ease }}
          >
            <a
              href="#fynsec-app"
              className="fynsec-btn-magnetic fynsec-btn-primary group"
              onClick={(e) => {
                e.preventDefault()
                const el = document.querySelector('#fynsec-app')
                if (el) {
                  const lenis = getLenis()
                  if (lenis) {
                    lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.2 })
                  } else {
                    el.scrollIntoView({ behavior: 'smooth' })
                  }
                }
              }}
            >
              Start Sharing — Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            <a
              href="#pricing"
              className="fynsec-btn-magnetic fynsec-btn-secondary group"
              onClick={(e) => {
                e.preventDefault()
                const el = document.querySelector('#pricing')
                if (el) {
                  const lenis = getLenis()
                  if (lenis) {
                    lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.2 })
                  } else {
                    el.scrollIntoView({ behavior: 'smooth' })
                  }
                }
              }}
            >
              Explore Plans
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.6, ease, delay: 0.2 }}
            className="mt-12 flex items-center gap-4"
          >
            <div className="flex -space-x-2">
              {['AK', 'RP', 'NK', 'PS'].map((initials, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-white dark:border-[#0a0a0b] text-[10px] font-bold flex items-center justify-center"
                  style={{ background: ['#4A90E2', '#D7FF45', '#FFD84D', '#a855f7'][i], color: i === 1 ? '#111' : '#fff' }}
                >
                  {initials}
                </div>
              ))}
            </div>
            <div className="text-[13px] text-fynsec-muted dark:text-neutral-500">
              <span className="font-bold text-fynsec-ink dark:text-white">2,400+</span> users sharing files
            </div>
          </motion.div>
        </motion.div>

        {/* Right: 3D Floating Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease }}
          className="relative hidden lg:flex items-center justify-center min-h-[560px]"
        >
          {/* Central Cyber Eye */}
          <motion.div
            className="absolute z-10"
            style={{ x: px * 0.5, y: py * 0.5 }}
          >
            <div className="fynsec-cyber-eye">
              <div className="fynsec-cyber-eye__ring" />
              <div className="fynsec-cyber-eye__ring" />
              <div className="fynsec-cyber-eye__ring" />
              <div className="fynsec-cyber-eye__core" />
            </div>
          </motion.div>

          {/* Floating Card 1 — Top Left */}
          <motion.div
            className="fynsec-float-card absolute -top-2 left-4 z-20 flex items-center gap-3"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ x: px * 1.2, y: py * 0.8 }}
          >
            <div className="w-10 h-10 rounded-xl bg-fynsec-neon/20 flex items-center justify-center">
              <Lock className="w-5 h-5 text-fynsec-neon" />
            </div>
            <div>
              <div className="text-[12px] font-bold text-fynsec-ink dark:text-white">End-to-End Encrypted</div>
              <div className="text-[11px] text-fynsec-muted dark:text-neutral-500">TLS 1.3 + AES-256</div>
            </div>
          </motion.div>

          {/* Floating Card 2 — Top Right */}
          <motion.div
            className="fynsec-float-card absolute top-16 -right-4 z-20 flex items-center gap-3"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            style={{ x: px * 0.9, y: py * 1.1 }}
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-[12px] font-bold text-fynsec-ink dark:text-white">Transfer Verified</div>
              <div className="text-[11px] text-fynsec-muted dark:text-neutral-500">Checksum: OK</div>
            </div>
          </motion.div>

          {/* Floating Card 3 — Bottom Left */}
          <motion.div
            className="fynsec-float-card absolute bottom-20 -left-2 z-20"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            style={{ x: px * 1.4, y: py * 0.6 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <Eye className="w-4 h-4 text-fynsec-blue" />
              <span className="text-[11px] font-bold text-fynsec-muted dark:text-neutral-400">LIVE TRANSFER</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-fynsec-neon animate-pulse" />
              <span className="text-[13px] font-bold text-fynsec-ink dark:text-white">Delhi → Mumbai</span>
            </div>
            <div className="mt-2 h-1.5 bg-neutral-200 dark:bg-white/[0.1] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-fynsec-neon to-emerald-400 rounded-full"
                animate={{ width: ['0%', '72%'] }}
                transition={{ duration: 3, delay: 1, ease: 'easeOut' }}
              />
            </div>
            <div className="text-[10px] text-fynsec-muted dark:text-neutral-500 mt-1 font-medium">72% • 45MB/s</div>
          </motion.div>

          {/* Floating Card 4 — Bottom Right */}
          <motion.div
            className="fynsec-float-card absolute bottom-4 right-8 z-20 flex items-center gap-3"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            style={{ x: px * 0.7, y: py * 1.3 }}
          >
            <div className="w-10 h-10 rounded-xl bg-fynsec-gold/20 flex items-center justify-center">
              <Fingerprint className="w-5 h-5 text-fynsec-gold" />
            </div>
            <div>
              <div className="text-[12px] font-bold text-fynsec-ink dark:text-white">Device Trusted</div>
              <div className="text-[11px] text-fynsec-muted dark:text-neutral-500">iPhone 15 Pro</div>
            </div>
          </motion.div>

          {/* Floating Card 5 — Mid Left */}
          <motion.div
            className="fynsec-float-card absolute top-1/2 -left-12 -translate-y-1/2 z-20 flex items-center gap-3"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            style={{ x: px * 1.6, y: py * 0.4 }}
          >
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <Wifi className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="text-[12px] font-bold text-fynsec-ink dark:text-white">3 Devices Nearby</div>
              <div className="text-[11px] text-fynsec-muted dark:text-neutral-500">mDNS Discovery</div>
            </div>
          </motion.div>

          {/* Decorative ring lines */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[320px] h-[320px] rounded-full border border-dashed border-fynsec-line dark:border-white/[0.06] animate-spin-slow" />
            <div className="absolute w-[420px] h-[420px] rounded-full border border-dashed border-fynsec-line dark:border-white/[0.04]" style={{ animationDirection: 'reverse' }} />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
