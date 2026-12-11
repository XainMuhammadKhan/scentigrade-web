'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import type { Product } from '../lib/products'

const tiers = [
  { key: 'top', label: 'Top notes' },
  { key: 'heart', label: 'Heart notes' },
  { key: 'base', label: 'Base notes' },
] as const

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
  const [open, setOpen] = useState(false)
  const notesId = product.slug + '-unboxed-notes'

  const drag = useRef<{ id: number; x: number; y: number; width: number } | null>(null)

  const cartonFront = useRef<HTMLSpanElement>(null)
  const bottleDrag = useRef<{ id: number; x: number; y: number } | null>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const [overBox, setOverBox] = useState(false)
  const [placing, setPlacing] = useState(false)

  useEffect(() => {
    if (!placing) return
    const timer = window.setTimeout(() => {
      setOpen(false)
      setPlacing(false)
      setPosition({ x: 0, y: 0 })
    }, 260)
    return () => window.clearTimeout(timer)
  }, [placing])

  function pickUp(event: PointerEvent<HTMLImageElement>) {
    if (!open || placing || !event.isPrimary || event.button !== 0) return
    bottleDrag.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
  }

  function moveBottle(event: PointerEvent<HTMLImageElement>, release = false) {
    const start = bottleDrag.current
    const box = cartonFront.current?.getBoundingClientRect()
    if (!start || start.id !== event.pointerId || !box) return
    const x = event.clientX - start.x
    const y = event.clientY - start.y
    const inside = event.clientX >= box.left && event.clientX <= box.right &&
      event.clientY >= box.top && event.clientY <= box.bottom
    if (!release) {
      setPosition({ x, y })
      setOverBox(inside)
      return
    }
    bottleDrag.current = null
    setDragging(false)
    setOverBox(false)
    if (inside) {
      const bottle = event.currentTarget.getBoundingClientRect()
      setPosition(current => ({
        x: current.x + box.left + box.width / 2 - bottle.left - bottle.width / 2,
        y: current.y + box.top + box.height / 2 - bottle.top - bottle.height / 2,
      }))
      setPlacing(true)
    } else {
      setPosition({ x: 0, y: 0 })
    }
  }

  function cancelBottle(event: PointerEvent<HTMLImageElement>) {
    if (bottleDrag.current?.id !== event.pointerId) return
    bottleDrag.current = null
    setDragging(false)
    setOverBox(false)
    setPosition({ x: 0, y: 0 })
  }

  function startCut(event: PointerEvent<HTMLButtonElement>) {
    if (open || !event.isPrimary || event.button !== 0) return
    const seal = event.currentTarget
    const bounds = seal.getBoundingClientRect()
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, width: bounds.width }
    seal.setPointerCapture(event.pointerId)
    seal.style.setProperty('--cut-left', (event.clientX - bounds.left) / bounds.width * 100 + '%')
  }

  function cut(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current
    if (!start || event.pointerId !== start.id) return
    const delta = event.clientX - start.x
    const travel = Math.abs(delta)
    const seal = event.currentTarget
    if (Math.abs(event.clientY - start.y) > 32 && Math.abs(event.clientY - start.y) > travel) {
      resetCut(seal)
      return
    }
    seal.style.setProperty('--cut-direction', delta < 0 ? '-100%' : '0%')
    seal.style.setProperty('--cut-width', Math.min(100, travel / start.width * 100) + '%')
    if (travel >= start.width * .46) {
      resetCut(seal)
      setOpen(true)
    }
  }

  function resetCut(seal: HTMLButtonElement) {
    drag.current = null
    seal.style.removeProperty('--cut-width')
  }

  return <div className="unboxing" data-open={open} data-dragging={dragging} data-over-box={overBox} data-placing={placing}>
    <div className="unbox-scene">
      <div className="unbox-floor" aria-hidden="true"/>
      <div className="unbox-rig">
        <img className="unbox-bottle" src={product.image} alt={product.name + ' perfume bottle'}
          draggable={false} style={{ translate: position.x + 'px ' + position.y + 'px' }}
          onPointerDown={pickUp} onPointerMove={e => moveBottle(e)} onPointerUp={e => moveBottle(e, true)}
          onPointerCancel={cancelBottle} onLostPointerCapture={cancelBottle}/>
        <div className="unbox-carton">
          <span className="carton-side"/>
          <span className="carton-lid"/>
          <span ref={cartonFront} className="carton-front" aria-hidden="true">
            <span>Scentigrade&deg;</span><strong>{product.name}</strong><small>Extrait de parfum</small>
          </span>
          <button type="button" className="carton-seal" aria-label="Break the seal" aria-controls={notesId}
            disabled={open} onPointerDown={startCut} onPointerMove={cut}
            onPointerUp={e => { cut(e); resetCut(e.currentTarget) }}
            onLostPointerCapture={e => resetCut(e.currentTarget)}
            onClick={e => { if (e.detail === 0) setOpen(true) }}>
            <span className="seal-foil" aria-hidden="true"/><span className="seal-cut" aria-hidden="true"/>
          </button>
        </div>
      </div>
      <div id={notesId} className="unbox-notes" aria-hidden={!open}>
        {tiers.map(tier => <div className={'unbox-note tier-' + tier.key} key={tier.key}>
          <h3>{tier.label}</h3>
          <ul>{product[tier.key].map(note => <li key={note}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.15" aria-hidden="true"><path d={motifFor(note)}/></svg>
            {note}
          </li>)}</ul>
        </div>)}
      </div>
      <p className="seal-hint">{open ? (overBox ? 'Release to reseal' : 'Drag the bottle into the box to reseal') : 'Swipe across the gold seal'}</p>
      <button className="scene-trigger" type="button" disabled={placing || dragging} aria-expanded={open} aria-controls={notesId} onClick={() => setOpen(current => !current)}>
        {open ? 'Reseal the box' : 'Break seal'}
      </button>
    </div>
  </div>
}
