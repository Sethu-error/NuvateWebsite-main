'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Github, Twitter, Linkedin, Mail } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Logo } from './Logo'

const socialLinks = [
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:hello@nuvate.com', label: 'Email' },
]

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
  { href: '/faq', label: 'FAQ' },
]

export function Footer() {
  const pathname = usePathname()
  
  // Hide Footer on admin routes
  if (pathname.startsWith('/admin')) {
    return null
  }
  return (
    <footer className="mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="glass dark:glass-dark rounded-2xl shadow-glass dark:shadow-glass-dark p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              {/* Logo */}
              <Link 
                href="/"
                className="flex items-center space-x-2 group"
              >
                <Logo width={100} height={32} priority />
              </Link>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Transforming ideas into digital reality with cutting-edge technology and innovative
                solutions.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                Quick Links
              </h3>
              <nav className="flex flex-col space-y-2">
                {footerLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'text-sm text-gray-600 dark:text-gray-400',
                      'hover:text-primary-600 dark:hover:text-primary-400',
                      'transition-colors duration-200'
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                Connect With Us
              </h3>
              <div className="flex space-x-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        'p-2 rounded-xl glass hover:glass-stronger',
                        'hover:scale-110 transition-all duration-200',
                        'focus:outline-none focus:ring-2 focus:ring-primary-500'
                      )}
                      aria-label={social.label}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-8 border-t border-glass-border-light dark:border-glass-border-dark">
            <p className="text-center text-sm text-gray-600 dark:text-gray-400">
              © {new Date().getFullYear()} Nuvate. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
