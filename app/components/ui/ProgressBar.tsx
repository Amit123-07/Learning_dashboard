'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface ProgressBarProps {
  value: number
  color?: string
}

export default function ProgressBar({ value, color = 'linear-gradient(90deg, #3b82f6, #8b5cf6)' }: ProgressBarProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref}>
      <div className="h-1.5 bg-bg-4 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.34, 1.2, 0.64, 1] }}
        />
      </div>
    </div>
  )
}
