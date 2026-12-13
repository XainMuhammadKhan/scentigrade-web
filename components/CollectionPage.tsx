'use client'

import Link from 'next/link'
import { useState } from 'react'
import { House } from './House'
import { collections, getCollection, getCollectionProducts } from '../lib/collections'
import { useWishlist } from '../lib/store'

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name'

export function CollectionPage({ slug = 'all' }: { slug?: string }) {
  const meta = getCollection(slug)
  const baseProducts = getCollectionProducts(slug)
  const wishlist = useWishlist()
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
          <div className="page-header">
            <p className="kicker">{meta.kicker}</p>
            <h1>{meta.title}</h1>
            <p className="page-lead">{meta.description}</p>
          </div>

          <div className="collection-toolbar">
            <div className="collection-tabs" role="navigation" aria-label="Browse collections">
              {quickTabs.map(c => (
                <Link key={c.slug} href={`/collections/${c.slug}`} className={`pill-link${c.slug === meta.slug ? ' is-active' : ''}`}>
                  {c.title}
                </Link>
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
            {sorted.map(p => {
              const saved = wishlist.has(p.slug)
              return (
                <article key={p.slug} className="card">
                  <div className="card-media-wrap">
                    <Link href={`/products/${p.slug}`}>
                      <div className={'bottle ' + p.tone}>
                        <img loading="lazy" src={p.image} alt={`${p.name} perfume bottle`} />
                      </div>
                    </Link>
                    <button
                      type="button"
                      className={`wishlist-heart${saved ? ' is-saved' : ''}`}
                      aria-label={saved ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
                      aria-pressed={saved}
                      onClick={() => wishlist.toggle(p.slug)}
                    >
                      {saved ? '♥' : '♡'}
                    </button>
                  </div>
                  <Link href={`/products/${p.slug}`}>
                    <div className="card-title">
                      <h3>{p.name}</h3>
                      <span>
                        ${p.price}
                        {p.oldPrice ? <del className="card-old-price"> ${p.oldPrice}</del> : null}
                      </span>
                    </div>
                  </Link>
                  <p>
                    {p.top[0]} · {p.heart[0]} · {p.base[0]}
                  </p>
                  <button className="text-link quick-add" onClick={() => add(p)} aria-label={`Add ${p.name} to bag`}>
                    Add to bag +
                  </button>
                </article>
              )
            })}
          </div>
        </section>
      )}
    </House>
  )
}
