'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { EditorialPhoto, filmEase } from '../../CampaignMotion'

export function AtelierSection() {
  const reduced = useReducedMotion()

  return (
    <section className="story" id="atelier">
      <EditorialPhoto
        src="/assets/campaign-atelier.png"
        alt="A perfumer blending fragrant oils in the Scentigrade° atelier"
      />
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 28, rotateX: 8 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reduced ? 0 : 0.65, ease: filmEase }}
        style={{ transformPerspective: 900 }}
      >
        <p className="kicker">Inside the atelier</p>
        <h2>The art of lasting presence</h2>
        <p>
          Our compositions bring together the depth of Arabian perfumery and a distinctly modern hand. Every detail is
          considered, from first impression to final trail.
        </p>
        <Link className="text-link" href="/products/nocturne-oud">
          Explore private oud
        </Link>
      </motion.div>
    </section>
  )
}

export function GiftingSection() {
  const reduced = useReducedMotion()

  return (
    <section className="gift" id="gifting">
      <EditorialPhoto
        src="/assets/campaign-gifting.png"
        alt="Scentigrade° fragrances in a ribboned presentation box"
      />
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 28, rotateX: 8 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reduced ? 0 : 0.65, ease: filmEase }}
        style={{ transformPerspective: 900 }}
      >
        <p className="kicker">Gifting by Scentigrade°</p>
        <h2>A scent to share</h2>
        <p>Discover a signature for someone close to you.</p>
        <Link className="text-link" href="/collections/gift-sets">
          Shop gift sets
        </Link>
      </motion.div>
    </section>
  )
}
