'use client'

import { useRef, useState, type CSSProperties } from 'react'
import type { Product } from '../lib/products'

const tiers = [
  { key: 'top', label: 'Top notes' },
  { key: 'heart', label: 'Heart notes' },
  { key: 'base', label: 'Base notes' },
] as const

type Tier = typeof tiers[number]['key']

const motifs = {
  flower: 'M12 10C6 0 4 10 9 12C-1 11 4 19 10 15C6 24 15 23 14 16C21 23 25 14 16 13C25 8 18 2 14 10ZM11 13a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  leaf: 'M4 20C1 10 8 4 21 3C20 16 15 22 4 20ZM4 20L17 7M10 14V9M10 14H15',
  citrus: 'M3 10L21 7A9 9 0 1 1 3 10ZM5 12L19 10M12 11L8 17M12 11L13 18M12 11L17 15',
  wood: 'M4 17L15 4C17 2 23 6 21 9L10 21M5 16C1 16 3 23 8 22C13 21 9 14 5 16ZM10 14L16 7M12 15L18 9',
  spice: 'M8 13a3 3 0 1 0 0 6a3 3 0 1 0 0-6ZM16 11a3 3 0 1 0 0 6a3 3 0 1 0 0-6ZM12 18a2 2 0 1 0 0 4a2 2 0 1 0 0-4ZM9 13Q9 6 16 3M16 11Q13 6 16 3',
  resin: 'M12 2C11 7 5 11 5 15a7 7 0 0 0 14 0C19 11 14 7 12 2ZM8 15q0 4 4 4',
}

function motifFor(note: string) {
  if (/rose|jasmine|blossom|neroli|orris|violet/i.test(note)) return motifs.flower
  if (/bergamot|mandarin|plum/i.test(note)) return motifs.citrus
  if (/wood|oud|cedar|vetiver/i.test(note)) return motifs.wood
  if (/pepper|saffron/i.test(note)) return motifs.spice
  if (/leaf|tea|moss|sage|patchouli|petitgrain/i.test(note)) return motifs.leaf
  return motifs.resin
}

export function BottleNotes({ product }: { product: Product }) {
  const [selected, setSelected] = useState<Tier | null>(null)
  const [hovered, setHovered] = useState<Tier | null>(null)
  const swipeStart = useRef<number | null>(null)
  const swiped = useRef(false)
  const active = hovered ?? selected
  // Cuts follow the neck seam and fall below the label on both bottle silhouettes.
  const tall = product.slug === 'nocturne-oud'
  const style = {
    '--bottle-art': 'url("' + product.image + '")',
    '--bottle-ratio': tall ? 282 / 561 : 153 / 300.5,
    '--neck': tall ? 120 / 561 : 62 / 300.5,
    '--base-start': .81,
  } as CSSProperties

  return <section className="bottle-notes" style={style} aria-labelledby="bottle-notes-title">
    <header className="bottle-notes-heading">
      <p className="kicker">{product.name}</p>
      <h2 id="bottle-notes-title">Fragrance <em>architecture</em></h2>
      <p>Select a layer of the bottle to discover its notes.</p>
    </header>
    <div className="bottle-diagram" onPointerLeave={() => setHovered(null)}>
      {tiers.map(item => <button type="button" key={item.key}
        className={'note-layer layer-' + item.key}
        aria-label={item.label} aria-controls={product.slug + "-" + item.key + "-ingredients"} aria-describedby={active === item.key ? product.slug + "-" + item.key + "-ingredients" : undefined} aria-expanded={active === item.key}
        onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(item.key) }}
        onPointerDown={e => { swipeStart.current = e.clientX; swiped.current = false; e.currentTarget.setPointerCapture(e.pointerId) }}
        onPointerCancel={() => { swipeStart.current = null }}
        onPointerUp={e => {
          if (swipeStart.current !== null && Math.abs(e.clientX - swipeStart.current) > 24) {
            setSelected(item.key)
            setHovered(null)
            swiped.current = true
          }
          swipeStart.current = null
        }}
        onClick={() => {
          setHovered(null)
          if (!swiped.current) setSelected(current => current === item.key ? null : item.key)
          swiped.current = false
        }}>
        <span className="bottle-window">
          <span className="note-interior" id={product.slug + "-" + item.key + "-ingredients"} aria-hidden={active !== item.key}>
            {product[item.key].map(note => <span className="interior-ingredient" key={note}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={motifFor(note)}/></svg>
              {note}
            </span>)}
          </span>
          <span className="bottle-slice" aria-hidden="true"/>
        </span>
        <span className="note-leader" aria-hidden="true"/>
        <span className="layer-label">{item.label}<span aria-hidden="true">{active === item.key ? '−' : '+'}</span></span>
      </button>)}
    </div>
  </section>
}
