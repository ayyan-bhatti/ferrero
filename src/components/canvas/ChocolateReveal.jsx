import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { ChocolateMaterial, HazelnutMaterial } from './materials/index.jsx'

// ──────────────────────────────────────────────────────────────
// Phase 3 & 4: The Reveal — bitten chocolate cross-section
// ──────────────────────────────────────────────────────────────
export function ChocolateReveal({ scrollProgress }) {
  const groupRef    = useRef()
  const shellRef    = useRef()
  const interiorRef = useRef()
  const biteRef     = useRef()

  const hazelnutTex = useTexture('/textures/hazelnut.png')
  const goldFoilTex = useTexture('/textures/gold_foil.png')

  useFrame(({ clock }) => {
    const p   = scrollProgress.current
    const t   = clock.getElapsedTime()
    if (!groupRef.current) return

    // Visible 0.55 → 1.0
    const appear = Math.max(0, Math.min(1, (p - 0.55) / 0.08))
    groupRef.current.traverse(obj => {
      if (obj.material) {
        obj.material.transparent = true
        obj.material.opacity = appear
      }
    })

    // Phase 5 (80-100%): shift left
    const shiftLeft = Math.max(0, Math.min(1, (p - 0.8) / 0.2))
    groupRef.current.position.x = THREE.MathUtils.lerp(0, -2.8, shiftLeft)

    // Gentle float
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.06 + 0.2
    groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.08

    // Bite reveal: 0.62 → 0.78
    if (biteRef.current) {
      const biteP = Math.max(0, Math.min(1, (p - 0.62) / 0.16))
      biteRef.current.scale.setScalar(THREE.MathUtils.lerp(0, 1, biteP))
    }
  })

  return (
    <group ref={groupRef} position={[0, 0.2, 0]} scale={1.4}>
      {/* Full chocolate outer shell */}
      <mesh ref={shellRef} castShadow>
        <sphereGeometry args={[1, 48, 48]} />
        <meshStandardMaterial
          color="#2A1208"
          metalness={0.08}
          roughness={0.5}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* Bite cross-section reveal group */}
      <group ref={biteRef} scale={0}>
        {/* Clipping plane - front hemisphere removed (bite) */}
        <mesh position={[0.55, 0.35, 0.8]} rotation={[0.3, -0.5, 0.2]}>
          <sphereGeometry args={[0.72, 32, 32]} />
          <meshStandardMaterial
            color="#1E0F0A"
            metalness={0}
            roughness={1}
            transparent
            opacity={0}
          />
        </mesh>

        {/* Interior layers — wafer ring */}
        <mesh castShadow>
          <torusGeometry args={[0.62, 0.1, 16, 48]} />
          <meshStandardMaterial
            color="#C4882A"
            metalness={0.1}
            roughness={0.85}
            envMapIntensity={0.5}
          />
        </mesh>

        {/* Velvety chocolate filling disc */}
        <mesh position={[0, 0, 0.05]}>
          <cylinderGeometry args={[0.55, 0.55, 0.12, 32]} />
          <meshStandardMaterial
            color="#3D1A0D"
            metalness={0.05}
            roughness={0.45}
            envMapIntensity={1.2}
          />
        </mesh>

        {/* Hazelnut core */}
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.34, 24, 24]} />
          <HazelnutMaterial map={hazelnutTex} />
        </mesh>

        {/* Gold shimmer cap on cross-section face */}
        <mesh position={[0.82, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <circleGeometry args={[0.97, 32]} />
          <meshStandardMaterial
            map={goldFoilTex}
            color="#C9A84C"
            metalness={0.9}
            roughness={0.1}
            transparent
            opacity={0.55}
          />
        </mesh>

        {/* Outer broken shell arc top */}
        <mesh position={[0.88, 0.42, 0.45]} rotation={[0.4, 0.8, -0.3]}>
          <sphereGeometry args={[0.7, 24, 24, 0, Math.PI * 0.4, 0, Math.PI * 0.45]} />
          <meshStandardMaterial
            color="#261107"
            roughness={0.65}
            metalness={0.05}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  )
}
