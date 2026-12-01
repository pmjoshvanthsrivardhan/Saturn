'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function StarField() {
  const pointsRef = useRef<THREE.Points>(null)

  const geometry = useMemo(() => {
    const starCount = 3000
    const positions = new Float32Array(starCount * 3)
    const sizes = new Float32Array(starCount)

    for (let i = 0; i < starCount; i++) {
      // Distribute stars randomly in a sphere of radius 80
      const radius = 20 + Math.random() * 60 // between 20 and 80
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)

      // Varying sizes between 0.1 and 0.3
      sizes[i] = 0.1 + Math.random() * 0.2
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
    return geo
  }, [])

  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      color: new THREE.Color('#ffffff'),
      size: 0.15,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.9,
    })
  }, [])

  useFrame((_state, _delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.00005
      pointsRef.current.rotation.x += 0.000025
    }
  })

  return (
    <points ref={pointsRef} geometry={geometry} material={material} />
  )
}
