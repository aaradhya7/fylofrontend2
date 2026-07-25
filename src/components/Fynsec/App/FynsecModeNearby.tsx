import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Smartphone, Laptop, Tablet, Plus, ShieldCheck, Wifi, Search, UploadCloud, Send } from 'lucide-react'

type Device = {
  id: string
  name: string
  type: 'phone' | 'laptop' | 'tablet'
  os: string
  trusted: boolean
}

const mockDevices: Device[] = [
  { id: '1', name: 'iPhone 15 Pro', type: 'phone', os: 'iOS 18', trusted: true },
  { id: '2', name: 'MacBook Pro', type: 'laptop', os: 'macOS 15', trusted: true },
  { id: '3', name: 'Galaxy S24', type: 'phone', os: 'Android 15', trusted: false },
]

export function FynsecModeNearby() {
  const [isScanning, setIsScanning] = useState(true)
  const [devices, setDevices] = useState<Device[]>([])
  const [filter, setFilter] = useState<'all' | 'phone' | 'laptop'>('all')
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null)
  const [pairingDevice, setPairingDevice] = useState<Device | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDevices(mockDevices)
      setIsScanning(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  const filtered = devices.filter(d => filter === 'all' || d.type === filter)

  return (
    <div className="flex flex-col h-full relative">
      <div className="mb-8">
        <h3 className="font-satoshi text-2xl font-bold text-fynsec-ink dark:text-white mb-2 flex items-center gap-3">
          Nearby Share
        </h3>
        <p className="text-[14px] text-fynsec-muted dark:text-neutral-400">
          Discover devices on your network. Pair once, transfer forever.
        </p>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6">
        
        {/* Sidebar: Discovery */}
        <div className="w-full lg:w-72 flex flex-col gap-4">
          
          {/* Radar */}
          <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden h-40">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-[80px] h-[80px] rounded-full border border-fynsec-neon absolute" />
              <div className="w-[120px] h-[120px] rounded-full border border-fynsec-neon absolute animate-[ping_3s_infinite]" />
              <div className="w-[160px] h-[160px] rounded-full border border-fynsec-neon absolute animate-[ping_4s_infinite]" />
            </div>
            
            <div className="flex items-center gap-2 font-bold text-[14px] text-fynsec-ink dark:text-white relative z-10 mb-1">
              <Wifi className="w-4 h-4 text-fynsec-neon" />
              Scanning for devices…
            </div>
            <div className="text-[12px] text-fynsec-muted dark:text-neutral-500 relative z-10">
              {devices.length} devices found
            </div>
          </div>

          {/* Filter */}
          <div className="flex bg-neutral-100 dark:bg-white/[0.03] p-1 rounded-lg border border-fynsec-line dark:border-white/[0.05]">
            <button 
              onClick={() => setFilter('all')}
              className={`flex-1 py-1.5 rounded-md text-[13px] font-semibold transition-colors ${filter === 'all' ? 'bg-white dark:bg-[#161618] text-fynsec-ink dark:text-white shadow-sm' : 'text-fynsec-muted dark:text-neutral-500'}`}
            >
              All
            </button>
            <button 
              onClick={() => setFilter('phone')}
              className={`flex-1 py-1.5 rounded-md text-[13px] font-semibold transition-colors flex items-center justify-center gap-1.5 ${filter === 'phone' ? 'bg-white dark:bg-[#161618] text-fynsec-ink dark:text-white shadow-sm' : 'text-fynsec-muted dark:text-neutral-500'}`}
            >
              <Smartphone className="w-3.5 h-3.5" /> Phones
            </button>
            <button 
              onClick={() => setFilter('laptop')}
              className={`flex-1 py-1.5 rounded-md text-[13px] font-semibold transition-colors flex items-center justify-center gap-1.5 ${filter === 'laptop' ? 'bg-white dark:bg-[#161618] text-fynsec-ink dark:text-white shadow-sm' : 'text-fynsec-muted dark:text-neutral-500'}`}
            >
              <Laptop className="w-3.5 h-3.5" /> Laptops
            </button>
          </div>

          {/* Device list */}
          <div className="flex-1 flex flex-col gap-2 overflow-y-auto min-h-[200px]">
            <AnimatePresence>
              {filtered.map((device, i) => (
                <motion.div
                  key={device.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-all ${
                    selectedDevice?.id === device.id 
                      ? 'bg-fynsec-neon/5 border-fynsec-neon' 
                      : 'bg-white dark:bg-[#111113] border-fynsec-line dark:border-white/[0.08] hover:border-fynsec-neon/30'
                  }`}
                  onClick={() => setSelectedDevice(device)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-white/[0.05] flex items-center justify-center">
                      {device.type === 'phone' && <Smartphone className="w-4 h-4 text-fynsec-ink dark:text-white" />}
                      {device.type === 'laptop' && <Laptop className="w-4 h-4 text-fynsec-ink dark:text-white" />}
                    </div>
                    <div>
                      <div className="font-semibold text-[13px] text-fynsec-ink dark:text-white leading-tight">
                        {device.name}
                      </div>
                      <div className="text-[11px] text-fynsec-muted dark:text-neutral-500">
                        {device.os}
                      </div>
                    </div>
                  </div>

                  {device.trusted ? (
                    <div className="text-fynsec-neon">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                  ) : (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setPairingDevice(device);
                      }}
                      className="text-[11px] font-bold text-fynsec-ink dark:text-white bg-neutral-100 dark:bg-white/[0.1] px-2 py-1 rounded hover:bg-neutral-200 dark:hover:bg-white/[0.15]"
                    >
                      Trust
                    </button>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <button className="w-full py-2.5 rounded-lg border border-dashed border-fynsec-line dark:border-white/[0.2] text-[13px] font-semibold text-fynsec-ink dark:text-white hover:bg-neutral-50 dark:hover:bg-white/[0.02] flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" /> Pair New Device
          </button>
        </div>

        {/* Main area */}
        <div className="flex-1 flex flex-col">
          {selectedDevice ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex-1 flex flex-col">
              <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-5 flex items-center justify-between mb-6">
                <div>
                  <div className="text-[12px] text-fynsec-muted dark:text-neutral-500 mb-1">Sending to</div>
                  <div className="text-[16px] font-bold text-fynsec-ink dark:text-white">{selectedDevice.name}</div>
                  <div className="text-[13px] text-fynsec-muted dark:text-neutral-400">{selectedDevice.os}</div>
                </div>
                <button 
                  onClick={() => setSelectedDevice(null)}
                  className="px-3 py-1.5 text-[12px] font-semibold rounded-lg border border-fynsec-line dark:border-white/[0.1] text-fynsec-ink dark:text-white hover:bg-neutral-50 dark:hover:bg-white/[0.05]"
                >
                  Change
                </button>
              </div>

              <div className="flex-1 border-2 border-dashed border-fynsec-line dark:border-white/[0.1] rounded-2xl bg-neutral-50 dark:bg-white/[0.02] p-10 flex flex-col items-center justify-center cursor-pointer hover:border-fynsec-neon/50 hover:bg-fynsec-neon/5 transition-all mb-6 min-h-[250px]">
                <div className="w-16 h-16 rounded-full bg-white dark:bg-[#111113] shadow-sm flex items-center justify-center mb-6">
                  <UploadCloud className="w-8 h-8 text-fynsec-neon" />
                </div>
                <h4 className="font-satoshi font-semibold text-lg text-fynsec-ink dark:text-white mb-2">
                  Select files to transfer
                </h4>
                <p className="text-[13px] text-fynsec-muted dark:text-neutral-500">
                  Drag and drop files here
                </p>
              </div>

              <div className="flex justify-center mt-auto">
                <button className="px-8 py-3 bg-fynsec-neon text-[#0a0a0b] text-[15px] font-bold rounded-xl shadow-lg hover:opacity-90 flex items-center gap-2">
                  <Send className="w-4 h-4" /> Send to {selectedDevice.name}
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-10 text-center mb-6">
              <Search className="w-12 h-12 text-fynsec-line dark:text-neutral-600 mb-4" />
              <h3 className="font-satoshi text-xl font-bold text-fynsec-ink dark:text-white mb-2">Select a Device</h3>
              <p className="text-[14px] text-fynsec-muted dark:text-neutral-400 max-w-sm">
                Choose a nearby device from the list to start transferring files. Trust a device for automatic transfers in the future.
              </p>
            </div>
          )}

          {/* Ecosystem features preview */}
          {!selectedDevice && (
            <div className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] rounded-2xl p-6 mt-auto">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[14px] font-bold text-fynsec-ink dark:text-white">Device Ecosystem</h3>
                <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">
                  Premium
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Clipboard Sync', 'Notification Sync', 'Photo Sync', 'Folder Sync', 'Cross Device Access'].map(feat => (
                  <div key={feat} className="p-3 bg-neutral-50 dark:bg-[#161618] border border-fynsec-line dark:border-white/[0.05] rounded-xl text-[12px] text-fynsec-muted dark:text-neutral-400 font-medium">
                    {feat}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Trust Modal */}
      <AnimatePresence>
        {pairingDevice && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white/80 dark:bg-[#161618]/90 backdrop-blur-sm z-20 flex items-center justify-center rounded-3xl"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 10 }}
              className="bg-white dark:bg-[#111113] border border-fynsec-line dark:border-white/[0.08] p-8 rounded-2xl shadow-xl max-w-sm w-full text-center"
            >
              <div className="text-[48px] text-fynsec-neon mb-4 flex justify-center">
                {pairingDevice.type === 'phone' ? <Smartphone /> : <Laptop />}
              </div>
              <h3 className="font-satoshi text-xl font-bold text-fynsec-ink dark:text-white mb-1">
                {pairingDevice.name}
              </h3>
              <p className="text-[13px] text-fynsec-muted dark:text-neutral-400 mb-6">
                {pairingDevice.os}
              </p>
              
              <div className="bg-fynsec-neon/10 border border-fynsec-neon/20 rounded-xl py-4 px-6 mb-2">
                <div className="text-[12px] font-bold text-fynsec-neon mb-2">Verification Code</div>
                <div className="font-mono text-3xl font-bold tracking-widest text-fynsec-ink dark:text-white">
                  {Math.random().toString(36).slice(2, 8).toUpperCase()}
                </div>
              </div>
              
              <p className="text-[12px] text-fynsec-muted dark:text-neutral-500 mb-6">
                Confirm this code matches on both devices
              </p>

              <div className="flex gap-3">
                <button 
                  onClick={() => setPairingDevice(null)}
                  className="flex-1 py-2.5 rounded-lg border border-fynsec-line dark:border-white/[0.1] text-[13px] font-bold text-fynsec-ink dark:text-white hover:bg-neutral-50 dark:hover:bg-white/[0.02]"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    setDevices(prev => prev.map(d => d.id === pairingDevice.id ? { ...d, trusted: true } : d))
                    setPairingDevice(null)
                  }}
                  className="flex-1 py-2.5 rounded-lg bg-fynsec-ink dark:bg-white text-white dark:text-fynsec-ink text-[13px] font-bold hover:opacity-90 shadow-lg"
                >
                  Confirm Trust
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
