import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { Shield, ArrowRight, Mail, MapPin } from 'lucide-react'
import { FaGithub, FaXTwitter } from 'react-icons/fa6'

const ease = [0.22, 1, 0.36, 1] as const

const footerLinks = [
  {
    title: 'Product',
    links: [
      { name: 'Direct Share', href: '/?mode=direct#fynsec-app' },
      { name: 'Nearby Share', href: '/?mode=nearby#fynsec-app' },
      { name: 'Username Share', href: '/?mode=username#fynsec-app' },
      { name: 'Link Share', href: '/?mode=link#fynsec-app' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About', href: '/about' },
      { name: 'Security', href: '/security' },
      { name: 'Download', href: '/download' },
      { name: 'Contact', href: '/#contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Login', href: '/login' },
      { name: 'Sign Up', href: '/signup' },
      { name: 'Support', href: '/about' },
      { name: 'Status', href: '#' },
    ],
  },
]

export function FynsecFooter() {
  const footerRef = useRef<HTMLElement>(null)
  const inView = useInView(footerRef, { amount: 0.1, once: true })

  return (
    <footer ref={footerRef} id="contact" className="fynsec-section pb-8">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 lg:px-16">
        {/* CTA Banner */}
        <motion.div
          className="
            relative overflow-hidden
            bg-fynsec-panel dark:bg-[#111113]
            rounded-4xl lg:rounded-5xl
            px-8 py-16 md:px-14 md:py-20 lg:px-20 lg:py-24
            text-center mb-16
          "
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1, ease }}
        >
          {/* Gradient glow */}
          <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-fynsec-neon blur-[120px]" />
          </div>

          <div className="relative z-10 max-w-xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.2, ease }}
            >
              <span className="
                inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full
                text-[12px] font-semibold tracking-wide uppercase
                bg-white/[0.06] border border-white/[0.1] text-neutral-400
              ">
                <span className="w-2 h-2 rounded-full bg-fynsec-neon animate-pulse" />
                Get Started Today
              </span>
            </motion.div>

            <motion.h2
              className="font-satoshi text-display text-white mb-5"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.9, delay: 0.3, ease }}
            >
              Ready to<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fynsec-neon to-emerald-400">
                Share?
              </span>
            </motion.h2>

            <motion.p
              className="text-[14px] leading-relaxed text-neutral-400 mb-8 max-w-md mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.4, ease }}
            >
              Start sharing files right now — no sign up, no installation, no limits.
              Direct Share and Nearby Share are free forever.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.5, ease }}
            >
              <Link
                to="/signup"
                className="fynsec-btn-magnetic fynsec-btn-primary group"
              >
                Start Sharing Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                to="/features"
                className="
                  fynsec-btn-magnetic
                  bg-transparent text-white border border-white/20
                  hover:bg-white/10 hover:border-white/30
                "
              >
                Learn More
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-8 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-fynsec-panel dark:bg-white flex items-center justify-center">
                <Shield className="w-4 h-4 text-fynsec-neon dark:text-fynsec-panel" strokeWidth={2.5} />
              </div>
              <span className="font-satoshi font-bold text-[17px] tracking-tight uppercase text-fynsec-ink dark:text-white">FYLO</span>
            </div>
            <p className="text-[13px] leading-relaxed text-fynsec-muted dark:text-neutral-500 max-w-xs mb-6">
              Next-generation file sharing platform. Share files anywhere, instantly, across any device. Four modes, one unified engine.
            </p>
            <div className="flex flex-col gap-3">
              <a href="mailto:hello@fylo.app" className="flex items-center gap-2.5 text-[13px] text-fynsec-muted dark:text-neutral-500 hover:text-fynsec-ink dark:hover:text-white transition-colors">
                <Mail className="w-4 h-4" /> hello@fylo.app
              </a>
              <div className="flex items-center gap-2.5 text-[13px] text-fynsec-muted dark:text-neutral-500">
                <MapPin className="w-4 h-4" /> San Francisco, CA
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <a href="#" onClick={(e) => e.preventDefault()} className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-white/[0.06] flex items-center justify-center text-fynsec-muted dark:text-neutral-500 hover:text-fynsec-ink dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-white/[0.1] transition-all">
                <FaGithub className="w-4 h-4" />
              </a>
              <a href="#" onClick={(e) => e.preventDefault()} className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-white/[0.06] flex items-center justify-center text-fynsec-muted dark:text-neutral-500 hover:text-fynsec-ink dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-white/[0.1] transition-all">
                <FaXTwitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-satoshi font-semibold text-[13px] tracking-wide uppercase text-fynsec-ink dark:text-white mb-4">
                {group.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-[13px] text-fynsec-muted dark:text-neutral-500 hover:text-fynsec-ink dark:hover:text-white transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-fynsec-line dark:border-white/[0.06]">
          <p className="text-[13px] text-fynsec-muted dark:text-neutral-500 font-medium">
            &copy; {new Date().getFullYear()} Fylo Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[12px] text-fynsec-muted dark:text-neutral-500 hover:text-fynsec-ink dark:hover:text-white transition-colors" onClick={(e) => e.preventDefault()}>
              Privacy Policy
            </a>
            <a href="#" className="text-[12px] text-fynsec-muted dark:text-neutral-500 hover:text-fynsec-ink dark:hover:text-white transition-colors" onClick={(e) => e.preventDefault()}>
              Terms of Service
            </a>
            <a href="#" className="text-[12px] text-fynsec-muted dark:text-neutral-500 hover:text-fynsec-ink dark:hover:text-white transition-colors" onClick={(e) => e.preventDefault()}>
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
