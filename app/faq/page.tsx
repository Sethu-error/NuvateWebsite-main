'use client'

import { FAQAccordion } from '@/components/FAQAccordion'
import { motion } from 'framer-motion'

const faqItems = [
  {
    id: '1',
    question: 'What services does Nuvate offer?',
    answer:
      'Nuvate offers comprehensive digital solutions including web development, mobile app development, cloud solutions, digital marketing, SEO optimization, and growth consulting. We provide end-to-end services from strategy to implementation and ongoing support.',
  },
  {
    id: '2',
    question: 'How long does a typical project take?',
    answer:
      'Project timelines vary based on scope and complexity. A simple website might take 2-4 weeks, while a complex web application could take 3-6 months. We provide detailed timelines during our initial consultation and keep you updated throughout the development process.',
  },
  {
    id: '3',
    question: 'What is your development process?',
    answer:
      'Our development process follows an agile methodology: Discovery & Planning → Design & Prototyping → Development → Testing & QA → Deployment → Support & Maintenance. We involve clients at every stage to ensure the final product meets their expectations.',
  },
  {
    id: '4',
    question: 'Do you provide ongoing support after project completion?',
    answer:
      'Yes, we offer comprehensive post-launch support and maintenance packages. This includes bug fixes, security updates, performance optimization, and feature enhancements. We also provide training and documentation to help your team manage the solution effectively.',
  },
  {
    id: '5',
    question: 'What technologies do you work with?',
    answer:
      'We work with modern technology stacks including React, Next.js, Node.js, Python, AWS, Google Cloud, and more. We choose the best technology based on your project requirements, scalability needs, and long-term goals.',
  },
  {
    id: '6',
    question: 'How much does a project typically cost?',
    answer:
      'Project costs vary based on requirements, complexity, and timeline. We offer flexible pricing models including fixed-price projects, hourly rates, and retainer agreements. Contact us for a free consultation and detailed quote tailored to your needs.',
  },
  {
    id: '7',
    question: 'Can you work with existing systems and codebases?',
    answer:
      'Absolutely! We have extensive experience working with legacy systems, performing code audits, refactoring existing applications, and integrating new features into established codebases. We can also help migrate legacy systems to modern architectures.',
  },
]

export default function FAQPage() {
  return (
    <div className="pt-24 pb-20 px-4">
      <div className="mx-auto max-w-4xl">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Find answers to common questions about our services, process, and how we can help your
            business grow
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <FAQAccordion items={faqItems} />

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center glass dark:glass-dark rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold mb-4">Still Have Questions?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            We&apos;re here to help! Contact our team for personalized assistance.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-6 py-3 rounded-xl gradient-primary text-white font-medium hover:scale-105 transition-transform"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </div>
  )
}
