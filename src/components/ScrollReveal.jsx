import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function ScrollReveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion || !ref.current) return

    const el = ref.current
    gsap.set(el, { opacity: 0, y: 40 })

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      end: 'top 40%',
      scrub: 1,
      onUpdate: (self) => {
        gsap.set(el, {
          opacity: self.progress,
          y: 40 * (1 - self.progress),
        })
      },
    })

    return () => trigger.kill()
  }, [delay])

  return (
    <div ref={ref} className={className} style={prefersReducedMotion ? {} : undefined}>
      {children}
    </div>
  )
}
