import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Send, Inbox, Check, X, UploadCloud, Clock } from 'lucide-react'

const mockUsers = [
  { id: '1', username: 'aman', name: 'Aman Kumar', online: true },
  { id: '2', username: 'raj', name: 'Raj Patel', online: true },
  { id: '3', username: 'nisidh', name: 'Nisidh Kr', online: false },
]

export function FynsecModeUsername() {
  const [tab, setTab] = useState<'send' | 'inbox'>('send')
  const [search, setSearch] = useState('')
  const [selectedUser, setSelectedUser] = useState<any>(null)
  
  const [inbox] = useState([
    { id: 'req1', from: mockUsers[1], file: 'presentation.pptx', size: '24 MB', status: 'pending', time: '2 min ago', message: 'Here are the slides for tomorrow' },
    { id: 'req2', from: mockUsers[2], file: 'project-assets.zip', size: '890 MB', status: 'accepted', time: '15 min ago', message: '' },
  ])

  const filteredUsers = useMemo(() => {
    if (!search) return []
    const q = search.toLowerCase().replace('@', '')
    return mockUsers.filter(u => u.username.includes(q) || u.name.toLowerCase().includes(q))
  }, [search])

  return (
    <div className="flex flex-col h-full relative">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
        <div>
          <h3 className="font-satoshi text-2xl font-bold text-fynsec-ink dark:text-white mb-2">
            Username Share
          </h3>
          <p className="text-[14px] text-fynsec-muted dark:text-neutral-400">
            Send files to @anyone — Telegram-style sharing with accept/reject flow.
          </p>
        </div>

        <div className="flex bg-neutral-100 dark:bg-white/[0.03] p-1 rounded-lg border border-fynsec-line dark:border-white/[0.05]">
          <button 
            onClick={() => setTab('send')}
            className={`px-4 py-1.5 rounded-md text-[13px] font-semibold transition-colors flex items-center gap-2 ${tab === 'send' ? 'bg-white dark:bg-[#161618] text-fynsec-ink dark:text-white shadow-sm' : 'text-fynsec-muted dark:text-neutral-500'}`}
          >
            <Send className="w-3.5 h-3.5" /> Send
          </button>
          <button 
            onClick={() => setTab('inbox')}
            className={`px-4 py-1.5 rounded-md text-[13px] font-semibold transition-colors flex items-center gap-2 ${tab === 'inbox' ? 'bg-white dark:bg-[#161618] text-fynsec-ink dark:text-white shadow-sm' : 'text-fynsec-muted dark:text-neutral-500'}`}
          >
            <Inbox className="w-3.5 h-3.5" /> Inbox
            <span className="bg-fynsec-neon text-[#0a0a0b] px-1.5 py-0.5 rounded-full text-[10px] font-bold">1</span>
          </button>
        </div>
      </div>

      <div className="flex-1 relative">
        {tab === 'send' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col h-full max-w-2xl mx-auto w-full pt-2"
          >
            <div className="relative mb-6">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-fynsec-muted dark:text-neutral-500" />
              </div>
              <input
                type="text"
                placeholder="Search username... @aman, @raj"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.1] rounded-2xl text-[15px] text-fynsec-ink dark:text-white focus:outline-none focus:border-fynsec-neon transition-colors shadow-sm"
              />

              <AnimatePresence>
                {search && (
                  <motion.div 
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    className="absolute top-[110%] left-0 right-0 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.1] rounded-xl shadow-xl overflow-hidden z-20"
                  >
                    {filteredUsers.length > 0 ? (
                      filteredUsers.map(user => (
                        <div 
                          key={user.id}
                          onClick={() => { setSelectedUser(user); setSearch('') }}
                          className="flex items-center gap-3 p-4 hover:bg-neutral-50 dark:hover:bg-white/[0.02] cursor-pointer border-b border-fynsec-line dark:border-white/[0.05] last:border-0 transition-colors"
                        >
                          <div className="w-10 h-10 rounded-full bg-neutral-200 dark:bg-white/[0.1] flex items-center justify-center text-fynsec-ink dark:text-white font-bold">
                            {user.name.charAt(0)}
                          </div>
                          <div className="flex-1">
                            <div className="text-[14px] font-bold text-fynsec-ink dark:text-white">{user.name}</div>
                            <div className="text-[12px] text-fynsec-muted dark:text-neutral-500">@{user.username}</div>
                          </div>
                          <div className="text-[11px] font-semibold uppercase flex items-center gap-1.5">
                            <div className={`w-2 h-2 rounded-full ${user.online ? 'bg-fynsec-neon shadow-[0_0_8px_#ccff00]' : 'bg-neutral-300 dark:bg-neutral-600'}`} />
                            <span className={user.online ? 'text-fynsec-ink dark:text-white' : 'text-fynsec-muted dark:text-neutral-500'}>
                              {user.online ? 'Online' : 'Offline'}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 text-center text-[13px] font-medium text-fynsec-muted dark:text-neutral-500">
                        No users found matching "{search}"
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {selectedUser && (
              <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col h-full">
                
                {/* Selected User Box */}
                <div className="flex items-center justify-between p-4 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl mb-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-fynsec-neon/20 flex items-center justify-center text-fynsec-neon font-bold text-lg">
                      {selectedUser.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-[15px] font-bold text-fynsec-ink dark:text-white">{selectedUser.name}</div>
                      <div className="text-[13px] text-fynsec-muted dark:text-neutral-500">@{selectedUser.username}</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedUser(null)}
                    className="text-[12px] font-bold text-fynsec-ink dark:text-white bg-neutral-100 dark:bg-white/[0.05] px-3 py-1.5 rounded-lg hover:bg-neutral-200 dark:hover:bg-white/[0.1] transition-colors"
                  >
                    Change
                  </button>
                </div>

                {/* Dropzone */}
                <div className="flex-1 border-2 border-dashed border-fynsec-line dark:border-white/[0.1] rounded-2xl bg-neutral-50 dark:bg-white/[0.02] p-8 flex flex-col items-center justify-center cursor-pointer hover:border-fynsec-neon/50 hover:bg-fynsec-neon/5 transition-all mb-6 min-h-[200px]">
                  <div className="w-16 h-16 rounded-full bg-white dark:bg-[#111113] shadow-sm flex items-center justify-center mb-6">
                    <UploadCloud className="w-8 h-8 text-fynsec-neon" />
                  </div>
                  <h4 className="font-satoshi font-semibold text-lg text-fynsec-ink dark:text-white mb-2">
                    Select files to share
                  </h4>
                  <p className="text-[13px] text-fynsec-muted dark:text-neutral-500 text-center">
                    Click or drag files here
                  </p>
                </div>

                {/* Message Input */}
                <div className="mb-8">
                  <label className="block text-[13px] font-bold text-fynsec-ink dark:text-white mb-2">Message (optional)</label>
                  <input
                    type="text"
                    placeholder="Add a message..."
                    className="w-full px-4 py-3 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.1] rounded-xl text-[14px] text-fynsec-ink dark:text-white focus:outline-none focus:border-fynsec-neon transition-colors"
                  />
                </div>

                <div className="flex justify-center mt-auto">
                  <button className="px-8 py-3 bg-fynsec-neon text-[#0a0a0b] text-[15px] font-bold rounded-xl shadow-lg hover:opacity-90 flex items-center gap-2 transition-opacity">
                    <Send className="w-4 h-4" /> Send to @{selectedUser.username}
                  </button>
                </div>

              </motion.div>
            )}
          </motion.div>
        )}

        {tab === 'inbox' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4"
          >
            {inbox.map(req => (
              <div key={req.id} className="p-5 bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl flex flex-col md:flex-row md:items-start gap-5 shadow-sm transition-all hover:border-fynsec-neon/30">
                <div className="w-12 h-12 flex-shrink-0 rounded-full bg-neutral-100 dark:bg-white/[0.05] flex items-center justify-center text-fynsec-ink dark:text-white font-bold text-lg mt-1">
                  {req.from.name.charAt(0)}
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-bold text-[15px] text-fynsec-ink dark:text-white">{req.from.name}</span>
                    <span className="text-[13px] font-medium text-fynsec-muted dark:text-neutral-500">@{req.from.username}</span>
                    <span className="text-[12px] font-medium text-fynsec-muted dark:text-neutral-500 flex items-center gap-1.5 md:ml-auto">
                      <Clock className="w-3.5 h-3.5" /> {req.time}
                    </span>
                  </div>
                  
                  <div className="text-[13px] text-fynsec-muted dark:text-neutral-400 mb-3">
                    {req.file} ({req.size})
                  </div>
                  
                  {req.message && (
                    <div className="bg-neutral-50 dark:bg-[#161618] border border-fynsec-line dark:border-white/[0.05] p-3 rounded-xl text-[13px] text-fynsec-ink dark:text-neutral-300 italic mb-4">
                      "{req.message}"
                    </div>
                  )}
                  
                  {req.status === 'pending' ? (
                    <div className="flex items-center gap-3 mt-2">
                      <button className="px-5 py-2 bg-fynsec-ink dark:bg-white text-white dark:text-fynsec-ink text-[13px] font-bold rounded-lg hover:opacity-90 flex items-center justify-center gap-2 shadow-sm">
                        <Check className="w-4 h-4" /> Accept
                      </button>
                      <button className="px-5 py-2 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 text-[13px] font-bold rounded-lg hover:bg-red-100 dark:hover:bg-red-500/20 flex items-center justify-center gap-2 border border-red-100 dark:border-red-500/20 transition-colors">
                        <X className="w-4 h-4" /> Decline
                      </button>
                    </div>
                  ) : (
                    <div className="mt-2 px-3 py-1.5 bg-fynsec-neon/10 border border-fynsec-neon/20 rounded-lg text-[12px] font-bold text-fynsec-neon flex items-center gap-2 inline-flex">
                      <Check className="w-3.5 h-3.5" /> Accepted
                    </div>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}
