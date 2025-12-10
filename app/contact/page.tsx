'use client'

import { ContactForm } from '@/components/ContactForm'
import { BookingPlaceholder } from '@/components/BookingPlaceholder'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Address',
    details: '123 Innovation Street, Tech City, TC 12345',
  },
  {
    icon: Phone,
    title: 'Phone',
    details: '+1 (555) 123-4567',
  },
  {
    icon: Mail,
    title: 'Email',
    details: 'hello@nuvate.com',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    details: 'Monday - Friday, 9:00 AM - 5:00 PM EST',
  },
]

export default function ContactPage() {
  return (
    <div className="pt-24 pb-20 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We&apos;d love to hear about your project and how we can help bring your ideas to life
          </p>
        </motion.div>

        {/* Contact Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16" id="contact">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
            <ContactForm />
          </div>

          {/* Booking Placeholder */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Schedule a Meeting</h2>
            <BookingPlaceholder />
          </div>
        </div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass dark:glass-dark rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Contact Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold mb-1">{info.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{info.details}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
