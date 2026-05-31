import { Suspense } from 'react'
import { createServerClient } from '@/lib/supabase'
import { Course } from '@/types'
import HeroTile from '@/app/components/tiles/HeroTile'
import CourseTile from '@/app/components/tiles/CourseTile'
import ActivityTile from '@/app/components/tiles/ActivityTile'
import StreakTile from '@/app/components/tiles/StreakTile'
import UpNextTile from '@/app/components/tiles/UpNextTile'
import CourseSkeleton from '@/app/components/ui/CourseSkeleton'
import ErrorTile from '@/app/components/ui/ErrorTile'
import BentoGrid from '@/app/components/tiles/BentoGrid'

// Server component that fetches courses
async function CoursesSection() {
  let courses: Course[] = []
  let error: string | null = null

  try {
    const supabase = createServerClient()
    const { data, error: fetchError } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true })

    if (fetchError) throw fetchError
    courses = data || []
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    error = message
    console.error('Supabase fetch error:', message)
  }

  if (error) {
    return <ErrorTile message={error} />
  }

  // Fallback demo data if table is empty
  const displayCourses: Course[] = courses.length > 0 ? courses : [
    { id: '1', title: 'Advanced React Patterns', progress: 75, icon_name: 'Code2', created_at: '' },
    { id: '2', title: 'Machine Learning Fundamentals', progress: 58, icon_name: 'Brain', created_at: '' },
    { id: '3', title: 'Web Security & OWASP Top 10', progress: 42, icon_name: 'Shield', created_at: '' },
    { id: '4', title: 'System Design Mastery', progress: 20, icon_name: 'Server', created_at: '' },
  ]

  return (
    <>
      {displayCourses.map((course, index) => (
        <CourseTile key={course.id} course={course} index={index + 2} />
      ))}
    </>
  )
}

export default function DashboardPage() {
  return (
    <BentoGrid>
      {/* Hero — spans 8 cols */}
      <HeroTile index={0} />

      {/* Streak — spans 4 cols */}
      <StreakTile index={1} />

      {/* Courses — dynamic from Supabase */}
      <Suspense fallback={<CourseSkeleton count={4} />}>
        <CoursesSection />
      </Suspense>

      {/* Activity graph */}
      <ActivityTile index={6} />

      {/* Up Next */}
      <UpNextTile index={7} />
    </BentoGrid>
  )
}
