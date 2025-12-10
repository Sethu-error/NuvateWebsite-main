'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ArrowDown, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { AnimatedDiamondBackground } from '@/components/AnimatedDiamondBackground'
import { useState } from 'react'
import heroData from '@/app/mockJson/hero.json'

export function Hero() {
  const [hovered] = useState(false)

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 group">
      <AnimatedDiamondBackground hovered={hovered} />

      <div className="mx-auto max-w-7xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-10"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-stronger"
          >
            <Sparkles className="w-4 h-4 text-primary-500" />
            <span className="text-sm font-medium">{heroData.badge}</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-[100px] font-bold"
          >
            <p className="block">
              {heroData.title.split("Growth")[0]}
              <span className="text-gradient">Growth</span>
              {heroData.title.split("Growth")[1]}
            </p>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-gray-900 dark:text-gray-400 max-w-2xl mx-auto"
          >
            {heroData.subheading}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            {/* Primary CTA */}
            <Link
              href="/contact"
              className={cn(
                'group px-8 py-4 rounded-2xl font-medium',
                'gradient-primary text-white shadow-glow',
                'hover:scale-105 transition-all duration-200'
              )}
            >
              <span className="flex items-center gap-2">
                {heroData.ctaPrimary}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>

            {/* Secondary CTA */}
            <Link
              href="/services"
              className={cn(
                "px-8 py-4 rounded-2xl font-medium",
                "glass hover:glass-stronger border border-glass-border-light dark:border-glass-border-dark",
                "hover:scale-105 transition-all duration-200 inline-flex items-center gap-2"
              )}
            >
              {heroData.ctaSecondary}
              <ArrowRight className="w-4 h-4 transition-transform" />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-16"
          >
            {heroData.stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <div className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
      >
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
            <ArrowDown className="w-6 h-6 text-primary-500" />
          </div>
          <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
            Scroll to explore
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}
