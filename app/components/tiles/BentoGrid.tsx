export default function BentoGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-12 gap-4 pb-20 md:pb-0">
      {children}
    </div>
  )
}
