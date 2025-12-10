'use client'

import Image from 'next/image'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

interface LogoProps {
  width?: number
  height?: number
  className?: string
  priority?: boolean
}

export function Logo({ width = 90, height = 20, className, priority = false }: LogoProps) {
  const { mounted } = useTheme()

  // Show nothing until theme is mounted to prevent hydration mismatch
  if (!mounted) {
    return (
      <div
        className={cn('animate-pulse bg-gray-200 dark:bg-gray-700 rounded', className)}
        style={{ width, height }}
      />
    )
  }

  return (
    <Image
      src={'/logo/logo.png'}
      alt="Nuvate Logo"
      width={width}
      height={height}
      className='h-15 w-auto'
      priority={priority}
    />
  )
}
