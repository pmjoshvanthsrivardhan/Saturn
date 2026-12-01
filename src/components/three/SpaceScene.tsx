'use client'

import React, { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor, Environment } from '@react-three/drei'
import * as THREE from 'three'
import StarField from './StarField'
import SaturnPlanet from './SaturnPlanet'
import NebulaEffect from './NebulaEffect'

function CameraRig() {
  const { camera } = useThree()
  const clockRef = useRef(new THREE.Clock())

  useFrame(() => {
    const elapsed = clockRef.current.getElapsedTime()
    camera.position.x = Math.sin(elapsed * 0.03) * 0.5
    camera.position.y = 2 + Math.sin(elapsed * 0.02) * 0.2
    camera.lookAt(0, 0, 0)
  })

  return null
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.15} color="#8899cc" />
      <pointLight
        position={[-10, 5, 5]}
        intensity={1.2}
        color="#ffffff"
        distance={60}
        decay={2}
      />
      <pointLight
        position={[8, -3, -10]}
        intensity={0.4}
        color="#4466ff"
        distance={40}
        decay={2}
      />
      <pointLight
        position={[0, 10, -15]}
        intensity={0.2}
        color="#aa88ff"
        distance={50}
        decay={2}
      />
    </>
  )
}

function SceneContent() {
  return (
    <>
      <CameraRig />
      <SceneLights />
      <fog attach="fog" args={['#000005', 30, 120]} />
      <color attach="background" args={['#000005']} />
      <StarField />
      <React.Suspense fallback={null}>
        <SaturnPlanet />
      </React.Suspense>
      <NebulaEffect />
    </>
  )
}

export default function SpaceScene() {
  const [dpr, setDpr] = useState<[number, number]>([1, 2])
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      if (mobile) {
        setDpr([0.75, 1])
      } else {
        setDpr([1, 2])
      }
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  return (
    <div className="fixed inset-0 w-full h-full" style={{ background: '#000005' }}>
      <Canvas
        camera={{ position: [0, 2, 8], fov: 60, near: 0.1, far: 200 }}
        dpr={dpr}
        gl={{
          antialias: !isMobile,
          alpha: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
        performance={{ min: 0.5 }}
      >
        <PerformanceMonitor
          onDecline={() => setDpr([0.75, 1])}
          onIncline={() => setDpr([1, 2])}
        >
          <React.Suspense fallback={null}>
            <SceneContent />
          </React.Suspense>
        </PerformanceMonitor>
      </Canvas>
    </div>
  )
}
