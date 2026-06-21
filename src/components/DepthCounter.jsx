import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const DEPTH_ZONES = [
  { depth: 0, label: 'Epipelagic — Sunlight Zone' },
  { depth: 200, label: 'Mesopelagic — Twilight Zone' },
  { depth: 1000, label: 'Bathypelagic — Midnight Zone' },
  { depth: 4000, label: 'Abyssopelagic — The Abyss' },
]

function getZoneLabel(depth) {
  for (let i = DEPTH_ZONES.length - 1; i >= 0; i--) {
    if (depth >= DEPTH_ZONES[i].depth) return DEPTH_ZONES[i].label
  }
  return 'Surface'
}

export default function DepthCounter() {
  const [depth, setDepth] = useState(0)
  const depthRef = useRef(0)
  const displayRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion) return

    // Smooth interpolation — lerp toward target depth
    let targetDepth = 0

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3,
      onUpdate: (self) => {
        targetDepth = Math.round(self.progress * 4500)
      },
    })

    function animate() {
      // Lerp: smoothly approach target
      depthRef.current += (targetDepth - depthRef.current) * 0.08
      const rounded = Math.round(depthRef.current)
      setDepth(rounded)
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      trigger.kill()
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const zone = getZoneLabel(depth)

  return (
    <div className="depth-counter" ref={displayRef}>
      <span className="depth-counter__zone">{zone}</span>
      <span className="depth-counter__value">
        {String(depth).padStart(4, '0')}m
      </span>
    </div>
  )
}
