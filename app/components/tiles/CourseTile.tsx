'use client'

import Tile from './Tile'
import DynamicIcon from '@/app/components/ui/DynamicIcon'
import ProgressBar from '@/app/components/ui/ProgressBar'
import { Course } from '@/types'

const GRADIENTS = [
  'linear-gradient(90deg, #3b82f6, #8b5cf6)',
  'linear-gradient(90deg, #8b5cf6, #ec4899)',
  'linear-gradient(90deg, #14b8a6, #3b82f6)',
  'linear-gradient(90deg, #f59e0b, #ef4444)',
]

const ICON_COLORS = [
  { bg: 'rgba(59,130,246,0.15)', color: '#3b82f6' },
  { bg: 'rgba(139,92,246,0.15)', color: '#8b5cf6' },
  { bg: 'rgba(20,184,166,0.15)', color: '#14b8a6' },
  { bg: 'rgba(245,158,11,0.15)', color: '#f59e0b' },
]

const PCT_COLORS = ['text-glow-blue', 'text-glow-purple', 'text-glow-teal', 'text-glow-amber']

interface CourseTileProps {
  course: Course
  index: number
}

export default function CourseTile({ course, index }: CourseTileProps) {
  const colorIdx = index % 4
  const { bg, color } = ICON_COLORS[colorIdx]
  const gradient = GRADIENTS[colorIdx]
  const pctColor = PCT_COLORS[colorIdx]

  return (
    <Tile index={index} colSpan="col-span-12 sm:col-span-6 lg:col-span-3">
      {/* Icon */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
        style={{ background: bg }}
      >
        <DynamicIcon name={course.icon_name} size={20} className="" style={{ color }} />
      </div>

      <h3 className="text-sm font-medium leading-snug mb-1">{course.title}</h3>
      <p className="text-xs text-text-2 mb-4">Active Course</p>

      <span
        className="inline-block text-[11px] px-2.5 py-0.5 rounded-full mb-4"
        style={{ background: 'rgba(20,184,166,0.12)', color: '#14b8a6', border: '1px solid rgba(20,184,166,0.2)' }}
      >
        ● In Progress
      </span>

      <div>
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs text-text-2">Progress</span>
          <span className={`text-xs font-mono font-medium ${pctColor}`}>{course.progress}%</span>
        </div>
        <ProgressBar value={course.progress} color={gradient} />
      </div>
    </Tile>
  )
}
