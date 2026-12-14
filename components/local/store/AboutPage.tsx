'use client'

import { House } from '../../global/layout'
import { ButtonLink, PageHeader } from '../../global/ui'

export function AboutPage() {
  return (
    <House>
      {() => (
        <section className="page-shell">
          <PageHeader
            kicker="The House of Scentigrade°"
            title="Where Fragrance Becomes Legacy"
            lead="Born from the intersection of Arabian perfumery heritage and contemporary architectural restraint, Scentigrade° crafts high-concentration extraits built for lasting presence."
          />

          <div className="about-feature-grid">
            <div className="info-card">
              <p className="kicker">01 · Rare Materials</p>
              <h3>Sourced Without Compromise</h3>
              <p>
                From aged Cambodian oud and smoked damask rose to hand-harvested saffron and oakmoss, every composition
                begins with raw ingredients of exceptional purity.
              </p>
            </div>
            <div className="info-card">
              <p className="kicker">02 · Maceration &amp; Concentration</p>
              <h3>Extrait de Parfum Depth</h3>
              <p>
                Each batch rests in darkened vessels so top, heart, and base accords marry seamlessly — delivering an
                unmistakable trail that evolves on skin for over 12 hours.
              </p>
            </div>
            <div className="info-card">
              <p className="kicker">03 · Authenticated Craft</p>
              <h3>Sealed at the Atelier</h3>
              <p>
                Every Scentigrade° flacon is finished with our metallic foil seal and verifiable batch number so
                collectors always receive genuine compositions.
              </p>
            </div>
          </div>

          <div className="about-cta-band">
            <h2>Explore the current collection</h2>
            <ButtonLink variant="solid" href="/collections/all">
              Shop all fragrances
            </ButtonLink>
          </div>
        </section>
      )}
    </House>
  )
}
