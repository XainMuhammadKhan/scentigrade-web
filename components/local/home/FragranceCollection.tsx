'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { filmEase } from '../../CampaignMotion'
import { ProductCard } from '../../global/product'
import { products, type Product } from '../../../lib/products'

const families = ['All scents', 'Amber', 'Floral', 'Woody', 'Oud']
const familyBySlug: Record<string, string> = {
  'velvet-ember': 'Amber',
  'neroli-veil': 'Floral',
  'moss-after-rain': 'Woody',
  'nocturne-oud': 'Oud',
}

export function FragranceCollection({ add }: { add: (product: Product) => void }) {
  const [family, setFamily] = useState('All scents')
  const reduced = useReducedMotion()
  const matches = products.filter(item => family === 'All scents' || familyBySlug[item.slug] === family)

  return (
    <section id="collection" className="collection inset">
      <div className="section-title">
        <h2>The fragrance collection</h2>
        <div className="family-filter" role="group" aria-label="Filter by scent family">
          {families.map(f => (
            <button key={f} aria-pressed={family === f} onClick={() => setFamily(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid fragrance-grid">
        <AnimatePresence mode="popLayout">
          {matches.map((p, index) => (
            <motion.article
              layout={!reduced}
              key={p.slug}
              className="card"
              initial={reduced ? false : { opacity: 0.25, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduced ? 0 : 0.32,
                delay: reduced ? 0 : index * 0.045,
                layout: { duration: 0.45, ease: filmEase },
              }}
            >
              <ProductCard product={p} onAdd={add} />
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
