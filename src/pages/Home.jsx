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

  useEffect(() => {
    if (prefersReducedMotion || !heroImageRef.current) return

    const tween = gsap.to(heroImageRef.current, {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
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
        <div className="hero__content">
          <h1 className="hero__title">MERIDIAN</h1>
          <p className="hero__subtitle">Deep Ocean Research Institute</p>
        </div>
        <div className="hero__scroll-indicator">
          <span>Scroll to descend</span>
          <div className="hero__scroll-line" />
        </div>
      </section>

      {/* WORD REVEAL */}
      <WordReveal
        text="We go where light ends. Below 200 metres, the ocean becomes another world entirely — one we have spent twelve years learning to read."
      />

      {/* STICKY CARDS */}
      <StickyCards />

      {/* EDITORIAL STATS */}
      <ScrollReveal>
        <div className="editorial-stats">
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
