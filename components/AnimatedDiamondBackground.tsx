'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import diamondConfig from '@/app/mockJson/diamondBackground.json'

export function AnimatedDiamondBackground({ hovered = false }: { hovered?: boolean }) {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
      {/* Soft gradient overlay */}
      <div className="absolute inset-0 gradient-mesh opacity-25 dark:opacity-20" />

      {/* Render diamonds dynamically */}
      {diamondConfig.diamonds.map((d, index) => (
        <motion.div
          key={index}
          className={cn(
            'absolute rounded-[24px]',
            d.gradient,
            d.blur,
            d.border,
            d.shadow,
            'filter brightness-110 contrast-125 saturate-125'
          )}
          style={{
            ...d.position,
            width: d.size.width,
            height: d.size.height,
            rotate: d.rotate,
            opacity: d.opacity
          }}
          animate={{
            x: d.animate.x,
            y: d.animate.y,
            rotate: hovered ? d.hoverAnimate?.rotate ?? d.rotate : d.rotate,
            scale: hovered ? d.hoverAnimate?.scale ?? 1 : 1,
            opacity: hovered ? d.hoverAnimate?.opacity ?? d.opacity : d.opacity
          }}
          transition={{
            duration: hovered ? d.hoverAnimate?.duration ?? d.animate.duration : d.animate.duration,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  )
}
