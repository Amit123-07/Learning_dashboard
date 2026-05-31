import * as Icons from 'lucide-react'

interface DynamicIconProps {
  name: string
  size?: number
  className?: string
}

export default function DynamicIcon({ name, size = 20, className }: DynamicIconProps) {
  const IconComponent = (Icons as Record<string, Icons.LucideIcon>)[name]
  if (!IconComponent) return <Icons.BookOpen size={size} className={className} />
  return <IconComponent size={size} className={className} />
}
