import { useEffect, useRef } from 'react'

export default function SoundWaveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animFrame: number
    let time = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    window.addEventListener('resize', resize, { passive: true })
    resize()

    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      const cx = w / 2
      const cy = h * 0.42

      const rings = 8
      const maxRx = w * 0.52
      const maxRy = h * 0.42

      for (let i = 0; i < rings; i++) {
        const phase = (i / rings + time * 0.03) % 1
        const rx = maxRx * phase
        const ry = maxRy * phase
        const opacity = Math.sin(phase * Math.PI) * 0.18

        ctx.save()
        ctx.translate(cx, cy)
        ctx.beginPath()
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`
        ctx.lineWidth = 1
        ctx.stroke()
        ctx.restore()
      }

      // Faint static rings for depth
      for (let i = 1; i <= 5; i++) {
        ctx.save()
        ctx.translate(cx, cy)
        ctx.beginPath()
        ctx.ellipse(0, 0, maxRx * (i / 5), maxRy * (i / 5), 0, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.025 - i * 0.003})`
        ctx.lineWidth = 1
        ctx.stroke()
        ctx.restore()
      }

      time += 0.4
      animFrame = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animFrame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 1 }}
      aria-hidden="true"
    />
  )
}
