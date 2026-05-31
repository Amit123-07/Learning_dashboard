import * as Icons from 'lucide-react'
import { CSSProperties } from 'react'

interface DynamicIconProps {
  name: string
  size?: number
  className?: string
  style?: CSSProperties
}

export default function DynamicIcon({ name, size = 20, className, style }: DynamicIconProps) {
  const IconComponent = (Icons as Record<string, Icons.LucideIcon>)[name]
  if (!IconComponent) return <Icons.BookOpen size={size} className={className} style={style} />
  return <IconComponent size={size} className={className} style={style} />
}
