import ScrollReveal from '../components/ScrollReveal'

const researchAreas = [
  {
    label: 'Marine Biology',
    title: 'Life Without Sunlight',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    text: 'Our marine biology programme focuses on chemosynthetic ecosystems — communities of organisms that derive energy not from the sun, but from chemical reactions at hydrothermal vents and cold seeps. Since 2014, our teams have catalogued over 120 species new to science, including tube worms, vent shrimp, and extremophilic archaea thriving at temperatures above 120 degrees Celsius. Current work centres on understanding the metabolic pathways that allow these organisms to fix carbon in total darkness, with implications for astrobiology and pharmaceutical discovery.',
  },
  {
    label: 'Geological Mapping',
    title: 'Reading the Ocean Floor',
    image: 'https://images.unsplash.com/photo-1530053969600-caed2596d242?w=800&q=80',
    text: 'Meridian operates one of the most advanced deep-ocean multibeam sonar arrays in the North Atlantic. Our geological mapping programme has produced sub-metre resolution charts of over 45,000 square kilometres of ocean floor, including the Mohns Ridge, Knipovich Ridge, and sections of the Mid-Atlantic Ridge. This data informs our understanding of plate tectonics, submarine volcanism, and sediment transport. We share all bathymetric data with the GEBCO Seabed 2030 initiative.',
  },
  {
    label: 'Climate Data',
    title: 'The Ocean as Climate Archive',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
    text: 'Deep-ocean sediment cores preserve a chemical record of Earth\'s climate spanning millions of years. Our paleoceanography team extracts and analyses these cores to reconstruct past ocean temperatures, salinity, and circulation patterns. Working with isotope laboratories in Bergen, Oslo, and Cambridge, we have contributed to revised models of the Atlantic Meridional Overturning Circulation and its sensitivity to freshwater forcing. This work directly informs IPCC assessment reports.',
  },
  {
    label: 'Deep-Sea Ecology',
    title: 'Ecosystems Under Pressure',
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800&q=80',
    text: 'As deep-sea mining and bottom trawling expand, understanding abyssal ecology has become urgent. Our ecology programme conducts long-term monitoring of benthic communities on the Norwegian continental margin, tracking population dynamics, biodiversity indices, and recovery rates after disturbance. We operate a network of 14 autonomous seafloor observatories that transmit data year-round, providing one of the longest continuous ecological time series from the deep ocean.',
  },
]

const publications = [
  { title: 'Chemosynthetic carbon fixation rates at ultra-slow spreading ridges', meta: 'Haugen, K., Stenseth, L., et al.', journal: 'Nature Geoscience', year: '2024' },
  { title: 'High-resolution bathymetry of the Knipovich Ridge axial valley', meta: 'Olsen, M., Brattli, T.', journal: 'Journal of Geophysical Research', year: '2023' },
  { title: 'Novel extremophilic archaea from Loki\'s Castle vent field', meta: 'Andreassen, S., Haugen, K., et al.', journal: 'ISME Journal', year: '2023' },
  { title: 'Benthic recovery trajectories following simulated mining disturbance', meta: 'Lindgren, E., Dahl, R.', journal: 'Deep-Sea Research Part I', year: '2022' },
  { title: 'Atlantic Meridional Overturning Circulation sensitivity to Nordic Seas freshwater', meta: 'Brattli, T., Stenseth, L.', journal: 'Paleoceanography and Paleoclimatology', year: '2022' },
  { title: 'Manganese nodule distribution on the Norwegian Sea abyssal plain', meta: 'Olsen, M., et al.', journal: 'Marine Geology', year: '2021' },
]

export default function Research() {
  return (
    <>
      <div className="page-header">
        <p className="section__label">Research</p>
        <h1 className="page-header__title">Advancing Deep-Ocean Science</h1>
        <p className="page-header__desc">
          Four interconnected research programmes drive our work, from the biology of extreme environments to the geological processes shaping the seafloor.
        </p>
      </div>

      {researchAreas.map((area, i) => (
        <ScrollReveal key={area.label}>
          <div className={`research-block ${i % 2 !== 0 ? 'research-block--reverse' : ''}`}>
            <div className="research-block__image-wrap">
              <img className="research-block__image" src={area.image} alt={area.title} loading="lazy" />
            </div>
            <div className="research-block__content">
              <p className="research-block__label">{area.label}</p>
              <h2 className="research-block__title">{area.title}</h2>
              <p className="research-block__text">{area.text}</p>
            </div>
          </div>
        </ScrollReveal>
      ))}

      <hr className="divider" />

      <ScrollReveal>
        <div className="publications">
          <h2 className="publications__title">Selected Publications</h2>
          <ul className="publications__list">
            {publications.map((pub) => (
              <li className="publications__item" key={pub.title}>
                <p className="publications__item-title">{pub.title}</p>
                <p className="publications__item-meta">
                  {pub.meta} — <span className="pub-journal">{pub.journal}</span>, {pub.year}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>
    </>
  )
}
