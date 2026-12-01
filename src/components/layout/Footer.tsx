'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  const links = {
    Solutions: [
      { label: 'SATURN Web', href: '/solutions#web' },
      { label: 'SATURN Restaurants', href: '/solutions#restaurants' },
      { label: 'SATURN Retail', href: '/solutions#retail' },
      { label: 'SATURN Business', href: '/solutions#business' },
      { label: 'SATURN Custom', href: '/solutions#custom' },
      { label: 'SATURN AI', href: '/ai' },
    ],
    Company: [
      { label: 'About SATURN', href: '/about' },
      { label: 'Industries', href: '/industries' },
      { label: 'Contact', href: '/contact' },
      { label: 'Get Started', href: '/register' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms & Conditions', href: '/terms' },
    ],
  }

  return (
    <footer className="relative bg-[#030308] border-t border-white/5 overflow-hidden">
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[80px] bg-violet-600/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <span className="text-3xl leading-none">♄</span>
              <span className="text-2xl font-extrabold tracking-widest bg-gradient-to-r from-white via-violet-200 to-white bg-clip-text text-transparent font-heading">
                SATURN
              </span>
            </Link>
            <p className="text-xs font-semibold tracking-[0.3em] text-violet-400 uppercase mb-4">
              Vision Beyond Your Imagination
            </p>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              We build digital universes for businesses. From QR menus to
              complete online operations — SATURN brings every business into the
              digital world.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold tracking-[0.2em] text-gray-500 uppercase mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600 tracking-widest uppercase">
            © {year} SATURN. ALL RIGHTS RESERVED.
          </p>
          <p className="text-xs text-gray-700 tracking-[0.2em] uppercase">
            Make Your Office Online. We Build Your Digital World.
          </p>
        </div>
      </div>
    </footer>
  )
}
