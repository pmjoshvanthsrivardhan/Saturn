'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

// The 3D scene is heavy: load it only on desktop-class screens, and skip it
// for people who prefer reduced motion. Everyone else gets a light gradient.
const Space = dynamic(() => import('@/components/three/RealisticSpaceCanvas'), { ssr: false })

export default function SpaceBackdrop() {
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEnabled(wide && !calm)
  }, [])
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_0%,#12122a_0%,#05050c_60%,#000_100%)]"
      />
      {enabled && <Space />}
    </>
  )
}
