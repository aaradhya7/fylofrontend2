import { useEffect, useState } from 'react'

interface MousePosition {
  x: number
  y: number
}

export function useMousePosition() {
  const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0 })

  useEffect(() => {
    let frame = 0
    let latestX = 0
    let latestY = 0

    const handleMouseMove = (e: MouseEvent) => {
      latestX = e.clientX
      latestY = e.clientY

      if (!frame) {
        frame = requestAnimationFrame(() => {
          setPosition({ x: latestX, y: latestY })
          frame = 0
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return position
}
