'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import shapesConfig from '@/app/mockJson/backgroundShapes.json'

export function AnimatedBackgroundShapes() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient mesh overlay */}
      <div className="absolute inset-0 gradient-mesh opacity-30 dark:opacity-20" />

      {/* Map shapes dynamically */}
      {shapesConfig.shapes.map((shape, index) => (
        <motion.div
          key={index}
          className={cn(
            'absolute rounded-full',
            shape.gradient,
            shape.blur
          )}
          style={{
            ...shape.position,
            width: shape.size.width,
            height: shape.size.height
          }}
          animate={{
            x: shape.animate.x,
            y: shape.animate.y
          }}
          transition={{
            duration: shape.animate.duration,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  )
}
