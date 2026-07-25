import { useCallback } from 'react'
import { motion } from 'framer-motion'
import { FiCopy, FiCheck } from 'react-icons/fi'
import { useState } from 'react'

interface ShareCodeDisplayProps {
  code: string
  label?: string
}

export function ShareCodeDisplay({ code, label = 'Share this code with the receiver' }: ShareCodeDisplayProps) {
  const [copied, setCopied] = useState(false)

  const copyCode = useCallback(() => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [code])

  return (
    <div className="share-code">
      <div className="share-code__digits">
        {code.split('').map((char, i) => (
          <motion.div
            key={i}
            className="share-code__digit"
            initial={{ opacity: 0, y: 12, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {char}
          </motion.div>
        ))}
      </div>
      <span className="share-code__label">{label}</span>
      <button className="share-code__copy" onClick={copyCode}>
        {copied ? <FiCheck /> : <FiCopy />}
        {copied ? 'Copied!' : 'Copy Code'}
      </button>
    </div>
  )
}

interface CodeInputProps {
  value: string
  onChange: (value: string) => void
  length?: number
  onComplete?: (code: string) => void
}

export function CodeInput({ value, onChange, length = 6, onComplete }: CodeInputProps) {
  const handleChange = useCallback((index: number, char: string) => {
    const cleaned = char.toUpperCase().replace(/[^A-Z0-9]/g, '')
    if (!cleaned && !char) {
      // Backspace
      const newVal = value.slice(0, index) + value.slice(index + 1)
      onChange(newVal)
      const prev = document.querySelector<HTMLInputElement>(`[data-code-index="${index - 1}"]`)
      prev?.focus()
      return
    }
    if (!cleaned) return

    const arr = value.split('')
    arr[index] = cleaned[0]
    const newVal = arr.join('')
    onChange(newVal)

    if (cleaned[0]) {
      const next = document.querySelector<HTMLInputElement>(`[data-code-index="${index + 1}"]`)
      if (next) next.focus()
      else if (newVal.length >= length && onComplete) onComplete(newVal)
    }
  }, [value, onChange, length, onComplete])

  return (
    <div className="code-input">
      {Array.from({ length }).map((_, i) => (
        <motion.input
          key={i}
          data-code-index={i}
          className="code-input__field"
          type="text"
          maxLength={1}
          value={value[i] || ''}
          placeholder="•"
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Backspace' && !value[i]) {
              handleChange(i, '')
            }
          }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
        />
      ))}
    </div>
  )
}
