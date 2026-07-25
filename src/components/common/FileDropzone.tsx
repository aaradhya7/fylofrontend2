import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { FiUploadCloud, FiFile, FiImage, FiVideo, FiMusic, FiArchive, FiX } from 'react-icons/fi'

export interface SelectedFile {
  id: string
  file: File
  name: string
  size: number
  type: string
}

interface FileDropzoneProps {
  files: SelectedFile[]
  onFilesChange: (files: SelectedFile[]) => void
  maxFiles?: number
  className?: string
}

function getFileIcon(type: string) {
  if (type.startsWith('image/')) return <FiImage />
  if (type.startsWith('video/')) return <FiVideo />
  if (type.startsWith('audio/')) return <FiMusic />
  if (type.includes('zip') || type.includes('rar') || type.includes('tar') || type.includes('gz')) return <FiArchive />
  return <FiFile />
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
}

export function FileDropzone({ files, onFilesChange, maxFiles = 20, className = '' }: FileDropzoneProps) {
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const addFiles = useCallback((fileList: FileList | null) => {
    if (!fileList) return
    const newFiles: SelectedFile[] = Array.from(fileList).slice(0, maxFiles - files.length).map(file => ({
      id: 'f_' + Math.random().toString(36).slice(2, 10),
      file,
      name: file.name,
      size: file.size,
      type: file.type || 'application/octet-stream',
    }))
    onFilesChange([...files, ...newFiles])
  }, [files, maxFiles, onFilesChange])

  const removeFile = useCallback((id: string) => {
    onFilesChange(files.filter(f => f.id !== id))
  }, [files, onFilesChange])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    addFiles(e.dataTransfer.files)
  }, [addFiles])

  return (
    <div className={className}>
      <div
        className={`dropzone ${dragOver ? 'drag-over' : ''} ${files.length > 0 ? 'has-files' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          className="dropzone__input"
          style={{ display: 'none' }}
          onChange={(e) => { addFiles(e.target.files); e.target.value = '' }}
        />
        <motion.div
          className="dropzone__icon"
          animate={dragOver ? { scale: 1.15, rotate: -5 } : { scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <FiUploadCloud />
        </motion.div>
        <div className="dropzone__text">
          <div className="dropzone__text-main">
            Drop files here or <span className="dropzone__text-accent">browse</span>
          </div>
          <div className="dropzone__text-sub">
            Support files up to 100GB • Any file type
          </div>
        </div>
      </div>

      {files.length > 0 && (
        <motion.div
          className="file-list"
          style={{ marginTop: 16 }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {files.map((f) => (
            <motion.div
              key={f.id}
              className="file-item"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              layout
            >
              <div className="file-item__icon">{getFileIcon(f.type)}</div>
              <div className="file-item__info">
                <div className="file-item__name">{f.name}</div>
                <div className="file-item__size">{formatFileSize(f.size)}</div>
              </div>
              <button
                className="file-item__remove"
                onClick={(e) => { e.stopPropagation(); removeFile(f.id) }}
                aria-label={`Remove ${f.name}`}
              >
                <FiX />
              </button>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  )
}
