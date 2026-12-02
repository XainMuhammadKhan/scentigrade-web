'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export const filmEase = [0.22, 1, 0.36, 1] as const

export function FragranceTitle({ name }: { name: string }) {
  const reduced = useReducedMotion()
  return <h1 aria-label={name} className="fragrance-title">
    {name.split(' ').map((word, index) =>
      <span className="word-mask" aria-hidden="true" key={word}>
        <motion.span initial={reduced ? false : { y: '104%', rotate: 4 }}
          animate={{ y: '0%', rotate: 0 }} transition={{ duration: .85, delay: .08 + index * .1, ease: filmEase }}>
          {word}
        </motion.span>
      </span>
    )}
  </h1>
}

export function EditorialPhoto({ src, alt }: { src: string; alt: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  return <div ref={frame} className="editorial-frame">
    <motion.img loading="lazy" src={src} alt={alt} style={{ y: reduced ? 0 : y, scale: reduced ? 1 : 1.15 }} />
  </div>
}
