'use client'

import React from 'react'

interface SaturnLogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const SIZE_CLASSES = {
  sm: 'w-28 h-12',
  md: 'w-40 h-20',
  lg: 'w-52 h-28',
}

export default function SaturnLogo({ size = 'sm', className = '' }: SaturnLogoProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center overflow-hidden select-none ${SIZE_CLASSES[size]} ${className}`}
      style={{
        WebkitMaskImage:
          'radial-gradient(ellipse 92% 85% at 50% 50%, #000 55%, transparent 100%)',
        maskImage:
          'radial-gradient(ellipse 92% 85% at 50% 50%, #000 55%, transparent 100%)',
      }}
    >
      <img
        src="/images/saturn-logo.jpg"
        alt="SATURN"
        className="w-full h-full object-cover object-center scale-[1.18] mix-blend-screen brightness-[1.06] contrast-[1.18] pointer-events-none"
        draggable={false}
      />
    </div>
  )
}
