import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { Wifi, ArrowRight, Smartphone, Monitor, Tablet, Lock, Clipboard, Bell, Camera, FolderSync } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.15, once: true })
  return <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.8, delay, ease }}>{children}</motion.div>
}

const discovery = [
  { title: 'mDNS / DNS-SD', desc: 'Auto-discovery on local network using multicast DNS.', icon: '📡' },
  { title: 'Zeroconf', desc: 'Zero-configuration — devices find each other without setup.', icon: '🔄' },
  { title: 'QR Pairing', desc: 'Scan a QR to instantly pair two devices.', icon: '📱' },
  { title: 'Share Code', desc: 'Enter a code on both devices to pair.', icon: '🔑' },
]

const trustFlow = [
  { n: '01', title: 'Pair Once', desc: 'Connect via QR or code pairing.', icon: '🤝' },
  { n: '02', title: 'Verify Devices', desc: 'Confirm verification code matches.', icon: '✅' },
  { n: '03', title: 'Trust Device', desc: 'Mark as trusted in your registry.', icon: '🛡️' },
  { n: '04', title: 'Transfer Freely', desc: 'No repeated approval needed.', icon: '⚡' },
]

const combos = [
  { from: 'Phone', to: 'Phone', fI: Smartphone, tI: Smartphone },
  { from: 'Phone', to: 'Laptop', fI: Smartphone, tI: Monitor },
  { from: 'Laptop', to: 'Laptop', fI: Monitor, tI: Monitor },
  { from: 'Tablet', to: 'Phone', fI: Tablet, tI: Smartphone },
  { from: 'Tablet', to: 'Laptop', fI: Tablet, tI: Monitor },
]

const ecosystem = [
  { icon: Clipboard, title: 'Clipboard Sync', desc: 'Copy on one device, paste on another.' },
  { icon: Bell, title: 'Notification Sync', desc: 'See phone notifications on your laptop.' },
  { icon: Camera, title: 'Photo Sync', desc: 'Auto-sync photos across devices.' },
  { icon: FolderSync, title: 'Folder Sync', desc: 'Keep folders in sync across devices.' },
]

export function FynsecNearbySharePage() {
  return (
    <div className="pt-28 pb-8">
      <div className="fynsec-container">
        <Reveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
              <Wifi className="w-4 h-4 text-fynsec-neon" />
              <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">Mode 2 — Nearby Share</span>
            </div>
            <h1 className="font-satoshi text-4xl md:text-6xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
              Discover. Pair.<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-fynsec-neon to-emerald-400">Transfer Forever.</span>
            </h1>
            <p className="text-fynsec-muted dark:text-neutral-400 max-w-xl mx-auto text-[16px] mb-8">
              Auto-discover nearby devices. Pair once, trust the device, and all future transfers happen instantly.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/" className="fynsec-btn-magnetic fynsec-btn-primary group">Open Nearby Share <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/features" className="fynsec-btn-magnetic fynsec-btn-secondary">All Features</Link>
            </div>
          </div>
        </Reveal>

        {/* Device Combos */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal><h2 className="font-satoshi text-2xl md:text-3xl font-bold text-fynsec-ink dark:text-white mb-10 text-center tracking-tight">Any Device, Any Combination</h2></Reveal>
          <div className="flex flex-wrap justify-center gap-3">
            {combos.map((c, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="flex items-center gap-3 px-5 py-3 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-xl hover:border-fynsec-neon/30 transition-all">
                  <div className="flex items-center gap-2 text-[13px] font-medium text-fynsec-ink dark:text-white"><c.fI className="w-4 h-4 text-fynsec-neon" />{c.from}</div>
                  <span className="text-fynsec-muted dark:text-neutral-500">↔</span>
                  <div className="flex items-center gap-2 text-[13px] font-medium text-fynsec-ink dark:text-white"><c.tI className="w-4 h-4 text-fynsec-neon" />{c.to}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Discovery */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal><h2 className="font-satoshi text-2xl md:text-3xl font-bold text-fynsec-ink dark:text-white mb-10 text-center tracking-tight">Automatic Device Detection</h2></Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {discovery.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.06}>
                <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 text-center hover:border-fynsec-neon/30 transition-all duration-300 hover:-translate-y-1">
                  <div className="text-3xl mb-3">{d.icon}</div>
                  <div className="font-satoshi font-bold text-[15px] text-fynsec-ink dark:text-white mb-1">{d.title}</div>
                  <div className="text-[13px] text-fynsec-muted dark:text-neutral-500 leading-relaxed">{d.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Trust Flow */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal><h2 className="font-satoshi text-2xl md:text-3xl font-bold text-fynsec-ink dark:text-white mb-10 text-center tracking-tight">Pair Once, Transfer Forever</h2></Reveal>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {trustFlow.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 text-center hover:border-fynsec-neon/30 transition-all duration-300 hover:-translate-y-1">
                  <div className="text-[10px] font-bold text-fynsec-neon tracking-widest mb-2 font-mono">{s.n}</div>
                  <div className="text-2xl mb-3">{s.icon}</div>
                  <div className="font-satoshi font-bold text-[15px] text-fynsec-ink dark:text-white mb-1">{s.title}</div>
                  <div className="text-[12px] text-fynsec-muted dark:text-neutral-500">{s.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Ecosystem */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal>
            <div className="text-center mb-10">
              <h2 className="font-satoshi text-2xl md:text-3xl font-bold text-fynsec-ink dark:text-white mb-2 tracking-tight">Device Ecosystem</h2>
              <p className="text-fynsec-muted dark:text-neutral-400 text-[14px]">Premium features for trusted device networks</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ecosystem.map((e, i) => {
              const Icon = e.icon
              return (
                <Reveal key={e.title} delay={i * 0.06}>
                  <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 hover:border-fynsec-neon/30 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-fynsec-neon/10 flex items-center justify-center"><Icon className="w-5 h-5 text-fynsec-neon" /></div>
                      <span className="flex items-center gap-1 text-[10px] font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full"><Lock className="w-3 h-3" />Premium</span>
                    </div>
                    <div className="font-satoshi font-bold text-[15px] text-fynsec-ink dark:text-white mb-1">{e.title}</div>
                    <div className="text-[13px] text-fynsec-muted dark:text-neutral-500 leading-relaxed">{e.desc}</div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
