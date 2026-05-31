import Tile from './Tile'
import { PlayCircle } from 'lucide-react'

const LESSONS = [
  { title: 'Hooks & Context API', course: 'React Patterns · Lesson 8' },
  { title: 'Neural Networks 101', course: 'ML Fundamentals · Lesson 5' },
  { title: 'SQL Injection Deep Dive', course: 'Web Security · Lesson 3' },
]

export default function UpNextTile({ index }: { index: number }) {
  return (
    <Tile index={index} colSpan="col-span-12 lg:col-span-4">
      <p className="text-[11px] font-mono text-text-3 uppercase tracking-[2px] mb-3">Up Next</p>

      <div className="flex flex-col gap-2">
        {LESSONS.map((lesson, i) => (
          <article
            key={i}
            className="bg-bg-3 border border-border rounded-xl p-3 flex items-center gap-3 hover:border-[#3a3a52] transition-colors duration-200"
          >
            <PlayCircle size={18} className="text-glow-purple flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{lesson.title}</p>
              <p className="text-[11px] text-text-2 mt-0.5">{lesson.course}</p>
            </div>
          </article>
        ))}
      </div>
    </Tile>
  )
}
