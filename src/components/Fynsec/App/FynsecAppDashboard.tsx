import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Zap, Wifi, AtSign, Link2, Lock, ArrowRight } from 'lucide-react'
import { Link, useSearchParams, useLocation } from 'react-router-dom'
import { useAuth } from '../../../context/AuthContext'
import { FynsecModeDirect } from './FynsecModeDirect'
import { FynsecModeNearby } from './FynsecModeNearby'
import { FynsecModeUsername } from './FynsecModeUsername'
import { FynsecModeLink } from './FynsecModeLink'

// Tabs that require authentication
const AUTH_REQUIRED_TABS = ['username', 'link']
const VALID_TABS = ['direct', 'nearby', 'username', 'link'] as const

function LoginRequiredPrompt({ mode }: { mode: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center px-4">
      <div className="w-20 h-20 rounded-full bg-fynsec-neon/10 flex items-center justify-center mb-6">
        <Lock className="w-9 h-9 text-fynsec-neon" />
      </div>
      <h3 className="font-satoshi text-2xl font-bold text-fynsec-ink dark:text-white mb-3">
        Login Required
      </h3>
      <p className="text-[15px] text-fynsec-muted dark:text-neutral-400 max-w-md mb-8 leading-relaxed">
        {mode} requires an account. Sign up for free or login to start using this feature.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link 
          to="/signup" 
          className="px-6 py-3 bg-fynsec-neon text-[#0a0a0b] text-[14px] font-bold rounded-xl shadow-lg hover:opacity-90 flex items-center gap-2 transition-opacity"
        >
          Sign Up Free <ArrowRight className="w-4 h-4" />
        </Link>
        <Link 
          to="/login" 
          className="px-6 py-3 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.1] text-fynsec-ink dark:text-white text-[14px] font-bold rounded-xl hover:bg-neutral-50 dark:hover:bg-white/[0.03] flex items-center gap-2 transition-colors"
        >
          Login
        </Link>
      </div>
    </div>
  )
}

export function FynsecAppDashboard() {
  const { isAuthenticated } = useAuth()
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const modeParam = searchParams.get('mode')
  
  // Initialize from URL param if valid, otherwise default to 'direct'
  const initialTab = modeParam && VALID_TABS.includes(modeParam as any) ? modeParam as typeof VALID_TABS[number] : 'direct'
  const [activeTab, setActiveTab] = useState<'direct' | 'nearby' | 'username' | 'link'>(initialTab)

  // Update tab when URL param changes
  useEffect(() => {
    if (modeParam && VALID_TABS.includes(modeParam as any)) {
      setActiveTab(modeParam as typeof VALID_TABS[number])
    }
  }, [modeParam])

  // Auto-scroll to dashboard when mode param is present
  useEffect(() => {
    if (modeParam && location.hash === '#fynsec-app') {
      const el = document.getElementById('fynsec-app')
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
      }
    }
  }, [modeParam, location.hash])

  const tabs = [
    { id: 'direct', label: 'Direct Share', icon: Zap },
    { id: 'nearby', label: 'Nearby Share', icon: Wifi },
    { id: 'username', label: 'Username Share', icon: AtSign, requiresAuth: true },
    { id: 'link', label: 'Link Share', icon: Link2, requiresAuth: true },
  ]

  // Check if current tab requires auth and user is not logged in
  const needsAuth = AUTH_REQUIRED_TABS.includes(activeTab) && !isAuthenticated

  return (
    <section id="fynsec-app" className="fynsec-section pb-24 pt-10">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 lg:px-16">
        
        <div className="text-center mb-16">
          <h2 className="font-satoshi text-4xl md:text-5xl font-bold text-fynsec-ink dark:text-white mb-4 tracking-tight">
            Unified Transfer Engine
          </h2>
          <p className="text-[15px] text-fynsec-muted dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Experience our 4 ultra-fast file sharing modes, all powered by the same underlying architecture. No matter how you share, it's secure, fast, and reliable.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Navigation */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-fynsec-panel dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.06] rounded-2xl p-3 flex flex-row lg:flex-col gap-2 overflow-x-auto hide-scrollbar">
              {tabs.map((tab) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`
                      relative flex items-center gap-3 px-4 py-3 rounded-xl
                      text-sm font-semibold transition-colors whitespace-nowrap
                      ${isActive 
                        ? 'text-fynsec-neon bg-fynsec-neon/10' 
                        : 'text-fynsec-muted dark:text-neutral-400 hover:text-fynsec-ink dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/[0.03]'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                    {tab.requiresAuth && !isAuthenticated && (
                      <Lock className="w-3 h-3 text-fynsec-muted dark:text-neutral-500 ml-auto" />
                    )}
                    {isActive && (
                      <motion.div 
                        layoutId="activeTab"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-fynsec-neon rounded-r-full hidden lg:block"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Main App Content Area */}
          <div className="flex-1 bg-white dark:bg-[#161618] border border-fynsec-line dark:border-white/[0.08] rounded-3xl p-6 md:p-10 relative overflow-hidden min-h-[500px]">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-fynsec-neon/5 blur-[120px] rounded-full pointer-events-none z-0 translate-x-1/3 -translate-y-1/3" />
            
            <div className="relative z-10 h-full">
              {activeTab === 'direct' && <FynsecModeDirect />}
              {activeTab === 'nearby' && <FynsecModeNearby />}
              {activeTab === 'username' && (
                needsAuth ? <LoginRequiredPrompt mode="Username Share" /> : <FynsecModeUsername />
              )}
              {activeTab === 'link' && (
                needsAuth ? <LoginRequiredPrompt mode="Link Share" /> : <FynsecModeLink />
              )}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
