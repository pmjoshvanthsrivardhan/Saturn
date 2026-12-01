'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useEffect, useState } from 'react'

// ── Cinematic Saturn SVG/CSS planet (matches the reference image exactly) ──
function SaturnLogo() {
  return (
    <div className="relative w-full flex items-center justify-center select-none" style={{ height: 420 }}>
      {/* ── Outer ring behind planet ── */}
      <div
        className="absolute"
        style={{
          width: 680,
          height: 180,
          borderRadius: '50%',
          border: '28px solid transparent',
          borderImage: 'none',
          background: 'transparent',
          boxShadow: 'none',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -52%) rotateX(74deg)',
          zIndex: 1,
        }}
      >
        {/* Ring glow gradient */}
        <div style={{
          position: 'absolute',
          inset: -4,
          borderRadius: '50%',
          border: '32px solid transparent',
          borderImage: 'none',
          background: 'radial-gradient(ellipse at 65% 50%, rgba(255,180,60,0.0) 0%, rgba(255,180,60,0.0) 100%)',
        }} />
      </div>

      {/* ── Saturn planet sphere ── */}
      <div
        className="absolute"
        style={{
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: `
            radial-gradient(circle at 65% 30%, rgba(255,200,100,0.95) 0%, rgba(200,140,60,0.9) 15%, rgba(80,55,30,0.95) 40%, rgba(20,14,8,1) 70%, rgba(10,7,4,1) 100%)
          `,
          boxShadow: `
            inset -60px -40px 80px rgba(0,0,0,0.9),
            inset 20px -10px 40px rgba(0,0,0,0.6),
            0 0 120px rgba(255,160,40,0.25),
            0 0 60px rgba(255,160,40,0.15)
          `,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -58%)',
          zIndex: 3,
          overflow: 'hidden',
        }}
      >
        {/* Planet surface bands */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          background: `
            repeating-linear-gradient(
              180deg,
              transparent 0%,
              rgba(255,180,80,0.04) 8%,
              rgba(255,180,80,0.08) 12%,
              transparent 20%,
              rgba(200,140,60,0.05) 28%,
              transparent 36%
            )
          `,
        }} />
        {/* Terminator line (shadow edge) */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          background: 'radial-gradient(circle at 30% 50%, transparent 40%, rgba(0,0,0,0.85) 70%)',
        }} />
        {/* Golden sunrise glow */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          background: 'radial-gradient(circle at 68% 28%, rgba(255,200,80,0.6) 0%, transparent 50%)',
        }} />
      </div>

      {/* ── Rings (using CSS ellipses — front portion on top of planet) ── */}
      {/* Back ring half (behind planet, z:2) */}
      <svg
        className="absolute"
        style={{ top: '50%', left: '50%', transform: 'translate(-50%, -32%)', zIndex: 2, pointerEvents: 'none' }}
        width="700" height="160" viewBox="0 0 700 160"
      >
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="rgba(80,55,25,0)" />
            <stop offset="15%" stopColor="rgba(120,85,35,0.6)" />
            <stop offset="35%" stopColor="rgba(200,140,55,0.8)" />
            <stop offset="50%" stopColor="rgba(255,185,70,0.95)" />
            <stop offset="65%" stopColor="rgba(200,145,60,0.8)" />
            <stop offset="85%" stopColor="rgba(130,90,38,0.6)" />
            <stop offset="100%" stopColor="rgba(80,55,25,0)" />
          </linearGradient>
          <linearGradient id="ringGrad2" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="rgba(60,40,15,0)" />
            <stop offset="15%" stopColor="rgba(100,70,28,0.4)" />
            <stop offset="45%" stopColor="rgba(170,120,45,0.6)" />
            <stop offset="55%" stopColor="rgba(255,200,90,0.7)" />
            <stop offset="85%" stopColor="rgba(100,70,28,0.4)" />
            <stop offset="100%" stopColor="rgba(60,40,15,0)" />
          </linearGradient>
          <clipPath id="topHalf">
            <rect x="0" y="0" width="700" height="80" />
          </clipPath>
        </defs>
        {/* Main ring — back top half only */}
        <ellipse cx="350" cy="80" rx="310" ry="52" fill="none" stroke="url(#ringGrad)" strokeWidth="22" clipPath="url(#topHalf)" opacity="0.9" />
        <ellipse cx="350" cy="80" rx="265" ry="44" fill="none" stroke="url(#ringGrad2)" strokeWidth="12" clipPath="url(#topHalf)" opacity="0.7" />
        <ellipse cx="350" cy="80" rx="340" ry="58" fill="none" stroke="url(#ringGrad)" strokeWidth="8" clipPath="url(#topHalf)" opacity="0.4" />
      </svg>

      {/* Front ring half (in front of planet, z:4) */}
      <svg
        className="absolute"
        style={{ top: '50%', left: '50%', transform: 'translate(-50%, -32%)', zIndex: 4, pointerEvents: 'none' }}
        width="700" height="160" viewBox="0 0 700 160"
      >
        <defs>
          <clipPath id="bottomHalf">
            <rect x="0" y="80" width="700" height="80" />
          </clipPath>
        </defs>
        <ellipse cx="350" cy="80" rx="310" ry="52" fill="none" stroke="url(#ringGrad)" strokeWidth="22" clipPath="url(#bottomHalf)" opacity="0.95" />
        <ellipse cx="350" cy="80" rx="265" ry="44" fill="none" stroke="url(#ringGrad2)" strokeWidth="12" clipPath="url(#bottomHalf)" opacity="0.75" />
        <ellipse cx="350" cy="80" rx="340" ry="58" fill="none" stroke="url(#ringGrad)" strokeWidth="8" clipPath="url(#bottomHalf)" opacity="0.5" />
        {/* Bright golden streak on front ring */}
        <ellipse cx="350" cy="80" rx="310" ry="52" fill="none"
          stroke="rgba(255,210,100,0.5)" strokeWidth="4" clipPath="url(#bottomHalf)"
          strokeDasharray="400 600" strokeDashoffset="-100" />
      </svg>

      {/* ── SATURN text — overlapping ring (z:5) ── */}
      <div
        className="absolute text-center"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, 24%)',
          zIndex: 5,
          letterSpacing: '0.45em',
          fontFamily: '"Space Grotesk", "Helvetica Neue", Arial, sans-serif',
          fontSize: 'clamp(2.8rem, 7vw, 5rem)',
          fontWeight: 700,
          background: 'linear-gradient(180deg, #ffffff 0%, #d4c5a0 40%, #a08c65 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: 'none',
          filter: 'drop-shadow(0 0 24px rgba(255,185,60,0.4))',
          whiteSpace: 'nowrap',
        }}
      >
        SATURN
      </div>
    </div>
  )
}

// ── Star field background (deterministic to prevent SSR/client hydration mismatch) ──
function seededValue(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

const STARS = Array.from({ length: 120 }, (_, i) => ({
  id: i,
  x: Number((seededValue(i + 1) * 100).toFixed(3)),
  y: Number((seededValue(i + 121) * 100).toFixed(3)),
  size: Number((seededValue(i + 241) * 1.8 + 0.4).toFixed(2)),
  opacity: Number((seededValue(i + 361) * 0.6 + 0.1).toFixed(2)),
  delay: Number((seededValue(i + 481) * 4).toFixed(2)),
}))

function Stars() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {STARS.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: s.opacity,
            animation: `twinkle ${2 + s.delay}s ease-in-out infinite alternate`,
          }}
        />
      ))}
    </div>
  )
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black pt-16 pb-24">
      <style>{`
        @keyframes twinkle {
          0% { opacity: 0.1; transform: scale(1); }
          100% { opacity: 0.7; transform: scale(1.3); }
        }
        @keyframes float-planet {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        .saturn-planet-wrap {
          animation: float-planet 8s ease-in-out infinite;
        }
      `}</style>

      {/* Star field */}
      <Stars />

      {/* Ambient deep glow at top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 20%, rgba(255,160,40,0.07) 0%, transparent 70%)' }} />

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-5xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Saturn planet + logo */}
        <motion.div
          className="saturn-planet-wrap w-full"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <SaturnLogo />
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-white/50 text-sm tracking-[0.4em] uppercase mt-2 mb-6 font-light"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Vision Beyond Your Imagination
        </motion.p>

        {/* Sub description */}
        <motion.p
          className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed mb-10"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
        >
          We transform businesses into powerful digital experiences. From restaurants to retail, SATURN builds your digital universe.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 px-9 py-4 rounded-full text-white font-semibold text-sm tracking-widest uppercase hover:scale-105 transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, rgba(255,165,40,0.2) 0%, rgba(100,80,30,0.2) 100%)',
              border: '1px solid rgba(255,180,60,0.4)',
              boxShadow: '0 0 30px rgba(255,160,40,0.15)',
            }}
          >
            Explore Our Universe
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-9 py-4 rounded-full text-white/70 font-semibold text-sm tracking-widest uppercase hover:text-white hover:scale-105 transition-all duration-300"
            style={{ border: '1px solid rgba(255,255,255,0.1)' }}
          >
            Build Your Business Online
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-white/20 text-[10px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-white/20 to-transparent"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
