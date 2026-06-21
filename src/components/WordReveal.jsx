import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function WordReveal({ text, className = '' }) {
  const containerRef = useRef(null)

  const words = text.split(' ')

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return

    const wordEls = containerRef.current.querySelectorAll('.word-reveal__word')

    const tween = gsap.to(wordEls, {
      opacity: 1,
      y: 0,
      stagger: 0.05,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
        end: 'bottom 40%',
        scrub: 1,
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [text])

  return (
    <div className={`word-reveal ${className}`} ref={containerRef}>
      <p className="word-reveal__text">
        {words.map((word, i) => (
          <span
            key={i}
            className="word-reveal__word"
            style={prefersReducedMotion ? { opacity: 1 } : { transform: 'translateY(8px)' }}
          >
            {word}
          </span>
        ))}
      </p>
    </div>
  )
}
