'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

type CardVariant = 'glass' | 'solid' | 'gradient'

interface CardProps {
  children: ReactNode
  variant?: CardVariant
  className?: string
  onClick?: () => void
}

const variantClasses: Record<CardVariant, string> = {
  glass:
    'backdrop-blur-md bg-white/5 border border-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-violet-500/10',
  solid:
    'bg-[#0d0d1a] border border-white/8 hover:border-white/16 hover:shadow-lg hover:shadow-black/40',
  gradient:
    'bg-[#0d0d1a] border border-transparent bg-clip-padding hover:shadow-lg hover:shadow-violet-500/15',
}

export default function Card({
  children,
  variant = 'glass',
  className = '',
  onClick,
}: CardProps) {
  const isGradient = variant === 'gradient'

  const inner = (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className={[
        'rounded-2xl transition-all duration-300',
        variantClasses[variant],
        onClick ? 'cursor-pointer' : '',
        isGradient ? 'relative' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {isGradient && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, rgba(99,102,241,0.3) 0%, rgba(59,130,246,0.1) 100%)',
            padding: '1px',
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      )}
      {children}
    </motion.div>
  )

  return inner
}
