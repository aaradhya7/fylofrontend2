import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, Lock, FileCheck, Key, Server, Cpu, Activity, Fingerprint } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.15, once: true })
  return <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.8, delay, ease }}>{children}</motion.div>
}

const principles = [
  { icon: Lock, title: 'End-to-End Encrypted', desc: 'All connections use TLS 1.3 with AES-256-GCM encryption. Your data is encrypted in transit and at rest.' },
  { icon: Key, title: 'Transfer Tokens', desc: 'Every transfer uses a cryptographic token. Tokens expire and are bound to specific sessions.' },
  { icon: Fingerprint, title: 'Trusted Devices', desc: 'Device pairing uses ECDH key exchange. Once paired, devices verify each other cryptographically.' },
  { icon: FileCheck, title: 'Integrity Verification', desc: 'Every chunk is verified using SHA-256 checksums. Man-in-the-middle attacks are impossible.' },
  { icon: Server, title: 'Zero-Knowledge Relays', desc: 'Our relay servers move bytes, not files. They cannot inspect or decrypt your data stream.' },
  { icon: Cpu, title: 'Rate Limiting', desc: 'Strict API rate limiting and token bucket algorithms prevent brute force and DDoS attacks.' },
]

export function FynsecSecurityPage() {
  return (
    <div className="pt-28 pb-8">
      <div className="fynsec-container">
        <Reveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
              <Shield className="w-4 h-4 text-fynsec-neon" />
              <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">Security Architecture</span>
            </div>
            <h1 className="font-satoshi text-4xl md:text-6xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
              Defense in Depth.
            </h1>
            <p className="text-fynsec-muted dark:text-neutral-400 max-w-2xl mx-auto text-[16px] mb-8">
              We designed Fylo from the ground up to be secure by default. Every transfer, every link, every API call is protected.
            </p>
          </div>
        </Reveal>

        {/* Security Diagram */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal>
            <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto overflow-hidden relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-fynsec-neon/5 blur-[100px] pointer-events-none" />
              
              <h2 className="font-satoshi text-2xl font-bold text-fynsec-ink dark:text-white mb-12 relative z-10">Data Flow Security</h2>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4 relative z-10">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-2xl bg-neutral-100 dark:bg-[#1a1a1c] border border-fynsec-line dark:border-white/[0.1] flex items-center justify-center">
                    <Activity className="w-7 h-7 text-fynsec-ink dark:text-white" />
                  </div>
                  <div className="font-bold text-[13px] text-fynsec-ink dark:text-white">Device A</div>
                </div>

                <div className="hidden md:flex flex-col items-center flex-1">
                  <div className="text-[11px] font-bold text-fynsec-neon mb-2">TLS 1.3 / AES-256</div>
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-fynsec-neon to-transparent relative">
                    <motion.div 
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-fynsec-neon shadow-[0_0_10px_rgba(215,255,69,0.8)]"
                      animate={{ left: ['0%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    />
                  </div>
                </div>
                <div className="md:hidden flex flex-col items-center h-16">
                  <div className="w-px h-full bg-gradient-to-b from-transparent via-fynsec-neon to-transparent" />
                </div>

                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-2xl bg-fynsec-neon/10 border border-fynsec-neon/30 flex items-center justify-center relative">
                    <Shield className="w-7 h-7 text-fynsec-neon" />
                  </div>
                  <div className="font-bold text-[13px] text-fynsec-ink dark:text-white">Relay Server</div>
                </div>

                <div className="hidden md:flex flex-col items-center flex-1">
                  <div className="text-[11px] font-bold text-fynsec-neon mb-2">TLS 1.3 / AES-256</div>
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-fynsec-neon to-transparent relative">
                    <motion.div 
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-fynsec-neon shadow-[0_0_10px_rgba(215,255,69,0.8)]"
                      animate={{ left: ['0%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear', delay: 1 }}
                    />
                  </div>
                </div>
                <div className="md:hidden flex flex-col items-center h-16">
                  <div className="w-px h-full bg-gradient-to-b from-transparent via-fynsec-neon to-transparent" />
                </div>

                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-2xl bg-neutral-100 dark:bg-[#1a1a1c] border border-fynsec-line dark:border-white/[0.1] flex items-center justify-center">
                    <Activity className="w-7 h-7 text-fynsec-ink dark:text-white" />
                  </div>
                  <div className="font-bold text-[13px] text-fynsec-ink dark:text-white">Device B</div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Principles */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal><h2 className="font-satoshi text-2xl md:text-3xl font-bold text-fynsec-ink dark:text-white mb-10 text-center tracking-tight">Security Principles</h2></Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((p, i) => {
              const Icon = p.icon
              return (
                <Reveal key={p.title} delay={i * 0.05}>
                  <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 h-full hover:border-fynsec-neon/30 transition-all">
                    <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-white/[0.04] border border-fynsec-line dark:border-white/[0.06] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-fynsec-ink dark:text-white" />
                    </div>
                    <div className="font-satoshi font-bold text-[16px] text-fynsec-ink dark:text-white mb-2">{p.title}</div>
                    <div className="text-[13px] text-fynsec-muted dark:text-neutral-400 leading-relaxed">{p.desc}</div>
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
