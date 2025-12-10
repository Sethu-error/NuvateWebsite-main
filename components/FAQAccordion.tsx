'use client'

import * as Accordion from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface FAQItem {
  id: string
  question: string
  answer: string
}

interface FAQAccordionProps {
  items: FAQItem[]
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  return (
    <Accordion.Root type="single" collapsible className="space-y-4">
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Accordion.Item
            value={item.id}
            className="glass dark:glass-dark rounded-2xl overflow-hidden"
          >
            <Accordion.Header>
              <Accordion.Trigger
                className={cn(
                  'w-full px-6 py-4 flex items-center justify-between',
                  'text-left font-medium transition-all',
                  'hover:glass-stronger focus:outline-none',
                  'focus:ring-2 focus:ring-primary-500 focus:ring-inset',
                  'group'
                )}
              >
                <span className="text-lg">{item.question}</span>
                <ChevronDown
                  className={cn(
                    'w-5 h-5 transition-transform duration-200',
                    'group-data-[state=open]:rotate-180'
                  )}
                />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content
              className={cn(
                'overflow-hidden transition-all',
                'data-[state=closed]:animate-accordion-up',
                'data-[state=open]:animate-accordion-down'
              )}
            >
              <div className="px-6 pb-4 text-gray-600 dark:text-gray-400">{item.answer}</div>
            </Accordion.Content>
          </Accordion.Item>
        </motion.div>
      ))}
    </Accordion.Root>
  )
}
