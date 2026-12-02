'use client'

import Link from 'next/link'
import { products, type Product } from '../lib/products'
import { BottleNotes } from './BottleNotes'
import { House } from './House'

export default function ProductDetail({product:p}:{product:Product}) {
  return <House>{add => <>
    <section className="detail"><p className="kicker">{p.category} · Extrait de parfum</p><h1>{p.name}</h1><img className="detail-bottle" src={p.image} alt={p.name+' perfume bottle'}/><p>{p.strapline}</p><small>{p.size} · {p.oldPrice && <del>${p.oldPrice}</del>} ${p.price}</small><button className="solid" onClick={() => add(p)}>Add to bag</button></section>
    <BottleNotes key={p.slug} product={p}/>
    <section className="details-list"><details><summary>About the composition</summary><p>{p.description}</p></details><details><summary>Usage &amp; application</summary><p>Spray onto pulse points and allow the fragrance to dry on skin.</p></details><details><summary>Delivery information</summary><p>Complimentary delivery on orders over $120. Expected delivery within 3–5 business days.</p></details></section>
    <section className="collection inset"><h2>More from the collection</h2><div className="grid related">{products.filter(other => other.slug!==p.slug).map(other => <Link className="card" key={other.slug} href={'/products/'+other.slug}><div className={'bottle '+other.tone}><img loading="lazy" src={other.image} alt={other.name}/></div><div className="card-title"><h3>{other.name}</h3><span>${other.price}</span></div></Link>)}</div></section>
  </>}</House>
}

