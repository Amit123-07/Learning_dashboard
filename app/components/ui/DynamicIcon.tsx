import { CSSProperties, createElement } from 'react'
import * as Icons from 'lucide-react'

interface DynamicIconProps {
  name: string
  size?: number
  className?: string
  style?: CSSProperties
}

export default function DynamicIcon({ name, size = 20, className, style }: DynamicIconProps) {
  const icon = (Icons as unknown as Record<string, React.FC<{ size?: number; className?: string; style?: CSSProperties }>>)[name]
  const Component = icon || Icons.BookOpen
  return createElement(Component, { size, className, style })
}
