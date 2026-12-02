import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import Providers from '@/components/providers/Providers'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const heading = Space_Grotesk({ subsets: ['latin'], variable: '--font-heading', display: 'swap' })

export const metadata: Metadata = {
  title: {
    default: 'SATURN | Vision Beyond Your Imagination',
    template: '%s | SATURN',
  },
  description:
    'SATURN is a premium digital solutions company. We build websites, restaurant platforms, retail systems, and complete digital operations for businesses worldwide. Vision Beyond Your Imagination.',
  keywords: [
    'SATURN',
    'digital solutions',
    'website development',
    'restaurant digital menu',
    'QR menu',
    'retail management',
    'business digitalization',
    'make office online',
  ],
  icons: {
    icon: '/images/saturn-logo.jpg',
    apple: '/images/saturn-logo.jpg',
  },
  openGraph: {
    title: 'SATURN | Vision Beyond Your Imagination',
    description: 'Make Your Office Online. We Build Your Digital World.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`dark scroll-smooth ${inter.variable} ${heading.variable}`}>
      <body className="font-sans bg-black text-white antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
