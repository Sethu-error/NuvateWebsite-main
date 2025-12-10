'use client'

import { Calendar, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import bookingConfig from '@/app/mockJson/booking.json'

const iconMap = { Calendar, ExternalLink }

export function BookingPlaceholder() {
  const [bookingLink, setBookingLink] = useState(process.env.NEXT_PUBLIC_ZOHO_BOOKINGS_LINK || '')

  const handleBookingClick = () => {
    if (bookingLink) {
      window.open(bookingLink, '_blank', 'noopener,noreferrer')
    }
  }

  const CalendarIcon = iconMap[bookingConfig.icons.calendar]
  const ExternalLinkIcon = iconMap[bookingConfig.icons.externalLink]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass dark:glass-dark rounded-2xl p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <CalendarIcon className="w-6 h-6 text-primary-500" />
        <h3 className="text-2xl font-bold">{bookingConfig.title}</h3>
      </div>

      <p className="text-gray-600 dark:text-gray-400 mb-6">{bookingConfig.description}</p>

      <div className="space-y-4">
        <div className="p-4 bg-primary-500/10 rounded-xl">
          <p className="text-sm text-primary-600 dark:text-primary-400 mb-2">
            <strong>Note for setup:</strong> {bookingConfig.note}
          </p>
          <input
            type="text"
            value={bookingLink}
            onChange={(e) => setBookingLink(e.target.value)}
            placeholder={bookingConfig.placeholder}
            className={cn(
              'w-full px-3 py-2 rounded-lg glass text-sm',
              'focus:outline-none focus:ring-2 focus:ring-primary-500',
              'placeholder:text-gray-400'
            )}
          />
        </div>

        <button
          onClick={handleBookingClick}
          disabled={!bookingLink}
          className={cn(
            'w-full px-6 py-3 rounded-xl font-medium',
            'gradient-primary text-white shadow-glow',
            'hover:scale-105 transition-all duration-200',
            'focus:outline-none focus:ring-4 focus:ring-primary-500/50',
            'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100',
            'flex items-center justify-center gap-2'
          )}
        >
          <CalendarIcon className="w-5 h-5" />
          {bookingConfig.buttonLabel}
          <ExternalLinkIcon className="w-4 h-4" />
        </button>

        <div className="text-center text-sm text-gray-500">
          <p>{bookingConfig.availability}</p>
        </div>
      </div>
    </motion.div>
  )
}
