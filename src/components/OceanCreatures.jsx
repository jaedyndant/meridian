import { useEffect, useRef, useState, useMemo } from 'react'

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const MAX_DEPTH = 4500

const CREATURES = [
  {
    id: 'school',
    depthMin: 0,
    depthMax: 200,
    parallax: 0.8,
    yBase: 35,
  },
  {
    id: 'shark',
    depthMin: 100,
    depthMax: 400,
    parallax: 0.7,
    yBase: 55,
  },
  {
    id: 'jellyfish',
    depthMin: 300,
    depthMax: 800,
    parallax: 0.55,
    yBase: 40,
  },
  {
    id: 'squid',
    depthMin: 800,
    depthMax: 2000,
    parallax: 0.45,
    yBase: 50,
  },
  {
    id: 'anglerfish',
    depthMin: 2000,
    depthMax: 3500,
    parallax: 0.35,
    yBase: 45,
  },
  {
    id: 'bioluminescent',
    depthMin: 3500,
    depthMax: 4500,
    parallax: 0.3,
    yBase: 35,
  },
]

function getCreatureOpacity(depth, depthMin, depthMax) {
  const range = depthMax - depthMin
  const fadeZone = range * 0.15
  if (depth < depthMin || depth > depthMax) return 0
  if (depth < depthMin + fadeZone) return (depth - depthMin) / fadeZone
  if (depth > depthMax - fadeZone) return (depthMax - depth) / fadeZone
  return 1
}

function SchoolOfFish() {
  const fish = useMemo(() => [
    { x: 0, y: 0, delay: '0s', size: 1 },
    { x: 18, y: -8, delay: '0.3s', size: 0.85 },
    { x: 10, y: 10, delay: '0.6s', size: 0.9 },
    { x: 30, y: 2, delay: '0.15s', size: 0.8 },
    { x: 24, y: -14, delay: '0.45s', size: 0.75 },
  ], [])

  return (
    <div className="creature creature--school">
      {fish.map((f, i) => (
        <div
          key={i}
          className="creature__fish"
          style={{
            '--fish-x': `${f.x}px`,
            '--fish-y': `${f.y}px`,
            '--fish-delay': f.delay,
            '--fish-scale': f.size,
          }}
        />
      ))}
    </div>
  )
}

function Shark() {
  return (
    <div className="creature creature--shark">
      <div className="creature__shark-body" />
    </div>
  )
}

function Jellyfish() {
  return (
    <div className="creature creature--jellyfish">
      <div className="creature__jelly-bell" />
      <div className="creature__jelly-tentacles">
        <span /><span /><span /><span /><span />
      </div>
    </div>
  )
}

function GiantSquid() {
  return (
    <div className="creature creature--squid">
      <div className="creature__squid-mantle" />
      <div className="creature__squid-tentacles">
        <span /><span /><span /><span /><span /><span />
      </div>
    </div>
  )
}

function Anglerfish() {
  return (
    <div className="creature creature--anglerfish">
      <div className="creature__angler-body" />
      <div className="creature__angler-lure" />
    </div>
  )
}

function BioluminescentCluster() {
  const dots = useMemo(() => [
    { x: 10, y: 20, size: 3, delay: 0 },
    { x: 45, y: 55, size: 2, delay: 0.4 },
    { x: 80, y: 15, size: 2.5, delay: 0.8 },
    { x: 30, y: 70, size: 2, delay: 1.2 },
    { x: 65, y: 40, size: 3, delay: 0.2 },
    { x: 90, y: 65, size: 1.5, delay: 0.6 },
    { x: 20, y: 45, size: 2, delay: 1.0 },
    { x: 55, y: 80, size: 2.5, delay: 1.4 },
  ], [])

  return (
    <div className="creature creature--biolum">
      {dots.map((d, i) => (
        <div
          key={i}
          className="creature__biolum-dot"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: `${d.size}px`,
            height: `${d.size}px`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

const CREATURE_COMPONENTS = {
  school: SchoolOfFish,
  shark: Shark,
  jellyfish: Jellyfish,
  squid: GiantSquid,
  anglerfish: Anglerfish,
  bioluminescent: BioluminescentCluster,
}

export default function OceanCreatures() {
  const [currentDepth, setCurrentDepth] = useState(0)
  const containerRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion) return

    function onScroll() {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollHeight > 0 ? window.scrollY / scrollHeight : 0
      setCurrentDepth(Math.round(progress * MAX_DEPTH))
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (prefersReducedMotion) return null

  return (
    <div className="ocean-creatures" ref={containerRef} aria-hidden="true">
      {CREATURES.map((creature) => {
        const opacity = getCreatureOpacity(currentDepth, creature.depthMin, creature.depthMax)
        const Component = CREATURE_COMPONENTS[creature.id]

        return (
          <div
            key={creature.id}
            className="ocean-creature-wrap"
            style={{
              '--creature-y': `${creature.yBase}vh`,
              '--creature-opacity': opacity,
              '--creature-parallax': creature.parallax,
              opacity: opacity,
              top: `${creature.yBase}vh`,
            }}
          >
            <Component />
          </div>
        )
      })}
    </div>
  )
}
