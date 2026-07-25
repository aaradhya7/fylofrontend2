import { motion } from 'framer-motion'
import { FiPause, FiPlay, FiX, FiCheck, FiAlertCircle } from 'react-icons/fi'
import type { TransferSession } from '../../context/TransferContext'
import { formatFileSize } from './FileDropzone'

interface TransferProgressProps {
  session: TransferSession
  onPause: () => void
  onResume: () => void
  onCancel: () => void
  onReset?: () => void
}

function formatEta(seconds: number): string {
  if (seconds <= 0) return '—'
  if (seconds < 60) return `${Math.ceil(seconds)}s`
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${Math.ceil(seconds % 60)}s`
  return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`
}

function formatSpeed(bytesPerSec: number): string {
  if (bytesPerSec <= 0) return '—'
  return formatFileSize(bytesPerSec) + '/s'
}

const statusLabels: Record<string, string> = {
  generating: 'Generating share code…',
  waiting: 'Waiting for receiver…',
  connecting: 'Establishing connection…',
  transferring: 'Transferring files…',
  paused: 'Transfer paused',
  complete: 'Transfer complete!',
  error: 'Transfer failed',
}

export function TransferProgress({ session, onPause, onResume, onCancel, onReset }: TransferProgressProps) {
  const isActive = session.state === 'transferring'
  const isPaused = session.state === 'paused'
  const isComplete = session.state === 'complete'
  const isError = session.state === 'error'
  const isWaiting = session.state === 'waiting' || session.state === 'connecting' || session.state === 'generating'

  return (
    <motion.div
      className="transfer-progress"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="transfer-progress__header">
        <div className="transfer-progress__status">
          {isWaiting && <div className="transfer-progress__status-dot transfer-progress__status-dot--waiting" />}
          {isActive && <div className="transfer-progress__status-dot" />}
          {isPaused && <div className="transfer-progress__status-dot transfer-progress__status-dot--waiting" />}
          {isComplete && <FiCheck style={{ color: 'var(--accent-green)', width: 20, height: 20 }} />}
          {isError && <FiAlertCircle style={{ color: 'var(--accent-red)', width: 20, height: 20 }} />}
          <span className="transfer-progress__status-text">{statusLabels[session.state] || session.state}</span>
        </div>
        <div className="transfer-progress__actions">
          {isActive && (
            <button className="btn btn--ghost btn--sm btn--icon" onClick={onPause} aria-label="Pause">
              <FiPause />
            </button>
          )}
          {isPaused && (
            <button className="btn btn--ghost btn--sm btn--icon" onClick={onResume} aria-label="Resume">
              <FiPlay />
            </button>
          )}
          {(isActive || isPaused || isWaiting) && (
            <button className="btn btn--danger btn--sm btn--icon" onClick={onCancel} aria-label="Cancel">
              <FiX />
            </button>
          )}
          {(isComplete || isError) && onReset && (
            <button className="btn btn--secondary btn--sm" onClick={onReset}>
              New Transfer
            </button>
          )}
        </div>
      </div>

      <div className="transfer-progress__bar-wrap">
        <motion.div
          className="transfer-progress__bar"
          style={{ width: `${session.progress}%` }}
          initial={false}
          animate={{ width: `${session.progress}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <div className="transfer-progress__stats">
        <div>
          <span className="transfer-progress__stat-value">{session.progress.toFixed(1)}%</span>
        </div>
        <div>
          <span style={{ marginRight: 6 }}>Speed:</span>
          <span className="transfer-progress__stat-value">{formatSpeed(session.speed)}</span>
        </div>
        <div>
          <span style={{ marginRight: 6 }}>ETA:</span>
          <span className="transfer-progress__stat-value">{formatEta(session.eta)}</span>
        </div>
        <div>
          <span className="transfer-progress__stat-value">
            {formatFileSize(session.transferred)}
          </span>
          <span> / {formatFileSize(session.totalSize)}</span>
        </div>
      </div>

      {session.files.length > 0 && (
        <div className="transfer-progress__file-info">
          <span style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>
            {session.files.length} file{session.files.length > 1 ? 's' : ''} •{' '}
            {session.files.map(f => f.name).join(', ')}
          </span>
        </div>
      )}
    </motion.div>
  )
}
