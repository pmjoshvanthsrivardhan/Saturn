'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-24 px-4">
      {/* Soft radial vignette only behind typography for Apple-level legibility without obscuring 3D Saturn */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 52%, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.12) 55%, rgba(0,0,0,0) 100%)',
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Minimal Apple-like eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/15 bg-black/40 backdrop-blur-md mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
          <span className="text-[11px] font-medium tracking-[0.34em] text-amber-100/90 uppercase">
            Vision Beyond Your Imagination
          </span>
        </motion.div>

        {/* Main Apple-style hero headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading font-bold tracking-tight text-white leading-[0.98] mb-6"
          style={{
            fontSize: 'clamp(2.8rem, 7.5vw, 6.2rem)',
            textShadow: '0 4px 48px rgba(0, 0, 0, 0.75)',
          }}
        >
          THE FUTURE IS
          <span className="block bg-gradient-to-b from-white via-amber-100 to-amber-300/90 bg-clip-text text-transparent">
            NOT WAITING.
          </span>
        </motion.h1>

        {/* Secondary Brand Message */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-white/90 text-sm sm:text-base font-medium tracking-[0.18em] uppercase mb-4"
          style={{ textShadow: '0 2px 24px rgba(0,0,0,0.85)' }}
        >
          Make Your Office Online. We Build Your Digital World.
        </motion.p>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.8 }}
          className="text-gray-200/85 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.9)' }}
        >
          We transform businesses into powerful digital experiences. From restaurants to retail stores, from websites to complete online operations, SATURN builds your digital universe.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-white text-black font-semibold text-sm tracking-wide hover:bg-amber-50 hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.22)]"
          >
            Explore Our Universe
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/25 bg-black/45 backdrop-blur-md text-white font-semibold text-sm tracking-wide hover:bg-white/10 hover:border-white/50 hover:scale-105 transition-all duration-300"
          >
            Build Your Business Online
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
      >
        <span className="text-white/40 text-[10px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-white/50 to-transparent"
          animate={{ scaleY: [1, 0.45, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
