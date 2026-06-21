import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function HorizontalScroll({ children }) {
  const sectionRef = useRef(null)
  const innerRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !innerRef.current) return

    const inner = innerRef.current
    const totalWidth = inner.scrollWidth - window.innerWidth

    const tween = gsap.to(inner, {
      x: -totalWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: () => `+=${totalWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <div className="horizontal-scroll" ref={sectionRef}>
      <div className="horizontal-scroll__inner" ref={innerRef}>
        {children}
      </div>
    </div>
  )
}
