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
    >
      {children}
    </motion.div>
  )
}

function App() {
  const lenisRef = useRef(null)
  const location = useLocation()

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

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    }
    ScrollTrigger.refresh()
  }, [location.pathname])

  return (
    <>
      <Nav />
      {location.pathname === '/meridian/' || location.pathname === '/meridian' || location.pathname === '/' ? <DepthCounter /> : null}
      {location.pathname === '/meridian/' || location.pathname === '/meridian' || location.pathname === '/' ? <OceanCreatures /> : null}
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
