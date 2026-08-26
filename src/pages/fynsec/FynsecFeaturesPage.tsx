import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Zap, Wifi, AtSign, Link2, ArrowRight, Check, X, Shield, Cpu, Server, RefreshCw, PauseCircle, Upload, ChevronDown, ExternalLink, Info } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.15, once: true })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.8, delay, ease }}>
      {children}
    </motion.div>
  )
}

const modes = [
  {
    icon: Zap, title: 'Direct Share', subtitle: 'Guest Mode — No Login Required',
    desc: 'Share files instantly with a 6-character code or QR. Live peer-to-peer transfer across any network.',
    highlights: ['No account needed', 'Share Code & QR', 'Live P2P streaming', 'Cross-network'],
    tag: 'Free', tagColor: 'bg-fynsec-neon/10 text-fynsec-neon',
    iconColor: 'text-blue-400', iconBg: 'bg-blue-500/10',
    to: '/?mode=direct#fynsec-app',
    howTo: [
      'Open Fylo and go to Direct Share tab',
      'Select the files you want to share',
      'A 6-character code & QR code will be generated',
      'Share the code with the receiver',
      'Receiver enters the code — transfer starts instantly via P2P',
    ],
  },
  {
    icon: Wifi, title: 'Nearby Share', subtitle: 'Device Ecosystem — Pair Once, Share Forever',
    desc: 'Discover nearby devices via mDNS/DNS-SD. Trust a device once, future transfers need no approval.',
    highlights: ['Auto-discovery', 'Trusted devices', 'Phone ↔ Laptop', 'Ecosystem sync'],
    tag: 'Free', tagColor: 'bg-fynsec-neon/10 text-fynsec-neon',
    iconColor: 'text-fynsec-neon', iconBg: 'bg-fynsec-neon/10',
    to: '/?mode=nearby#fynsec-app',
    howTo: [
      'Open Fylo on both devices (same Wi-Fi network)',
      'Go to Nearby Share tab — devices auto-discover each other',
      'Tap on the device you want to share with',
      'Trust the device once for future instant transfers',
      'Select files and drop — transfer happens over local network, no internet needed',
    ],
  },
  {
    icon: AtSign, title: 'Username Share', subtitle: 'Telegram-Style @username Sharing',
    desc: 'Search users by @username, send files with a message, let them accept or reject.',
    highlights: ['@username search', 'Accept/Reject', 'Transfer requests', 'Online presence'],
    tag: 'Login Required', tagColor: 'bg-purple-500/10 text-purple-400',
    iconColor: 'text-purple-400', iconBg: 'bg-purple-500/10',
    to: '/?mode=username#fynsec-app',
    howTo: [
      'Create an account & set your @username',
      'Go to Username Share tab and search for the receiver by @username',
      'Select files and attach an optional message',
      'The receiver gets a real-time notification',
      'They can Accept or Reject — once accepted, secure transfer begins',
    ],
  },
  {
    icon: Link2, title: 'Link Share', subtitle: 'Cloud Storage — Persistent Links',
    desc: 'Upload files, generate shareable links. Files stay available even after you leave.',
    highlights: ['Persistent links', 'Custom expiry', 'Password protection', 'Analytics'],
    tag: 'Login Required', tagColor: 'bg-emerald-500/10 text-emerald-400',
    iconColor: 'text-emerald-400', iconBg: 'bg-emerald-500/10',
    to: '/?mode=link#fynsec-app',
    howTo: [
      'Create an account and go to Link Share tab',
      'Upload files to Fylo cloud storage',
      'Configure link settings — expiry, password, download limits',
      'A shareable link (fylo.app/s/xxx) is generated',
      'Share the link anywhere — files stay available even when you\'re offline',
    ],
  },
]

const howItWorksSteps = [
  { mode: 'Direct Share', modeIcon: Zap, modeColor: 'text-blue-400',
    steps: [
      { label: 'Select Files', desc: 'Pick any file from your device' },
      { label: 'Generate Code', desc: 'Get a 6-char code or QR' },
      { label: 'Share Code', desc: 'Send code to receiver' },
      { label: 'Transfer!', desc: 'Real-time P2P streaming' },
    ] },
  { mode: 'Nearby Share', modeIcon: Wifi, modeColor: 'text-fynsec-neon',
    steps: [
      { label: 'Discover', desc: 'Auto-detect nearby devices' },
      { label: 'Pair Once', desc: 'Trust the device' },
      { label: 'Drop Files', desc: 'Select files to transfer' },
      { label: 'Instant!', desc: 'No approval needed' },
    ] },
  { mode: 'Username Share', modeIcon: AtSign, modeColor: 'text-purple-400',
    steps: [
      { label: 'Search @user', desc: 'Find by username' },
      { label: 'Send Request', desc: 'Attach files to request' },
      { label: 'Accept/Reject', desc: 'Receiver decides' },
      { label: 'Transfer!', desc: 'Secure delivery' },
    ] },
  { mode: 'Link Share', modeIcon: Link2, modeColor: 'text-emerald-400',
    steps: [
      { label: 'Upload', desc: 'Upload to cloud storage' },
      { label: 'Generate Link', desc: 'Get shareable URL' },
      { label: 'Share', desc: 'Anyone with link downloads' },
      { label: 'Manage', desc: 'Track, expire, revoke' },
    ] },
]

const engineFeatures = [
  { icon: Upload, title: 'Streaming Transfer', desc: 'Zero full-file loading. Files stream directly from disk to network.' },
  { icon: RefreshCw, title: 'Resume & Retry', desc: 'Pause, resume, or retry any transfer. Automatic reconnection on failure.' },
  { icon: PauseCircle, title: 'Transfer Queue', desc: 'Queue multiple transfers. Priority scheduling for premium users.' },
  { icon: Shield, title: 'Integrity Verification', desc: 'SHA-256 checksums validate every chunk. Corruption is impossible.' },
  { icon: Cpu, title: 'Low Memory', desc: '40GB transfer using less than 100MB RAM. Java 25 Virtual Threads.' },
  { icon: Server, title: 'Unified Engine', desc: 'One transfer engine powers all 4 modes. No duplicated logic.' },
]

const comparison = [
  { label: 'Account Required', direct: false, nearby: false, username: true, link: true },
  { label: 'Sender Must Stay Online', direct: true, nearby: true, username: true, link: false },
  { label: 'File Persistence', direct: false, nearby: false, username: false, link: true },
  { label: 'Discovery Method', direct: 'Code / QR', nearby: 'mDNS / QR', username: '@username', link: 'URL' },
  { label: 'Max File Size (Free)', direct: '10 GB', nearby: '10 GB', username: '10 GB', link: '10 GB' },
  { label: 'Transfer Type', direct: 'Live P2P', nearby: 'Local Net', username: 'Server Relay', link: 'Cloud Upload' },
]

function ModeCards() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null)

  const toggleCard = (title: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setExpandedCard(prev => prev === title ? null : title)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20">
      {modes.map((mode, i) => {
        const Icon = mode.icon
        const isExpanded = expandedCard === mode.title
        return (
          <Reveal key={mode.title} delay={i * 0.08}>
            <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-7 hover:border-fynsec-neon/40 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${mode.iconBg} flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${mode.iconColor}`} />
                </div>
                <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${mode.tagColor}`}>{mode.tag}</span>
              </div>
              <h3 className="font-satoshi text-xl font-bold text-fynsec-ink dark:text-white mb-1">{mode.title}</h3>
              <p className="text-[12px] text-fynsec-muted dark:text-neutral-500 mb-3">{mode.subtitle}</p>
              <p className="text-[14px] text-fynsec-muted dark:text-neutral-400 mb-4 leading-relaxed">{mode.desc}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {mode.highlights.map(h => (
                  <span key={h} className="flex items-center gap-1.5 text-[11px] text-fynsec-muted dark:text-neutral-500 bg-neutral-50 dark:bg-white/[0.03] border border-fynsec-line dark:border-white/[0.06] rounded-full px-2.5 py-1">
                    <Check className="w-3 h-3 text-fynsec-neon" />{h}
                  </span>
                ))}
              </div>

              {/* Expandable How-To Section */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="bg-neutral-50 dark:bg-white/[0.02] border border-fynsec-line dark:border-white/[0.06] rounded-xl p-5 mb-5">
                      <div className="flex items-center gap-2 mb-4">
                        <Info className="w-4 h-4 text-fynsec-neon" />
                        <span className="text-[13px] font-bold text-fynsec-ink dark:text-white">How to use {mode.title}</span>
                      </div>
                      <ol className="space-y-3">
                        {mode.howTo.map((step, si) => (
                          <li key={si} className="flex items-start gap-3">
                            <span className="w-6 h-6 rounded-full bg-fynsec-neon/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-[11px] font-bold text-fynsec-neon">{si + 1}</span>
                            </span>
                            <span className="text-[13px] text-fynsec-muted dark:text-neutral-400 leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={(e) => toggleCard(mode.title, e)}
                  className={`flex items-center gap-1.5 text-[13px] font-bold transition-all cursor-pointer ${
                    isExpanded ? 'text-fynsec-ink dark:text-white' : 'text-fynsec-neon hover:gap-2.5'
                  }`}
                >
                  {isExpanded ? 'Hide' : 'Learn more'}
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                </button>

                <Link
                  to={mode.to}
                  className="ml-auto flex items-center gap-2 px-4 py-2 bg-fynsec-neon text-[#0a0a0b] text-[12px] font-bold rounded-lg hover:opacity-90 transition-opacity"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Use Feature
                </Link>
              </div>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}

export function FynsecFeaturesPage() {
  const [activeMode, setActiveMode] = useState(0)

  return (
    <div className="pt-28 pb-8">
      <div className="fynsec-container">
        {/* Hero */}
        <Reveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
              <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">✦ Platform Features</span>
            </div>
            <h1 className="font-satoshi text-4xl md:text-6xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
              Four Powerful Ways to<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fynsec-neon via-emerald-400 to-fynsec-blue">Share Files</span>
            </h1>
            <p className="text-fynsec-muted dark:text-neutral-400 max-w-2xl mx-auto text-[16px]">
              One unified platform, four distinct sharing modes — each designed for different use cases.
            </p>
          </div>
        </Reveal>

        {/* Mode Cards */}
        <ModeCards />

        {/* How It Works */}
        <section className="fynsec-section py-20 relative z-10 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
                <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">📋 How It Works</span>
              </div>
              <h2 className="font-satoshi text-3xl md:text-4xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
                Simple. Fast. Secure.
              </h2>
            </div>
          </Reveal>

          {/* Mode Tabs */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex bg-neutral-100 dark:bg-white/[0.03] p-1.5 rounded-xl border border-fynsec-line dark:border-white/[0.05] gap-1 overflow-x-auto">
              {howItWorksSteps.map((item, i) => {
                const Icon = item.modeIcon
                return (
                  <button
                    key={i}
                    onClick={() => setActiveMode(i)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-[13px] font-bold transition-all duration-300 whitespace-nowrap ${
                      activeMode === i ? 'bg-white dark:bg-[#161618] text-fynsec-ink dark:text-white shadow-sm' : 'text-fynsec-muted dark:text-neutral-500 hover:text-fynsec-ink dark:hover:text-white'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${activeMode === i ? item.modeColor : ''}`} />
                    {item.mode}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Steps */}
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
              >
                <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 text-center h-full hover:border-fynsec-neon/30 transition-all duration-300 hover:-translate-y-1">
                  <div className="w-10 h-10 rounded-full bg-fynsec-neon/10 flex items-center justify-center mx-auto mb-4">
                    <span className="text-[14px] font-bold text-fynsec-neon">{i + 1}</span>
                  </div>
                  <div className="font-satoshi font-bold text-[15px] text-fynsec-ink dark:text-white mb-1">{step.label}</div>
                  <div className="text-[12px] text-fynsec-muted dark:text-neutral-500">{step.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Transfer Engine */}
        <section className="fynsec-section py-20 relative z-10 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
                <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">⚡ Transfer Engine</span>
              </div>
              <h2 className="font-satoshi text-3xl md:text-4xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
                Production-Grade Performance
              </h2>
              <p className="text-fynsec-muted dark:text-neutral-400 max-w-2xl mx-auto text-[15px]">
                Built with Java 25 Virtual Threads, NIO, and zero-copy transfers. Handle 40GB files with &lt;100MB RAM.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {engineFeatures.map((feat, i) => {
              const Icon = feat.icon
              return (
                <Reveal key={feat.title} delay={i * 0.06}>
                  <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 hover:border-fynsec-neon/30 transition-all duration-300 hover:-translate-y-1">
                    <div className="w-11 h-11 rounded-xl bg-fynsec-neon/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-fynsec-neon" />
                    </div>
                    <div className="font-satoshi font-bold text-[15px] text-fynsec-ink dark:text-white mb-1.5">{feat.title}</div>
                    <div className="text-[13px] text-fynsec-muted dark:text-neutral-500 leading-relaxed">{feat.desc}</div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </section>

        {/* Comparison Table */}
        <section className="fynsec-section py-20 relative z-10 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
                <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">📊 Comparison</span>
              </div>
              <h2 className="font-satoshi text-3xl md:text-4xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
                Choose the Right Mode
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-x-auto bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-fynsec-line dark:border-white/[0.06]">
                    <th className="text-left p-4 font-satoshi font-bold text-fynsec-ink dark:text-white">Feature</th>
                    <th className="p-4 text-center"><Zap className="w-4 h-4 text-blue-400 inline" /> Direct</th>
                    <th className="p-4 text-center"><Wifi className="w-4 h-4 text-fynsec-neon inline" /> Nearby</th>
                    <th className="p-4 text-center"><AtSign className="w-4 h-4 text-purple-400 inline" /> Username</th>
                    <th className="p-4 text-center"><Link2 className="w-4 h-4 text-emerald-400 inline" /> Link</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, i) => (
                    <tr key={i} className="border-b border-fynsec-line/50 dark:border-white/[0.04] last:border-0">
                      <td className="p-4 font-medium text-fynsec-ink dark:text-white">{row.label}</td>
                      {(['direct', 'nearby', 'username', 'link'] as const).map(key => {
                        const val = row[key]
                        return (
                          <td key={key} className="p-4 text-center">
                            {val === true ? <Check className="w-4 h-4 text-fynsec-neon inline" /> :
                             val === false ? <X className="w-4 h-4 text-neutral-300 dark:text-neutral-600 inline" /> :
                             <span className="text-fynsec-muted dark:text-neutral-400">{val}</span>}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </section>

        {/* CTA */}
        <Reveal>
          <div className="text-center py-16">
            <h2 className="font-satoshi text-3xl md:text-4xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
              Ready to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fynsec-neon to-emerald-400">Share?</span>
            </h2>
            <p className="text-fynsec-muted dark:text-neutral-400 max-w-md mx-auto text-[15px] mb-8">
              Start sharing files right now — no sign up, no installation.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/" className="fynsec-btn-magnetic fynsec-btn-primary group">
                Start Sharing — Free <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/download" className="fynsec-btn-magnetic fynsec-btn-secondary">
                Download Apps
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
