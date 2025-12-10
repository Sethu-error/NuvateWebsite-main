'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Code, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SectionCardProps {
  title: string
  description: string
  iconName: 'growth' | 'code' | 'zap'
  features: string[]
  gradient?: string
  delay?: number
}

export function SectionCard({
  title,
  description,
  iconName,
  features,
  gradient = 'from-primary-500 to-secondary-500',
  delay = 0,
}: SectionCardProps) {
  const iconMap = {
    growth: TrendingUp,
    code: Code,
    zap: Zap,
  }

  const Icon = iconMap[iconName]
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="relative group"
    >
      <div
        className={cn(
          'absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100',
          'bg-gradient-to-br',
          gradient,
          'blur-xl transition-opacity duration-300'
        )}
      />

      <div className="relative glass dark:glass-dark rounded-2xl p-8 h-full">
        <div
          className={cn(
            'w-14 h-14 rounded-xl flex items-center justify-center mb-6',
            'bg-gradient-to-br',
            gradient
          )}
        >
          <Icon />
        </div>
        
        <h3 className="text-2xl font-bold mb-4 text-gradient">{title}</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">{description}</p>

        <ul className="space-y-3">
          {features.map((feature, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.1 * (index + 1) }}
              viewport={{ once: true }}
              className="flex items-start gap-3"
            >
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
