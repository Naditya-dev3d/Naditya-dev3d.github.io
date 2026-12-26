import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

export function Pos0HeroZone() {
  const coreRef = useRef<THREE.Mesh>(null)
  const ringARef = useRef<THREE.Mesh>(null)
  const ringBRef = useRef<THREE.Mesh>(null)
  const ringCRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.22
      coreRef.current.rotation.x += delta * 0.12
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.18
      ringARef.current.rotation.x += delta * 0.08
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y -= delta * 0.24
      ringBRef.current.rotation.z -= delta * 0.1
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.x -= delta * 0.14
      ringCRef.current.rotation.y += delta * 0.15
    }
  })

  return (
    <group position={[0, 1.75, -6.8]}>
      {/* Dramatic Hero Entrance Rim & Key Lighting */}
      <pointLight position={[0, 4.2, 2.5]} intensity={14} distance={18} color="#F8FAFC" />
      <pointLight position={[4.5, 0.5, 1.5]} intensity={10} distance={16} color="#E5C158" />
      <pointLight position={[-4.5, -0.5, -1.5]} intensity={8} distance={15} color="#94A3B8" />

      {/* Architectural Monolith Framing Pillars */}
      <mesh position={[-4.4, -0.2, -1.2]}>
        <boxGeometry args={[0.14, 5.4, 0.45]} />
        <meshStandardMaterial color="#141821" metalness={0.85} roughness={0.28} />
      </mesh>
      <mesh position={[4.4, -0.2, -1.2]}>
        <boxGeometry args={[0.14, 5.4, 0.45]} />
        <meshStandardMaterial color="#141821" metalness={0.85} roughness={0.28} />
      </mesh>

      {/* Architectural Floor Plinth */}
      <mesh position={[0, -2.92, 0]}>
        <cylinderGeometry args={[2.3, 2.65, 0.1, 48]} />
        <meshStandardMaterial color="#11151E" metalness={0.88} roughness={0.24} />
      </mesh>
      <mesh position={[0, -2.86, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.35, 0.015, 12, 96]} />
        <meshStandardMaterial
          color="#D4AF37"
          emissive="#D4AF37"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Brushed Titanium & Refractive Glass Hero Centerpiece */}
      <Float speed={1.2} rotationIntensity={0.14} floatIntensity={0.22}>
        {/* Refractive Crystal Core */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[1.05, 1]} />
          <meshPhysicalMaterial
            color="#DCE4F0"
            transmission={0.92}
            ior={1.52}
            thickness={1.7}
            roughness={0.06}
            metalness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.04}
            attenuationColor="#E5C158"
            attenuationDistance={3.2}
          />
        </mesh>

        {/* Inner Precision Gold Lattice */}
        <mesh scale={0.55}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#D4AF37"
            emissive="#D4AF37"
            emissiveIntensity={1.1}
            wireframe
          />
        </mesh>

        {/* Interlocking Brushed Titanium Gimbal Rings */}
        <mesh ref={ringARef} rotation={[0.45, 0.2, 0]}>
          <torusGeometry args={[1.65, 0.055, 24, 128]} />
          <meshStandardMaterial
            color="#C8D0DC"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[1.2, 0.8, 0.3]}>
          <torusGeometry args={[2.02, 0.038, 20, 128]} />
          <meshStandardMaterial
            color="#94A3B8"
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>

        <mesh ref={ringCRef} rotation={[-0.6, 0.5, 1.1]}>
          <torusGeometry args={[2.36, 0.016, 16, 128]} />
          <meshStandardMaterial
            color="#D4AF37"
            emissive="#D4AF37"
            emissiveIntensity={0.75}
            metalness={0.85}
            roughness={0.18}
          />
        </mesh>
      </Float>
    </group>
  )
}
