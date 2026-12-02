'use client'

import Link from 'next/link'
import { EngravedCorners } from './EngravedCorners'
import { useRef, useState } from 'react'
import { products } from '../lib/products'

export function PerfumeCarousel() {
  const [index, setIndex] = useState(0)
  const touch = useRef<number | null>(null)
  const product = products[index]
  const count = products.length
  function move(step: number) {
    setIndex(current => (current + step + count) % count)
  }
  return <section className={'perfume-stage stage-' + product.tone} aria-label="House favourites" aria-roledescription="carousel" tabIndex={0}
    onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}
    onTouchStart={e => { touch.current = e.touches[0].clientX }}
    onTouchEnd={e => {
      const distance = touch.current === null ? 0 : e.changedTouches[0].clientX - touch.current
      if (Math.abs(distance) > 60) move(distance > 0 ? -1 : 1)
      touch.current = null
    }}>
    <div className="favourite-copy" aria-live="polite">
      <p className="kicker">House favourites</p>
      <h2>{product.name}</h2>
      <p>{product.strapline}</p>
      <Link className="text-link" href={'/products/' + product.slug}>Explore fragrance · ${product.price}</Link>
    </div>
    <div className="bottle-theatre" aria-hidden="true">
      <span>{product.name.split(' ').slice(-1)}</span>
      <img key={product.slug} src={product.image} alt=""/>
    </div>
    <div className="perfume-wheel" role="group" aria-label="Select fragrance">
      {products.map((p, i) => {
        const slot = (i - index + count) % count
        return <button key={p.slug} className={'wheel-slot slot-' + slot} aria-label={p.name} aria-pressed={i === index} onClick={() => setIndex(i)}><img src={p.image} alt=""/></button>
      })}
    </div>
    <EngravedCorners top/>
    <EngravedCorners/>
    <div className="stage-pager"><button aria-label="Previous fragrance" onClick={() => move(-1)}>‹</button><span>{index + 1} / {count}</span><button aria-label="Next fragrance" onClick={() => move(1)}>›</button></div>
  </section>
}
