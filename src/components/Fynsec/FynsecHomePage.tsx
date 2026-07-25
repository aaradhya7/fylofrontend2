import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { Zap, Wifi, AtSign, Link2, Check, ArrowRight } from 'lucide-react'
import { FynsecHero } from './FynsecHero'
import { FynsecPartners } from './FynsecPartners'
import { FynsecFeatures } from './FynsecFeatures'
import { FynsecAppDashboard } from './App/FynsecAppDashboard'

const ease = [0.22, 1, 0.36, 1] as const

/* ── Quick Mode Preview (replaces the full HowItWorks) ── */
const modePreview = [
  { icon: Zap, title: 'Direct Share', desc: 'Code or QR — no login needed', color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { icon: Wifi, title: 'Nearby Share', desc: 'Auto-discover & pair devices', color: 'text-fynsec-neon', bg: 'bg-fynsec-neon/10' },
  { icon: AtSign, title: 'Username Share', desc: '@username file delivery', color: 'text-purple-400', bg: 'bg-purple-500/10' },
  { icon: Link2, title: 'Link Share', desc: 'Persistent shareable links', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
]

function ModesPreview() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.2, once: true })

  return (
    <section ref={ref} className="fynsec-section py-20 relative z-10 border-t border-fynsec-line dark:border-white/[0.04]">
      <div className="fynsec-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
            <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">🚀 4 Sharing Modes</span>
          </div>
          <h2 className="font-satoshi text-3xl md:text-4xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
            One Platform, Four Ways to Share
          </h2>
          <p className="text-fynsec-muted dark:text-neutral-400 max-w-2xl mx-auto text-[15px]">
            Each mode is optimized for a different scenario. Choose what works best.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {modePreview.map((mode, i) => {
            const Icon = mode.icon
            return (
              <motion.div
                key={mode.title}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ delay: i * 0.08, duration: 0.5, ease }}
                className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 text-center hover:border-fynsec-neon/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl ${mode.bg} flex items-center justify-center mx-auto mb-4`}>
                  <Icon className={`w-6 h-6 ${mode.color}`} />
                </div>
                <div className="font-satoshi font-bold text-[16px] text-fynsec-ink dark:text-white mb-1">{mode.title}</div>
                <div className="text-[13px] text-fynsec-muted dark:text-neutral-500">{mode.desc}</div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.4, duration: 0.5, ease }}
          className="text-center"
        >
          <Link
            to="/features"
            className="fynsec-btn-magnetic fynsec-btn-secondary group inline-flex"
          >
            Explore All Features
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

/* ── Trimmed Pricing Preview ── */
function PricingPreview() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.2, once: true })

  return (
    <section ref={ref} id="pricing" className="fynsec-section py-20 relative z-10 border-t border-fynsec-line dark:border-white/[0.04]">
      <div className="fynsec-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
            <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">💎 Plans</span>
          </div>
          <h2 className="font-satoshi text-3xl md:text-4xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
            Free Forever. Premium When Ready.
          </h2>
          <p className="text-fynsec-muted dark:text-neutral-400 max-w-2xl mx-auto text-[15px]">
            Direct Share and Nearby Share are unlimited and free. Upgrade for cloud storage, extended links, and ecosystem features.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-8 max-w-5xl mx-auto justify-center">
          {/* Free */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, ease }}
            className="flex-1 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] p-10 rounded-3xl shadow-sm hover:shadow-card-hover transition-shadow"
          >
            <div className="text-xl font-bold text-fynsec-ink dark:text-white mb-2">Free</div>
            <div className="text-[14px] text-fynsec-muted dark:text-neutral-500 mb-6">Everything you need to share files</div>
            <div className="mb-8 flex items-end gap-2">
              <span className="text-5xl font-bold text-fynsec-ink dark:text-white font-satoshi">$0</span>
              <span className="text-[14px] text-fynsec-muted dark:text-neutral-500 font-medium mb-1">/ forever</span>
            </div>
            <Link to="/signup" className="fynsec-btn-magnetic fynsec-btn-secondary w-full justify-center mb-8">
              Start Sharing
            </Link>
            <div className="space-y-4">
              {['Unlimited Direct Sharing', 'Unlimited Nearby Sharing', 'Basic Username Share', '10 GB max file size', 'Link sharing — 2 day expiry'].map(feat => (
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
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.1, ease }}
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
            <Link to="/signup" className="fynsec-btn-magnetic fynsec-btn-primary w-full justify-center mb-8">
              Go Premium
            </Link>
            <div className="space-y-4 relative z-10">
              {['Everything in Free', '100GB+ file size', 'Links: 7/30/90 days or never', 'Password protected links', '1TB cloud storage', 'Clipboard & Notification Sync'].map(feat => (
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
  )
}

export function FynsecHomePage() {
  return (
    <>
      <FynsecHero />

      <div className="max-w-[1360px] mx-auto px-6 md:px-10 lg:px-16 py-4">
        <hr className="fynsec-divider" />
      </div>

      <FynsecPartners />
      <FynsecFeatures />
      <ModesPreview />

      <div className="h-8 md:h-16" />

      <FynsecAppDashboard />
      <PricingPreview />
    </>
  )
}
