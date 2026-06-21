import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

/*
  Real ocean depth zones:
  Epipelagic:    0–200m   (sunlight zone)
  Mesopelagic:   200–1000m (twilight zone)
  Bathypelagic:  1000–4000m (midnight zone)
  Abyssal:       4000m+
*/

const CREATURES = [
  {
    id: 'turtle',
    name: 'Sea Turtle',
    depthMin: 0,
    depthMax: 150,
    direction: 'right',
    speed: 22,
    yPosition: 30,
    size: 80,
    svg: (
      <svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Sea turtle silhouette */}
        <ellipse cx="55" cy="30" rx="30" ry="18" fill="rgba(0,180,180,0.55)" />
        <ellipse cx="55" cy="30" rx="26" ry="14" fill="rgba(0,200,200,0.33)" />
        {/* Shell pattern */}
        <path d="M40 22 Q55 18 70 22" stroke="rgba(0,229,255,0.33)" strokeWidth="0.8" fill="none" />
        <path d="M38 28 Q55 24 72 28" stroke="rgba(0,229,255,0.26)" strokeWidth="0.8" fill="none" />
        <path d="M40 34 Q55 30 70 34" stroke="rgba(0,229,255,0.22)" strokeWidth="0.8" fill="none" />
        {/* Head */}
        <ellipse cx="85" cy="28" rx="8" ry="5" fill="rgba(0,180,180,0.55)" />
        <circle cx="89" cy="27" r="1" fill="rgba(0,229,255,0.80)" />
        {/* Flippers */}
        <path d="M65 18 Q80 8 90 12" stroke="rgba(0,180,180,0.55)" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M65 42 Q80 52 88 46" stroke="rgba(0,180,180,0.55)" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M40 20 Q28 10 20 14" stroke="rgba(0,180,180,0.44)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M40 40 Q28 50 22 44" stroke="rgba(0,180,180,0.44)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'shark',
    name: 'Reef Shark',
    depthMin: 80,
    depthMax: 350,
    direction: 'left',
    speed: 14,
    yPosition: 55,
    size: 120,
    svg: (
      <svg viewBox="0 0 160 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Shark body */}
        <path d="M10 25 Q20 10 60 12 Q100 10 130 18 Q145 22 150 25 Q145 28 130 32 Q100 40 60 38 Q20 40 10 25Z"
          fill="rgba(100,130,160,0.44)" />
        {/* Dorsal fin */}
        <path d="M70 12 L78 -5 L90 12" fill="rgba(100,130,160,0.55)" />
        {/* Tail */}
        <path d="M10 25 L-5 10 L5 20 M10 25 L-5 40 L5 30" fill="rgba(100,130,160,0.44)" />
        {/* Pectoral fins */}
        <path d="M90 32 L100 45 L108 35" fill="rgba(100,130,160,0.40)" />
        {/* Eye */}
        <circle cx="130" cy="22" r="2" fill="rgba(0,229,255,0.80)" />
        {/* Gill slits */}
        <line x1="115" y1="20" x2="115" y2="28" stroke="rgba(0,229,255,0.26)" strokeWidth="0.5" />
        <line x1="118" y1="20" x2="118" y2="28" stroke="rgba(0,229,255,0.26)" strokeWidth="0.5" />
        <line x1="121" y1="20" x2="121" y2="28" stroke="rgba(0,229,255,0.26)" strokeWidth="0.5" />
      </svg>
    ),
  },
  {
    id: 'jellyfish',
    name: 'Jellyfish',
    depthMin: 250,
    depthMax: 700,
    direction: 'float',
    speed: 35,
    yPosition: 40,
    size: 60,
    svg: (
      <svg viewBox="0 0 60 90" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Bell */}
        <path d="M5 40 Q5 5 30 5 Q55 5 55 40" fill="rgba(0,229,255,0.18)" stroke="rgba(0,229,255,0.44)" strokeWidth="0.8" />
        <path d="M10 38 Q10 12 30 12 Q50 12 50 38" fill="rgba(0,229,255,0.11)" />
        {/* Bioluminescent glow inside bell */}
        <circle cx="30" cy="25" r="8" fill="rgba(0,229,255,0.13)" />
        <circle cx="30" cy="25" r="4" fill="rgba(0,229,255,0.22)" />
        {/* Oral arms */}
        <path d="M20 40 Q18 55 22 65 Q18 75 20 85" stroke="rgba(0,229,255,0.33)" strokeWidth="1" fill="none" />
        <path d="M30 40 Q28 58 32 68 Q28 78 30 90" stroke="rgba(0,229,255,0.40)" strokeWidth="1.2" fill="none" />
        <path d="M40 40 Q42 55 38 65 Q42 75 40 85" stroke="rgba(0,229,255,0.33)" strokeWidth="1" fill="none" />
        {/* Thin tentacles */}
        <path d="M15 40 Q12 60 16 80" stroke="rgba(0,229,255,0.18)" strokeWidth="0.5" fill="none" />
        <path d="M45 40 Q48 60 44 80" stroke="rgba(0,229,255,0.18)" strokeWidth="0.5" fill="none" />
      </svg>
    ),
  },
  {
    id: 'manta',
    name: 'Manta Ray',
    depthMin: 500,
    depthMax: 1200,
    direction: 'right',
    speed: 18,
    yPosition: 65,
    size: 140,
    svg: (
      <svg viewBox="0 0 180 70" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Body and wings */}
        <path d="M90 35 Q60 10 10 20 Q30 30 40 35 Q30 40 10 50 Q60 60 90 35Z" fill="rgba(80,120,160,0.33)" />
        <path d="M90 35 Q120 10 170 20 Q150 30 140 35 Q150 40 170 50 Q120 60 90 35Z" fill="rgba(80,120,160,0.33)" />
        {/* Central body */}
        <ellipse cx="90" cy="35" rx="20" ry="10" fill="rgba(80,120,160,0.44)" />
        {/* Cephalic fins */}
        <path d="M80 30 Q75 20 70 15" stroke="rgba(80,120,160,0.44)" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M100 30 Q105 20 110 15" stroke="rgba(80,120,160,0.44)" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Tail */}
        <path d="M90 45 Q88 55 86 68" stroke="rgba(80,120,160,0.33)" strokeWidth="1.5" fill="none" />
        {/* Eye spots */}
        <circle cx="78" cy="33" r="1.5" fill="rgba(0,229,255,0.66)" />
        <circle cx="102" cy="33" r="1.5" fill="rgba(0,229,255,0.66)" />
      </svg>
    ),
  },
  {
    id: 'squid',
    name: 'Giant Squid',
    depthMin: 1000,
    depthMax: 2500,
    direction: 'left',
    speed: 25,
    yPosition: 45,
    size: 110,
    svg: (
      <svg viewBox="0 0 150 70" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Mantle */}
        <path d="M110 35 Q130 20 145 35 Q130 50 110 35Z" fill="rgba(120,60,80,0.33)" />
        <path d="M110 35 Q120 25 135 35 Q120 45 110 35Z" fill="rgba(120,60,80,0.22)" />
        {/* Head */}
        <ellipse cx="105" cy="35" rx="12" ry="10" fill="rgba(120,60,80,0.40)" />
        {/* Large eye */}
        <circle cx="100" cy="32" r="5" fill="rgba(0,50,80,0.66)" stroke="rgba(0,229,255,0.55)" strokeWidth="0.8" />
        <circle cx="100" cy="32" r="2" fill="rgba(0,229,255,0.80)" />
        {/* Tentacles */}
        <path d="M93 30 Q60 15 20 20 Q10 22 5 18" stroke="rgba(120,60,80,0.33)" strokeWidth="1.5" fill="none" />
        <path d="M93 33 Q55 28 15 32" stroke="rgba(120,60,80,0.26)" strokeWidth="1.2" fill="none" />
        <path d="M93 35 Q50 35 10 38" stroke="rgba(120,60,80,0.31)" strokeWidth="1.3" fill="none" />
        <path d="M93 37 Q55 42 15 40" stroke="rgba(120,60,80,0.26)" strokeWidth="1.2" fill="none" />
        <path d="M93 40 Q60 55 20 50 Q10 48 5 52" stroke="rgba(120,60,80,0.33)" strokeWidth="1.5" fill="none" />
        {/* Suckers on long tentacles */}
        <circle cx="30" cy="19" r="1.5" fill="rgba(0,229,255,0.22)" />
        <circle cx="20" cy="20" r="1.2" fill="rgba(0,229,255,0.22)" />
        <circle cx="30" cy="50" r="1.5" fill="rgba(0,229,255,0.22)" />
        <circle cx="20" cy="50" r="1.2" fill="rgba(0,229,255,0.22)" />
        {/* Fins on mantle */}
        <path d="M130 25 Q138 15 140 25" fill="rgba(120,60,80,0.26)" />
        <path d="M130 45 Q138 55 140 45" fill="rgba(120,60,80,0.26)" />
      </svg>
    ),
  },
  {
    id: 'anglerfish',
    name: 'Anglerfish',
    depthMin: 2000,
    depthMax: 4000,
    direction: 'right',
    speed: 30,
    yPosition: 50,
    size: 70,
    svg: (
      <svg viewBox="0 0 100 70" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Body — lumpy, ugly */}
        <path d="M25 35 Q20 15 45 12 Q65 10 75 25 Q85 35 75 45 Q65 58 45 58 Q20 55 25 35Z"
          fill="rgba(60,40,50,0.55)" />
        {/* Mouth */}
        <path d="M75 30 Q85 35 75 40" stroke="rgba(0,229,255,0.44)" strokeWidth="0.8" fill="none" />
        {/* Teeth */}
        <line x1="78" y1="31" x2="82" y2="33" stroke="rgba(200,220,240,0.66)" strokeWidth="0.8" />
        <line x1="79" y1="33" x2="83" y2="34" stroke="rgba(200,220,240,0.55)" strokeWidth="0.7" />
        <line x1="78" y1="39" x2="82" y2="37" stroke="rgba(200,220,240,0.66)" strokeWidth="0.8" />
        <line x1="79" y1="37" x2="83" y2="36" stroke="rgba(200,220,240,0.55)" strokeWidth="0.7" />
        {/* Eye */}
        <circle cx="65" cy="28" r="4" fill="rgba(0,20,40,0.80)" />
        <circle cx="65" cy="28" r="2" fill="rgba(0,229,255,0.80)" />
        {/* Bioluminescent lure (esca) — the glow! */}
        <path d="M50 12 Q48 -2 55 -5" stroke="rgba(0,229,255,0.55)" strokeWidth="1" fill="none" />
        <circle cx="55" cy="-5" r="5" fill="rgba(0,229,255,0.13)" />
        <circle cx="55" cy="-5" r="3" fill="rgba(0,229,255,0.33)" />
        <circle cx="55" cy="-5" r="1.5" fill="rgba(0,229,255,0.80)" className="anglerfish-lure" />
        {/* Fins */}
        <path d="M35 15 Q30 5 38 10" fill="rgba(60,40,50,0.44)" />
        <path d="M35 55 Q30 65 38 60" fill="rgba(60,40,50,0.44)" />
        {/* Tail */}
        <path d="M25 35 Q15 30 10 25 M25 35 Q15 40 10 45" stroke="rgba(60,40,50,0.44)" strokeWidth="2" fill="none" />
      </svg>
    ),
  },
  {
    id: 'bioluminescent',
    name: 'Deep Abyss',
    depthMin: 3500,
    depthMax: 4500,
    direction: 'float',
    speed: 40,
    yPosition: 35,
    size: 200,
    svg: (
      <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Scattered bioluminescent particles — tiny organisms */}
        <circle cx="30" cy="20" r="1.5" fill="rgba(0,229,255,0.80)" className="biolum-dot" />
        <circle cx="80" cy="45" r="1" fill="rgba(0,229,255,0.66)" className="biolum-dot" />
        <circle cx="150" cy="30" r="2" fill="rgba(0,229,255,0.55)" className="biolum-dot" />
        <circle cx="120" cy="80" r="1.2" fill="rgba(0,229,255,0.77)" className="biolum-dot" />
        <circle cx="40" cy="90" r="1.8" fill="rgba(0,229,255,0.44)" className="biolum-dot" />
        <circle cx="170" cy="70" r="1" fill="rgba(0,229,255,0.66)" className="biolum-dot" />
        <circle cx="60" cy="60" r="1.5" fill="rgba(100,200,255,0.44)" className="biolum-dot" />
        <circle cx="100" cy="15" r="0.8" fill="rgba(0,229,255,0.80)" className="biolum-dot" />
        <circle cx="140" cy="100" r="1.3" fill="rgba(0,229,255,0.55)" className="biolum-dot" />
        <circle cx="20" cy="55" r="2" fill="rgba(0,180,255,0.33)" className="biolum-dot" />
        <circle cx="180" cy="50" r="1" fill="rgba(0,229,255,0.66)" className="biolum-dot" />
        <circle cx="95" cy="95" r="1.5" fill="rgba(0,229,255,0.44)" className="biolum-dot" />
        {/* Tiny deep-sea fish silhouette */}
        <path d="M55 70 Q60 66 68 70 Q60 74 55 70Z" fill="rgba(0,229,255,0.26)" />
        <circle cx="65" cy="69" r="0.8" fill="rgba(0,229,255,0.80)" />
        {/* Another tiny fish */}
        <path d="M145 40 Q140 37 133 40 Q140 43 145 40Z" fill="rgba(0,229,255,0.22)" />
        <circle cx="136" cy="39.5" r="0.7" fill="rgba(0,229,255,0.77)" />
      </svg>
    ),
  },
]

export default function OceanCreatures() {
  const [currentDepth, setCurrentDepth] = useState(0)
  const containerRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion) return

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3,
      onUpdate: (self) => {
        setCurrentDepth(Math.round(self.progress * 4500))
      },
    })

    return () => trigger.kill()
  }, [])

  if (prefersReducedMotion) return null

  return (
    <div className="ocean-creatures" ref={containerRef}>
      {CREATURES.map((creature) => {
        const isVisible = currentDepth >= creature.depthMin && currentDepth <= creature.depthMax
        // How far through this creature's zone (0-1)
        const zoneProgress = Math.max(0, Math.min(1,
          (currentDepth - creature.depthMin) / (creature.depthMax - creature.depthMin)
        ))

        return (
          <div
            key={creature.id}
            className={`ocean-creature ocean-creature--${creature.direction} ${isVisible ? 'ocean-creature--visible' : ''}`}
            style={{
              '--creature-y': `${creature.yPosition}vh`,
              '--creature-size': `${creature.size}px`,
              '--creature-speed': `${creature.speed}s`,
              '--creature-progress': zoneProgress,
            }}
            aria-hidden="true"
          >
            <div className="ocean-creature__inner">
              {creature.svg}
            </div>
            {creature.id !== 'bioluminescent' && (
              <span className="ocean-creature__label">
                {creature.name} — {creature.depthMin}–{creature.depthMax}m
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
