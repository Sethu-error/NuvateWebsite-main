'use client'

import { ServiceCard } from '@/components/ServiceCard'
import { motion } from 'framer-motion'
import {
  Globe,
  Smartphone,
  Cloud,
  Database,
  Search,
  TrendingUp,
  Users,
  BarChart,
} from 'lucide-react'

const softwareServices = [
  {
    title: 'Web Development',
    description: 'Custom web applications built with modern frameworks and best practices.',
    icon: Globe,
    features: ['React/Next.js', 'Responsive Design', 'Progressive Web Apps', 'API Integration'],
    price: 'From $5,000',
  },
  {
    title: 'Mobile Development',
    description: 'Native and cross-platform mobile apps that deliver exceptional user experiences.',
    icon: Smartphone,
    features: ['iOS & Android', 'React Native', 'Flutter', 'App Store Deployment'],
    price: 'From $10,000',
  },
  {
    title: 'Cloud Solutions',
    description:
      'Scalable cloud infrastructure and serverless architectures for modern applications.',
    icon: Cloud,
    features: ['AWS/Azure/GCP', 'Serverless', 'DevOps', 'CI/CD Pipelines'],
    price: 'From $3,000',
  },
  {
    title: 'Database & Backend',
    description: 'Robust backend systems and database architectures that power your applications.',
    icon: Database,
    features: ['RESTful APIs', 'GraphQL', 'Database Design', 'Microservices'],
    price: 'From $4,000',
  },
]

const growthServices = [
  {
    title: 'SEO Optimization',
    description: 'Improve your search engine rankings and drive organic traffic to your website.',
    icon: Search,
    features: ['Technical SEO', 'Content Strategy', 'Link Building', 'Local SEO'],
    price: 'From $1,500/mo',
  },
  {
    title: 'Growth Marketing',
    description: 'Data-driven marketing strategies that accelerate your business growth.',
    icon: TrendingUp,
    features: ['PPC Campaigns', 'Email Marketing', 'Social Media', 'Content Marketing'],
    price: 'From $2,000/mo',
  },
  {
    title: 'User Experience',
    description: 'Design and optimize user experiences that convert visitors into customers.',
    icon: Users,
    features: [
      'UX Research',
      'User Testing',
      'Information Architecture',
      'Conversion Optimization',
    ],
    price: 'From $3,000',
  },
  {
    title: 'Analytics & Insights',
    description: 'Transform data into actionable insights that drive business decisions.',
    icon: BarChart,
    features: ['Google Analytics', 'Custom Dashboards', 'A/B Testing', 'Performance Monitoring'],
    price: 'From $1,000/mo',
  },
]

export default function ServicesPage() {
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
            Our <span className="text-gradient">Services</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Software Development Panel */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h2 className="text-3xl font-bold mb-4">Software Development</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-3xl">
              Build robust, scalable, and innovative software solutions with our expert development
              team. We use the latest technologies and best practices to deliver high-quality
              applications.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {softwareServices.map((service, index) => (
              <ServiceCard key={service.title} {...service} delay={index * 0.1} />
            ))}
          </div>
        </section>

        {/* Digital Growth Panel */}
        <section>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h2 className="text-3xl font-bold mb-4">Digital Growth</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-3xl">
              Accelerate your business growth with our comprehensive digital marketing and
              optimization services. We help you reach your target audience and convert them into
              loyal customers.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {growthServices.map((service, index) => (
              <ServiceCard key={service.title} {...service} delay={index * 0.1} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
