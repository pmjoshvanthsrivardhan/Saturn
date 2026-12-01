'use client'

import dynamic from 'next/dynamic'

const SaturnAIChat = dynamic(() => import('@/components/ai/SaturnAIChat'), {
  ssr: false,
  loading: () => null,
})

export default function AIFloating() {
  return <SaturnAIChat />
}
