'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme()

  if (!mounted) {
    return <div className="w-10 h-10 rounded-full glass animate-pulse" />
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className={cn(
        'relative p-2 rounded-full glass hover:glass-stronger transition-all duration-200',
        'focus:outline-none focus:ring-2 focus:ring-primary-500'
      )}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="relative w-6 h-6">
        <Sun
          className={cn(
            'absolute inset-0 h-6 w-6 transition-all duration-300 text-yellow-500',
            theme === 'dark' ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'
          )}
        />
        <Moon
          className={cn(
            'absolute inset-0 h-6 w-6 transition-all duration-300 text-blue-400',
            theme === 'dark' ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'
          )}
        />
      </div>
    </motion.button>
  )
}
