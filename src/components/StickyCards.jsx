import { useRef } from 'react'

const cards = [
  {
    name: 'Mariana Survey 2024',
    depth: '10,928m',
    dates: 'Mar — Jun 2024',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    desc: 'A four-month descent into the Challenger Deep and surrounding hadal trenches, mapping microbial ecosystems thriving under 1,100 atmospheres of pressure.',
  },
  {
    name: 'Arctic Ridge Expedition',
    depth: '3,200m',
    dates: 'Aug — Oct 2023',
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&q=80',
    desc: 'Surveying the Gakkel Ridge beneath Arctic ice, documenting hydrothermal vents and previously unknown chemosynthetic communities in permanent darkness.',
  },
  {
    name: 'Hydrothermal Field Study',
    depth: '2,600m',
    dates: 'Jan — Apr 2023',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
    desc: 'Long-duration observation of the Loki\'s Castle vent field on the Mid-Atlantic Ridge, tracking mineral deposition rates and extremophile population dynamics.',
  },
  {
    name: 'Abyssal Plain Mapping',
    depth: '4,500m',
    dates: 'Jun — Sep 2022',
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800&q=80',
    desc: 'High-resolution bathymetric survey of 12,000 square kilometers of the Norwegian Sea abyssal plain, revealing sediment flows and manganese nodule fields.',
  },
]

export default function StickyCards() {
  const containerRef = useRef(null)

  return (
    <div className="sticky-cards">
      <div className="sticky-cards__header">
        <p className="section__label">Featured Expeditions</p>
        <h2 className="section__heading">Into the Deep</h2>
      </div>
      <div className="sticky-cards__container" ref={containerRef}>
        {cards.map((card, i) => (
          <div
            className="sticky-card"
            key={card.name}
            style={{ top: `${60 + i * 40}px`, zIndex: i + 1 }}
          >
            <div className="sticky-card__image-wrap">
              <img className="sticky-card__image" src={card.image} alt={card.name} loading="lazy" />
              <div className="sticky-card__image-overlay" />
            </div>
            <div className="sticky-card__body">
              <h3 className="sticky-card__name">{card.name}</h3>
              <div className="sticky-card__meta">
                <span className="sticky-card__meta-item">
                  <strong>{card.depth}</strong> max depth
                </span>
                <span className="sticky-card__meta-item">{card.dates}</span>
              </div>
              <p className="sticky-card__desc">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
