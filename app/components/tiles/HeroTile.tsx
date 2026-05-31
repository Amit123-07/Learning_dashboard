'use client'

import Tile from './Tile'

interface StatCardProps {
  value: string
  label: string
  color: string
}

function StatCard({ value, label, color }: StatCardProps) {
  return (
    <div className="flex-1 bg-bg-3 border border-border rounded-xl p-3">
      <p className={`text-xl font-bold font-mono ${color}`}>{value}</p>
      <p className="text-xs text-text-2 mt-0.5">{label}</p>
    </div>
  )
}

interface HeroTileProps {
  index: number
}

export default function HeroTile({ index }: HeroTileProps) {
  return (
    <Tile
      index={index}
      colSpan="col-span-12 lg:col-span-8"
      style={{
        background: 'radial-gradient(circle at 15% 50%, rgba(139,92,246,0.07) 0%, transparent 60%), #111118',
      }}
    >
      <p className="text-[11px] font-mono text-text-3 uppercase tracking-[2px] mb-2">Overview</p>
      <h1 className="text-3xl font-bold leading-tight mb-1">
        Welcome back,{' '}
        <span
          className="bg-clip-text text-transparent"
          style={{ backgroundImage: 'linear-gradient(135deg, #8b5cf6, #3b82f6)' }}
        >
          Aryan
        </span>{' '}
        👋
      </h1>
      <p className="text-text-2 text-sm mb-5">
        You have 3 active courses. Keep up the momentum!
      </p>

      <div className="flex gap-3">
        <StatCard value="2,340" label="XP Earned" color="text-glow-blue" />
        <StatCard value="12" label="Lessons Done" color="text-glow-purple" />
        <StatCard value="4.8h" label="This Week" color="text-glow-teal" />
        <StatCard value="94%" label="Avg. Score" color="text-glow-amber" />
      </div>
    </Tile>
  )
}
