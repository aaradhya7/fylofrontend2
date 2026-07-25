import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code, Database, Server, Zap } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.15, once: true })
  return <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.8, delay, ease }}>{children}</motion.div>
}

const stats = [
  { value: '40GB+', label: 'File Sizes Supported' },
  { value: '100MB', label: 'Max RAM Usage' },
  { value: 'Zero', label: 'Copy Architecture' },
  { value: '4', label: 'Sharing Modes' },
]

export function FynsecAboutPage() {
  return (
    <div className="pt-28 pb-8">
      <div className="fynsec-container">
        {/* Mission */}
        <Reveal>
          <div className="text-center mb-24 max-w-3xl mx-auto">
            <h1 className="font-satoshi text-4xl md:text-5xl font-bold text-fynsec-ink dark:text-white mb-6 tracking-tight">
              Building the Future of<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fynsec-neon to-emerald-400">File Sharing</span>
            </h1>
            <p className="text-[16px] md:text-lg text-fynsec-muted dark:text-neutral-400 leading-relaxed">
              We believe moving data between devices should be as simple as pointing and clicking. 
              No limits, no platform lock-in, no complicated setup. Just secure, instant transfers.
            </p>
          </div>
        </Reveal>

        {/* Stats */}
        <section className="mb-24">
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <div key={i} className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-3xl p-8 text-center">
                  <div className="font-satoshi text-3xl md:text-4xl font-bold text-fynsec-ink dark:text-white mb-2">{s.value}</div>
                  <div className="text-[12px] font-bold text-fynsec-muted dark:text-neutral-500 uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Tech Stack */}
        <section className="py-16 border-t border-fynsec-line dark:border-white/[0.04]">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="font-satoshi text-3xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">The Technology</h2>
              <p className="text-fynsec-muted dark:text-neutral-400 text-[15px]">Built with modern, high-performance tools.</p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Reveal delay={0.1}>
              <div className="flex gap-5 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0"><Code className="w-6 h-6 text-blue-500" /></div>
                <div>
                  <h3 className="font-bold text-[16px] text-fynsec-ink dark:text-white mb-2">Frontend</h3>
                  <p className="text-[14px] text-fynsec-muted dark:text-neutral-400 leading-relaxed mb-4">React, TypeScript, Vite, Tailwind CSS, Framer Motion.</p>
                  <div className="flex gap-2"><span className="text-[10px] bg-neutral-100 dark:bg-white/[0.05] px-2 py-1 rounded">React 18</span><span className="text-[10px] bg-neutral-100 dark:bg-white/[0.05] px-2 py-1 rounded">Tailwind v3</span></div>
                </div>
              </div>
            </Reveal>
            
            <Reveal delay={0.2}>
              <div className="flex gap-5 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-fynsec-neon/10 flex items-center justify-center flex-shrink-0"><Server className="w-6 h-6 text-fynsec-neon" /></div>
                <div>
                  <h3 className="font-bold text-[16px] text-fynsec-ink dark:text-white mb-2">Backend Engine</h3>
                  <p className="text-[14px] text-fynsec-muted dark:text-neutral-400 leading-relaxed mb-4">Java 25, Virtual Threads, NIO Zero-Copy streaming.</p>
                  <div className="flex gap-2"><span className="text-[10px] bg-neutral-100 dark:bg-white/[0.05] px-2 py-1 rounded">Java 25</span><span className="text-[10px] bg-neutral-100 dark:bg-white/[0.05] px-2 py-1 rounded">Loom</span></div>
                </div>
              </div>
            </Reveal>
            
            <Reveal delay={0.3}>
              <div className="flex gap-5 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0"><Database className="w-6 h-6 text-purple-400" /></div>
                <div>
                  <h3 className="font-bold text-[16px] text-fynsec-ink dark:text-white mb-2">Data & Storage</h3>
                  <p className="text-[14px] text-fynsec-muted dark:text-neutral-400 leading-relaxed mb-4">PostgreSQL for metadata, Redis for caching, MinIO for object storage.</p>
                  <div className="flex gap-2"><span className="text-[10px] bg-neutral-100 dark:bg-white/[0.05] px-2 py-1 rounded">PostgreSQL 17</span><span className="text-[10px] bg-neutral-100 dark:bg-white/[0.05] px-2 py-1 rounded">S3 Protocol</span></div>
                </div>
              </div>
            </Reveal>
            
            <Reveal delay={0.4}>
              <div className="flex gap-5 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0"><Zap className="w-6 h-6 text-emerald-400" /></div>
                <div>
                  <h3 className="font-bold text-[16px] text-fynsec-ink dark:text-white mb-2">Infrastructure</h3>
                  <p className="text-[14px] text-fynsec-muted dark:text-neutral-400 leading-relaxed mb-4">Docker containers, GitHub Actions CI/CD, Prometheus monitoring.</p>
                  <div className="flex gap-2"><span className="text-[10px] bg-neutral-100 dark:bg-white/[0.05] px-2 py-1 rounded">Docker</span><span className="text-[10px] bg-neutral-100 dark:bg-white/[0.05] px-2 py-1 rounded">Grafana</span></div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  )
}
