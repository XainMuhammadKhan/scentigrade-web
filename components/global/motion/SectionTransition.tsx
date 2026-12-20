'use client'

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

export function ScrollProgress() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 })

  if (reduced) return null

  return <motion.div className="scroll-progress-rail" aria-hidden="true" style={{ scaleX }} />
}

/**
 * Pins the hero/backdrop chapter while scrolling past it so the next section
 * physically rises up and overlaps over it ("one part moving into another").
 */
export function StickyBackdropStage({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 28, mass: 0.35 })
  const scale = useTransform(smooth, [0, 1], [1, 0.87])
  const opacity = useTransform(smooth, [0, 0.85, 1], [1, 0.38, 0.18])
  const y = useTransform(smooth, [0, 1], ['0%', '8%'])

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <div ref={ref} className={`sticky-backdrop-wrap ${className}`.trim()}>
      <motion.div className="sticky-backdrop-inner" style={{ scale, opacity, y }}>
        {children}
      </motion.div>
    </div>
  )
}

/**
 * Rises over the previous section with an expanding curved gold-rimmed top edge
 * (36px radius -> 0px full-bleed) and subtle 3D scale-in.
 */
export function ChapterStage({
  children,
  className = '',
  overlap = true,
  zIndex = 2,
}: {
  children: ReactNode
  className?: string
  overlap?: boolean
  zIndex?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.2'],
  })

  const smooth = useSpring(scrollYProgress, { stiffness: 170, damping: 28, mass: 0.35 })
  const scale = useTransform(smooth, [0, 1], [0.92, 1])
  const borderRadius = useTransform(smooth, [0, 1], [38, 0])
  const y = useTransform(smooth, [0, 1], [60, 0])

  if (reduced) {
    return (
      <div className={`rising-chapter ${className}`.trim()} style={{ zIndex }}>
        {children}
      </div>
    )
  }

  return (
    <div
      ref={ref}
      className={`rising-chapter-wrap${overlap ? ' is-overlap' : ''} ${className}`.trim()}
      style={{ zIndex }}
    >
      <motion.div
        className="rising-chapter"
        style={{
          scale,
          y,
          borderTopLeftRadius: borderRadius,
          borderTopRightRadius: borderRadius,
          transformOrigin: '50% 0%',
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}

/**
 * Scroll-reactive kinetic gold ribbon bridging chapters.
 */
export function KineticMarquee({ items }: { items: string[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])

  return (
    <div ref={ref} className="kinetic-ribbon" aria-hidden="true">
      <motion.div className="kinetic-ribbon-track" style={reduced ? undefined : { x }}>
        {[0, 1, 2].map(copy => (
          <div key={copy} className="kinetic-ribbon-group">
            {items.map(item => (
              <span key={`${copy}-${item}`}>{item}</span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
