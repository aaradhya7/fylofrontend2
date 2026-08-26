import { useRef } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { Link2, ArrowRight, Cloud, Calendar, Lock, BarChart, Settings, Share2, Copy, Trash2 } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.15, once: true })
  return <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.8, delay, ease }}>{children}</motion.div>
}

const flowSteps = [
  { n: '01', title: 'Upload Files', desc: 'Select files to upload to Fynsec cloud storage.', icon: '☁️' },
  { n: '02', title: 'Configure Link', desc: 'Set expiry, passwords, and download limits.', icon: '⚙️' },
  { n: '03', title: 'Share URL', desc: 'Send the fylo.app/s/xxx link to anyone.', icon: '🔗' },
  { n: '04', title: 'They Download', desc: 'Receiver accesses the page and downloads files.', icon: '📥' },
]

const features = [
  { icon: Cloud, title: 'Cloud Persistence', desc: 'Files stay online. You don\'t need to keep your device on or stay connected.' },
  { icon: Calendar, title: 'Custom Expiry', desc: 'Set links to expire after 1 hour, 1 day, 1 week, or keep them forever.' },
  { icon: Lock, title: 'Password Protection', desc: 'Require a password to access the download page for sensitive files.' },
  { icon: BarChart, title: 'Analytics', desc: 'Track how many times your files have been downloaded.' },
  { icon: Settings, title: 'Advanced Limits', desc: 'Limit downloads to a specific number of times (e.g., download once).' },
]

export function FynsecLinkSharePage() {
  const { isAuthenticated } = useAuth()
  return (
    <div className="pt-28 pb-8">
      <div className="fynsec-container">
        <Reveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/[0.08] dark:bg-white/[0.03] border border-emerald-500/20 dark:border-white/[0.08] mb-6">
              <Link2 className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400 font-bold tracking-wider text-[11px] uppercase">Mode 4 — Link Share</span>
            </div>
            <h1 className="font-satoshi text-4xl md:text-6xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
              Share via <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Cloud Link</span>
            </h1>
            <p className="text-fynsec-muted dark:text-neutral-400 max-w-xl mx-auto text-[16px] mb-8">
              Upload files to our secure cloud and get a persistent link. Perfect for email, social media, or sharing when offline.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {!isAuthenticated && <Link to="/signup" className="fynsec-btn-magnetic fynsec-btn-primary group">Create Account <ArrowRight className="w-4 h-4" /></Link>}
              <Link to="/features" className="fynsec-btn-magnetic fynsec-btn-secondary">All Features</Link>
            </div>
          </div>
        </Reveal>

        {/* Login Required - only show when not authenticated */}
        {!isAuthenticated && (
          <Reveal>
            <div className="bg-white dark:bg-[#111113] border border-emerald-400/20 dark:border-emerald-400/15 rounded-2xl p-5 flex items-center justify-center gap-4 flex-wrap mb-16">
              <div className="flex items-center gap-2 text-emerald-400"><Link2 className="w-5 h-5" /><span className="font-bold text-[13px]">Login Required</span></div>
              <span className="text-fynsec-muted dark:text-neutral-500 text-[13px]">Link Share requires an account to manage storage.</span>
              <Link to="/signup" className="fynsec-btn-magnetic fynsec-btn-primary text-[12px] px-4 py-2">Sign Up Free</Link>
            </div>
          </Reveal>
        )}

        {/* Example Link Demo */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal><h2 className="font-satoshi text-2xl md:text-3xl font-bold text-fynsec-ink dark:text-white mb-10 text-center tracking-tight">Link Management</h2></Reveal>
          <Reveal delay={0.1}>
            <div className="max-w-2xl mx-auto bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6">
              <div className="flex items-start md:items-center justify-between gap-4 flex-col md:flex-row pb-5 border-b border-fynsec-line dark:border-white/[0.06] mb-5">
                <div>
                  <div className="font-bold text-[15px] text-fynsec-ink dark:text-white mb-1">Project_Assets.zip</div>
                  <div className="text-[12px] text-fynsec-muted dark:text-neutral-500">2.4 GB • Created today</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">Active</div>
                  <div className="text-[11px] font-bold text-fynsec-muted dark:text-neutral-400 bg-neutral-100 dark:bg-white/[0.03] px-2.5 py-1 rounded-full">48 Downloads</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 bg-neutral-50 dark:bg-white/[0.02] border border-fynsec-line dark:border-white/[0.06] rounded-xl px-4 py-3 mb-5 overflow-hidden">
                <Link2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span className="text-[13px] text-fynsec-ink dark:text-white font-mono truncate flex-1">https://fylo.app/s/x9k2m4p</span>
                <button className="flex items-center gap-1.5 text-[11px] font-bold text-fynsec-ink dark:text-white bg-white dark:bg-[#1a1a1c] border border-fynsec-line dark:border-white/[0.1] px-3 py-1.5 rounded-lg hover:border-emerald-400/50 transition-colors">
                  <Copy className="w-3 h-3" /> Copy
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                <button className="flex items-center gap-2 text-[12px] font-medium text-fynsec-muted dark:text-neutral-400 bg-neutral-50 dark:bg-white/[0.03] border border-fynsec-line dark:border-white/[0.06] px-3 py-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-white/[0.06] transition-colors"><Settings className="w-3.5 h-3.5" /> Settings</button>
                <button className="flex items-center gap-2 text-[12px] font-medium text-fynsec-muted dark:text-neutral-400 bg-neutral-50 dark:bg-white/[0.03] border border-fynsec-line dark:border-white/[0.06] px-3 py-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-white/[0.06] transition-colors"><Share2 className="w-3.5 h-3.5" /> Share</button>
                <button className="flex items-center gap-2 text-[12px] font-medium text-red-500 bg-red-500/10 border border-red-500/20 px-3 py-1.5 rounded-lg hover:bg-red-500/20 transition-colors ml-auto"><Trash2 className="w-3.5 h-3.5" /> Revoke</button>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Flow */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal><h2 className="font-satoshi text-2xl md:text-3xl font-bold text-fynsec-ink dark:text-white mb-10 text-center tracking-tight">How It Works</h2></Reveal>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {flowSteps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 text-center hover:border-emerald-400/30 transition-all duration-300 hover:-translate-y-1">
                  <div className="text-[10px] font-bold text-emerald-400 tracking-widest mb-2 font-mono">{s.n}</div>
                  <div className="text-2xl mb-3">{s.icon}</div>
                  <div className="font-satoshi font-bold text-[15px] text-fynsec-ink dark:text-white mb-1">{s.title}</div>
                  <div className="text-[12px] text-fynsec-muted dark:text-neutral-500">{s.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal><h2 className="font-satoshi text-2xl md:text-3xl font-bold text-fynsec-ink dark:text-white mb-10 text-center tracking-tight">Advanced Link Controls</h2></Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <Reveal key={f.title} delay={i * 0.06}>
                  <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 hover:border-emerald-400/30 transition-all duration-300 hover:-translate-y-1">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4"><Icon className="w-5 h-5 text-emerald-400" /></div>
                    <div className="font-satoshi font-bold text-[15px] text-fynsec-ink dark:text-white mb-1">{f.title}</div>
                    <div className="text-[13px] text-fynsec-muted dark:text-neutral-500 leading-relaxed">{f.desc}</div>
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
