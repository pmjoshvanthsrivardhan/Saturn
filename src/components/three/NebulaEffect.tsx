'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface NebulaPlane {
  position: [number, number, number]
  rotation: [number, number, number]
  scale: [number, number, number]
  color: string
  opacity: number
}

const NEBULA_PLANES: NebulaPlane[] = [
  {
    position: [-8, 4, -30],
    rotation: [0.2, 0.3, 0.1],
    scale: [40, 30, 1],
    color: '#3311aa',
    opacity: 0.07,
  },
  {
    position: [10, -5, -38],
    rotation: [-0.15, -0.4, 0.2],
    scale: [35, 25, 1],
    color: '#220866',
    opacity: 0.05,
  },
  {
    position: [0, 8, -24],
    rotation: [0.5, 0.1, -0.3],
    scale: [28, 20, 1],
    color: '#0a1155',
    opacity: 0.08,
  },
  {
    position: [-12, -6, -20],
    rotation: [-0.3, 0.6, 0.15],
    scale: [22, 18, 1],
    color: '#4400aa',
    opacity: 0.04,
  },
]

function NebulaMesh({ plane, index }: { plane: NebulaPlane; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null)

  const geometry = useMemo(() => new THREE.PlaneGeometry(1, 1), [])

  const material = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: new THREE.Color(plane.color),
      transparent: true,
      opacity: plane.opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  }, [plane.color, plane.opacity])

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime()
      const speed = 0.08 + index * 0.03
      meshRef.current.position.y =
        plane.position[1] + Math.sin(t * speed) * 0.4
      meshRef.current.position.x =
        plane.position[0] + Math.cos(t * speed * 0.7) * 0.3
      meshRef.current.rotation.z =
        plane.rotation[2] + Math.sin(t * speed * 0.5) * 0.02
    }
  })

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
      position={plane.position}
      rotation={plane.rotation}
      scale={plane.scale}
    />
  )
}

export default function NebulaEffect() {
  return (
    <group>
      {NEBULA_PLANES.map((plane, i) => (
        <NebulaMesh key={i} plane={plane} index={i} />
      ))}
    </group>
  )
}
