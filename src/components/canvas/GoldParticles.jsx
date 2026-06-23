import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const COUNT = 280

export function GoldParticles({ scrollProgress }) {
  const meshRef = useRef()

  const { positions, phases } = useMemo(() => {
    const pos    = new Float32Array(COUNT * 3)
    const ph     = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)
      const r     = 2.5 + Math.random() * 3.5
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
      ph[i] = Math.random() * Math.PI * 2
    }
    return { positions: pos, phases: ph }
  }, [])

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return g
  }, [positions])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime()
    const p = scrollProgress.current

    // Particle intensity ramps up from 0.55+
    const intensity = Math.max(0, Math.min(1, (p - 0.55) / 0.15))

    const posArr = meshRef.current.geometry.attributes.position.array
    for (let i = 0; i < COUNT; i++) {
      const phase = phases[i]
      const noise = Math.sin(t * 0.5 + phase) * 0.08 * intensity
      posArr[i * 3 + 1] += noise * 0.012
      // Reset particles that drift too far
      if (Math.abs(posArr[i * 3 + 1]) > 5) {
        posArr[i * 3 + 1] = -5 * Math.sign(posArr[i * 3 + 1])
      }
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true

    // Scale particles visible only from phase 3+
    meshRef.current.material.opacity = THREE.MathUtils.lerp(
      meshRef.current.material.opacity,
      intensity * 0.75,
      0.05
    )

    // Phase 5: shift left with the chocolate group
    const shiftLeft = Math.max(0, Math.min(1, (p - 0.8) / 0.2))
    meshRef.current.position.x = THREE.MathUtils.lerp(0, -2.8, shiftLeft)
  })

  return (
    <points ref={meshRef}>
      <primitive object={geo} />
      <pointsMaterial
        size={0.022}
        color="#E8CC7A"
        transparent
        opacity={0}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
