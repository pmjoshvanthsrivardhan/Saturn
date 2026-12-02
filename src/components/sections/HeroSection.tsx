'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
})

const points = ['Custom design, not templates', 'Fast, mobile-first builds', 'Support after launch']

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(0,0,0,0.55),rgba(0,0,0,0)_100%)]"
      />
      <div className="container-x relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <motion.span {...fade(0.05)} className="eyebrow rounded-full border border-gold/25 bg-black/40 px-4 py-1.5 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Vision beyond your imagination
          </motion.span>

          <motion.h1
            {...fade(0.15)}
            className="mt-8 text-balance text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Websites and digital platforms that{' '}
            <span className="text-gold-gradient">win you customers</span>
          </motion.h1>

          <motion.p {...fade(0.3)} className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/70">
            SATURN designs and builds custom websites, QR menus, retail catalogues and complete online operations
            for businesses ready to grow.
          </motion.p>

          <motion.div {...fade(0.45)} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/contact" className="btn-gold px-8 py-3.5 text-base">
              Start your project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/solutions" className="btn-outline px-8 py-3.5 text-base">
              Explore solutions
            </Link>
          </motion.div>

          <motion.ul {...fade(0.6)} className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/60">
            {points.map((p) => (
              <li key={p} className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-gold" /> {p}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
