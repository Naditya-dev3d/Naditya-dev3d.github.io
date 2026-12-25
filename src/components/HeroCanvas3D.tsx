import React, { Component, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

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

function LiquidGlassCore() {
  const groupRef = useRef<THREE.Group>(null)
  const knotRef = useRef<THREE.Mesh>(null)
  const innerCoreRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const { viewport } = useThree()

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
        {/* Primary Liquid-Glass Iridescent TorusKnot */}
        <mesh
          ref={knotRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <torusKnotGeometry args={[1.18, 0.34, 220, 48, 2, 3]} />
          <meshPhysicalMaterial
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
        </mesh>

        {/* Inner Crystalline Energy Core */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[0.56, 1]} />
          <meshStandardMaterial
            color="#00F0FF"
            emissive="#00F0FF"
            emissiveIntensity={hovered ? 1.8 : 1.15}
            wireframe
            transparent
            opacity={0.75}
          />
        </mesh>

        {/* Orbital Glowing Wireframe Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.2, 0]}>
          <torusGeometry args={[2.18, 0.014, 16, 128]} />
          <meshBasicMaterial color="#00F0FF" transparent opacity={0.55} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[0.5, Math.PI / 3.2, 0.4]}>
          <torusGeometry args={[2.55, 0.012, 16, 128]} />
          <meshBasicMaterial color="#7B61FF" transparent opacity={0.5} />
        </mesh>

        <mesh ref={ring3Ref} rotation={[-0.6, 0.4, 0.8]}>
          <torusGeometry args={[2.92, 0.008, 12, 96]} />
          <meshBasicMaterial color="#94A3B8" wireframe transparent opacity={0.28} />
        </mesh>
      </Float>
    </group>
  )
}

function ParticleNebula() {
  const pointsRef = useRef<THREE.Points>(null)

  const { positions, colors } = useMemo(() => {
    const count = 1100
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    const cyan = new THREE.Color('#00F0FF')
    const violet = new THREE.Color('#7B61FF')
    const ice = new THREE.Color('#E2E8F0')

    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for clean hydration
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

      const pick = i % 3 === 0 ? cyan : i % 3 === 1 ? violet : ice
      col[i * 3] = pick.r
      col[i * 3 + 1] = pick.g
      col[i * 3 + 2] = pick.b
    }

    return { positions: pos, colors: col }
  }, [])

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
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.042}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

export function HeroCanvas3D({ theme = 'dark' }: { theme?: 'dark' | 'light' }) {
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
          <ambientLight intensity={theme === 'light' ? 0.8 : 0.45} />
          <directionalLight position={[5, 6, 5]} intensity={1.4} color="#F8FAFC" />
          <pointLight position={[4, 2, 4]} intensity={2.4} color="#00F0FF" distance={16} />
          <pointLight position={[-4, -2, 3]} intensity={2.1} color="#7B61FF" distance={16} />

          {/* Procedural Lightformers — Zero external HDR downloads */}
          <Environment resolution={256}>
            <Lightformer
              form="ring"
              intensity={2.4}
              color="#00F0FF"
              position={[4, 3, 4]}
              scale={6}
            />
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#7B61FF"
              position={[-5, -2, 2]}
              scale={[8, 4, 1]}
            />
            <Lightformer
              form="circle"
              intensity={1.8}
              color="#FFFFFF"
              position={[0, 6, -3]}
              scale={5}
            />
          </Environment>

          <LiquidGlassCore />
          <ParticleNebula />
        </Canvas>
      </WebGLErrorBoundary>

      {/* Subtle ambient depth vignette so foreground copy stays crystal-clear */}
      {theme === 'dark' ? (
        <>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05070E]/40 via-transparent to-[#05070E]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05070E]/80 via-[#05070E]/25 to-transparent lg:w-3/4" />
        </>
      ) : (
        <>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F7FB]/40 via-transparent to-[#F4F7FB]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F7FB]/85 via-[#F4F7FB]/35 to-transparent lg:w-3/4" />
        </>
      )}
    </div>
  )
}
