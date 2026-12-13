'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ProductGallery } from './ProductGallery'
import { products, type Product } from '../lib/products'
import { BottleNotes } from './BottleNotes'
import { House } from './House'
import { useWishlist } from '../lib/store'

export default function ProductDetail({product:p}:{product:Product}) {
  const [quantity, setQuantity] = useState(1)
  const wishlist = useWishlist()
  const saved = wishlist.has(p.slug)
  return <House>{add => <>
    <section className="detail">
      <ProductGallery key={p.slug} product={p}/>
      <div className="detail-copy">
        <p className="kicker">{p.category} &middot; Extrait de parfum</p>
        <h1>{p.name}</h1>
        <p>{p.description}</p>
        <p className="product-price"><strong>${p.price}</strong> {p.oldPrice && <del>${p.oldPrice}</del>}</p>
        <p className="product-size">Bottle size <strong>{p.size}</strong></p>
        <div className="purchase-row">
          <div className="quantity-picker" role="group" aria-label="Quantity">
            <button type="button" aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity(q => q - 1)}>&minus;</button>
            <output aria-label="Quantity">{quantity}</output>
            <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(q => q + 1)}>+</button>
          </div>
          <button className="solid" onClick={() => add(p, quantity)}>Add to bag</button>
          <button type="button" className="wishlist-pdp-btn" aria-pressed={saved} onClick={() => wishlist.toggle(p.slug)}>
            {saved ? '♥ Saved' : '♡ Wishlist'}
          </button>
        </div>
      </div>
    </section>
    <section className="notes-reveal" aria-labelledby="reveal-heading">
      <h2 id="reveal-heading">Inside the fragrance</h2>
      <BottleNotes key={p.slug} product={p}/>
    </section>
    <section className="details-list"><details><summary>Usage &amp; application</summary><p>Spray onto pulse points and allow the fragrance to dry on skin.</p></details><details><summary>Delivery information</summary><p>Complimentary delivery on orders over $120. Expected delivery within 3–5 business days.</p></details></section>
    <section className="collection inset"><h2>More from the collection</h2><div className="grid related">{products.filter(other => other.slug!==p.slug).map(other => <Link className="card" key={other.slug} href={'/products/'+other.slug}><div className={'bottle '+other.tone}><img loading="lazy" src={other.image} alt={other.name}/></div><div className="card-title"><h3>{other.name}</h3><span>${other.price}</span></div></Link>)}</div></section>
  </>}</House>
}

