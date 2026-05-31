export default function CourseSkeleton({ count = 4 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="col-span-12 sm:col-span-6 lg:col-span-3 h-52 skeleton rounded-tile"
          style={{ animationDelay: `${i * 0.1}s` }}
        />
      ))}
    </>
  )
}
