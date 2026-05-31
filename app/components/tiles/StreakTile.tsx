'use client'

import { useEffect, useState } from 'react'
import Tile from './Tile'

const STREAK_DAYS = 21
// 28 days grid (4 weeks)
const GRID = Array.from({ length: 28 }, (_, i) => i < STREAK_DAYS)

export default function StreakTile({ index }: { index: number }) {
  const [displayed, setDisplayed] = useState(0)

  useEffect(() => {
    let cur = 0
    const id = setInterval(() => {
      cur++
      setDisplayed(cur)
      if (cur >= STREAK_DAYS) clearInterval(id)
    }, 40)
    return () => clearInterval(id)
  }, [])

  return (
    <Tile index={index} colSpan="col-span-12 lg:col-span-4">
      <p className="text-[11px] font-mono text-text-3 uppercase tracking-[2px] mb-2">Daily Streak</p>
      <p
        className="text-5xl font-bold font-mono leading-none"
        style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
      >
        {displayed}
      </p>
      <p className="text-text-2 text-sm mt-1 mb-4">days in a row 🔥</p>

      {/* 4-week grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={i} className="text-[10px] text-text-3 text-center font-mono">{d}</span>
        ))}
        {GRID.map((active, i) => (
          <div
            key={i}
            className="h-7 rounded-md transition-all duration-300"
            style={{
              background: active
                ? i >= 18
                  ? '#8b5cf6'
                  : 'rgba(139,92,246,0.5)'
                : '#16161f',
              transitionDelay: `${i * 20}ms`,
            }}
          />
        ))}
      </div>
    </Tile>
  )
}
