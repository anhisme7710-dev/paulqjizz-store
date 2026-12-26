import { useEffect, useRef } from 'react'

export default function CosmicCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reducedMotion = motionQuery.matches
    let animationId = null
    let width = 0
    let height = 0
    let particles = []

    const createParticles = (w, h) => {
      const count = Math.min(80, Math.max(36, Math.floor((w * h) / 18000)))
      const palette = [
        'rgba(96, 165, 250, ',  // blue-400
        'rgba(168, 85, 247, ',  // purple-500
        'rgba(129, 140, 248, ', // indigo-400
        'rgba(232, 121, 249, ', // fuchsia-400
        'rgba(56, 189, 248, ',  // sky-400
      ]
      return Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.12 - Math.random() * 0.25,
        radius: 1 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.016,
        color: palette[idx % palette.length],
      }))
    }

    const resize = () => {
      const parent = canvas.parentElement
      const rect = parent ? parent.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight }
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = createParticles(width, height)
    }

    const ribbons = [
      {
        yRatio: 0.28,
        amp: 46,
        freq: 0.0028,
        speed: 0.00055,
        phase: 0.4,
        stops: ['rgba(59,130,246,0)', 'rgba(59,130,246,0.55)', 'rgba(168,85,247,0.65)', 'rgba(236,72,153,0.35)', 'rgba(168,85,247,0)'],
        lineWidth: 2.2,
      },
      {
        yRatio: 0.48,
        amp: 62,
        freq: 0.0022,
        speed: -0.00042,
        phase: 2.1,
        stops: ['rgba(99,102,241,0)', 'rgba(129,140,248,0.5)', 'rgba(56,189,248,0.6)', 'rgba(168,85,247,0.55)', 'rgba(99,102,241,0)'],
        lineWidth: 2.6,
      },
      {
        yRatio: 0.68,
        amp: 52,
        freq: 0.0031,
        speed: 0.00048,
        phase: 4.0,
        stops: ['rgba(168,85,247,0)', 'rgba(192,132,252,0.5)', 'rgba(59,130,246,0.55)', 'rgba(99,102,241,0.4)', 'rgba(59,130,246,0)'],
        lineWidth: 2,
      },
      {
        yRatio: 0.38,
        amp: 34,
        freq: 0.0042,
        speed: 0.00072,
        phase: 1.2,
        stops: ['rgba(56,189,248,0)', 'rgba(56,189,248,0.35)', 'rgba(192,132,252,0.45)', 'rgba(59,130,246,0)'],
        lineWidth: 1.4,
      },
      {
        yRatio: 0.58,
        amp: 40,
        freq: 0.0036,
        speed: -0.0006,
        phase: 3.3,
        stops: ['rgba(236,72,153,0)', 'rgba(168,85,247,0.35)', 'rgba(96,165,250,0.45)', 'rgba(168,85,247,0)'],
        lineWidth: 1.5,
      },
    ]

    const drawRibbon = (ribbon, time) => {
      const grad = ctx.createLinearGradient(0, 0, width, 0)
      const count = ribbon.stops.length - 1
      ribbon.stops.forEach((stop, i) => grad.addColorStop(i / count, stop))

      const step = Math.max(14, Math.floor(width / 64))
      const baseY = height * ribbon.yRatio

      const tracePath = () => {
        ctx.beginPath()
        for (let x = -step; x <= width + step; x += step) {
          const wave1 = Math.sin(x * ribbon.freq + time * ribbon.speed + ribbon.phase) * ribbon.amp
          const wave2 = Math.cos(x * ribbon.freq * 0.55 - time * ribbon.speed * 1.3 + ribbon.phase) * (ribbon.amp * 0.42)
          const y = baseY + wave1 + wave2
          if (x === -step) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
      }

      // Soft outer energy aura
      ctx.save()
      tracePath()
      ctx.strokeStyle = grad
      ctx.lineWidth = ribbon.lineWidth * 5.5
      ctx.globalAlpha = 0.16
      ctx.stroke()

      // Mid glow
      ctx.lineWidth = ribbon.lineWidth * 2.4
      ctx.globalAlpha = 0.35
      ctx.stroke()

      // Crisp luminous core
      ctx.lineWidth = ribbon.lineWidth
      ctx.globalAlpha = 0.85
      ctx.stroke()
      ctx.restore()
    }

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height)

      // Flowing cosmic ribbons
      for (let i = 0; i < ribbons.length; i++) {
        drawRibbon(ribbons[i], time)
      }

      // Update & draw glowing particles + subtle constellation filaments
      const maxDist = Math.min(130, width * 0.12)
      const maxDistSq = maxDist * maxDist

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (!reducedMotion) {
          p.x += p.vx + Math.sin(time * 0.0004 + p.phase) * 0.18
          p.y += p.vy
          p.phase += p.speed

          if (p.y < -12) {
            p.y = height + 12
            p.x = Math.random() * width
          }
          if (p.x < -12) p.x = width + 12
          if (p.x > width + 12) p.x = -12
        }

        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(p.phase))

        // Connect nearby particles with delicate energy threads
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const distSq = dx * dx + dy * dy
          if (distSq < maxDistSq) {
            const alpha = (1 - Math.sqrt(distSq) / maxDist) * 0.18
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(147, 197, 253, ${alpha.toFixed(3)})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }

        // Particle glow halo
        const haloRadius = p.radius * 4.2
        const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloRadius)
        halo.addColorStop(0, `${p.color}${(0.7 * twinkle).toFixed(3)})`)
        halo.addColorStop(0.45, `${p.color}${(0.22 * twinkle).toFixed(3)})`)
        halo.addColorStop(1, `${p.color}0)`)
        ctx.fillStyle = halo
        ctx.beginPath()
        ctx.arc(p.x, p.y, haloRadius, 0, Math.PI * 2)
        ctx.fill()

        // Bright star core
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.85 * twinkle).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius * 0.65, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (time) => {
      drawFrame(time)
      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(loop)
      }
    }

    resize()
    if (reducedMotion) {
      drawFrame(2400)
    } else {
      animationId = window.requestAnimationFrame(loop)
    }

    const handleMotionChange = (e) => {
      reducedMotion = e.matches
      if (animationId) {
        window.cancelAnimationFrame(animationId)
        animationId = null
      }
      if (reducedMotion) {
        drawFrame(2400)
      } else {
        animationId = window.requestAnimationFrame(loop)
      }
    }

    const handleResize = () => {
      resize()
      if (reducedMotion) drawFrame(2400)
    }

    let resizeObserver = null
    if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
      resizeObserver = new ResizeObserver(handleResize)
      resizeObserver.observe(canvas.parentElement)
    }
    window.addEventListener('resize', handleResize, { passive: true })
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', handleMotionChange)
    }

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId)
      if (resizeObserver) resizeObserver.disconnect()
      window.removeEventListener('resize', handleResize)
      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', handleMotionChange)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-70 mix-blend-screen"
    />
  )
}
