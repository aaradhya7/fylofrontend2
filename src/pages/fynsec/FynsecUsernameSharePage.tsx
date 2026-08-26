import { useRef } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { AtSign, ArrowRight, Search, Send, Inbox, Bell, User, Clock } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.15, once: true })
  return <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.8, delay, ease }}>{children}</motion.div>
}

const flowSteps = [
  { n: '01', title: 'Search User', desc: 'Find anyone by @username with real-time search.', icon: '🔍' },
  { n: '02', title: 'Send File', desc: 'Select files and attach an optional message.', icon: '📤' },
  { n: '03', title: 'Notification', desc: 'Receiver gets a real-time notification.', icon: '🔔' },
  { n: '04', title: 'Accept / Reject', desc: 'Receiver reviews and decides.', icon: '✅' },
  { n: '05', title: 'Transfer', desc: 'Secure transfer begins with progress tracking.', icon: '⚡' },
]

const features = [
  { icon: Search, title: 'Username Search', desc: 'Search by @username or display name. See online/offline status.' },
  { icon: Send, title: 'Transfer Requests', desc: 'Send file transfer requests with optional messages.' },
  { icon: Inbox, title: 'Request Inbox', desc: 'View incoming requests. Accept or reject with one tap.' },
  { icon: Bell, title: 'Real-Time Notifications', desc: 'Instant notifications when someone sends you a request.' },
  { icon: User, title: 'Online Presence', desc: 'See who\'s online. Know if your recipient is available.' },
  { icon: Clock, title: 'Transfer History', desc: 'Complete history of all sent and received transfers.' },
]

const users = [
  { u: 'aman', name: 'Aman Kumar', on: true, init: 'AK', bg: '#4A90E2' },
  { u: 'raj', name: 'Raj Patel', on: true, init: 'RP', bg: '#D7FF45' },
  { u: 'nisidh', name: 'Nisidh Kr', on: false, init: 'NK', bg: '#FFD84D' },
  { u: 'priya', name: 'Priya Sharma', on: true, init: 'PS', bg: '#a855f7' },
]

export function FynsecUsernameSharePage() {
  const { isAuthenticated } = useAuth()
  return (
    <div className="pt-28 pb-8">
      <div className="fynsec-container">
        <Reveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/[0.08] dark:bg-white/[0.03] border border-purple-500/20 dark:border-white/[0.08] mb-6">
              <AtSign className="w-4 h-4 text-purple-400" />
              <span className="text-purple-400 font-bold tracking-wider text-[11px] uppercase">Mode 3 — Username Share</span>
            </div>
            <h1 className="font-satoshi text-4xl md:text-6xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
              Send Files to<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">@Anyone</span>
            </h1>
            <p className="text-fynsec-muted dark:text-neutral-400 max-w-xl mx-auto text-[16px] mb-8">
              Telegram-style file sharing. Search by @username, send files with a message, and let them accept or reject.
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
            <div className="bg-white dark:bg-[#111113] border border-purple-400/20 dark:border-purple-400/15 rounded-2xl p-5 flex items-center justify-center gap-4 flex-wrap mb-16">
              <div className="flex items-center gap-2 text-purple-400"><AtSign className="w-5 h-5" /><span className="font-bold text-[13px]">Login Required</span></div>
              <span className="text-fynsec-muted dark:text-neutral-500 text-[13px]">Username Share requires an account.</span>
              <Link to="/signup" className="fynsec-btn-magnetic fynsec-btn-primary text-[12px] px-4 py-2">Sign Up Free</Link>
            </div>
          </Reveal>
        )}

        {/* Search Demo */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal><h2 className="font-satoshi text-2xl md:text-3xl font-bold text-fynsec-ink dark:text-white mb-10 text-center tracking-tight">Find Anyone by @Username</h2></Reveal>
          <Reveal delay={0.1}>
            <div className="max-w-md mx-auto bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6">
              <div className="flex items-center gap-3 bg-neutral-50 dark:bg-white/[0.03] border border-fynsec-line dark:border-white/[0.06] rounded-xl px-4 py-3 mb-5">
                <AtSign className="w-4 h-4 text-fynsec-muted dark:text-neutral-500" />
                <span className="text-[14px] text-fynsec-muted dark:text-neutral-500">Search username…</span>
              </div>
              <div className="space-y-2">
                {users.map(u => (
                  <div key={u.u} className="flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-50 dark:hover:bg-white/[0.02] transition-colors">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold text-white" style={{ background: u.bg, color: u.bg === '#D7FF45' || u.bg === '#FFD84D' ? '#111' : '#fff' }}>{u.init}</div>
                    <div className="flex-1">
                      <div className="font-bold text-[13px] text-fynsec-ink dark:text-white">{u.name}</div>
                      <div className="text-[11px] text-fynsec-muted dark:text-neutral-500">@{u.u}</div>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${u.on ? 'bg-fynsec-neon' : 'bg-neutral-300 dark:bg-neutral-600'}`} />
                    <span className={`text-[11px] font-medium ${u.on ? 'text-fynsec-neon' : 'text-fynsec-muted dark:text-neutral-500'}`}>{u.on ? 'Online' : 'Offline'}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Flow */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal><h2 className="font-satoshi text-2xl md:text-3xl font-bold text-fynsec-ink dark:text-white mb-10 text-center tracking-tight">Accept / Reject Flow</h2></Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {flowSteps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06}>
                <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-5 text-center hover:border-purple-400/30 transition-all duration-300 hover:-translate-y-1 h-full">
                  <div className="text-[10px] font-bold text-purple-400 tracking-widest mb-2 font-mono">{s.n}</div>
                  <div className="text-2xl mb-3">{s.icon}</div>
                  <div className="font-satoshi font-bold text-[14px] text-fynsec-ink dark:text-white mb-1">{s.title}</div>
                  <div className="text-[12px] text-fynsec-muted dark:text-neutral-500">{s.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal><h2 className="font-satoshi text-2xl md:text-3xl font-bold text-fynsec-ink dark:text-white mb-10 text-center tracking-tight">Everything You Need</h2></Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <Reveal key={f.title} delay={i * 0.06}>
                  <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 hover:border-purple-400/30 transition-all duration-300 hover:-translate-y-1">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4"><Icon className="w-5 h-5 text-purple-400" /></div>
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
