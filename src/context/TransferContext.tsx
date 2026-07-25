import { createContext, useContext, useState, useCallback, useRef, useEffect, type ReactNode } from 'react'

export type TransferState = 'idle' | 'generating' | 'waiting' | 'connecting' | 'transferring' | 'paused' | 'complete' | 'error'

export interface TransferFile {
  id: string
  name: string
  size: number
  type: string
}

export interface TransferSession {
  id: string
  state: TransferState
  files: TransferFile[]
  progress: number // 0-100
  speed: number // bytes/sec
  transferred: number
  totalSize: number
  eta: number // seconds
  shareCode?: string
  error?: string
}

interface TransferContextValue {
  session: TransferSession | null
  startSend: (files: TransferFile[]) => void
  startReceive: (code: string) => void
  pause: () => void
  resume: () => void
  cancel: () => void
  reset: () => void
}

const TransferContext = createContext<TransferContextValue | null>(null)

function generateCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)]
  return code
}

function generateId(): string {
  return 't_' + Math.random().toString(36).slice(2, 10)
}

export function TransferProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<TransferSession | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval>>()

  const simulateProgress = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setSession(prev => {
        if (!prev || prev.state !== 'transferring') return prev
        const increment = Math.random() * 3 + 0.5
        const newProgress = Math.min(prev.progress + increment, 100)
        const speed = (Math.random() * 50 + 20) * 1024 * 1024 // 20-70 MB/s
        const transferred = (newProgress / 100) * prev.totalSize
        const remaining = prev.totalSize - transferred
        const eta = remaining / speed

        if (newProgress >= 100) {
          clearInterval(intervalRef.current)
          return { ...prev, state: 'complete', progress: 100, transferred: prev.totalSize, speed: 0, eta: 0 }
        }
        return { ...prev, progress: newProgress, speed, transferred, eta }
      })
    }, 300)
  }, [])

  useEffect(() => {
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [])

  const startSend = useCallback((files: TransferFile[]) => {
    const totalSize = files.reduce((s, f) => s + f.size, 0)
    const code = generateCode()
    setSession({
      id: generateId(),
      state: 'generating',
      files,
      progress: 0,
      speed: 0,
      transferred: 0,
      totalSize,
      eta: 0,
      shareCode: code,
    })
    // Simulate code generation → waiting → connecting → transferring
    setTimeout(() => {
      setSession(prev => prev ? { ...prev, state: 'waiting' } : null)
      setTimeout(() => {
        setSession(prev => prev ? { ...prev, state: 'connecting' } : null)
        setTimeout(() => {
          setSession(prev => prev ? { ...prev, state: 'transferring' } : null)
          simulateProgress()
        }, 1500)
      }, 3000)
    }, 800)
  }, [simulateProgress])

  const startReceive = useCallback((code: string) => {
    const mockFiles: TransferFile[] = [
      { id: 'f_1', name: 'project-assets.zip', size: 256 * 1024 * 1024, type: 'application/zip' },
      { id: 'f_2', name: 'design-mockup.fig', size: 48 * 1024 * 1024, type: 'application/octet-stream' },
    ]
    const totalSize = mockFiles.reduce((s, f) => s + f.size, 0)
    setSession({
      id: generateId(),
      state: 'connecting',
      files: mockFiles,
      progress: 0,
      speed: 0,
      transferred: 0,
      totalSize,
      eta: 0,
      shareCode: code,
    })
    setTimeout(() => {
      setSession(prev => prev ? { ...prev, state: 'transferring' } : null)
      simulateProgress()
    }, 2000)
  }, [simulateProgress])

  const pause = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setSession(prev => prev ? { ...prev, state: 'paused', speed: 0 } : null)
  }, [])

  const resume = useCallback(() => {
    setSession(prev => prev ? { ...prev, state: 'transferring' } : null)
    simulateProgress()
  }, [simulateProgress])

  const cancel = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setSession(null)
  }, [])

  const reset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setSession(null)
  }, [])

  return (
    <TransferContext.Provider value={{ session, startSend, startReceive, pause, resume, cancel, reset }}>
      {children}
    </TransferContext.Provider>
  )
}

export function useTransfer() {
  const ctx = useContext(TransferContext)
  if (!ctx) throw new Error('useTransfer must be used within TransferProvider')
  return ctx
}
