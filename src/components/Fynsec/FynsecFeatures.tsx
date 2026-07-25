import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Zap, Wifi, AtSign, Link2, ShieldCheck, FileCheck, SearchCheck, Lock, Radar, Key, Bug } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const

/* ── Security Features — "How Can Fynsec Help?" ── */
const securityFeatures = [
  {
    icon: ShieldCheck,
    title: 'Security Audits',
    desc: 'Comprehensive security assessments to identify vulnerabilities before attackers do. Full infrastructure review with actionable reports.',
    color: 'from-fynsec-neon/30 to-fynsec-neon/0',
    iconBg: 'bg-fynsec-neon/15',
    iconColor: 'text-fynsec-neon',
  },
  {
    icon: FileCheck,
    title: 'Compliance & Reporting',
    desc: 'Stay compliant with SOC 2, GDPR, HIPAA and more. Automated reporting, audit trails, and real-time compliance dashboards.',
    color: 'from-fynsec-blue/30 to-fynsec-blue/0',
    iconBg: 'bg-fynsec-blue/15',
    iconColor: 'text-fynsec-blue',
  },
  {
    icon: Bug,
    title: 'Continuous Pen Testing',
    desc: 'Always-on penetration testing that simulates real-world attacks. Get notified instantly when new vulnerabilities are discovered.',
    color: 'from-purple-500/30 to-purple-500/0',
    iconBg: 'bg-purple-500/15',
    iconColor: 'text-purple-400',
  },
]

/* ── Sharing Mode Features ── */
const modes = [
  {
    icon: Zap,
    title: 'Direct Share',
    desc: 'Share instantly with a code or QR. No login needed — guest mode for everyone.',
    tag: 'No Login Required',
    color: 'from-blue-500/20 to-blue-500/0',
    iconColor: 'text-blue-400',
    iconBg: 'bg-blue-500/10',
  },
  {
    icon: Wifi,
    title: 'Nearby Share',
    desc: 'Discover devices on your network. Pair once, transfer forever with trusted devices.',
    tag: 'No Login Required',
    color: 'from-fynsec-neon/20 to-fynsec-neon/0',
    iconColor: 'text-fynsec-neon',
    iconBg: 'bg-fynsec-neon/10',
  },
  {
    icon: AtSign,
    title: 'Username Share',
    desc: 'Send files to @anyone. Telegram-style sharing with accept/reject flow.',
    tag: 'Login Required',
    color: 'from-purple-500/20 to-purple-500/0',
    iconColor: 'text-purple-400',
    iconBg: 'bg-purple-500/10',
  },
  {
    icon: Link2,
    title: 'Link Share',
    desc: 'Upload once, share the link. Files stay available even after you leave.',
    tag: 'Login Required',
    color: 'from-emerald-500/20 to-emerald-500/0',
    iconColor: 'text-emerald-400',
    iconBg: 'bg-emerald-500/10',
  },
]

/* ── Security details ── */
const securityDetails = [
  { icon: Lock, label: 'TLS 1.3', desc: 'Transport layer security' },
  { icon: Key, label: 'JWT Auth', desc: 'Stateless authentication' },
  { icon: Radar, label: 'Rate Limiting', desc: 'DDoS protection' },
  { icon: ShieldCheck, label: 'Checksum', desc: 'Integrity verification' },
  { icon: SearchCheck, label: 'Path Protection', desc: 'Traversal prevention' },
  { icon: FileCheck, label: 'File Scanning', desc: 'Malicious file detection' },
]

function SectionReveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.1, once: true })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function FynsecFeatures() {
  return (
    <>
      {/* ══════ Security Features ══════ */}
      <section className="fynsec-section pb-24 pt-12 relative z-10 border-t border-fynsec-line dark:border-white/[0.04]">
        <div className="fynsec-container">
          <SectionReveal>
            <div className="text-center mb-16 md:mb-20">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
                <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">🛡 Security</span>
              </div>
              <h2 className="font-satoshi text-4xl md:text-5xl lg:text-6xl font-bold text-fynsec-ink dark:text-white mb-6 tracking-tight">
                How Can Fylo Help?
              </h2>
              <p className="text-[16px] text-fynsec-muted dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
                Enterprise-grade security baked into every transfer. Your files are protected at every step.
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {securityFeatures.map((feature, i) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="fynsec-panel fynsec-glow-card group cursor-pointer overflow-hidden relative p-8 md:p-10"
                >
                  {/* Hover glow */}
                  <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${feature.color} blur-[80px] rounded-full -translate-y-1/2 translate-x-1/3 opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* 3D Icon */}
                    <div className={`w-16 h-16 rounded-2xl ${feature.iconBg} border border-white/[0.08] flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-[-3deg] transition-all duration-500`}>
                      <Icon className={`w-7 h-7 ${feature.iconColor}`} strokeWidth={1.5} />
                    </div>

                    <h3 className="font-satoshi text-xl md:text-2xl font-bold text-fynsec-ink dark:text-white mb-3">
                      {feature.title}
                    </h3>

                    <p className="text-[14px] text-fynsec-muted dark:text-neutral-400 leading-relaxed flex-1">
                      {feature.desc}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══════ Transfer Modes ══════ */}
      <section className="fynsec-section pb-24 pt-12 relative z-10">
        <div className="fynsec-container">
          <SectionReveal>
            <div className="text-center mb-16 md:mb-24">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
                <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">✦ Transfer Modes</span>
              </div>
              <h2 className="font-satoshi text-4xl md:text-5xl lg:text-6xl font-bold text-fynsec-ink dark:text-white mb-6 tracking-tight">
                Four Ways to Share
              </h2>
              <p className="text-[16px] text-fynsec-muted dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
                Whether you need a quick guest transfer or a permanent cloud link, Fylo has you covered with a unified platform.
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {modes.map((feature, i) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="fynsec-panel fynsec-glow-card group cursor-pointer overflow-hidden relative p-8 md:p-10"
                >
                  <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${feature.color} blur-[80px] rounded-full -translate-y-1/2 translate-x-1/3 opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className={`w-14 h-14 rounded-2xl ${feature.iconBg} border border-white/[0.08] flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-[-3deg] transition-all duration-500 ${feature.iconColor}`}>
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="font-satoshi text-2xl font-bold text-fynsec-ink dark:text-white mb-3">
                      {feature.title}
                    </h3>

                    <p className="text-[15px] text-fynsec-muted dark:text-neutral-400 leading-relaxed mb-8 flex-1">
                      {feature.desc}
                    </p>

                    <div className="mt-auto">
                      <span className={`inline-flex px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border ${
                        feature.tag === 'No Login Required'
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                          : 'bg-purple-500/10 border-purple-500/20 text-purple-400'
                      }`}>
                        {feature.tag}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══════ Security Grid ══════ */}
      <section className="fynsec-section py-20 relative z-10 border-t border-fynsec-line dark:border-white/[0.04]">
        <div className="fynsec-container">
          <SectionReveal>
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
                <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">🔒 Security</span>
              </div>
              <h2 className="font-satoshi text-3xl md:text-4xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
                Enterprise-Grade Protection
              </h2>
              <p className="text-fynsec-muted dark:text-neutral-400 max-w-xl mx-auto text-[15px]">
                Every transfer is protected with multiple layers of security.
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
            {securityDetails.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="group flex flex-col items-center text-center p-5 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl hover:border-fynsec-neon/30 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-11 h-11 rounded-xl bg-fynsec-neon/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-5 h-5 text-fynsec-neon" strokeWidth={1.5} />
                  </div>
                  <div className="text-[13px] font-bold text-fynsec-ink dark:text-white mb-1">{item.label}</div>
                  <div className="text-[11px] text-fynsec-muted dark:text-neutral-500 leading-snug">{item.desc}</div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
