import { motion } from 'framer-motion'
import { Shield, KeyRound, Fingerprint, Globe } from 'lucide-react'

const partners = [
  { name: 'Auth0', icon: KeyRound },
  { name: 'Grammarly', icon: Globe },
  { name: 'Trustly', icon: Shield },
  { name: 'Schibsted', icon: Fingerprint },
]

const stats = [
  { value: '100GB+', label: 'Max File Size' },
  { value: '<100MB', label: 'RAM Usage' },
  { value: '70MB/s', label: 'Transfer Speed' },
  { value: '99.9%', label: 'Uptime' },
]

export function FynsecPartners() {
  return (
    <>
      {/* Trusted Partners */}
      <section id="partners" className="fynsec-section py-16 relative z-10 border-y border-fynsec-line dark:border-white/[0.04]">
        <div className="fynsec-container">
          <div className="text-center mb-10">
            <p className="text-[13px] font-bold uppercase tracking-widest text-fynsec-muted dark:text-neutral-500 mb-2">
              Trusted By Industry Leaders
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {partners.map((p, i) => {
              const Icon = p.icon
              return (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="fynsec-partner-card group"
                >
                  <Icon
                    className="w-5 h-5 text-fynsec-muted dark:text-neutral-500 group-hover:text-fynsec-ink dark:group-hover:text-white transition-colors duration-300"
                    strokeWidth={1.5}
                  />
                  <span className="font-satoshi font-bold text-[15px] text-fynsec-muted dark:text-neutral-500 group-hover:text-fynsec-ink dark:group-hover:text-white transition-colors duration-300 tracking-tight">
                    {p.name}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Transfer Engine Stats */}
      <section className="fynsec-section py-20 relative z-10">
        <div className="fynsec-container">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
              <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">⚡ Transfer Engine</span>
            </div>
            <h2 className="font-satoshi text-3xl md:text-5xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
              Built for Performance
            </h2>
            <p className="text-fynsec-muted dark:text-neutral-400 max-w-2xl mx-auto text-[15px] leading-relaxed">
              Production-grade transfer engine with streaming, chunked transfers, resume support, and integrity verification.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="font-satoshi text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-fynsec-ink dark:text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-fynsec-neon group-hover:to-emerald-400 transition-all duration-500">
                  {stat.value}
                </div>
                <div className="text-[12px] md:text-[13px] font-bold uppercase tracking-wider text-fynsec-muted dark:text-neutral-500">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Engine Architecture Visual */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 max-w-3xl mx-auto"
          >
            <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 md:p-8">
              <div className="text-center mb-6">
                <div className="text-[11px] font-bold uppercase tracking-widest text-fynsec-muted dark:text-neutral-500 mb-3">Unified Architecture</div>
                <div className="font-satoshi font-bold text-xl text-fynsec-ink dark:text-white">FYLO</div>
              </div>
              <div className="flex justify-center mb-4">
                <div className="w-[1px] h-6 bg-fynsec-line dark:bg-white/[0.1]" />
              </div>
              <div className="text-center mb-4">
                <div className="inline-flex px-4 py-2 rounded-lg bg-fynsec-neon/10 border border-fynsec-neon/20 text-[12px] font-bold text-fynsec-ink dark:text-white">
                  Unified Transfer Engine
                </div>
              </div>
              <div className="flex justify-center mb-4">
                <div className="w-[1px] h-6 bg-fynsec-line dark:bg-white/[0.1]" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['Direct Share', 'Nearby Share', 'Username Share', 'Link Share'].map((mode, i) => (
                  <div key={mode} className="text-center py-3 px-2 rounded-xl bg-neutral-50 dark:bg-white/[0.03] border border-fynsec-line dark:border-white/[0.06] text-[12px] font-bold text-fynsec-ink dark:text-white">
                    {mode}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-3 mt-3">
                {[
                  { label: 'Streaming', color: 'text-fynsec-neon' },
                  { label: 'Resume', color: 'text-fynsec-blue' },
                  { label: 'Chunked', color: 'text-fynsec-gold' },
                  { label: 'Verified', color: 'text-emerald-400' },
                ].map(feat => (
                  <div key={feat.label} className="text-center">
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${feat.color}`}>{feat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
