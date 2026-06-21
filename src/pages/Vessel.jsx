import ScrollReveal from '../components/ScrollReveal'

export default function Vessel() {
  return (
    <>
      <section className="vessel-hero">
        <img
          className="vessel-hero__image"
          src="https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=1200&q=80"
          alt="RV Meridian research vessel"
        />
        <div className="vessel-hero__overlay" />
        <div className="vessel-hero__content">
          <p className="vessel-hero__label">The Vessel</p>
          <h1 className="vessel-hero__title">RV Meridian</h1>
        </div>
      </section>

      <ScrollReveal>
        <div className="vessel-specs">
          <p className="vessel-specs__text">
            <strong>RV Meridian</strong> is a purpose-built deep-ocean research vessel, launched in 2016 from the Kleven Maritime shipyard in Ulsteinvik, Norway. At <span className="spec-value">78 metres</span> in length and <span className="spec-value">4,200 gross tonnes</span>, she carries a complement of up to <span className="spec-value">42 crew and scientists</span> on expeditions lasting up to 60 days without resupply.
          </p>

          <p className="vessel-specs__text">
            Her primary asset is the <strong>Hadal-class crewed submersible</strong>, rated to a full ocean depth of <span className="spec-value">11,000 metres</span>. The submersible carries a pilot and two observers in a titanium pressure sphere, with eight hours of life support and a suite of sampling tools, HD cameras, and manipulator arms. RV Meridian also deploys a fleet of <span className="spec-value">6 autonomous underwater vehicles</span> for long-duration surveys and a towed multibeam sonar array capable of sub-metre resolution at depths exceeding 6,000 metres.
          </p>

          <p className="vessel-specs__text">
            The vessel houses four onboard laboratories — wet lab, dry lab, geological processing, and a climate-controlled biological specimen facility. Data infrastructure includes a <span className="spec-value">200TB</span> shipboard storage array, real-time satellite uplink, and dedicated computing for multibeam processing. RV Meridian operates under the Norwegian Maritime Authority and is classed by DNV.
          </p>

          <div className="vessel-specs__grid">
            <div className="vessel-spec-card">
              <p className="vessel-spec-card__label">Length</p>
              <p className="vessel-spec-card__value">78m</p>
            </div>
            <div className="vessel-spec-card">
              <p className="vessel-spec-card__label">Gross Tonnage</p>
              <p className="vessel-spec-card__value">4,200 GT</p>
            </div>
            <div className="vessel-spec-card">
              <p className="vessel-spec-card__label">Max Depth Rating</p>
              <p className="vessel-spec-card__value">11,000m</p>
            </div>
            <div className="vessel-spec-card">
              <p className="vessel-spec-card__label">Crew + Scientists</p>
              <p className="vessel-spec-card__value">42</p>
            </div>
            <div className="vessel-spec-card">
              <p className="vessel-spec-card__label">AUV Fleet</p>
              <p className="vessel-spec-card__value">6 units</p>
            </div>
            <div className="vessel-spec-card">
              <p className="vessel-spec-card__label">Endurance</p>
              <p className="vessel-spec-card__value">60 days</p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </>
  )
}
