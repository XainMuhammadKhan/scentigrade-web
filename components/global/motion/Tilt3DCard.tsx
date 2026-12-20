'use client'

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { MouseEvent, ReactNode } from 'react'

type Tilt3DCardProps = {
  children: ReactNode
  className?: string
  maxTilt?: number
}

export function Tilt3DCard({ children, className = '', maxTilt = 9 }: Tilt3DCardProps) {
  const reduced = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(50)

  const rotateX = useSpring(rawX, { stiffness: 260, damping: 24 })
  const rotateY = useSpring(rawY, { stiffness: 260, damping: 24 })
  const sheen = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(252, 246, 186, 0.18), transparent 58%)`

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (reduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rawX.set((0.5 - py) * maxTilt * 2)
    rawY.set((px - 0.5) * maxTilt * 2)
    glareX.set(px * 100)
    glareY.set(py * 100)
  }

  function handleLeave() {
    rawX.set(0)
    rawY.set(0)
    glareX.set(50)
    glareY.set(50)
  }

  if (reduced) {
    return <div className={`tilt-card ${className}`.trim()}>{children}</div>
  }

  return (
    <motion.div
      className={`tilt-card ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 950,
        transformStyle: 'preserve-3d',
      }}
    >
      <motion.div className="tilt-sheen" aria-hidden="true" style={{ background: sheen }} />
      {children}
    </motion.div>
  )
}
