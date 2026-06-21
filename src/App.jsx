import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Nav from './components/Nav'
import Footer from './components/Footer'
import DepthCounter from './components/DepthCounter'
import OceanCreatures from './components/OceanCreatures'
import MarineSnow from './components/MarineSnow'
import Home from './pages/Home'
import Expeditions from './pages/Expeditions'
import Research from './pages/Research'
import Vessel from './pages/Vessel'
import Contact from './pages/Contact'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.4 } },
}

function AnimatedPage({ children }) {
  if (prefersReducedMotion) return <>{children}</>
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      onAnimationComplete={() => ScrollTrigger.refresh()}
    >
      {children}
    </motion.div>
  )
}

const OCEAN_COLORS = [
  { progress: 0, color: '#050a14' },
  { progress: 0.15, color: '#041220' },
  { progress: 0.3, color: '#020d1a' },
  { progress: 0.5, color: '#010812' },
  { progress: 0.75, color: '#000408' },
  { progress: 1, color: '#000408' },
]

function lerpColor(a, b, t) {
  const ah = parseInt(a.replace('#', ''), 16)
  const bh = parseInt(b.replace('#', ''), 16)
  const ar = (ah >> 16) & 0xff, ag = (ah >> 8) & 0xff, ab = ah & 0xff
  const br = (bh >> 16) & 0xff, bg = (bh >> 8) & 0xff, bb = bh & 0xff
  const rr = Math.round(ar + (br - ar) * t)
  const rg = Math.round(ag + (bg - ag) * t)
  const rb = Math.round(ab + (bb - ab) * t)
  return `rgb(${rr},${rg},${rb})`
}

function getOceanColor(progress) {
  for (let i = 0; i < OCEAN_COLORS.length - 1; i++) {
    if (progress >= OCEAN_COLORS[i].progress && progress <= OCEAN_COLORS[i + 1].progress) {
      const localT = (progress - OCEAN_COLORS[i].progress) / (OCEAN_COLORS[i + 1].progress - OCEAN_COLORS[i].progress)
      return lerpColor(OCEAN_COLORS[i].color, OCEAN_COLORS[i + 1].color, localT)
    }
  }
  return OCEAN_COLORS[OCEAN_COLORS.length - 1].color
}

function isHomepage(pathname) {
  return pathname === '/meridian/' || pathname === '/meridian' || pathname === '/'
}

function App() {
  const lenisRef = useRef(null)
  const location = useLocation()
  const lightOverlayRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
    }
  }, [])

  // Scroll-driven background for homepage
  useEffect(() => {
    if (prefersReducedMotion || !isHomepage(location.pathname)) {
      document.documentElement.style.removeProperty('--dive-progress')
      document.body.style.backgroundColor = ''
      return
    }

    function onScroll() {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollHeight > 0 ? window.scrollY / scrollHeight : 0
      const clamped = Math.max(0, Math.min(1, progress))

      document.documentElement.style.setProperty('--dive-progress', clamped.toString())
      document.body.style.backgroundColor = getOceanColor(clamped)

      // Light attenuation overlay
      if (lightOverlayRef.current) {
        const lightOpacity = clamped < 0.3 ? 1 - (clamped / 0.3) : 0
        lightOverlayRef.current.style.opacity = lightOpacity * 0.15
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      window.removeEventListener('scroll', onScroll)
      document.documentElement.style.removeProperty('--dive-progress')
      document.body.style.backgroundColor = ''
    }
  }, [location.pathname])

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    }
    ScrollTrigger.refresh()
  }, [location.pathname])

  const onHomepage = isHomepage(location.pathname)

  return (
    <>
      {onHomepage && (
        <div
          ref={lightOverlayRef}
          className="light-attenuation"
          aria-hidden="true"
        />
      )}
      <Nav />
      {onHomepage && <MarineSnow />}
      {onHomepage && <DepthCounter />}
      {onHomepage && <OceanCreatures />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<AnimatedPage><Home /></AnimatedPage>} />
          <Route path="/expeditions" element={<AnimatedPage><Expeditions /></AnimatedPage>} />
          <Route path="/research" element={<AnimatedPage><Research /></AnimatedPage>} />
          <Route path="/vessel" element={<AnimatedPage><Vessel /></AnimatedPage>} />
          <Route path="/contact" element={<AnimatedPage><Contact /></AnimatedPage>} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  )
}

export default App
