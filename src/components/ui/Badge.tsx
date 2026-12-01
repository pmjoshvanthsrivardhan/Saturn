type BadgeVariant = 'veg' | 'non-veg' | 'special' | 'sold-out' | 'new'

interface BadgeProps {
  variant: BadgeVariant
  label?: string
  className?: string
}

const variantConfig: Record<BadgeVariant, { classes: string; defaultLabel: string }> = {
  veg: {
    classes: 'bg-green-500/15 text-green-400 border border-green-500/30',
    defaultLabel: 'Veg',
  },
  'non-veg': {
    classes: 'bg-red-500/15 text-red-400 border border-red-500/30',
    defaultLabel: 'Non-Veg',
  },
  special: {
    classes: 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30',
    defaultLabel: 'Special',
  },
  'sold-out': {
    classes: 'bg-white/5 text-white/40 border border-white/10',
    defaultLabel: 'Sold Out',
  },
  new: {
    classes: 'bg-violet-500/15 text-violet-400 border border-violet-500/30',
    defaultLabel: 'New',
  },
}

export default function Badge({ variant, label, className = '' }: BadgeProps) {
  const config = variantConfig[variant]
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        config.classes,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {label ?? config.defaultLabel}
    </span>
  )
}
