'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Product } from '../../../lib/products'
import { Tilt3DCard } from '../motion'
import { WishlistButton } from './WishlistButton'

type ProductCardProps = {
  product: Product
  onAdd?: (product: Product) => void
  showWishlist?: boolean
  showOldPrice?: boolean
  showNotes?: boolean
  footerAction?: ReactNode
}

export function ProductCard({
  product: p,
  onAdd,
  showWishlist = true,
  showOldPrice = false,
  showNotes = true,
  footerAction,
}: ProductCardProps) {
  return (
    <>
      <Tilt3DCard className="card-media-wrap" maxTilt={14}>
        <Link href={`/products/${p.slug}`}>
          <div className={`bottle ${p.tone}`}>
            <img loading="lazy" src={p.image} alt={`${p.name} perfume bottle`} />
          </div>
        </Link>
        {showWishlist && <WishlistButton slug={p.slug} productName={p.name} />}
      </Tilt3DCard>

      <Link href={`/products/${p.slug}`}>
        <div className="card-title">
          <h3>{p.name}</h3>
          <span>
            ${p.price}
            {showOldPrice && p.oldPrice ? <del className="card-old-price"> ${p.oldPrice}</del> : null}
          </span>
        </div>
      </Link>

      {showNotes && (
        <p>
          {p.top[0]} · {p.heart[0]} · {p.base[0]}
        </p>
      )}

      {footerAction ??
        (onAdd ? (
          <button className="text-link quick-add" onClick={() => onAdd(p)} aria-label={`Add ${p.name} to bag`}>
            Add to bag +
          </button>
        ) : null)}
    </>
  )
}
