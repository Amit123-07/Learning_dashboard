'use client'

import { useMemo } from 'react'
import Tile from './Tile'

function generateActivityData(weeks = 26) {
  return Array.from({ length: weeks }, () =>
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
  )
}

const LEVELS = [
  '#16161f',
  'rgba(139,92,246,0.2)',
  'rgba(139,92,246,0.4)',
  'rgba(139,92,246,0.65)',
  '#8b5cf6',
]

export default function ActivityTile({ index }: { index: number }) {
  const data = useMemo(() => generateActivityData(26), [])

  return (
    <Tile index={index} colSpan="col-span-12 lg:col-span-8">
      <p className="text-[11px] font-mono text-text-3 uppercase tracking-[2px] mb-1">Activity</p>
      <h2 className="text-base font-medium mb-4">26-Week Contribution Graph</h2>

      <section aria-label="Activity heatmap" className="flex gap-1">
        {data.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1 flex-1">
            {week.map((level, di) => (
              <div
                key={di}
                className="rounded-sm"
                style={{
                  height: 14,
                  background: LEVELS[level],
                  transition: `opacity 0.3s ease ${(wi * 7 + di) * 5}ms`,
                }}
                title={`Level ${level}`}
              />
            ))}
          </div>
        ))}
      </section>

      {/* Legend */}
      <div className="flex items-center gap-2 mt-4">
        <span className="text-xs text-text-3">Less</span>
        {LEVELS.map((c, i) => (
          <div key={i} className="w-3 h-3 rounded-sm" style={{ background: c }} />
        ))}
        <span className="text-xs text-text-3">More</span>
      </div>
    </Tile>
  )
}
