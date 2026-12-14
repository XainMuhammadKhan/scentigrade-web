'use client'

import { useState } from 'react'
import { collections, getCollection, getCollectionProducts } from '../../../lib/collections'
import { House } from '../../global/layout'
import { ProductCard } from '../../global/product'
import { ButtonLink, PageHeader } from '../../global/ui'

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name'

export function CollectionPage({ slug = 'all' }: { slug?: string }) {
  const meta = getCollection(slug)
  const baseProducts = getCollectionProducts(slug)
  const [sort, setSort] = useState<SortKey>('featured')

  const sorted = [...baseProducts].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price
    if (sort === 'price-desc') return b.price - a.price
    if (sort === 'name') return a.name.localeCompare(b.name)
    return 0
  })

  const quickTabs = collections.slice(0, 8)

  return (
    <House>
      {add => (
        <section className="page-shell collection-page">
          <PageHeader kicker={meta.kicker} title={meta.title} lead={meta.description} />

          <div className="collection-toolbar">
            <div className="collection-tabs" role="navigation" aria-label="Browse collections">
              {quickTabs.map(c => (
                <ButtonLink key={c.slug} href={`/collections/${c.slug}`} variant="pill" active={c.slug === meta.slug}>
                  {c.title}
                </ButtonLink>
              ))}
            </div>

            <label className="sort-picker">
              <span className="mono">Sort</span>
              <select value={sort} onChange={e => setSort(e.target.value as SortKey)} aria-label="Sort fragrances">
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </label>
          </div>

          <div className="grid fragrance-grid">
            {sorted.map(p => (
              <article key={p.slug} className="card">
                <ProductCard product={p} onAdd={add} showOldPrice />
              </article>
            ))}
          </div>
        </section>
      )}
    </House>
  )
}
