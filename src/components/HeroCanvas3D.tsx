import React, { Component, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

type Theme = 'dark' | 'light'

interface ErrorBoundaryState {
  hasError: boolean
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(0,240,255,0.16),transparent_48%),radial-gradient(circle_at_30%_70%,rgba(123,97,255,0.16),transparent_50%)]" />
      )
    }
    return this.props.children
  }
}

function LiquidGlassCore({ theme }: { theme: Theme }) {
  const groupRef = useRef<THREE.Group>(null)
  const knotRef = useRef<THREE.Mesh>(null)
  const innerCoreRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const { viewport } = useThree()

  const isLight = theme === 'light'
  const isDesktop = viewport.width > 9
  const baseX = isDesktop ? 2.15 : 0
  const baseY = isDesktop ? 0.05 : 0.4
  const baseScale = isDesktop ? 1.0 : 0.72

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    const pointerX = state.pointer.x
    const pointerY = state.pointer.y

    if (groupRef.current) {
      const targetRotY = pointerX * 0.55 + Math.sin(t * 0.25) * 0.15
      const targetRotX = -pointerY * 0.35 + Math.cos(t * 0.2) * 0.08
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(delta * 3.5, 0.12)
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(delta * 3.5, 0.12)
      )
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        baseX + pointerX * 0.28,
        Math.min(delta * 2.5, 0.1)
      )
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        baseY + pointerY * 0.2 + Math.sin(t * 0.9) * 0.12,
        Math.min(delta * 2.5, 0.1)
      )
      const targetScale = baseScale * (hovered ? 1.06 : 1.0)
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        Math.min(delta * 4, 0.12)
      )
    }

    if (knotRef.current) {
      knotRef.current.rotation.x += delta * (hovered ? 0.32 : 0.16)
      knotRef.current.rotation.y += delta * (hovered ? 0.45 : 0.24)
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.65
      innerCoreRef.current.rotation.z += delta * 0.4
      const pulse = 1 + Math.sin(t * 2.4) * 0.06
      innerCoreRef.current.scale.setScalar(pulse)
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.22
      ring1Ref.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.5) * 0.12
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.18
      ring2Ref.current.rotation.y = Math.PI / 3.2 + Math.cos(t * 0.45) * 0.14
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += delta * 0.14
      ring3Ref.current.rotation.y -= delta * 0.2
    }
  })

  return (
    <group ref={groupRef} position={[baseX, baseY, 0]}>
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.35}>
        {/* Primary Sculpted TorusKnot — High-contrast Obsidian Sapphire in Light Mode, Liquid-Glass in Dark Mode */}
        <mesh
          ref={knotRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <torusKnotGeometry args={[1.18, 0.34, 220, 48, 2, 3]} />
          {isLight ? (
            <meshPhysicalMaterial
              key="light-knot"
              color="#0F172A"
              transmission={0.18}
              ior={1.55}
              thickness={1.4}
              roughness={0.14}
              metalness={0.72}
              iridescence={1}
              iridescenceIOR={1.45}
              iridescenceThicknessRange={[200, 600]}
              clearcoat={1}
              clearcoatRoughness={0.08}
              emissive="#1D4ED8"
              emissiveIntensity={hovered ? 0.55 : 0.32}
            />
          ) : (
            <meshPhysicalMaterial
              key="dark-knot"
              color="#0b1830"
              transmission={0.92}
              ior={1.5}
              thickness={1.8}
              roughness={0.08}
              metalness={0.12}
              iridescence={1}
              iridescenceIOR={1.38}
              iridescenceThicknessRange={[180, 580]}
              clearcoat={1}
              clearcoatRoughness={0.05}
              attenuationColor="#00F0FF"
              attenuationDistance={2.4}
              emissive="#1a1f4d"
              emissiveIntensity={hovered ? 0.48 : 0.24}
            />
          )}
        </mesh>

        {/* Inner Crystalline Energy Core */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[0.56, 1]} />
          <meshStandardMaterial
            color={isLight ? '#0369A1' : '#00F0FF'}
            emissive={isLight ? '#0284C7' : '#00F0FF'}
            emissiveIntensity={hovered ? 1.8 : 1.2}
            wireframe
            transparent
            opacity={isLight ? 0.95 : 0.75}
          />
        </mesh>

        {/* Orbital Glowing Wireframe Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.2, 0]}>
          <torusGeometry args={[2.18, isLight ? 0.022 : 0.014, 16, 128]} />
          <meshBasicMaterial
            color={isLight ? '#0369A1' : '#00F0FF'}
            transparent
            opacity={isLight ? 0.88 : 0.55}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[0.5, Math.PI / 3.2, 0.4]}>
          <torusGeometry args={[2.55, isLight ? 0.02 : 0.012, 16, 128]} />
          <meshBasicMaterial
            color={isLight ? '#5B21B6' : '#7B61FF'}
            transparent
            opacity={isLight ? 0.82 : 0.5}
          />
        </mesh>

        <mesh ref={ring3Ref} rotation={[-0.6, 0.4, 0.8]}>
          <torusGeometry args={[2.92, isLight ? 0.012 : 0.008, 12, 96]} />
          <meshBasicMaterial
            color={isLight ? '#1E293B' : '#94A3B8'}
            wireframe
            transparent
            opacity={isLight ? 0.52 : 0.28}
          />
        </mesh>
      </Float>
    </group>
  )
}

function ParticleNebula({ theme }: { theme: Theme }) {
  const pointsRef = useRef<THREE.Points>(null)
  const isLight = theme === 'light'

  const { positions, colors } = useMemo(() => {
    const count = 1100
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    const c1 = new THREE.Color(isLight ? '#0369A1' : '#00F0FF')
    const c2 = new THREE.Color(isLight ? '#5B21B6' : '#7B61FF')
    const c3 = new THREE.Color(isLight ? '#334155' : '#E2E8F0')

    for (let i = 0; i < count; i++) {
      const seed1 = Math.sin(i * 12.9898) * 43758.5453
      const seed2 = Math.sin(i * 78.233) * 43758.5453
      const seed3 = Math.sin(i * 45.164) * 43758.5453
      const r1 = seed1 - Math.floor(seed1)
      const r2 = seed2 - Math.floor(seed2)
      const r3 = seed3 - Math.floor(seed3)

      const radius = 4.5 + r1 * 12.5
      const theta = r2 * Math.PI * 2
      const phi = Math.acos(2 * r3 - 1)

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72
      pos[i * 3 + 2] = radius * Math.cos(phi) - 3.5

      const pick = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3
      col[i * 3] = pick.r
      col[i * 3 + 1] = pick.g
      col[i * 3 + 2] = pick.b
    }

    return { positions: pos, colors: col }
  }, [isLight])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y += delta * 0.025
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.08,
      Math.min(delta * 1.5, 0.06)
    )
  })

  return (
    <points ref={pointsRef} key={theme}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={isLight ? 0.058 : 0.042}
        vertexColors
        transparent
        opacity={isLight ? 0.85 : 0.78}
        sizeAttenuation
        depthWrite={false}
        blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </points>
  )
}

export function HeroCanvas3D({ theme = 'dark' }: { theme?: Theme }) {
  const isLight = theme === 'light'

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <WebGLErrorBoundary>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 7.6], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={isLight ? 0.95 : 0.45} />
          <directionalLight
            position={[5, 6, 5]}
            intensity={isLight ? 2.2 : 1.4}
            color="#F8FAFC"
          />
          <pointLight
            position={[4, 2, 4]}
            intensity={isLight ? 3.2 : 2.4}
            color={isLight ? '#0284C7' : '#00F0FF'}
            distance={18}
          />
          <pointLight
            position={[-4, -2, 3]}
            intensity={isLight ? 2.8 : 2.1}
            color={isLight ? '#6D28D9' : '#7B61FF'}
            distance={18}
          />

          {/* Procedural Lightformers — Zero external HDR downloads */}
          <Environment resolution={256}>
            <Lightformer
              form="ring"
              intensity={isLight ? 3.0 : 2.4}
              color={isLight ? '#38BDF8' : '#00F0FF'}
              position={[4, 3, 4]}
              scale={6}
            />
            <Lightformer
              form="rect"
              intensity={isLight ? 2.6 : 2.2}
              color={isLight ? '#8B5CF6' : '#7B61FF'}
              position={[-5, -2, 2]}
              scale={[8, 4, 1]}
            />
            <Lightformer
              form="circle"
              intensity={2.0}
              color="#FFFFFF"
              position={[0, 6, -3]}
              scale={5}
            />
          </Environment>

          <LiquidGlassCore theme={theme} />
          <ParticleNebula theme={theme} />
        </Canvas>
      </WebGLErrorBoundary>

      {/* Subtle ambient depth vignette — kept light on right side in Light Mode so 3D centerpiece pops */}
      {isLight ? (
        <>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F7FB]/25 via-transparent to-[#F4F7FB]/90" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F7FB]/75 via-[#F4F7FB]/20 to-transparent lg:w-3/5" />
        </>
      ) : (
        <>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05070E]/40 via-transparent to-[#05070E]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05070E]/80 via-[#05070E]/25 to-transparent lg:w-3/4" />
        </>
      )}
    </div>
  )
}
