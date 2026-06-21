import HorizontalScroll from '../components/HorizontalScroll'
import ScrollReveal from '../components/ScrollReveal'

const expeditions = [
  {
    name: 'Mariana Survey',
    year: '2024',
    depth: '10,928m',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    desc: 'Full-depth exploration of the Challenger Deep, deploying autonomous samplers to collect sediment cores from the deepest point on Earth.',
  },
  {
    name: 'Arctic Ridge Expedition',
    year: '2023',
    depth: '3,200m',
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&q=80',
    desc: 'Under-ice operations along the Gakkel Ridge documenting slow-spreading hydrothermal systems and novel chemosynthetic organisms.',
  },
  {
    name: 'Hydrothermal Field Study',
    year: '2023',
    depth: '2,600m',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
    desc: 'Six-month continuous monitoring of Loki\'s Castle vent field, tracking temperature fluctuations and mineral chimney growth rates.',
  },
  {
    name: 'Abyssal Plain Mapping',
    year: '2022',
    depth: '4,500m',
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800&q=80',
    desc: 'High-resolution multibeam bathymetry of the Norwegian Sea abyssal plain, revealing previously unmapped sediment channels and nodule deposits.',
  },
  {
    name: 'Mid-Atlantic Rift Survey',
    year: '2021',
    depth: '3,800m',
    image: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=800&q=80',
    desc: 'Geological survey of newly formed oceanic crust along the Mid-Atlantic Ridge, sampling basalt pillows and measuring heat flow gradients.',
  },
  {
    name: 'Mediterranean Deep Basin',
    year: '2020',
    depth: '3,400m',
    image: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=800&q=80',
    desc: 'Exploration of anoxic deep basins in the Eastern Mediterranean, studying brine pools and the unique metazoan life found at their margins.',
  },
]

const timeline = [
  { year: '2024', name: 'Mariana Survey', desc: 'Deepest dive in programme history. Three crewed descents to 10,928m in the Challenger Deep.' },
  { year: '2023', name: 'Arctic Ridge / Hydrothermal Field', desc: 'Two concurrent expeditions — Arctic under-ice and Mid-Atlantic vent monitoring.' },
  { year: '2022', name: 'Abyssal Plain Mapping', desc: '12,000 km2 of Norwegian Sea floor surveyed at 1m resolution.' },
  { year: '2021', name: 'Mid-Atlantic Rift Survey', desc: 'First dedicated geological expedition, recovering 340kg of rock samples.' },
  { year: '2020', name: 'Mediterranean Deep Basin', desc: 'Discovery of three new brine pool ecosystems in the Eastern Mediterranean.' },
  { year: '2019', name: 'North Sea Baseline Study', desc: 'Comprehensive environmental baseline for 8,000 km2 of continental shelf.' },
  { year: '2017', name: 'First Deep Dive', desc: 'RV Meridian completes maiden deep-ocean expedition to the Mohns Ridge.' },
  { year: '2012', name: 'Institute Founded', desc: 'Meridian Deep Ocean Research Institute established in Bergen, Norway.' },
]

export default function Expeditions() {
  return (
    <>
      <div className="page-header">
        <p className="section__label">Expeditions</p>
        <h1 className="page-header__title">Charting the Unseen</h1>
        <p className="page-header__desc">
          Since 2012, Meridian has launched 23 major expeditions across three ocean basins, each designed to push the boundaries of what we know about deep-ocean systems.
        </p>
      </div>

      <HorizontalScroll>
        {expeditions.map((exp) => (
          <div className="horizontal-scroll__card" key={exp.name}>
            <img className="horizontal-scroll__card-image" src={exp.image} alt={exp.name} loading="lazy" />
            <div className="horizontal-scroll__card-body">
              <h3 className="horizontal-scroll__card-name">{exp.name}</h3>
              <p className="horizontal-scroll__card-meta">{exp.year} / {exp.depth}</p>
              <p className="horizontal-scroll__card-desc">{exp.desc}</p>
            </div>
          </div>
        ))}
      </HorizontalScroll>

      <ScrollReveal>
        <div className="timeline">
          <h2 className="timeline__title">Expedition Timeline</h2>
          <div className="timeline__list">
            {timeline.map((item) => (
              <div className="timeline__item" key={item.year + item.name}>
                <div className="timeline__year">{item.year}</div>
                <h3 className="timeline__name">{item.name}</h3>
                <p className="timeline__desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </>
  )
}
