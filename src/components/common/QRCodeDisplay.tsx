import { useCallback, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { FiDownload, FiCopy, FiCheck } from 'react-icons/fi'

interface QRCodeDisplayProps {
  value: string
  size?: number
  label?: string
}

export function QRCodeDisplay({ value, size = 180, label }: QRCodeDisplayProps) {
  const [copied, setCopied] = useState(false)

  const copyLink = useCallback(() => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [value])

  const downloadQR = useCallback(() => {
    const svg = document.querySelector('.qr-code-wrap svg') as SVGSVGElement
    if (!svg) return
    const canvas = document.createElement('canvas')
    canvas.width = size * 2
    canvas.height = size * 2
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const data = new XMLSerializer().serializeToString(svg)
    const img = new Image()
    img.onload = () => {
      ctx.fillStyle = 'white'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      const a = document.createElement('a')
      a.download = 'fylo-qr-code.png'
      a.href = canvas.toDataURL('image/png')
      a.click()
    }
    img.src = 'data:image/svg+xml;base64,' + btoa(data)
  }, [size])

  return (
    <div className="qr-container">
      <div className="qr-code-wrap">
        <QRCodeSVG
          value={value}
          size={size}
          bgColor="white"
          fgColor="#0c1019"
          level="M"
          includeMargin={false}
        />
      </div>
      {label && <span className="share-code__label">{label}</span>}
      <div className="qr-actions">
        <button className="btn btn--ghost btn--sm" onClick={copyLink}>
          {copied ? <FiCheck /> : <FiCopy />}
          {copied ? 'Copied' : 'Copy Link'}
        </button>
        <button className="btn btn--ghost btn--sm" onClick={downloadQR}>
          <FiDownload />
          Save QR
        </button>
      </div>
    </div>
  )
}
