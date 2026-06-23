import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

// Full-screen background plane with animated cocoa fluid shader
export function CocoaBackground({ scrollProgress }) {
  const meshRef  = useRef()
  const cocoaTex = useTexture('/textures/cocoa_bg.png')

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const p   = scrollProgress.current
    const t   = clock.getElapsedTime()

    // Slowly pulse the background
    if (meshRef.current.material.uniforms) {
      meshRef.current.material.uniforms.uTime.value  = t
      meshRef.current.material.uniforms.uPhase.value = p
    }
  })

  return (
    <>
      {/* Static deep background */}
      <mesh position={[0, 0, -8]}>
        <planeGeometry args={[40, 40]} />
        <meshBasicMaterial color="#120A06" />
      </mesh>

      {/* Cocoa fluid texture layer */}
      <mesh ref={meshRef} position={[0, 0, -7]}>
        <planeGeometry args={[22, 22]} />
        <meshBasicMaterial
          map={cocoaTex}
          transparent
          opacity={0.4}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Ambient gold radial glow at center */}
      <mesh position={[0, 0, -6.5]}>
        <planeGeometry args={[8, 8]} />
        <meshBasicMaterial
          color="#C9A84C"
          transparent
          opacity={0.04}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
  )
}
