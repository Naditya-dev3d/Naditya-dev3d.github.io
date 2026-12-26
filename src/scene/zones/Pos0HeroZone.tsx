import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { usePortfolioStore } from '../../store/usePortfolioStore'

export function Pos0HeroZone() {
  const rootGroupRef = useRef<THREE.Group>(null)
  const coreRef = useRef<THREE.Mesh>(null)
  const ringARef = useRef<THREE.Mesh>(null)
  const ringBRef = useRef<THREE.Mesh>(null)
  const ringCRef = useRef<THREE.Mesh>(null)
  const riseRef = useRef(0)

  const theme = usePortfolioStore((s) => s.theme)
  const isLight = theme === 'light'

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)

    // Smoothly lift the 3D Hero Centerpiece upward as visitor scrolls forward Pos 0 -> Pos 1
    // so the camera glides cleanly underneath without ever colliding with the sculpture
    const t = usePortfolioStore.getState().scrollProgress
    const distFromHero = Math.min(t, 1 - t)
    const departFactor = THREE.MathUtils.clamp((distFromHero - 0.01) / 0.11, 0, 1)
    const targetRise = departFactor * 7.8
    riseRef.current = THREE.MathUtils.damp(riseRef.current, targetRise, 5.5, dt)

    if (rootGroupRef.current) {
      rootGroupRef.current.position.y = 1.75 + riseRef.current
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.22
      coreRef.current.rotation.x += dt * 0.12
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.18
      ringARef.current.rotation.x += dt * 0.08
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y -= dt * 0.24
      ringBRef.current.rotation.z -= dt * 0.1
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.x -= dt * 0.14
      ringCRef.current.rotation.y += dt * 0.15
    }
  })

  return (
    <group position={[0, 0, -6.8]}>
      {/* Static Grand Entrance Monolith Framing Pillars (Wider for Open Grand Feel) */}
      <mesh position={[-6.8, 2.4, -1.2]}>
        <boxGeometry args={[0.18, 7.6, 0.5]} />
        <meshStandardMaterial
          color={isLight ? '#FFFFFF' : '#162235'}
          metalness={isLight ? 0.25 : 0.85}
          roughness={isLight ? 0.22 : 0.28}
        />
      </mesh>
      <mesh position={[6.8, 2.4, -1.2]}>
        <boxGeometry args={[0.18, 7.6, 0.5]} />
        <meshStandardMaterial
          color={isLight ? '#FFFFFF' : '#162235'}
          metalness={isLight ? 0.25 : 0.85}
          roughness={isLight ? 0.22 : 0.28}
        />
      </mesh>

      {/* Grand Floor Plinth */}
      <mesh position={[0, -1.16, 0]}>
        <cylinderGeometry args={[3.2, 3.6, 0.12, 64]} />
        <meshStandardMaterial
          color={isLight ? '#FFFFFF' : '#101A2B'}
          metalness={isLight ? 0.25 : 0.86}
          roughness={isLight ? 0.22 : 0.25}
        />
      </mesh>
      <mesh position={[0, -1.09, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.28, 0.02, 12, 96]} />
        <meshStandardMaterial
          color={isLight ? '#06B6D4' : '#22D3EE'}
          emissive={isLight ? '#06B6D4' : '#22D3EE'}
          emissiveIntensity={isLight ? 0.65 : 0.9}
        />
      </mesh>

      {/* Rising 3D Centerpiece Group */}
      <group ref={rootGroupRef} position={[0, 1.75, 0]}>
        <pointLight
          position={[0, 4.2, 2.5]}
          intensity={isLight ? 16 : 14}
          distance={24}
          color="#FFFFFF"
        />
        <pointLight
          position={[4.5, 0.5, 1.5]}
          intensity={isLight ? 12 : 10}
          distance={20}
          color="#38BDF8"
        />
        <pointLight
          position={[-4.5, -0.5, -1.5]}
          intensity={isLight ? 10 : 8}
          distance={18}
          color="#06B6D4"
        />

        <Float speed={1.2} rotationIntensity={0.14} floatIntensity={0.22}>
          {/* Refractive Crystal Core */}
          <mesh ref={coreRef}>
            <octahedronGeometry args={[1.18, 1]} />
            <meshPhysicalMaterial
              color={isLight ? '#0284C7' : '#BAE6FD'}
              transmission={isLight ? 0.45 : 0.9}
              ior={1.52}
              thickness={1.6}
              roughness={0.08}
              metalness={isLight ? 0.35 : 0.1}
              clearcoat={1}
              clearcoatRoughness={0.05}
              attenuationColor="#06B6D4"
              attenuationDistance={3.0}
              emissive={isLight ? '#0284C7' : '#0891B2'}
              emissiveIntensity={isLight ? 0.22 : 0.18}
            />
          </mesh>

          {/* Inner Precision Cyan Lattice */}
          <mesh scale={0.62}>
            <icosahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={isLight ? '#06B6D4' : '#22D3EE'}
              emissive={isLight ? '#06B6D4' : '#22D3EE'}
              emissiveIntensity={1.1}
              wireframe
            />
          </mesh>

          {/* Interlocking Architectural Rings */}
          <mesh ref={ringARef} rotation={[0.45, 0.2, 0]}>
            <torusGeometry args={[1.9, 0.06, 24, 128]} />
            <meshStandardMaterial
              color={isLight ? '#FFFFFF' : '#E0F2FE'}
              metalness={isLight ? 0.45 : 0.9}
              roughness={0.18}
            />
          </mesh>

          <mesh ref={ringBRef} rotation={[1.2, 0.8, 0.3]}>
            <torusGeometry args={[2.32, 0.044, 20, 128]} />
            <meshStandardMaterial
              color={isLight ? '#0284C7' : '#38BDF8'}
              metalness={0.75}
              roughness={0.2}
            />
          </mesh>

          <mesh ref={ringCRef} rotation={[-0.6, 0.5, 1.1]}>
            <torusGeometry args={[2.72, 0.02, 16, 128]} />
            <meshStandardMaterial
              color={isLight ? '#06B6D4' : '#22D3EE'}
              emissive={isLight ? '#06B6D4' : '#22D3EE'}
              emissiveIntensity={isLight ? 0.55 : 0.8}
              metalness={0.75}
              roughness={0.18}
            />
          </mesh>
        </Float>
      </group>
    </group>
  )
}
