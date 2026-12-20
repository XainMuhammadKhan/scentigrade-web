'use client'

import Link from 'next/link'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { useRef, useState, type MouseEvent } from 'react'
import { products } from '../lib/products'
import { filmEase } from './CampaignMotion'
import { EngravedCorners } from './EngravedCorners'

const orbitSpring = { type: 'spring' as const, stiffness: 155, damping: 22, mass: 0.9 }

function getCircularOffset(i: number, active: number, total: number) {
  let diff = (i - active + total) % total
  if (diff > total / 2) diff -= total
  return diff
}

export function PerfumeCarousel() {
  const [index, setIndex] = useState(0)
  const touch = useRef<number | null>(null)
  const reduced = useReducedMotion()

  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const springTiltX = useSpring(tiltX, { stiffness: 180, damping: 22 })
  const springTiltY = useSpring(tiltY, { stiffness: 180, damping: 22 })

  const product = products[index]
  const count = products.length

  function move(step: number) {
    setIndex(current => (current + step + count) % count)
  }

  function handlePointerMove(e: MouseEvent<HTMLElement>) {
    if (reduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    tiltX.set(-py * 16)
    tiltY.set(px * 22)
  }

  function handlePointerLeave() {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <section
      className={`coverflow-stage stage-${product.tone}`}
      aria-label="House favourites 3D showcase"
      aria-roledescription="carousel"
      tabIndex={0}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
      onTouchStart={e => {
        touch.current = e.touches[0].clientX
      }}
      onTouchEnd={e => {
        const distance = touch.current === null ? 0 : e.changedTouches[0].clientX - touch.current
        if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1)
        touch.current = null
      }}
    >
      <EngravedCorners top />
      <EngravedCorners />

      {/* Top header */}
      <div className="coverflow-header">
        <p className="kicker">House favourites · Edition {product.id}</p>
        <div className="coverflow-pills" role="tablist" aria-label="Choose signature">
          {products.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* True 3D Coverflow Orbital Stage */}
      <div className="coverflow-viewport">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={`${product.slug}-bg`}
            className="coverflow-watermark"
            aria-hidden="true"
            initial={reduced ? false : { opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, scale: 1.08, y: -20 }}
            transition={{ duration: reduced ? 0 : 0.45, ease: filmEase }}
          >
            {product.name.split(' ').slice(-1)}
          </motion.span>
        </AnimatePresence>

        {/* Glowing 3D tilted gold orbital pedestal rings */}
        <div className="orbital-pedestal" aria-hidden="true">
          <div className="orbital-ring ring-outer" />
          <div className="orbital-ring ring-inner" />
          <div className="orbital-glow" />
        </div>

        {/* Simultaneous 3D bottles orbiting in perspective */}
        <div className="coverflow-orbit">
          {products.map((p, i) => {
            const offset = getCircularOffset(i, index, count)
            const isCenter = offset === 0
            const isLeft = offset === -1
            const isRight = offset === 1
            const isBack = !isCenter && !isLeft && !isRight

            const x = isCenter ? '0%' : isLeft ? '-95%' : isRight ? '95%' : '0%'
            const scale = isCenter ? 1.12 : isBack ? 0.45 : 0.7
            const rotateY = isCenter ? 0 : isLeft ? 42 : isRight ? -42 : 180
            const rotateZ = isCenter ? 0 : isLeft ? -8 : isRight ? 8 : 0
            const opacity = isCenter ? 1 : isBack ? 0 : 0.52
            const zIndex = isCenter ? 5 : isBack ? 1 : 3

            return (
              <motion.div
                key={p.slug}
                role="button"
                tabIndex={isBack ? -1 : 0}
                className={`orbit-bottle${isCenter ? ' is-center' : ''}`}
                aria-label={isCenter ? `${p.name} (active)` : `Bring ${p.name} to center`}
                onClick={() => setIndex(i)}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setIndex(i)
                  }
                }}
                animate={{
                  x,
                  scale,
                  rotateY: reduced ? 0 : rotateY,
                  rotateZ: reduced ? 0 : rotateZ,
                  opacity,
                }}
                transition={reduced ? { duration: 0 } : orbitSpring}
                style={{
                  zIndex,
                  pointerEvents: isBack ? 'none' : 'auto',
                  transformStyle: 'preserve-3d',
                }}
              >
                <motion.div
                  className="orbit-bottle-inner"
                  style={
                    isCenter && !reduced
                      ? {
                          rotateX: springTiltX,
                          rotateY: springTiltY,
                          transformStyle: 'preserve-3d',
                        }
                      : undefined
                  }
                >
                  <img src={p.image} alt={`${p.name} perfume bottle`} />
                  {!isCenter && <span className="orbit-side-label">{p.name}</span>}
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Bottom Copy + Controls */}
      <div className="coverflow-footer">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={product.slug}
            className="coverflow-info"
            aria-live="polite"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -14 }}
            transition={{ duration: reduced ? 0 : 0.36, ease: filmEase }}
          >
            <h2>{product.name}</h2>
            <p className="coverflow-strap">{product.strapline}</p>
            <p className="favourite-notes-strip">
              {product.top[0]} · {product.heart[0]} · {product.base[0]}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="coverflow-controls">
          <Link className="solid" href={`/products/${product.slug}`}>
            Explore · ${product.price}
          </Link>

          <div className="coverflow-nav">
            <button type="button" aria-label="Previous fragrance" onClick={() => move(-1)}>
              ‹
            </button>
            <div className="stage-pager-track" aria-hidden="true">
              <motion.span
                className="stage-pager-fill"
                animate={{ width: `${((index + 1) / count) * 100}%` }}
                transition={{ duration: reduced ? 0 : 0.35, ease: filmEase }}
              />
            </div>
            <span className="mono">
              0{index + 1} / 0{count}
            </span>
            <button type="button" aria-label="Next fragrance" onClick={() => move(1)}>
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
