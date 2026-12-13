'use client'

import Link from 'next/link'
import { EngravedCorners } from './EngravedCorners'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { filmEase, FragranceTitle } from './CampaignMotion'
import { useCurrentOffers } from "../lib/useCurrentOffers"
import { useRef, useState } from 'react'
import { products, type Product } from '../lib/products'
import { useWishlist } from '../lib/store'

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
        {open && <div id="hero-profile" className="hotspot-panel"><NoteExplorer product={product}/></div>}
      </div>
    </div>
    <div className="campaign-selector" role="group" aria-label="Choose a featured fragrance">
      <span className="mono">{offers.length ? 'Current offers' : 'Featured fragrance'}</span>
      {features.map((item,i) => <button key={item.slug} aria-pressed={active===i} onClick={() => select(i)}><img src={artwork[item.slug] ? '/assets/campaign-'+artwork[item.slug].image+'.png' : item.image} alt=""/>{item.name}</button>)}
    </div>
  </section>
}

const families = ['All scents','Amber','Floral','Woody','Oud']
const familyBySlug: Record<string,string> = { 'velvet-ember':'Amber','neroli-veil':'Floral','moss-after-rain':'Woody','nocturne-oud':'Oud' }

export function FragranceCollection({ add }: { add: (product: Product) => void }) {
  const [family,setFamily] = useState('All scents')
  const reduced = useReducedMotion()
  const wishlist = useWishlist()
  const matches = products.filter(item => family === 'All scents' || familyBySlug[item.slug] === family)
  return <section id="collection" className="collection inset">
    <div className="section-title"><h2>The fragrance collection</h2>
      <div className="family-filter" role="group" aria-label="Filter by scent family">{families.map(f => <button key={f} aria-pressed={family===f} onClick={() => setFamily(f)}>{f}</button>)}</div>
    </div>
    <div className="grid fragrance-grid"><AnimatePresence mode="popLayout">{matches.map((p,index) => {
      const saved = wishlist.has(p.slug)
      return <motion.article layout={!reduced} key={p.slug} className="card"
        initial={reduced ? false : { opacity: .25, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .08 }}
        exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .32, delay: reduced ? 0 : index * .045, layout: { duration: .45, ease: filmEase } }}>
      <div className="card-media-wrap">
        <Link href={'/products/'+p.slug}><div className={'bottle '+p.tone}><img loading="lazy" src={p.image} alt={p.name+' perfume bottle'}/></div></Link>
        <button type="button" className={'wishlist-heart' + (saved ? ' is-saved' : '')} aria-label={saved ? 'Remove '+p.name+' from wishlist' : 'Save '+p.name+' to wishlist'} aria-pressed={saved} onClick={() => wishlist.toggle(p.slug)}>{saved ? '♥' : '♡'}</button>
      </div>
      <Link href={'/products/'+p.slug}><div className="card-title"><h3>{p.name}</h3><span>${p.price}</span></div></Link>
      <p>{p.top[0]} · {p.heart[0]} · {p.base[0]}</p>
      <button className="text-link quick-add" onClick={() => add(p)} aria-label={'Add '+p.name+' to bag'}>Add to bag +</button>
    </motion.article>
    })}</AnimatePresence></div>
  </section>
}

