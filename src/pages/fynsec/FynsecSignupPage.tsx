import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { Shield, Mail, Lock, ArrowRight, AtSign, User, Loader2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const ease = [0.22, 1, 0.36, 1] as const

export function FynsecSignupPage() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.1, once: true })
  const navigate = useNavigate()
  const { signup, loginWithGoogle, error, clearError, loading } = useAuth()

  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !username || !email || !password) return
    try {
      setSubmitting(true)
      await signup(name, username, email, password)
      navigate('/')
    } catch {
      // error is set in context
    } finally {
      setSubmitting(false)
    }
  }

  const handleGoogle = async () => {
    try {
      setSubmitting(true)
      await loginWithGoogle()
      navigate('/')
    } catch {
      // error is set in context
    } finally {
      setSubmitting(false)
    }
  }

  const isLoading = submitting || loading

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-8 px-4">
      <motion.div 
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease }}
        className="w-full max-w-[420px]"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] shadow-sm mb-6 hover:border-fynsec-neon/40 transition-colors">
            <Shield className="w-6 h-6 text-fynsec-neon" />
          </Link>
          <h1 className="font-satoshi text-3xl font-bold text-fynsec-ink dark:text-white mb-2 tracking-tight">Create an account</h1>
          <p className="text-[14px] text-fynsec-muted dark:text-neutral-400">Join Fylo to unlock Username & Link Share.</p>
        </div>

        <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm">
          {/* Error message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl text-red-600 dark:text-red-400 text-[13px] text-center">
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-[12px] font-bold text-fynsec-ink dark:text-white mb-1.5 uppercase tracking-wide">Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-fynsec-muted dark:text-neutral-500" />
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    value={name}
                    onChange={(e) => { setName(e.target.value); clearError(); }}
                    disabled={isLoading}
                    className="w-full bg-neutral-50 dark:bg-white/[0.02] border border-fynsec-line dark:border-white/[0.06] text-fynsec-ink dark:text-white text-[14px] rounded-xl pl-10 pr-4 py-3 outline-none focus:border-fynsec-neon transition-all disabled:opacity-50" 
                  />
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-[12px] font-bold text-fynsec-ink dark:text-white mb-1.5 uppercase tracking-wide">Username</label>
                <div className="relative">
                  <AtSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-fynsec-muted dark:text-neutral-500" />
                  <input 
                    type="text" 
                    placeholder="johndoe" 
                    value={username}
                    onChange={(e) => { setUsername(e.target.value); clearError(); }}
                    disabled={isLoading}
                    className="w-full bg-neutral-50 dark:bg-white/[0.02] border border-fynsec-line dark:border-white/[0.06] text-fynsec-ink dark:text-white text-[14px] rounded-xl pl-10 pr-4 py-3 outline-none focus:border-fynsec-neon transition-all disabled:opacity-50" 
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-bold text-fynsec-ink dark:text-white mb-1.5 uppercase tracking-wide">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-fynsec-muted dark:text-neutral-500" />
                <input 
                  type="email" 
                  placeholder="name@example.com" 
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); clearError(); }}
                  disabled={isLoading}
                  className="w-full bg-neutral-50 dark:bg-white/[0.02] border border-fynsec-line dark:border-white/[0.06] text-fynsec-ink dark:text-white text-[14px] rounded-xl pl-10 pr-4 py-3 outline-none focus:border-fynsec-neon transition-all disabled:opacity-50" 
                />
              </div>
            </div>
            
            <div>
              <label className="block text-[12px] font-bold text-fynsec-ink dark:text-white mb-1.5 uppercase tracking-wide">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-fynsec-muted dark:text-neutral-500" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); clearError(); }}
                  disabled={isLoading}
                  className="w-full bg-neutral-50 dark:bg-white/[0.02] border border-fynsec-line dark:border-white/[0.06] text-fynsec-ink dark:text-white text-[14px] rounded-xl pl-10 pr-4 py-3 outline-none focus:border-fynsec-neon transition-all disabled:opacity-50"
                />
              </div>
              {password.length > 0 && (
                <div className="flex gap-1 mt-2">
                  <div className={`h-1 flex-1 rounded-full ${password.length > 2 ? 'bg-amber-400' : 'bg-red-400'}`} />
                  <div className={`h-1 flex-1 rounded-full ${password.length > 5 ? 'bg-amber-400' : 'bg-neutral-200 dark:bg-white/10'}`} />
                  <div className={`h-1 flex-1 rounded-full ${password.length > 8 ? 'bg-emerald-400' : 'bg-neutral-200 dark:bg-white/10'}`} />
                </div>
              )}
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-fynsec-ink dark:bg-white text-white dark:text-fynsec-ink font-bold text-[14px] py-3 rounded-xl hover:opacity-90 transition-opacity mt-6 flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>Create Account <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
            <p className="text-[11px] text-fynsec-muted dark:text-neutral-500 text-center mt-3">
              By creating an account, you agree to our <a href="#" className="underline">Terms</a> and <a href="#" className="underline">Privacy Policy</a>.
            </p>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="h-px bg-fynsec-line dark:bg-white/[0.06] flex-1" />
            <span className="text-[11px] font-bold text-fynsec-muted dark:text-neutral-500 uppercase tracking-widest">OR</span>
            <div className="h-px bg-fynsec-line dark:bg-white/[0.06] flex-1" />
          </div>

          <div className="space-y-3">
            <button 
              onClick={handleGoogle}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-neutral-50 dark:bg-white/[0.03] border border-fynsec-line dark:border-white/[0.06] text-fynsec-ink dark:text-white font-medium text-[13px] py-3 rounded-xl hover:bg-neutral-100 dark:hover:bg-white/[0.06] transition-colors disabled:opacity-50"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
              Continue with Google
            </button>
          </div>
        </div>

        <p className="text-center text-[13px] text-fynsec-muted dark:text-neutral-500 mt-8">
          Already have an account? <Link to="/login" className="text-fynsec-neon hover:underline font-bold">Log in</Link>
        </p>
      </motion.div>
    </div>
  )
}
