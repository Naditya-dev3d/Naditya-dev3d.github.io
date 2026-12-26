import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { usePortfolioStore } from '../../store/usePortfolioStore'

export function Pos0HeroZone() {
  const rootGroupRef = useRef<THREE.Group>(null)
  const knotRef = useRef<THREE.Mesh>(null)
  const innerRef = useRef<THREE.Mesh>(null)
  const haloARef = useRef<THREE.Mesh>(null)
  const haloBRef = useRef<THREE.Mesh>(null)
  const satellitesRef = useRef<THREE.Group>(null)
  const riseRef = useRef(0)

  const theme = usePortfolioStore((s) => s.theme)
  const isLight = theme === 'light'

  // Minimal floating satellite nodes for organic depth without visual clutter
  const satelliteOffsets = useMemo(
    () =>
      [
        [3.1, 0.85, -0.4, 0.14],
        [-3.0, -0.65, 0.35, 0.12],
        [1.9, -1.55, 0.9, 0.09],
        [-1.8, 1.5, -0.7, 0.1],
      ] as [number, number, number, number][],
    []
  )

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05)
    const elapsed = state.clock.getElapsedTime()

    // Smoothly lift centerpiece upward as visitor scrolls Pos 0 -> Pos 1
    const t = usePortfolioStore.getState().scrollProgress
    const distFromHero = Math.min(t, 1 - t)
    const departFactor = THREE.MathUtils.clamp((distFromHero - 0.01) / 0.11, 0, 1)
    riseRef.current = THREE.MathUtils.damp(
      riseRef.current,
      departFactor * 8.2,
      5.5,
      dt
    )

    if (rootGroupRef.current) {
      rootGroupRef.current.position.y = 1.75 + riseRef.current
      // Gentle responsive sway following pointer for a fluid, modern feel
      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.y,
        state.pointer.x * 0.22,
        Math.min(dt * 3, 0.1)
      )
      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.x,
        -state.pointer.y * 0.14,
        Math.min(dt * 3, 0.1)
      )
    }

    if (knotRef.current) {
      knotRef.current.rotation.y += dt * 0.18
      knotRef.current.rotation.x = Math.sin(elapsed * 0.35) * 0.22
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.35
      innerRef.current.rotation.z += dt * 0.2
      const breathe = 1 + Math.sin(elapsed * 1.8) * 0.06
      innerRef.current.scale.setScalar(breathe)
    }
    if (haloARef.current) {
      haloARef.current.rotation.z += dt * 0.12
      haloARef.current.rotation.x = 1.15 + Math.sin(elapsed * 0.45) * 0.14
    }
    if (haloBRef.current) {
      haloBRef.current.rotation.z -= dt * 0.1
      haloBRef.current.rotation.y = 0.6 + Math.cos(elapsed * 0.4) * 0.14
    }
    if (satellitesRef.current) {
      satellitesRef.current.rotation.y += dt * 0.16
    }
  })

  return (
    <group position={[0, 0, -7.2]}>
      {/* Soft, open studio lighting — zero stiff pillars or heavy plinths */}
      <group ref={rootGroupRef} position={[0, 1.75, 0]}>
        <pointLight
          position={[0, 4.5, 3.2]}
          intensity={isLight ? 16 : 14}
          distance={24}
          color="#FFFFFF"
        />
        <pointLight
          position={[4.8, 0.6, 1.5]}
          intensity={isLight ? 12 : 10}
          distance={20}
          color="#38BDF8"
        />
        <pointLight
          position={[-4.8, -0.4, -1.5]}
          intensity={isLight ? 10 : 8}
          distance={18}
          color="#06B6D4"
        />

        <Float speed={1.5} rotationIntensity={0.22} floatIntensity={0.34}>
          {/* Fluid Organic Sculpted Glass TorusKnot */}
          <mesh ref={knotRef}>
            <torusKnotGeometry args={[1.28, 0.32, 220, 44, 2, 3]} />
            <meshPhysicalMaterial
              color={isLight ? '#0284C7' : '#BAE6FD'}
              transmission={isLight ? 0.52 : 0.88}
              ior={1.48}
              thickness={1.4}
              roughness={0.08}
              metalness={isLight ? 0.25 : 0.12}
              clearcoat={1}
              clearcoatRoughness={0.04}
              attenuationColor="#06B6D4"
              attenuationDistance={3.2}
              emissive={isLight ? '#0284C7' : '#0891B2'}
              emissiveIntensity={isLight ? 0.18 : 0.2}
            />
          </mesh>

          {/* Subtle Breathing Cyan Wire Core */}
          <mesh ref={innerRef}>
            <icosahedronGeometry args={[0.58, 1]} />
            <meshStandardMaterial
              color={isLight ? '#06B6D4' : '#22D3EE'}
              emissive={isLight ? '#06B6D4' : '#22D3EE'}
              emissiveIntensity={0.95}
              wireframe
              transparent
              opacity={0.72}
            />
          </mesh>

          {/* Two Delicate Flowing Orbital Halos */}
          <mesh ref={haloARef} rotation={[1.15, 0.25, 0]}>
            <torusGeometry args={[2.35, 0.018, 16, 128]} />
            <meshStandardMaterial
              color={isLight ? '#0284C7' : '#38BDF8'}
              emissive={isLight ? '#0284C7' : '#38BDF8'}
              emissiveIntensity={0.5}
              transparent
              opacity={isLight ? 0.78 : 0.65}
            />
          </mesh>

          <mesh ref={haloBRef} rotation={[0.45, 0.6, 0.35]}>
            <torusGeometry args={[2.82, 0.014, 16, 128]} />
            <meshStandardMaterial
              color={isLight ? '#06B6D4' : '#22D3EE'}
              emissive={isLight ? '#06B6D4' : '#22D3EE'}
              emissiveIntensity={0.5}
              transparent
              opacity={isLight ? 0.62 : 0.55}
            />
          </mesh>

          {/* Four Minimalist Drifting Accent Orbs */}
          <group ref={satellitesRef}>
            {satelliteOffsets.map(([x, y, z, r], idx) => (
              <mesh key={idx} position={[x, y, z]}>
                <sphereGeometry args={[r, 24, 24]} />
                <meshPhysicalMaterial
                  color={idx % 2 === 0 ? '#06B6D4' : '#FFFFFF'}
                  metalness={0.35}
                  roughness={0.12}
                  clearcoat={1}
                  emissive={idx % 2 === 0 ? '#06B6D4' : '#38BDF8'}
                  emissiveIntensity={0.45}
                />
              </mesh>
            ))}
          </group>
        </Float>
      </group>
    </group>
  )
}
