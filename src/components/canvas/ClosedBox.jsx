import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, ContactShadows, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { GoldMaterial, AcrylicMaterial, WalnutMaterial } from './materials/index.jsx'

const LERP = 0.06

// ──────────────────────────────────────────────────────────────
// Phase 1: The Closed Box — acrylic container on walnut base
// ──────────────────────────────────────────────────────────────
export function ClosedBox({ scrollProgress }) {
  const groupRef = useRef()
  const walnutTex = useTexture('/textures/walnut_wood.png')
  const goldFoilTex = useTexture('/textures/gold_foil.png')

  walnutTex.wrapS = walnutTex.wrapT = THREE.RepeatWrapping
  walnutTex.repeat.set(2, 2)

  useFrame(() => {
    if (!groupRef.current) return
    const p = scrollProgress.current

    // Visible from 0 → 0.5, fades out 0.4 → 0.55
    const opacity = p < 0.4 ? 1 : Math.max(0, 1 - (p - 0.4) / 0.15)
    groupRef.current.children.forEach(c => {
      if (c.material) c.material.opacity = opacity
    })

    // Gentle float and rotate
    groupRef.current.position.y = Math.sin(Date.now() * 0.0008) * 0.04
    groupRef.current.rotation.y += 0.001
  })

  return (
    <group ref={groupRef} position={[0, -0.3, 0]}>
      {/* Walnut platform */}
      <mesh position={[0, -0.52, 0]} receiveShadow>
        <boxGeometry args={[3.6, 0.14, 3.6]} />
        <WalnutMaterial map={walnutTex} />
      </mesh>

      {/* Box body (acrylic) */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[2.1, 0.65, 2.1]} />
        <AcrylicMaterial />
      </mesh>

      {/* Box lid (acrylic) */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[2.12, 0.1, 2.12]} />
        <AcrylicMaterial opacity={0.45} />
      </mesh>

      {/* Gold band around box */}
      <mesh position={[0, -0.22, 0]}>
        <boxGeometry args={[2.13, 0.07, 2.13]} />
        <GoldMaterial roughness={0.15} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[2.13, 0.07, 2.13]} />
        <GoldMaterial roughness={0.15} />
      </mesh>

      {/* 9 interior gold chocolates (3x3 grid) */}
      {[-0.62, 0, 0.62].map((x, xi) =>
        [-0.62, 0, 0.62].map((z, zi) => (
          <ChocolateBall
            key={`${xi}-${zi}`}
            position={[x, -0.15, z]}
            scale={0.22}
            foilTex={goldFoilTex}
          />
        ))
      )}
    </group>
  )
}

function ChocolateBall({ position, scale, foilTex }) {
  return (
    <group position={position} scale={scale}>
      {/* Gold foil sphere */}
      <mesh castShadow>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial
          map={foilTex}
          color="#C9A84C"
          metalness={0.9}
          roughness={0.18}
          envMapIntensity={2}
        />
      </mesh>
      {/* Paper cup base */}
      <mesh position={[0, -0.7, 0]}>
        <cylinderGeometry args={[0.8, 0.7, 0.6, 16]} />
        <meshStandardMaterial color="#3D2A18" roughness={0.9} metalness={0} />
      </mesh>
    </group>
  )
}
