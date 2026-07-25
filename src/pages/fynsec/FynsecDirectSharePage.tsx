import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { Zap, ArrowRight, AlertTriangle, Globe, Monitor, Smartphone, Tablet } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.15, once: true })
  return <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.8, delay, ease }}>{children}</motion.div>
}

const flowSteps = [
  { n: '01', title: 'Select File', desc: 'Pick any file — photos, videos, docs, archives. Up to 10GB free.', icon: '📁' },
  { n: '02', title: 'Generate Code / QR', desc: 'Get a unique 6-character share code and a scannable QR code.', icon: '🔑' },
  { n: '03', title: 'Share With Receiver', desc: 'Send the code via text, call, or let them scan the QR directly.', icon: '📤' },
  { n: '04', title: 'Receiver Connects', desc: 'The receiver enters the code or scans QR on fylo.app.', icon: '🔗' },
  { n: '05', title: 'Transfer Starts', desc: 'Real-time streaming begins. Track progress, speed, and ETA live.', icon: '⚡' },
]

const useCases = [
  { title: 'India → USA', desc: 'Share files across continents. No VPN, no restrictions.', icon: '🌏' },
  { title: 'Delhi → Mumbai', desc: 'Same country, different city. Just internet needed.', icon: '🏙️' },
  { title: 'Conference Room', desc: 'Quick share in a meeting. No app install needed.', icon: '🏢' },
  { title: 'Public WiFi', desc: 'Safe sharing on public networks. TLS encrypted.', icon: '🔒' },
]

export function FynsecDirectSharePage() {
  return (
    <div className="pt-28 pb-8">
      <div className="fynsec-container">
        <Reveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/[0.08] dark:bg-white/[0.03] border border-blue-500/20 dark:border-white/[0.08] mb-6">
              <Zap className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 font-bold tracking-wider text-[11px] uppercase">Mode 1 — Direct Share</span>
            </div>
            <h1 className="font-satoshi text-4xl md:text-6xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
              Instant Sharing.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fynsec-neon to-emerald-400">No Login Required.</span>
            </h1>
            <p className="text-fynsec-muted dark:text-neutral-400 max-w-xl mx-auto text-[16px] mb-8">
              Guest mode file sharing with a 6-character code or QR. Any network, any device, anywhere.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/" className="fynsec-btn-magnetic fynsec-btn-primary group">Start Sharing <ArrowRight className="w-4 h-4" /></Link>
              <Link to="/features" className="fynsec-btn-magnetic fynsec-btn-secondary">All Features</Link>
            </div>
          </div>
        </Reveal>

        {/* Flow */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal><h2 className="font-satoshi text-2xl md:text-3xl font-bold text-fynsec-ink dark:text-white mb-10 text-center tracking-tight">Five Simple Steps</h2></Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {flowSteps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06}>
                <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-5 text-center hover:border-fynsec-neon/30 transition-all duration-300 hover:-translate-y-1 h-full">
                  <div className="text-[10px] font-bold text-blue-400 tracking-widest mb-2 font-mono">{s.n}</div>
                  <div className="text-2xl mb-3">{s.icon}</div>
                  <div className="font-satoshi font-bold text-[14px] text-fynsec-ink dark:text-white mb-1">{s.title}</div>
                  <div className="text-[12px] text-fynsec-muted dark:text-neutral-500 leading-relaxed">{s.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Warning */}
        <section className="py-10">
          <Reveal>
            <div className="bg-white dark:bg-[#111113] border border-amber-400/30 dark:border-amber-400/20 rounded-2xl p-6 flex gap-5 items-start">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h3 className="font-satoshi font-bold text-[16px] text-fynsec-ink dark:text-white mb-2">Live Transfer Mode</h3>
                <p className="text-[14px] text-fynsec-muted dark:text-neutral-400 leading-relaxed">
                  Direct Share is a <strong className="text-fynsec-ink dark:text-white">live transfer mode</strong>.
                  The sender must remain online for the entire duration. If the sender disconnects, the transfer becomes unavailable.
                  For persistent sharing, use <Link to="/features/link-share" className="text-fynsec-neon hover:underline">Link Share</Link> instead.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Use Cases */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal><h2 className="font-satoshi text-2xl md:text-3xl font-bold text-fynsec-ink dark:text-white mb-10 text-center tracking-tight">Works Anywhere</h2></Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {useCases.map((uc, i) => (
              <Reveal key={uc.title} delay={i * 0.06}>
                <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 text-center hover:border-fynsec-neon/30 transition-all duration-300 hover:-translate-y-1">
                  <div className="text-3xl mb-3">{uc.icon}</div>
                  <div className="font-satoshi font-bold text-[15px] text-fynsec-ink dark:text-white mb-1">{uc.title}</div>
                  <div className="text-[13px] text-fynsec-muted dark:text-neutral-500">{uc.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Platforms */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal>
            <div className="text-center">
              <h2 className="font-satoshi text-2xl font-bold text-fynsec-ink dark:text-white mb-8 tracking-tight">Supported Platforms</h2>
              <div className="flex flex-wrap justify-center gap-4">
                {[{ icon: Globe, label: 'Website' }, { icon: Monitor, label: 'Desktop' }, { icon: Smartphone, label: 'Mobile' }, { icon: Tablet, label: 'Tablet' }].map(p => (
                  <div key={p.label} className="flex flex-col items-center gap-2 p-5 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl min-w-[100px] hover:border-fynsec-neon/30 transition-all">
                    <p.icon className="w-6 h-6 text-fynsec-ink dark:text-white" strokeWidth={1.5} />
                    <span className="text-[12px] font-bold text-fynsec-muted dark:text-neutral-400">{p.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  )
}
