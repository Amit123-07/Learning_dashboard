'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, BookOpen, BarChart2, Calendar,
  MessageSquare, Settings, User, Sparkles, Menu, X
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: BookOpen, label: 'Courses', href: '/courses' },
  { icon: BarChart2, label: 'Analytics', href: '/analytics' },
  { icon: Calendar, label: 'Schedule', href: '/schedule' },
  { icon: MessageSquare, label: 'Community', href: '/community' },
]

const bottomItems = [
  { icon: Settings, label: 'Settings', href: '/settings' },
  { icon: User, label: 'Profile', href: '/profile' },
]

export default function Sidebar() {
  const [activeId, setActiveId] = useState('Dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  const NavButton = ({ item, index }: { item: typeof navItems[0], index: number }) => {
    const isActive = item.label === activeId
    return (
      <Link href={item.href} onClick={() => setActiveId(item.label)}>
        <motion.div
          className="relative w-11 h-11 flex items-center justify-center rounded-xl cursor-pointer group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title={item.label}
        >
          {isActive && (
            <>
              {/* Active indicator bar */}
              <motion.div
                layoutId="activeBar"
                className="absolute -left-[1px] top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r bg-glow-purple"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
              {/* Active background */}
              <motion.div
                layoutId="activeBg"
                className="absolute inset-0 rounded-xl bg-bg-4"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            </>
          )}
          <item.icon
            size={20}
            className={`relative z-10 transition-colors duration-200 ${
              isActive ? 'text-text-1' : 'text-text-3 group-hover:text-text-2'
            }`}
          />
        </motion.div>
      </Link>
    )
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <nav
        className="hidden md:flex w-[72px] bg-bg-2 border-r border-border flex-col items-center py-5 gap-2 flex-shrink-0"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <motion.div
          className="w-9 h-9 rounded-xl flex items-center justify-center mb-4 cursor-pointer"
          style={{ background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)' }}
          whileHover={{ scale: 1.1, rotate: 10 }}
          whileTap={{ scale: 0.95 }}
        >
          <Sparkles size={16} className="text-white" />
        </motion.div>

        {/* Main nav */}
        {navItems.map((item, i) => (
          <NavButton key={item.label} item={item} index={i} />
        ))}

        {/* Bottom nav */}
        <div className="mt-auto flex flex-col gap-2">
          {bottomItems.map((item, i) => (
            <NavButton key={item.label} item={item} index={i} />
          ))}
        </div>
      </nav>

      {/* Mobile Bottom Nav */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-bg-2 border-t border-border flex items-center justify-around px-4 py-3"
        aria-label="Mobile navigation"
      >
        {navItems.slice(0, 4).map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex flex-col items-center gap-1"
            onClick={() => setActiveId(item.label)}
          >
            <item.icon
              size={20}
              className={activeId === item.label ? 'text-glow-purple' : 'text-text-3'}
            />
            <span className="text-[10px] text-text-3">{item.label}</span>
          </Link>
        ))}
      </nav>
    </>
  )
}
