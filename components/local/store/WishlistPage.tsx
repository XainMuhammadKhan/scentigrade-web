'use client'

import { useState } from 'react'
import { useWishlist } from '../../../lib/store'
import { House } from '../../global/layout'
import { ProductCard } from '../../global/product'
import { Button, ButtonLink, EmptyState, PageHeader } from '../../global/ui'

export function WishlistPage() {
  const wishlist = useWishlist()
  const [copied, setCopied] = useState(false)

  function copyShareLink() {
    if (typeof window === 'undefined') return
    navigator.clipboard?.writeText(window.location.href).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2400)
  }

  return (
    <House>
      {add => (
        <section className="page-shell">
          <PageHeader
            kicker="Saved Signatures"
            title="Your Wishlist"
            lead="Keep track of the extraits, ouds, and gift sets you want to revisit."
            action={
              wishlist.items.length > 0 ? (
                <Button variant="text" onClick={copyShareLink}>
                  {copied ? 'Link copied' : 'Share wishlist'}
                </Button>
              ) : undefined
            }
          />

          {wishlist.items.length === 0 ? (
            <EmptyState message="Your wishlist is currently empty.">
              <ButtonLink variant="solid" href="/collections/all">
                Explore fragrances
              </ButtonLink>
            </EmptyState>
          ) : (
            <div className="grid fragrance-grid">
              {wishlist.items.map(p => (
                <article key={p.slug} className="card">
                  <ProductCard
                    product={p}
                    showWishlist={false}
                    footerAction={
                      <div className="wishlist-card-actions">
                        <button className="text-link quick-add" onClick={() => add(p)}>
                          Add to bag +
                        </button>
                        <Button variant="inline" onClick={() => wishlist.toggle(p.slug)}>
                          Remove
                        </Button>
                      </div>
                    }
                  />
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </House>
  )
}
