'use client'

import Link from 'next/link'
import { EngravedCorners } from './EngravedCorners'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { filmEase, FragranceTitle } from './CampaignMotion'
import { useCurrentOffers } from "../lib/useCurrentOffers"
import { useRef, useState } from 'react'
import { products, type Product } from '../lib/products'
export { FragranceCollection } from './local/home/FragranceCollection'

const artwork: Record<string, {image: string; alt: string}> = {
  'velvet-ember': { image: 'hero', alt: 'A ruby perfume bottle framed by desert stone and drifting oud smoke' },
  'nocturne-oud': { image: 'oud', alt: 'An amber perfume bottle beneath sandstone arches' },
}
const phases = [
  { label: 'Opening', key: 'top' },
  { label: 'Heart', key: 'heart' },
  { label: 'Dry-down', key: 'base' },
] as const

export function NoteExplorer({ product }: { product: Product }) {
  const [phase, setPhase] = useState<typeof phases[number]['key']>('top')
  return <div className="note-console">
    <div className="phase-buttons" role="group" aria-label="Fragrance development">
      {phases.map(item => <button key={item.key} aria-pressed={phase === item.key} onClick={() => setPhase(item.key)}>{item.label}</button>)}
    </div>
    <p key={phase} aria-live="polite">{product[phase].join(' · ')}</p>
  </div>
}

export function CampaignPlayer() {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()
  const hero = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 180, damping: 32 })
  const depth = useTransform(smoothScroll, [0, 1], ['0%', '18%'])
  const touch = useRef<number | null>(null)
  const offers = useCurrentOffers()
  const features = offers.length ? offers : [products[0]]
  const active = index % features.length
  const product = features[active]
  const art = artwork[product.slug]
  const image = art ? '/assets/campaign-' + art.image + '.png' : product.image
  const alt = art?.alt ?? product.name + ' perfume bottle' 
  function select(next: number) {
    setIndex(next)
    setOpen(false)
  }
  return <section className="campaign-player" aria-label={offers.length ? 'Current fragrance offers' : 'Featured fragrance'}>
    <div ref={hero} className="hero" onTouchStart={e => { touch.current = e.touches[0].clientX }} onTouchEnd={e => {
      if (touch.current !== null && Math.abs(e.changedTouches[0].clientX - touch.current) > 70) select((active + (e.changedTouches[0].clientX < touch.current ? 1 : features.length - 1)) % features.length)
      touch.current = null
    }}>
      <motion.div className="hero-film" style={{ y: reduced ? 0 : depth }}>
        <AnimatePresence>
          <motion.img key={image} className="hero-photo" fetchPriority="high"
            src={image} alt={alt}
            initial={reduced ? false : { scale: 1.09, opacity: .35 }}
            animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ opacity: { duration: reduced ? 0 : .5 }, scale: { duration: 1.7, ease: filmEase } }}/>
        </AnimatePresence>
        {!reduced && <motion.div key={image+'-light'} className="film-light" aria-hidden="true"
          initial={{ x: '-130%' }} animate={{ x: '140%' }} transition={{ duration: 1.45, ease: filmEase }}/>}
      </motion.div>
      <EngravedCorners/>
      <div key={product.slug} className="plate-copy">
        <p className="kicker">{offers.length ? 'Current offer ? Save $' + (product.oldPrice! - product.price) : 'Featured fragrance'}</p>
        <FragranceTitle name={product.name}/>
        <motion.p className="intro" initial={reduced ? false : { opacity: .1, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: reduced ? 0 : .22 }}>{product.strapline}</motion.p>
        <Link className="hero-cta" href={'/products/'+product.slug}>{offers.length ? 'Shop for $' + product.price : 'Discover the fragrance'}</Link>
      </div>
      <div className="note-hotspot">
        <button aria-expanded={open} aria-controls="hero-profile" className="hotspot-trigger" onClick={() => setOpen(!open)}><span>{open ? '−' : '+'}</span> Scent profile</button>
        <AnimatePresence>
          {open && (
            <motion.div
              id="hero-profile"
              className="hotspot-panel"
              initial={reduced ? false : { opacity: 0, y: 12, scale: 0.94, rotateX: -12 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: reduced ? 0 : 0.26, ease: filmEase }}
              style={{ transformPerspective: 700, transformOrigin: 'bottom right' }}
            >
              <NoteExplorer product={product}/>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
    <div className="campaign-selector" role="group" aria-label="Choose a featured fragrance">
      <span className="mono">{offers.length ? 'Current offers' : 'Featured fragrance'}</span>
      {features.map((item,i) => <button key={item.slug} aria-pressed={active===i} onClick={() => select(i)}><img src={artwork[item.slug] ? '/assets/campaign-'+artwork[item.slug].image+'.png' : item.image} alt=""/>{item.name}</button>)}
    </div>
  </section>
}

