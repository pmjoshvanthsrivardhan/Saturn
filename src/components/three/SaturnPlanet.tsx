'use client'

import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export default function SaturnPlanet() {
  const groupRef = useRef<THREE.Group>(null)
  const planetRef = useRef<THREE.Mesh>(null)
  const { viewport } = useThree()

  // Scale down on mobile
  const scale = useMemo(() => {
    return viewport.width < 6 ? 0.65 : 1.0
  }, [viewport.width])

  // Inner ring geometry
  const innerRingGeometry = useMemo(() => {
    const geo = new THREE.RingGeometry(2.5, 3.8, 128)
    // Reorder UVs for proper ring display
    const pos = geo.attributes.position
    const uv = geo.attributes.uv
    const v3 = new THREE.Vector3()
    for (let i = 0; i < pos.count; i++) {
      v3.fromBufferAttribute(pos, i)
      uv.setXY(i, v3.length() < 3.15 ? 0 : 1, 1)
    }
    return geo
  }, [])

  // Outer ring geometry
  const outerRingGeometry = useMemo(() => {
    return new THREE.RingGeometry(4.0, 5.5, 128)
  }, [])

  // Atmospheric glow geometry
  const glowGeometry = useMemo(() => {
    return new THREE.SphereGeometry(2.25, 32, 32)
  }, [])

  // Materials
  const planetMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color('#c4a35a'),
      metalness: 0.1,
      roughness: 0.8,
    })
  }, [])

  const innerRingMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color('#d4b896'),
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      roughness: 0.9,
      metalness: 0.0,
    })
  }, [])

  const outerRingMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color('#c8a87a'),
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
      roughness: 0.95,
      metalness: 0.0,
    })
  }, [])

  const glowMaterial = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: new THREE.Color('#e8c878'),
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
    })
  }, [])

  useFrame((_state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001
    }
  })

  return (
    <group ref={groupRef} position={[1, 0.5, 0]} scale={scale}>
      {/* Atmospheric glow — rendered behind planet */}
      <mesh geometry={glowGeometry} material={glowMaterial} />

      {/* Saturn sphere */}
      <mesh
        ref={planetRef}
        rotation={[0, 0, 0.08]}
        geometry={new THREE.SphereGeometry(2.0, 64, 64)}
        material={planetMaterial}
      />

      {/* Inner ring */}
      <mesh
        geometry={innerRingGeometry}
        material={innerRingMaterial}
        rotation={[Math.PI / 3, 0, 0]}
      />

      {/* Outer ring */}
      <mesh
        geometry={outerRingGeometry}
        material={outerRingMaterial}
        rotation={[Math.PI / 3, 0, 0]}
      />
    </group>
  )
}
