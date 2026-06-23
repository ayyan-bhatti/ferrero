import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { GoldMaterial, AcrylicMaterial, WalnutMaterial } from './materials/index.jsx'

// ──────────────────────────────────────────────────────────────
// Phase 2: The Unveiling — lid opens, single chocolate rises
// ──────────────────────────────────────────────────────────────
export function OpenBox({ scrollProgress }) {
  const groupRef   = useRef()
  const lidRef     = useRef()
  const chocoRef   = useRef()
  const foil1Ref   = useRef()
  const foil2Ref   = useRef()
  const foil3Ref   = useRef()
  const foil4Ref   = useRef()

  const walnutTex  = useTexture('/textures/walnut_wood.png')
  const goldFoilTex = useTexture('/textures/gold_foil.png')

  walnutTex.wrapS = walnutTex.wrapT = THREE.RepeatWrapping
  walnutTex.repeat.set(2, 2)

  useFrame(() => {
    const p = scrollProgress.current
    if (!groupRef.current) return

    // Phase visible: 0.15 → 0.65
    const phase2Start = 0.15
    const phase2End   = 0.65

    // Group opacity
    const boxOpacity = p < 0.4
      ? Math.max(0, Math.min(1, (p - phase2Start) / 0.08))
      : Math.max(0, 1 - (p - 0.4) / 0.12)

    groupRef.current.traverse(obj => {
      if (obj.material && obj !== chocoRef.current) {
        obj.material.transparent = true
        obj.material.opacity = boxOpacity
      }
    })

    // Lid rotation: 0.2 → 0.4 scrolls open
    if (lidRef.current) {
      const lidProgress = Math.max(0, Math.min(1, (p - 0.2) / 0.2))
      lidRef.current.rotation.x = -lidProgress * (Math.PI / 2)
    }

    // Chocolate rise: 0.35 → 0.6
    if (chocoRef.current) {
      const riseP = Math.max(0, Math.min(1, (p - 0.35) / 0.25))
      chocoRef.current.position.y = THREE.MathUtils.lerp(-0.2, 1.4, riseP)
      const chocoScale = THREE.MathUtils.lerp(0.25, 1.0, riseP)
      chocoRef.current.scale.setScalar(chocoScale)

      // Chocolate opacity stays full when rising
      chocoRef.current.traverse(obj => {
        if (obj.material) {
          obj.material.transparent = true
          // Fade out chocolate at 0.55 → 0.65
          obj.material.opacity = p < 0.55 ? 1 : Math.max(0, 1 - (p - 0.55) / 0.1)
        }
      })
    }

    // Foil petals unfold: 0.42 → 0.58
    const foilP = Math.max(0, Math.min(1, (p - 0.42) / 0.16))
    const foilAngle = foilP * (Math.PI / 2.2)
    if (foil1Ref.current) foil1Ref.current.rotation.x = foilAngle
    if (foil2Ref.current) foil2Ref.current.rotation.x = -foilAngle
    if (foil3Ref.current) foil3Ref.current.rotation.z = foilAngle
    if (foil4Ref.current) foil4Ref.current.rotation.z = -foilAngle
  })

  return (
    <group ref={groupRef} position={[0, -0.3, 0]}>
      {/* Walnut platform */}
      <mesh position={[0, -0.52, 0]} receiveShadow>
        <boxGeometry args={[3.6, 0.14, 3.6]} />
        <WalnutMaterial map={walnutTex} />
      </mesh>

      {/* Box body */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[2.1, 0.65, 2.1]} />
        <AcrylicMaterial />
      </mesh>

      {/* Gold bands */}
      {[-0.22, 0.06].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <boxGeometry args={[2.13, 0.07, 2.13]} />
          <GoldMaterial roughness={0.15} />
        </mesh>
      ))}

      {/* Lid — pivots from back edge */}
      <group ref={lidRef} position={[0, 0.35, -1.06]}>
        <mesh position={[0, 0, 1.06]}>
          <boxGeometry args={[2.12, 0.08, 2.12]} />
          <AcrylicMaterial opacity={0.5} />
        </mesh>
        {/* Gold rim on lid */}
        <mesh position={[0, -0.04, 1.06]}>
          <boxGeometry args={[2.14, 0.02, 2.14]} />
          <GoldMaterial />
        </mesh>
      </group>

      {/* Rising single chocolate */}
      <group ref={chocoRef} position={[0, -0.2, 0]} scale={0.25}>
        {/* Chocolate sphere */}
        <mesh castShadow>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            map={goldFoilTex}
            color="#C9A84C"
            metalness={0.9}
            roughness={0.15}
            envMapIntensity={2.5}
          />
        </mesh>

        {/* Paper cup */}
        <mesh position={[0, -0.9, 0]}>
          <cylinderGeometry args={[0.85, 0.7, 0.7, 20]} />
          <meshStandardMaterial color="#2A1A0E" roughness={0.9} metalness={0} />
        </mesh>

        {/* Foil petals (4 planes) */}
        {[
          { ref: foil1Ref, pos: [0, 0.2, 1.05], rot: [0, 0, 0] },
          { ref: foil2Ref, pos: [0, 0.2, -1.05], rot: [Math.PI, 0, 0] },
          { ref: foil3Ref, pos: [1.05, 0.2, 0], rot: [0, 0, 0] },
          { ref: foil4Ref, pos: [-1.05, 0.2, 0], rot: [0, 0, 0] },
        ].map(({ ref, pos, rot }, i) => (
          <mesh
            key={i}
            ref={ref}
            position={pos}
            rotation={rot}
          >
            <planeGeometry args={[1.2, 1.2]} />
            <meshStandardMaterial
              map={goldFoilTex}
              color="#D4AA55"
              metalness={0.85}
              roughness={0.2}
              side={THREE.DoubleSide}
              transparent
              opacity={0.9}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}
