import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { AnimatedBackgroundShapes } from '@/components/AnimatedBackgroundShapes'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  title: 'Nuvate - Transform Your Ideas Into Digital Reality',
  description:
    'We craft exceptional digital experiences that drive growth, leverage cutting-edge technology, and make a lasting impact on your business.',
  keywords:
    'digital transformation, software development, web development, mobile apps, cloud solutions',
  authors: [{ name: 'Nuvate' }],
  openGraph: {
    title: 'Nuvate - Transform Your Ideas Into Digital Reality',
    description:
      'We craft exceptional digital experiences that drive growth, leverage cutting-edge technology, and make a lasting impact on your business.',
    url: 'https://nuvate.com',
    siteName: 'Nuvate',
    images: [
      {
        url: 'https://nuvate.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Nuvate - Digital Innovation',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nuvate - Transform Your Ideas Into Digital Reality',
    description:
      'We craft exceptional digital experiences that drive growth and make a lasting impact.',
    images: ['https://nuvate.com/twitter-image.png'],
    creator: '@nuvate',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} smooth-scroll`}>
      <body className="min-h-screen flex flex-col">
        <AnimatedBackgroundShapes />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
