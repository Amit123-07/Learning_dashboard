'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { clsx } from 'clsx'

interface TileProps {
  children: ReactNode
  className?: string
  index?: number
  colSpan?: string
  style?: React.CSSProperties
}

export default function Tile({
  children,
  className,
  index = 0,
  colSpan = 'col-span-12 md:col-span-6 lg:col-span-4',
  style,
}: TileProps) {
  return (
    <motion.article
      className={clsx(
        'relative overflow-hidden rounded-tile bg-bg-2 border border-border p-6',
        colSpan,
        className
      )}
      style={style}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.34, 1.56, 0.64, 1],
      }}
      whileHover={{
        scale: 1.015,
        borderColor: '#3a3a52',
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }}
    >
      {/* Mesh texture */}
      <div className="mesh-bg" aria-hidden="true" />
      {/* Grain texture */}
      <div className="grain-bg absolute inset-0 pointer-events-none rounded-tile" aria-hidden="true" />
      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 opacity-0 pointer-events-none rounded-tile"
        style={{
          background: 'radial-gradient(circle at 50% 0%, rgba(139,92,246,0.06) 0%, transparent 70%)',
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        aria-hidden="true"
      />
      <div className="relative z-10">
        {children}
      </div>
    </motion.article>
  )
}
