import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Globe, Monitor, Smartphone, Tablet, Download, CheckCircle2 } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1] as const
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.15, once: true })
  return <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.8, delay, ease }}>{children}</motion.div>
}

const platforms = [
  { icon: Globe, name: 'Web App', os: 'Any Browser', req: 'Chrome, Safari, Firefox, Edge', size: '0 MB', type: 'web', link: '#', status: 'Available' },
  { icon: Monitor, name: 'Windows', os: 'Windows 10/11', req: '64-bit Intel/AMD', size: '42 MB', type: 'desktop', link: '#', status: 'Download' },
  { icon: Monitor, name: 'macOS', os: 'macOS 12+', req: 'Apple Silicon or Intel', size: '38 MB', type: 'desktop', link: '#', status: 'Download' },
  { icon: Monitor, name: 'Linux', os: 'Ubuntu, Debian, Fedora', req: 'AppImage / Snap / Deb', size: '45 MB', type: 'desktop', link: '#', status: 'Download' },
  { icon: Smartphone, name: 'Android', os: 'Android 9.0+', req: 'ARM64', size: '24 MB', type: 'mobile', link: '#', status: 'Play Store' },
  { icon: Smartphone, name: 'iOS', os: 'iOS 15+', req: 'iPhone', size: '28 MB', type: 'mobile', link: '#', status: 'App Store' },
  { icon: Tablet, name: 'iPadOS', os: 'iPadOS 15+', req: 'iPad', size: '28 MB', type: 'mobile', link: '#', status: 'App Store' },
]

export function FynsecDownloadPage() {
  return (
    <div className="pt-28 pb-8">
      <div className="fynsec-container">
        <Reveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fynsec-neon/[0.06] dark:bg-white/[0.03] border border-fynsec-neon/20 dark:border-white/[0.08] mb-6">
              <Download className="w-4 h-4 text-fynsec-neon" />
              <span className="text-fynsec-neon font-bold tracking-wider text-[11px] uppercase">Downloads</span>
            </div>
            <h1 className="font-satoshi text-4xl md:text-6xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
              Get Fylo for <span className="text-transparent bg-clip-text bg-gradient-to-r from-fynsec-neon to-emerald-400">Your Device</span>
            </h1>
            <p className="text-fynsec-muted dark:text-neutral-400 max-w-xl mx-auto text-[16px]">
              Native performance on every platform. Share files seamlessly across your entire device ecosystem.
            </p>
          </div>
        </Reveal>

        <section className="py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {platforms.map((p, i) => {
              const Icon = p.icon
              return (
                <Reveal key={p.name} delay={i * 0.05}>
                  <div className="flex flex-col bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-3xl p-6 h-full hover:border-fynsec-neon/30 transition-all group">
                    <div className="flex items-start justify-between mb-8">
                      <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-white/[0.04] border border-fynsec-line dark:border-white/[0.06] flex items-center justify-center">
                        <Icon className="w-6 h-6 text-fynsec-ink dark:text-white" />
                      </div>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${p.type === 'web' ? 'bg-blue-500/10 text-blue-500' : p.type === 'mobile' ? 'bg-purple-500/10 text-purple-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                        {p.type}
                      </span>
                    </div>
                    
                    <h3 className="font-satoshi font-bold text-xl text-fynsec-ink dark:text-white mb-1">{p.name}</h3>
                    <p className="text-[13px] text-fynsec-muted dark:text-neutral-400 font-medium mb-4">{p.os}</p>
                    
                    <div className="space-y-2 mb-8 mt-auto">
                      <div className="flex items-center gap-2 text-[12px] text-fynsec-muted dark:text-neutral-500">
                        <CheckCircle2 className="w-3.5 h-3.5 text-fynsec-neon" /> {p.req}
                      </div>
                      <div className="flex items-center gap-2 text-[12px] text-fynsec-muted dark:text-neutral-500">
                        <CheckCircle2 className="w-3.5 h-3.5 text-fynsec-neon" /> {p.size}
                      </div>
                    </div>

                    <a href={p.link} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-[13px] transition-all bg-neutral-100 dark:bg-white/[0.04] text-fynsec-ink dark:text-white hover:bg-fynsec-neon hover:text-fynsec-ink">
                      {p.status}
                    </a>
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
