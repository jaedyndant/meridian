import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function DepthCounter() {
  const [depth, setDepth] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion) return

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        setDepth(Math.round(self.progress * 4500))
      },
    })

    return () => trigger.kill()
  }, [])

  return (
    <div className="depth-counter" ref={ref}>
      <span className="depth-counter__value">
        DEPTH: {String(depth).padStart(4, '0')}m
      </span>
    </div>
  )
}
