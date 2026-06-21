import { useEffect, useRef } from 'react'

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function MarineSnow() {
  const canvasRef = useRef(null)
  const animRef = useRef(null)
  const particlesRef = useRef([])
  const scrollVelocityRef = useRef(0)
  const diveProgressRef = useRef(0)
  const timeRef = useRef(0)

  useEffect(() => {
    if (prefersReducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Track scroll velocity
    let lastScrollY = window.scrollY
    let lastScrollTime = performance.now()

    function onScroll() {
      const now = performance.now()
      const dt = now - lastScrollTime
      if (dt > 0) {
        const delta = window.scrollY - lastScrollY
        scrollVelocityRef.current = delta / dt * 16 // normalize to ~per frame
      }
      lastScrollY = window.scrollY
      lastScrollTime = now

      // Read dive progress from CSS custom property
      const prog = getComputedStyle(document.documentElement).getPropertyValue('--dive-progress')
      diveProgressRef.current = parseFloat(prog) || 0
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    // Initialize particles
    const PARTICLE_COUNT = 80
    const particles = []
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(createParticle(canvas.width, canvas.height, true))
    }
    particlesRef.current = particles

    function createParticle(w, h, randomY) {
      const isCyan = Math.random() > 0.6
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -10,
        size: 0.5 + Math.random() * 2,
        baseSize: 0.5 + Math.random() * 2,
        speed: 0.2 + Math.random() * 0.6,
        opacity: isCyan
          ? 0.05 + Math.random() * 0.1
          : 0.1 + Math.random() * 0.2,
        baseOpacity: isCyan
          ? 0.05 + Math.random() * 0.1
          : 0.1 + Math.random() * 0.2,
        isCyan,
        driftFreq: 0.3 + Math.random() * 0.7,
        driftAmp: 10 + Math.random() * 30,
        driftOffset: Math.random() * Math.PI * 2,
        flashTimer: 0,
        flashDuration: 0,
      }
    }

    function animate() {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      timeRef.current += 0.016 // ~60fps time
      const time = timeRef.current
      const progress = diveProgressRef.current
      const velocity = scrollVelocityRef.current

      // Decay scroll velocity
      scrollVelocityRef.current *= 0.92

      // Depth-based adjustments
      const depthDimFactor = 1 - progress * 0.5 // particles get dimmer
      const depthSizeFactor = 1 - progress * 0.3 // particles get smaller
      // How many particles to actually draw (fewer in deep water)
      const activeCount = Math.floor(PARTICLE_COUNT * (1 - progress * 0.35))

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        if (i >= activeCount) continue

        // Vertical movement: base fall + scroll velocity push
        // When scrolling down (positive velocity), particles appear to rush upward
        p.y += p.speed - velocity * 0.8

        // Horizontal wobble
        const wobble = Math.sin(time * p.driftFreq + p.driftOffset) * p.driftAmp * 0.02
        const drawX = p.x + Math.sin(time * p.driftFreq + p.driftOffset) * p.driftAmp

        // Wrap around
        if (p.y > h + 10) {
          p.y = -10
          p.x = Math.random() * w
        }
        if (p.y < -20) {
          p.y = h + 10
          p.x = Math.random() * w
        }

        // Depth-adjusted appearance
        let size = p.baseSize * depthSizeFactor
        let opacity = p.baseOpacity * depthDimFactor

        // Bioluminescent flash at deep depths
        if (progress > 0.8 && p.flashTimer <= 0 && Math.random() < 0.0005) {
          p.flashTimer = 1
          p.flashDuration = 0.4 + Math.random() * 0.6
        }

        let flashGlow = false
        if (p.flashTimer > 0) {
          p.flashTimer -= 0.016
          const flashProgress = 1 - (p.flashTimer / p.flashDuration)
          const flashIntensity = Math.sin(flashProgress * Math.PI)
          size = p.baseSize * 2.5 * flashIntensity + size
          opacity = Math.min(0.8, opacity + 0.5 * flashIntensity)
          flashGlow = true
        }

        // Draw particle
        ctx.beginPath()
        ctx.arc(drawX, p.y, Math.max(0.3, size), 0, Math.PI * 2)

        if (flashGlow) {
          ctx.fillStyle = `rgba(0, 229, 255, ${opacity})`
          ctx.shadowColor = 'rgba(0, 229, 255, 0.6)'
          ctx.shadowBlur = 8
        } else if (p.isCyan) {
          ctx.fillStyle = `rgba(0, 229, 255, ${opacity})`
          ctx.shadowColor = 'transparent'
          ctx.shadowBlur = 0
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`
          ctx.shadowColor = 'transparent'
          ctx.shadowBlur = 0
        }

        ctx.fill()
      }

      // Reset shadow state
      ctx.shadowColor = 'transparent'
      ctx.shadowBlur = 0

      animRef.current = requestAnimationFrame(animate)
    }

    animRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [])

  if (prefersReducedMotion) return null

  return (
    <canvas
      ref={canvasRef}
      className="marine-snow"
      aria-hidden="true"
    />
  )
}
