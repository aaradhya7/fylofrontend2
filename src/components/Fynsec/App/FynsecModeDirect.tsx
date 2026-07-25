import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Download, AlertTriangle, UploadCloud, QrCode } from 'lucide-react'

export function FynsecModeDirect() {
  const [tab, setTab] = useState<'send' | 'receive'>('send')
  const [isGenerating, setIsGenerating] = useState(false)
  const [code, setCode] = useState<string | null>(null)
  const [receiveCode, setReceiveCode] = useState('')

  const handleUpload = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setCode('8X2V9P')
      setIsGenerating(false)
    }, 1500)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="mb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <h3 className="font-satoshi text-2xl font-bold text-fynsec-ink dark:text-white mb-2">
            Direct Share
          </h3>
          <p className="text-[14px] text-fynsec-muted dark:text-neutral-400">
            Guest mode — no login required. Share files instantly with a code or QR.
          </p>
        </div>

        {!code && !isGenerating && (
          <div className="flex bg-neutral-100 dark:bg-white/[0.03] p-1 rounded-lg border border-fynsec-line dark:border-white/[0.05]">
            <button 
              onClick={() => setTab('send')}
              className={`px-4 py-1.5 rounded-md text-[13px] font-semibold transition-colors flex items-center gap-2 ${tab === 'send' ? 'bg-white dark:bg-[#161618] text-fynsec-ink dark:text-white shadow-sm' : 'text-fynsec-muted dark:text-neutral-500'}`}
            >
              <Send className="w-3.5 h-3.5" /> Send Files
            </button>
            <button 
              onClick={() => setTab('receive')}
              className={`px-4 py-1.5 rounded-md text-[13px] font-semibold transition-colors flex items-center gap-2 ${tab === 'receive' ? 'bg-white dark:bg-[#161618] text-fynsec-ink dark:text-white shadow-sm' : 'text-fynsec-muted dark:text-neutral-500'}`}
            >
              <Download className="w-3.5 h-3.5" /> Receive Files
            </button>
          </div>
        )}
      </div>

      {/* Send Tab */}
      {tab === 'send' && !code && !isGenerating && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col"
        >
          <div 
            className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-fynsec-line dark:border-white/[0.1] rounded-2xl bg-neutral-50 dark:bg-white/[0.02] p-10 cursor-pointer hover:border-fynsec-neon/50 hover:bg-fynsec-neon/5 transition-all group mb-6 min-h-[250px]"
          >
            <div className="w-16 h-16 rounded-full bg-white dark:bg-[#111113] shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <UploadCloud className="w-8 h-8 text-fynsec-neon" />
            </div>
            <h4 className="font-satoshi font-semibold text-lg text-fynsec-ink dark:text-white mb-2">
              Select files to share
            </h4>
            <p className="text-[13px] text-fynsec-muted dark:text-neutral-500">
              Click to browse or drag and drop your files here
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <button onClick={handleUpload} className="px-6 py-3 bg-fynsec-ink dark:bg-white text-white dark:text-fynsec-ink text-[14px] font-bold rounded-xl hover:opacity-90 flex items-center gap-2 shadow-lg">
              <Send className="w-4 h-4" /> Generate Share Code
            </button>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-start gap-3 mt-auto">
            <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-[14px] font-bold text-fynsec-ink dark:text-white mb-1">Live transfer mode</div>
              <div className="text-[13px] text-fynsec-muted dark:text-neutral-400">
                You must stay online during the transfer. If you leave, the transfer becomes unavailable.
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Receive Tab */}
      {tab === 'receive' && !code && !isGenerating && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col items-center justify-center bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-10 text-center"
        >
          <h3 className="font-satoshi text-xl font-bold text-fynsec-ink dark:text-white mb-2">Enter Share Code</h3>
          <p className="text-[14px] text-fynsec-muted dark:text-neutral-400 mb-8">
            Enter the 6-character code from the sender
          </p>
          
          <div className="flex gap-2 mb-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <input 
                key={i}
                type="text"
                maxLength={1}
                className="w-12 h-14 md:w-16 md:h-16 text-center font-mono text-2xl font-bold bg-neutral-50 dark:bg-[#161618] border border-fynsec-line dark:border-white/[0.1] rounded-xl focus:border-fynsec-neon focus:outline-none text-fynsec-ink dark:text-white uppercase"
                value={receiveCode[i] || ''}
                onChange={(e) => {
                  const val = e.target.value.toUpperCase()
                  const arr = receiveCode.split('')
                  arr[i] = val
                  setReceiveCode(arr.join(''))
                }}
              />
            ))}
          </div>

          <button 
            disabled={receiveCode.length < 6}
            className={`px-8 py-3 bg-fynsec-neon text-[#0a0a0b] text-[15px] font-bold rounded-xl flex items-center gap-2 shadow-lg transition-opacity ${receiveCode.length < 6 ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90'}`}
          >
            <Download className="w-5 h-5" /> Connect & Receive
          </button>
        </motion.div>
      )}

      {isGenerating && (
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-fynsec-neon/20 border-t-fynsec-neon rounded-full animate-spin mb-4" />
          <p className="text-[14px] text-fynsec-muted dark:text-neutral-400 animate-pulse">
            Establishing secure connection...
          </p>
        </div>
      )}

      {code && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 flex flex-col md:flex-row items-center justify-center gap-8"
        >
          {/* Code Card */}
          <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-8 shadow-sm flex-1 w-full text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-fynsec-neon" />
            <p className="text-[13px] font-bold uppercase tracking-wider text-fynsec-muted dark:text-neutral-500 mb-4">
              Share Code
            </p>
            <div className="font-mono text-5xl md:text-6xl font-bold tracking-widest text-fynsec-ink dark:text-white mb-6">
              {code}
            </div>
            <p className="text-[13px] text-fynsec-muted dark:text-neutral-500 flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-fynsec-neon animate-pulse" />
              Waiting for receiver to connect...
            </p>
          </div>

          <div className="hidden md:flex items-center justify-center">
            <div className="w-[1px] h-32 bg-fynsec-line dark:bg-white/[0.08]" />
            <div className="absolute bg-white dark:bg-[#161618] px-3 text-[12px] font-bold text-fynsec-muted dark:text-neutral-500">OR</div>
          </div>

          {/* QR Card */}
          <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-8 shadow-sm flex-1 w-full flex flex-col items-center justify-center">
            <div className="p-4 bg-white rounded-xl mb-4">
              <QrCode className="w-32 h-32 text-black" strokeWidth={1} />
            </div>
            <p className="text-[13px] font-medium text-fynsec-muted dark:text-neutral-500">
              Or scan this QR code
            </p>
          </div>
        </motion.div>
      )}
    </div>
  )
}
