import { useRef } from 'react'
import { MeshPhysicalMaterial, Color } from 'three'
import { extend } from '@react-three/fiber'

// Gold material as a reusable component
export function GoldMaterial({ roughness = 0.12, ...props }) {
  return (
    <meshStandardMaterial
      color="#C9A84C"
      metalness={1}
      roughness={roughness}
      envMapIntensity={2.5}
      {...props}
    />
  )
}

// Acrylic / glass-like material
export function AcrylicMaterial({ ...props }) {
  return (
    <meshPhysicalMaterial
      color="#D8EEF5"
      metalness={0}
      roughness={0.04}
      transmission={0.92}
      thickness={0.5}
      ior={1.5}
      transparent
      opacity={0.35}
      envMapIntensity={1.8}
      {...props}
    />
  )
}

// Walnut / dark wood (uses texture map passed as prop)
export function WalnutMaterial({ map, ...props }) {
  return (
    <meshStandardMaterial
      map={map}
      color="#1A0D08"
      metalness={0.05}
      roughness={0.85}
      envMapIntensity={0.4}
      {...props}
    />
  )
}

// Dark chocolate material
export function ChocolateMaterial({ ...props }) {
  return (
    <meshStandardMaterial
      color="#3B1810"
      metalness={0.1}
      roughness={0.55}
      envMapIntensity={1.2}
      {...props}
    />
  )
}

// Hazelnut shell material
export function HazelnutMaterial({ map, ...props }) {
  return (
    <meshStandardMaterial
      map={map}
      color="#7A4A20"
      metalness={0}
      roughness={0.75}
      envMapIntensity={0.6}
      {...props}
    />
  )
}
