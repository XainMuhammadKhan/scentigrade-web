'use client'

import { useRef, useState } from 'react'
import type { Product } from '../lib/products'

const photographs: Record<string, string> = {
  'velvet-ember': '/assets/campaign-hero.png',
  'nocturne-oud': '/assets/campaign-oud.png',
}

export function ProductGallery({ product }: { product: Product }) {
  const slides = [
    { label: 'Bottle', src: product.image, view: 'bottle' },
    { label: 'Bottle detail', src: product.image, view: 'closeup' },
  ]
  if (photographs[product.slug]) slides.push({ label: 'Campaign photograph', src: photographs[product.slug], view: 'photo' })
  const [index, setIndex] = useState(0)
  const start = useRef<number | null>(null)
  const slide = slides[index]
  function advance(step: number) {
    setIndex(current => (current + step + slides.length) % slides.length)
  }
  return <section className="product-gallery" aria-label={product.name + ' image gallery'} aria-roledescription="carousel"
    onKeyDown={event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault()
        advance(event.key === 'ArrowRight' ? 1 : -1)
      }
    }}>
    <div className={'gallery-frame view-' + slide.view}
      onTouchStart={e => { start.current = e.touches[0].clientX }}
      onTouchCancel={() => { start.current = null }}
      onTouchEnd={e => {
        const delta = start.current === null ? 0 : e.changedTouches[0].clientX - start.current
        if (Math.abs(delta) > 50) advance(delta > 0 ? -1 : 1)
        start.current = null
      }}>
      <img src={slide.src} alt={product.name + ' — ' + slide.label} />
      <button type="button" aria-label="Previous image" onClick={() => advance(-1)}>‹</button>
      <button type="button" aria-label="Next image" onClick={() => advance(1)}>›</button>
    </div>
    <div className="gallery-rail" role="group" aria-label="Choose a view">
      {slides.map((item,i) => <button type="button" key={item.view} className={'view-' + item.view} aria-label={item.label} aria-pressed={i===index} onClick={() => setIndex(i)}>
        <img src={item.src} alt=""/>
      </button>)}
      <span aria-live="polite">{slide.label} · {index + 1}/{slides.length}</span>
    </div>
  </section>
}
