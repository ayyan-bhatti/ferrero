import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, AdaptiveDpr, AdaptiveEvents, PerformanceMonitor } from '@react-three/drei'
import { ClosedBox } from './ClosedBox.jsx'
import { OpenBox } from './OpenBox.jsx'
import { ChocolateReveal } from './ChocolateReveal.jsx'
import { GoldParticles } from './GoldParticles.jsx'
import { CocoaBackground } from './CocoaBackground.jsx'

export function SceneManager({ scrollProgress }) {
  return (
    <Canvas
      camera={{ position: [0, 1.2, 6], fov: 45, near: 0.1, far: 100 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        toneMapping: 2, // ACESFilmic
        toneMappingExposure: 1.2,
      }}
      shadows
      dpr={[1, 1.5]}
      style={{ background: '#120A06' }}
    >
      <PerformanceMonitor>
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
      </PerformanceMonitor>

      {/* Lighting */}
      <ambientLight intensity={0.15} color="#C9A84C" />
      <directionalLight
        position={[4, 8, 4]}
        intensity={1.8}
        color="#F5ECD7"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.001}
      />
      <pointLight position={[-3, 3, 2]} intensity={0.8} color="#C9A84C" />
      <pointLight position={[3, -1, 3]} intensity={0.4} color="#8B4513" />
      <spotLight
        position={[0, 8, 0]}
        angle={0.3}
        penumbra={0.8}
        intensity={1.2}
        color="#F0DFA0"
        castShadow
      />

      {/* Environment for reflections */}
      <Environment preset="studio" environmentIntensity={0.6} />

      <Suspense fallback={null}>
        <CocoaBackground scrollProgress={scrollProgress} />
        <ClosedBox scrollProgress={scrollProgress} />
        <OpenBox scrollProgress={scrollProgress} />
        <ChocolateReveal scrollProgress={scrollProgress} />
        <GoldParticles scrollProgress={scrollProgress} />
      </Suspense>
    </Canvas>
  )
}
