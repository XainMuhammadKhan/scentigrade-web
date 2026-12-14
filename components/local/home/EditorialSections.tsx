'use client'

import Link from 'next/link'
import { EditorialPhoto } from '../../CampaignMotion'

export function AtelierSection() {
  return (
    <section className="story" id="atelier">
      <EditorialPhoto
        src="/assets/campaign-atelier.png"
        alt="A perfumer blending fragrant oils in the Scentigrade° atelier"
      />
      <div>
        <p className="kicker">Inside the atelier</p>
        <h2>The art of lasting presence</h2>
        <p>
          Our compositions bring together the depth of Arabian perfumery and a distinctly modern hand. Every detail is
          considered, from first impression to final trail.
        </p>
        <Link className="text-link" href="/products/nocturne-oud">
          Explore private oud
        </Link>
      </div>
    </section>
  )
}

export function GiftingSection() {
  return (
    <section className="gift" id="gifting">
      <EditorialPhoto
        src="/assets/campaign-gifting.png"
        alt="Scentigrade° fragrances in a ribboned presentation box"
      />
      <div>
        <p className="kicker">Gifting by Scentigrade°</p>
        <h2>A scent to share</h2>
        <p>Discover a signature for someone close to you.</p>
        <a className="text-link" href="#collection">
          Shop fragrances
        </a>
      </div>
    </section>
  )
}
