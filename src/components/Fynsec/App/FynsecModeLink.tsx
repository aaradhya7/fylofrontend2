import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link2, Copy, Check, UploadCloud, Lock, Download, Settings, Trash2, Clock, ExternalLink, QrCode } from 'lucide-react'

export function FynsecModeLink() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [link, setLink] = useState<string | null>(null)
  const [copied, setCopied] = useState<string | null>(null)

  const [activeLinks, setActiveLinks] = useState([
    { id: '1', name: 'project-assets.zip', size: '256 MB', expires: 'Jul 17, 2026', downloads: 5, status: 'active' },
    { id: '2', name: 'design-final-v2.fig', size: '48 MB', expires: 'Jul 16, 2026', downloads: 12, status: 'active' },
    { id: '3', name: 'meeting-recording.mp4', size: '1.2 GB', expires: 'Jul 12, 2026', downloads: 3, status: 'expired' },
  ])

  const handleUpload = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setLink('https://fylo.app/s/v9x2p')
      setIsGenerating(false)
    }, 1500)
  }

  const copyLink = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto pr-2 pb-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h3 className="font-satoshi text-2xl font-bold text-fynsec-ink dark:text-white mb-2 flex items-center gap-2">
            Link Share
          </h3>
          <p className="text-[14px] text-fynsec-muted dark:text-neutral-400">
            Upload once, share the link. Files stay available even after you leave.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 mb-12">
        
        {/* Upload Area */}
        <div className="flex-1 flex flex-col">
          {!link && !isGenerating && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 border-2 border-dashed border-fynsec-line dark:border-white/[0.1] rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-fynsec-neon/50 hover:bg-fynsec-neon/5 transition-all p-10 min-h-[300px]"
              onClick={handleUpload}
            >
              <div className="w-16 h-16 rounded-full bg-white dark:bg-[#111113] shadow-sm flex items-center justify-center mb-6">
                <UploadCloud className="w-8 h-8 text-fynsec-neon" />
              </div>
              <h4 className="font-satoshi font-semibold text-lg text-fynsec-ink dark:text-white mb-2">
                Click or drag files here
              </h4>
              <p className="text-[13px] text-fynsec-muted dark:text-neutral-500 max-w-sm text-center">
                Select a file to generate a shareable download link.
              </p>
            </motion.div>
          )}

          {isGenerating && (
            <div className="flex-1 flex flex-col items-center justify-center border border-fynsec-line dark:border-white/[0.08] rounded-2xl bg-white dark:bg-[#111113] min-h-[300px]">
              <div className="w-12 h-12 border-4 border-fynsec-neon/20 border-t-fynsec-neon rounded-full animate-spin mb-4" />
              <p className="text-[14px] font-bold text-fynsec-ink dark:text-white mb-1">
                Uploading...
              </p>
              <p className="text-[12px] font-medium text-fynsec-muted dark:text-neutral-500 animate-pulse">
                Please wait while we encrypt your files.
              </p>
            </div>
          )}

          {link && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 border border-fynsec-line dark:border-white/[0.08] rounded-2xl bg-white dark:bg-[#111113] p-10 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-sm"
            >
              <div className="w-16 h-16 rounded-full bg-fynsec-neon/10 flex items-center justify-center mb-6">
                <Check className="w-8 h-8 text-fynsec-neon" />
              </div>
              <h4 className="font-satoshi font-bold text-xl text-fynsec-ink dark:text-white mb-2">
                Link Created!
              </h4>
              <p className="text-[14px] text-fynsec-muted dark:text-neutral-400 mb-8 max-w-sm mx-auto">
                Your file is uploaded and ready to share.
              </p>
              
              <div className="w-full max-w-md flex flex-col sm:flex-row items-center gap-2 mb-8">
                <div className="flex-1 w-full flex bg-neutral-50 dark:bg-[#161618] p-1.5 rounded-xl border border-fynsec-line dark:border-white/[0.08]">
                  <div className="flex-1 px-4 py-2.5 font-mono text-[14px] font-medium text-fynsec-ink dark:text-white truncate text-left">
                    {link}
                  </div>
                  <button 
                    onClick={() => copyLink(link, 'main')}
                    className="px-4 py-2 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-lg text-[13px] font-bold text-fynsec-ink dark:text-white hover:bg-neutral-50 dark:hover:bg-white/[0.02] flex items-center justify-center transition-colors shadow-sm w-12"
                  >
                    {copied === 'main' ? <Check className="w-4 h-4 text-fynsec-neon" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <a href={link} target="_blank" rel="noopener noreferrer" className="ml-1 px-4 py-2 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-lg text-fynsec-ink dark:text-white hover:bg-neutral-50 dark:hover:bg-white/[0.02] flex items-center justify-center transition-colors shadow-sm w-12">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="p-3 bg-white dark:bg-[#161618] rounded-xl border border-fynsec-line dark:border-white/[0.08] mb-4">
                <QrCode className="w-24 h-24 text-black dark:text-white" strokeWidth={1} />
              </div>
              <p className="text-[12px] font-medium text-fynsec-muted dark:text-neutral-500 mb-6">
                Or share this QR code
              </p>

              <button 
                onClick={() => setLink(null)}
                className="text-[13px] font-bold text-fynsec-ink dark:text-white bg-neutral-100 dark:bg-white/[0.05] px-6 py-2.5 rounded-lg hover:bg-neutral-200 dark:hover:bg-white/[0.1] transition-colors"
              >
                Upload Another File
              </button>
            </motion.div>
          )}

          {!link && !isGenerating && (
            <div className="mt-6 flex justify-center">
              <button 
                onClick={handleUpload}
                className="px-8 py-3 bg-fynsec-ink dark:bg-white text-white dark:text-fynsec-ink text-[14px] font-bold rounded-xl shadow-lg hover:opacity-90 flex items-center gap-2"
              >
                <Link2 className="w-4 h-4" /> Generate Share Link
              </button>
            </div>
          )}
        </div>

        {/* Configuration Panel */}
        <div className="w-full lg:w-80 flex flex-col gap-4">
          <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 shadow-sm">
            
            <div className="space-y-6">
              <div>
                <label className="block text-[12px] font-bold uppercase tracking-wider text-fynsec-muted dark:text-neutral-500 mb-2">
                  Link Expiry
                </label>
                <select className="w-full bg-neutral-50 dark:bg-[#161618] border border-fynsec-line dark:border-white/[0.08] rounded-lg px-4 py-2.5 text-[14px] font-medium text-fynsec-ink dark:text-white outline-none focus:border-fynsec-neon">
                  <option>2 Days (Free)</option>
                  <option disabled>7 Days (Premium)</option>
                  <option disabled>30 Days (Premium)</option>
                  <option disabled>90 Days (Premium)</option>
                  <option disabled>Never (Premium)</option>
                </select>
              </div>
              
              <div className="pt-4 border-t border-fynsec-line dark:border-white/[0.08]">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[13px] font-bold text-fynsec-ink dark:text-white flex items-center gap-2">
                    Password Protection
                  </label>
                  <span className="text-[10px] uppercase font-bold text-fynsec-ink dark:text-white bg-neutral-200 dark:bg-white/[0.1] px-2 py-0.5 rounded flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Premium
                  </span>
                </div>
                <div className="w-full h-10 bg-neutral-100 dark:bg-white/[0.03] rounded-lg border border-fynsec-line dark:border-white/[0.05] flex items-center px-4 text-[13px] font-medium text-fynsec-muted dark:text-neutral-500 cursor-not-allowed">
                  Locked
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-[13px] font-bold text-fynsec-ink dark:text-white flex items-center gap-2">
                    Download Limit
                  </label>
                  <span className="text-[10px] uppercase font-bold text-fynsec-ink dark:text-white bg-neutral-200 dark:bg-white/[0.1] px-2 py-0.5 rounded flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Premium
                  </span>
                </div>
                <div className="w-full h-10 bg-neutral-100 dark:bg-white/[0.03] rounded-lg border border-fynsec-line dark:border-white/[0.05] flex items-center px-4 text-[13px] font-medium text-fynsec-muted dark:text-neutral-500 cursor-not-allowed">
                  Locked
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[12px] font-bold uppercase tracking-wider text-fynsec-muted dark:text-neutral-500">Active Links</span>
              <span className="text-[13px] font-bold text-fynsec-ink dark:text-white">{activeLinks.filter(l => l.status === 'active').length}/10</span>
            </div>
            <div className="w-full h-1.5 bg-neutral-100 dark:bg-white/[0.05] rounded-full overflow-hidden">
              <div 
                className="h-full bg-fynsec-neon rounded-full" 
                style={{ width: `${(activeLinks.filter(l => l.status === 'active').length / 10) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Your Links Section */}
      <div className="border-t border-fynsec-line dark:border-white/[0.08] pt-10">
        <h3 className="font-satoshi text-xl font-bold text-fynsec-ink dark:text-white mb-6">Your Links</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeLinks.map(linkItem => (
            <div key={linkItem.id} className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-xl p-5 flex items-center gap-4 hover:border-fynsec-neon/30 transition-colors shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-neutral-50 dark:bg-white/[0.03] flex items-center justify-center flex-shrink-0">
                <Link2 className="w-5 h-5 text-fynsec-ink dark:text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[14px] font-bold text-fynsec-ink dark:text-white truncate mb-1">
                  {linkItem.name}
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[12px] font-medium text-fynsec-muted dark:text-neutral-500">
                  <span>{linkItem.size}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {linkItem.expires}</span>
                  <span className="flex items-center gap-1"><Download className="w-3.5 h-3.5" /> {linkItem.downloads}</span>
                </div>
              </div>
              <div className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded ${linkItem.status === 'active' ? 'bg-fynsec-neon/10 text-fynsec-neon' : 'bg-red-500/10 text-red-500'}`}>
                {linkItem.status}
              </div>
              <div className="flex gap-2 ml-2">
                <button 
                  onClick={() => copyLink(`https://fylo.app/s/${linkItem.id}`, linkItem.id)}
                  className="w-8 h-8 rounded-lg border border-fynsec-line dark:border-white/[0.1] flex items-center justify-center text-fynsec-ink dark:text-white hover:bg-neutral-50 dark:hover:bg-white/[0.05]"
                >
                  {copied === linkItem.id ? <Check className="w-3.5 h-3.5 text-fynsec-neon" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                {linkItem.status === 'active' && (
                  <button 
                    onClick={() => setActiveLinks(prev => prev.map(l => l.id === linkItem.id ? { ...l, status: 'revoked' } : l))}
                    className="w-8 h-8 rounded-lg border border-red-200 dark:border-red-500/20 text-red-500 flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-500/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
