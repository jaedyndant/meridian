import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import StickyCards from '../components/StickyCards'
import WordReveal from '../components/WordReveal'
import ScrollReveal from '../components/ScrollReveal'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Home() {
  const heroImageRef = useRef(null)
  const heroContentRef = useRef(null)
  const wordRevealSectionRef = useRef(null)
  const stickyCardsRef = useRef(null)
  const editorialRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion) return

    const triggers = []
    const tweens = []

    // Hero parallax image
    if (heroImageRef.current) {
      const t = gsap.to(heroImageRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      tweens.push(t)
      if (t.scrollTrigger) triggers.push(t.scrollTrigger)
    }

    // Hero content fade out on scroll
    if (heroContentRef.current) {
      const t = gsap.to(heroContentRef.current, {
        opacity: 0,
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: '80% top',
          scrub: true,
        },
      })
      tweens.push(t)
      if (t.scrollTrigger) triggers.push(t.scrollTrigger)
    }

    // Word reveal pinning
    if (wordRevealSectionRef.current) {
      const st = ScrollTrigger.create({
        trigger: wordRevealSectionRef.current,
        start: 'top top',
        end: '+=150vh',
        pin: true,
        pinSpacing: true,
      })
      triggers.push(st)
    }

    // Sticky cards scrubbed reveal
    if (stickyCardsRef.current) {
      const cards = stickyCardsRef.current.querySelectorAll('.sticky-card')
      cards.forEach((card) => {
        const t = gsap.fromTo(card, {
          scale: 0.92,
          opacity: 0.5,
        }, {
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 40%',
            scrub: true,
          },
        })
        tweens.push(t)
        if (t.scrollTrigger) triggers.push(t.scrollTrigger)
      })
    }

    // Editorial stats counter animation
    if (editorialRef.current) {
      const highlights = editorialRef.current.querySelectorAll('.stat-highlight')
      highlights.forEach((el) => {
        const text = el.textContent
        // Extract numeric value
        const match = text.match(/([\d,.]+)/)
        if (!match) return

        const numStr = match[1]
        const numVal = parseFloat(numStr.replace(/,/g, ''))
        const hasDecimal = numStr.includes('.')
        const decimalPlaces = hasDecimal ? numStr.split('.')[1].length : 0
        const prefix = text.substring(0, text.indexOf(numStr))
        const suffix = text.substring(text.indexOf(numStr) + numStr.length)

        const obj = { val: 0 }
        const t = gsap.to(obj, {
          val: numVal,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'top 30%',
            scrub: true,
          },
          onUpdate: () => {
            let formatted
            if (hasDecimal) {
              formatted = obj.val.toFixed(decimalPlaces)
            } else {
              formatted = Math.round(obj.val).toLocaleString()
            }
            el.textContent = prefix + formatted + suffix
          },
        })
        tweens.push(t)
        if (t.scrollTrigger) triggers.push(t.scrollTrigger)
      })
    }

    return () => {
      triggers.forEach((st) => st.kill())
      tweens.forEach((tw) => tw.kill())
    }
  }, [])

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__image-wrap" ref={heroImageRef}>
          <img
            className="hero__image"
            src="https://images.unsplash.com/photo-1551244072-5d12893278ab?w=1920&q=80"
            alt="Deep ocean waters"
          />
        </div>
        <div className="hero__overlay" />
        <div className="hero__content" ref={heroContentRef}>
          <h1 className="hero__title">MERIDIAN</h1>
          <p className="hero__subtitle">Deep Ocean Research Institute</p>
        </div>
        <div className="hero__scroll-indicator">
          <span>Scroll to descend</span>
          <div className="hero__scroll-line" />
        </div>
      </section>

      {/* WORD REVEAL */}
      <div ref={wordRevealSectionRef} className="word-reveal-pin-wrapper">
        <WordReveal
          text="We go where light ends. Below 200 metres, the ocean becomes another world entirely -- one we have spent twelve years learning to read."
        />
      </div>

      {/* STICKY CARDS */}
      <div ref={stickyCardsRef}>
        <StickyCards />
      </div>

      {/* EDITORIAL STATS */}
      <ScrollReveal>
        <div className="editorial-stats" ref={editorialRef}>
          <p className="editorial-stats__text">
            Over <strong className="stat-highlight">12 years</strong> of continuous deep-ocean research from our base in Bergen, the Meridian team has completed{' '}
            <strong className="stat-highlight">847 research dives</strong> across three ocean basins. Our scientists have contributed to{' '}
            <strong className="stat-highlight">340+ published papers</strong> in peer-reviewed journals, advancing the global understanding of hadal ecosystems, hydrothermal chemistry, and abyssal geology. Every expedition adds to a dataset that now spans{' '}
            <strong className="stat-highlight">4.2 million</strong> discrete observations.
          </p>
        </div>
      </ScrollReveal>

      {/* CTA BAND */}
      <ScrollReveal>
        <div className="cta-band">
          <h2 className="cta-band__heading">Apply for the 2026 expedition season</h2>
          <p style={{ color: 'var(--color-dim)', marginBottom: '2rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.7 }}>
            We are accepting applications from qualified researchers, marine biologists, and geoscientists for our upcoming Azores Trench and South Atlantic Ridge expeditions.
          </p>
          <Link to="/contact" className="btn">Submit Application</Link>
        </div>
      </ScrollReveal>
    </>
  )
}
