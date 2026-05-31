import CourseSkeleton from '@/app/components/ui/CourseSkeleton'
import BentoGrid from '@/app/components/tiles/BentoGrid'

export default function Loading() {
  return (
    <BentoGrid>
      {/* Hero skeleton */}
      <div className="col-span-12 lg:col-span-8 h-48 skeleton rounded-tile" />
      {/* Streak skeleton */}
      <div className="col-span-12 lg:col-span-4 h-48 skeleton rounded-tile" />
      {/* Course skeletons */}
      <CourseSkeleton count={4} />
      {/* Activity skeleton */}
      <div className="col-span-12 lg:col-span-8 h-56 skeleton rounded-tile" />
      {/* Up next skeleton */}
      <div className="col-span-12 lg:col-span-4 h-56 skeleton rounded-tile" />
    </BentoGrid>
  )
}
