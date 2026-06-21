import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const MAX_DEPTH = 4500

const ZONES = [
  { min: 0, max: 200, name: 'EPIPELAGIC' },
  { min: 200, max: 1000, name: 'MESOPELAGIC' },
  { min: 1000, max: 4000, name: 'BATHYPELAGIC' },
  { min: 4000, max: Infinity, name: 'ABYSSOPELAGIC' },
]

function getZone(depth) {
  for (let i = ZONES.length - 1; i >= 0; i--) {
    if (depth >= ZONES[i].min) return ZONES[i].name
  }
  return ZONES[0].name
}

export default function DepthCounter() {
  const [displayDepth, setDisplayDepth] = useState(0)
  const [zone, setZone] = useState('EPIPELAGIC')
  const [zoneFade, setZoneFade] = useState(true)
  const depthRef = useRef(0)
  const targetRef = useRef(0)
  const rafRef = useRef(null)
  const prevZoneRef = useRef('EPIPELAGIC')

  useEffect(() => {
    if (prefersReducedMotion) return

    function onScroll() {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollHeight > 0 ? window.scrollY / scrollHeight : 0
      targetRef.current = Math.round(progress * MAX_DEPTH)
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    function animate() {
      depthRef.current += (targetRef.current - depthRef.current) * 0.08
      const rounded = Math.round(depthRef.current)
      setDisplayDepth(rounded)

      const newZone = getZone(rounded)
      if (newZone !== prevZoneRef.current) {
        setZoneFade(false)
        setTimeout(() => {
          setZone(newZone)
          setZoneFade(true)
        }, 200)
        prevZoneRef.current = newZone
      }

      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  if (prefersReducedMotion) return null

  return (
    <div className="depth-counter" aria-hidden="true">
      <span
        className="depth-counter__zone"
        style={{
          opacity: zoneFade ? 1 : 0,
          transition: 'opacity 0.2s ease',
        }}
      >
        {zone}
      </span>
      <span className="depth-counter__value">
        {String(displayDepth).padStart(4, '0')}m
      </span>
    </div>
  )
}
