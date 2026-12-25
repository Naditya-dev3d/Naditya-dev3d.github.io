import React, { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { Environment, Float, Lightformer, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

export type HeroModelType = 'knot' | 'crystal' | 'gyro'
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

function SharedPhysicalMaterial({
  theme,
  hovered,
  flatShading = false,
}: {
  theme: Theme
  hovered: boolean
  flatShading?: boolean
}) {
  const isLight = theme === 'light'
  if (isLight) {
    return (
      <meshPhysicalMaterial
        key={`light-mat-${flatShading}`}
        color="#0F172A"
        transmission={0.18}
        ior={1.55}
        thickness={1.4}
        roughness={0.14}
        metalness={0.74}
        iridescence={1}
        iridescenceIOR={1.45}
        iridescenceThicknessRange={[200, 600]}
        clearcoat={1}
        clearcoatRoughness={0.08}
        emissive="#1D4ED8"
        emissiveIntensity={hovered ? 0.55 : 0.32}
        flatShading={flatShading}
      />
    )
  }

  return (
    <meshPhysicalMaterial
      key={`dark-mat-${flatShading}`}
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
      emissiveIntensity={hovered ? 0.5 : 0.25}
      flatShading={flatShading}
    />
  )
}

interface PhysicsState {
  mode: 'idle' | 'dragging' | 'bouncing' | 'returning'
  pos: THREE.Vector3
  vel: THREE.Vector3
  lastPointerWorld: THREE.Vector3
  bounces: number
  spinBoost: number
  squash: number
}

function InteractiveSculpture({
  theme,
  modelType,
  onDraggingChange,
}: {
  theme: Theme
  modelType: HeroModelType
  onDraggingChange: (dragging: boolean) => void
}) {
  const groupRef = useRef<THREE.Group>(null)
  const primaryRef = useRef<THREE.Mesh>(null)
  const innerCoreRef = useRef<THREE.Mesh>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)
  const shardsRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const { viewport, camera, gl } = useThree()

  const isLight = theme === 'light'
  const isDesktop = viewport.width > 9
  const baseX = isDesktop ? 2.15 : 0
  const baseY = isDesktop ? 0.05 : 0.4
  const baseScale = isDesktop ? 1.0 : 0.72
  const floorY = -Math.max(viewport.height * 0.34, 1.75)
  const ceilingY = Math.max(viewport.height * 0.34, 1.85)
  const wallX = Math.max(viewport.width * 0.42, 2.2)

  const dragPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), [])
  const raycaster = useMemo(() => new THREE.Raycaster(), [])
  const intersectPoint = useMemo(() => new THREE.Vector3(), [])

  const physics = useRef<PhysicsState>({
    mode: 'idle',
    pos: new THREE.Vector3(baseX, baseY, 0),
    vel: new THREE.Vector3(0, 0, 0),
    lastPointerWorld: new THREE.Vector3(baseX, baseY, 0),
    bounces: 0,
    spinBoost: 0,
    squash: 0,
  })

  // Global pointer move & up listeners while dragging the 3D object
  useEffect(() => {
    const dom = gl.domElement

    const getWorldPoint = (clientX: number, clientY: number) => {
      const rect = dom.getBoundingClientRect()
      const ndc = new THREE.Vector2(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1
      )
      raycaster.setFromCamera(ndc, camera)
      raycaster.ray.intersectPlane(dragPlane, intersectPoint)
      return intersectPoint
    }

    const onPointerMove = (e: PointerEvent) => {
      if (physics.current.mode !== 'dragging') return
      const pt = getWorldPoint(e.clientX, e.clientY)
      const clampedX = THREE.MathUtils.clamp(pt.x, -wallX, wallX)
      const clampedY = THREE.MathUtils.clamp(pt.y, floorY, ceilingY)

      // Track instantaneous flick velocity
      physics.current.vel.set(
        (clampedX - physics.current.lastPointerWorld.x) * 32,
        (clampedY - physics.current.lastPointerWorld.y) * 32,
        0
      )
      physics.current.lastPointerWorld.set(clampedX, clampedY, 0)
      physics.current.pos.set(clampedX, clampedY, 0)
    }

    const onPointerUp = () => {
      if (physics.current.mode !== 'dragging') return
      onDraggingChange(false)
      // Clamp max throw velocity for smooth, playful bounce
      physics.current.vel.x = THREE.MathUtils.clamp(physics.current.vel.x, -12, 12)
      physics.current.vel.y = THREE.MathUtils.clamp(physics.current.vel.y, -15, 12)
      // Give a slight downward nudge if user drops it cleanly so gravity bounce always triggers nicely
      if (Math.abs(physics.current.vel.y) < 1.5) {
        physics.current.vel.y = -2.8
      }
      physics.current.bounces = 0
      physics.current.spinBoost = Math.min(
        Math.hypot(physics.current.vel.x, physics.current.vel.y) * 0.18,
        2.6
      )
      physics.current.mode = 'bouncing'
    }

    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
    }
  }, [camera, dragPlane, floorY, ceilingY, wallX, gl, intersectPoint, onDraggingChange, raycaster])

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    onDraggingChange(true)
    physics.current.mode = 'dragging'
    physics.current.vel.set(0, 0, 0)
    physics.current.lastPointerWorld.copy(physics.current.pos)
  }

  const shardPositions = useMemo(
    () => [
      [1.85, 0.5, 0.4],
      [-1.75, -0.45, 0.5],
      [0.4, 1.9, -0.35],
      [-0.5, -1.85, -0.4],
      [1.2, -1.3, 0.9],
      [-1.25, 1.35, 0.85],
    ] as [number, number, number][],
    []
  )

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const t = state.clock.getElapsedTime()
    const p = physics.current

    if (p.mode === 'idle') {
      p.pos.x = THREE.MathUtils.lerp(p.pos.x, baseX, Math.min(delta * 3.5, 0.14))
      p.pos.y = THREE.MathUtils.lerp(
        p.pos.y,
        baseY + Math.sin(t * 0.9) * 0.1,
        Math.min(delta * 3.5, 0.14)
      )
    } else if (p.mode === 'bouncing') {
      // Gravity & elastic bounce physics
      const gravity = -22
      p.vel.y += gravity * delta
      p.pos.x += p.vel.x * delta
      p.pos.y += p.vel.y * delta

      // Side wall elastic bounce
      if (p.pos.x < -wallX) {
        p.pos.x = -wallX
        p.vel.x = Math.abs(p.vel.x) * 0.65
      } else if (p.pos.x > wallX) {
        p.pos.x = wallX
        p.vel.x = -Math.abs(p.vel.x) * 0.65
      }

      // Ceiling bounce
      if (p.pos.y > ceilingY) {
        p.pos.y = ceilingY
        p.vel.y = -Math.abs(p.vel.y) * 0.6
      }

      // Floor impact -> bounce back up!
      if (p.pos.y <= floorY) {
        p.pos.y = floorY
        p.vel.y = Math.abs(p.vel.y) * 0.74
        p.vel.x *= 0.84
        p.bounces += 1
        p.squash = 0.24
        p.spinBoost = Math.min(p.spinBoost + 0.9, 3.0)

        // After 3 lively bounces or low rebound energy, smoothly float back to home position
        if (p.bounces >= 3 || p.vel.y < 2.2) {
          p.mode = 'returning'
        }
      }
    } else if (p.mode === 'returning') {
      // Smooth spring float back to resting Hero centerpiece coordinates
      p.pos.x = THREE.MathUtils.lerp(p.pos.x, baseX, Math.min(delta * 3.2, 0.12))
      p.pos.y = THREE.MathUtils.lerp(p.pos.y, baseY, Math.min(delta * 3.2, 0.12))
      if (Math.hypot(p.pos.x - baseX, p.pos.y - baseY) < 0.04) {
        p.mode = 'idle'
      }
    }

    // Decay squash & spin boost smoothly
    p.squash = THREE.MathUtils.lerp(p.squash, 0, Math.min(delta * 10, 0.25))
    p.spinBoost = THREE.MathUtils.lerp(p.spinBoost, 0, Math.min(delta * 2.2, 0.08))

    if (groupRef.current) {
      groupRef.current.position.copy(p.pos)
      const hoverBoost = p.mode === 'dragging' ? 1.08 : hovered ? 1.04 : 1.0
      const sx = baseScale * hoverBoost * (1 + p.squash)
      const sy = baseScale * hoverBoost * (1 - p.squash * 0.75)
      const sz = baseScale * hoverBoost * (1 + p.squash * 0.4)
      groupRef.current.scale.lerp(new THREE.Vector3(sx, sy, sz), Math.min(delta * 12, 0.3))
    }

    const extraSpin = p.spinBoost

    if (primaryRef.current) {
      primaryRef.current.rotation.x += delta * ((hovered ? 0.34 : 0.16) + extraSpin)
      primaryRef.current.rotation.y += delta * ((hovered ? 0.48 : 0.24) + extraSpin * 1.2)
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * (0.65 + extraSpin)
      innerCoreRef.current.rotation.z += delta * 0.4
      const pulse = 1 + Math.sin(t * 2.4) * 0.06
      innerCoreRef.current.scale.setScalar(pulse)
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * ((modelType === 'gyro' ? 0.65 : 0.22) + extraSpin * 0.6)
      ring1Ref.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.55) * 0.18
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * ((modelType === 'gyro' ? 0.52 : 0.18) + extraSpin * 0.5)
      ring2Ref.current.rotation.y = Math.PI / 3.2 + Math.cos(t * 0.48) * 0.2
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += delta * (modelType === 'gyro' ? 0.42 : 0.14)
      ring3Ref.current.rotation.y -= delta * (modelType === 'gyro' ? 0.5 : 0.2)
    }

    if (shardsRef.current) {
      shardsRef.current.rotation.y += delta * (0.32 + extraSpin * 0.5)
      shardsRef.current.rotation.x = Math.sin(t * 0.4) * 0.22
    }
  })

  return (
    <group ref={groupRef} position={[baseX, baseY, 0]}>
      {/* Invisible generous sphere hitbox so grabbing & throwing the 3D sculpture feels effortless */}
      <mesh
        onPointerDown={handlePointerDown}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1.95, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.22}>
        {/* MODEL 1: Liquid-Glass / Sapphire Torus Knot */}
        {modelType === 'knot' && (
          <>
            <mesh ref={primaryRef}>
              <torusKnotGeometry args={[1.18, 0.34, 220, 48, 2, 3]} />
              <SharedPhysicalMaterial theme={theme} hovered={hovered} />
            </mesh>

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
          </>
        )}

        {/* MODEL 2: Faceted Crystal Prism + Orbiting Shards */}
        {modelType === 'crystal' && (
          <>
            <mesh ref={primaryRef}>
              <octahedronGeometry args={[1.48, 0]} />
              <SharedPhysicalMaterial theme={theme} hovered={hovered} flatShading />
            </mesh>

            <mesh ref={innerCoreRef}>
              <dodecahedronGeometry args={[2.05, 0]} />
              <meshStandardMaterial
                color={isLight ? '#0F3D91' : '#00F0FF'}
                emissive={isLight ? '#0369A1' : '#00F0FF'}
                emissiveIntensity={hovered ? 1.6 : 1.0}
                wireframe
                transparent
                opacity={isLight ? 0.72 : 0.52}
              />
            </mesh>

            <group ref={shardsRef}>
              {shardPositions.map((pos, idx) => (
                <mesh
                  key={idx}
                  position={pos}
                  rotation={[idx * 0.7, idx * 1.1, idx * 0.4]}
                >
                  <octahedronGeometry args={[0.24, 0]} />
                  <meshStandardMaterial
                    color={idx % 2 === 0 ? (isLight ? '#0369A1' : '#00F0FF') : (isLight ? '#5B21B6' : '#7B61FF')}
                    emissive={idx % 2 === 0 ? (isLight ? '#0284C7' : '#00F0FF') : (isLight ? '#6D28D9' : '#7B61FF')}
                    emissiveIntensity={0.85}
                    metalness={0.6}
                    roughness={0.2}
                  />
                </mesh>
              ))}
            </group>

            <mesh ref={ring1Ref} rotation={[Math.PI / 2.2, 0.3, 0]}>
              <torusGeometry args={[2.55, isLight ? 0.018 : 0.012, 16, 128]} />
              <meshBasicMaterial
                color={isLight ? '#5B21B6' : '#7B61FF'}
                transparent
                opacity={isLight ? 0.75 : 0.48}
              />
            </mesh>
          </>
        )}

        {/* MODEL 3: Cyber Gyroscope — Precision Interlocking Gimbal Rings */}
        {modelType === 'gyro' && (
          <>
            <mesh ref={primaryRef}>
              <icosahedronGeometry args={[0.92, 2]} />
              <SharedPhysicalMaterial theme={theme} hovered={hovered} />
            </mesh>

            <mesh ref={innerCoreRef}>
              <icosahedronGeometry args={[0.98, 1]} />
              <meshStandardMaterial
                color={isLight ? '#0F3D91' : '#00F0FF'}
                emissive={isLight ? '#0284C7' : '#00F0FF'}
                emissiveIntensity={1.3}
                wireframe
                transparent
                opacity={0.78}
              />
            </mesh>

            <mesh ref={ring1Ref}>
              <torusGeometry args={[1.55, 0.085, 24, 120]} />
              <meshPhysicalMaterial
                color={isLight ? '#0F295C' : '#0e2240'}
                metalness={0.85}
                roughness={0.14}
                clearcoat={1}
                emissive={isLight ? '#0369A1' : '#00F0FF'}
                emissiveIntensity={0.35}
              />
            </mesh>

            <mesh ref={ring2Ref}>
              <torusGeometry args={[2.02, 0.072, 24, 120]} />
              <meshPhysicalMaterial
                color={isLight ? '#3B0764' : '#1f1547'}
                metalness={0.85}
                roughness={0.16}
                clearcoat={1}
                emissive={isLight ? '#5B21B6' : '#7B61FF'}
                emissiveIntensity={0.4}
              />
            </mesh>

            <mesh ref={ring3Ref}>
              <torusGeometry args={[2.52, 0.048, 20, 120]} />
              <meshPhysicalMaterial
                color={isLight ? '#1E293B' : '#1e293b'}
                metalness={0.9}
                roughness={0.18}
                emissive={isLight ? '#0F3D91' : '#38BDF8'}
                emissiveIntensity={0.3}
              />
            </mesh>
          </>
        )}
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

  useFrame((_, delta) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y += delta * 0.022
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

export function HeroCanvas3D({
  theme = 'dark',
  modelType = 'knot',
}: {
  theme?: Theme
  modelType?: HeroModelType
}) {
  const [isDraggingObject, setIsDraggingObject] = useState(false)
  const isLight = theme === 'light'

  return (
    <div className="absolute inset-0 z-0 cursor-grab overflow-hidden active:cursor-grabbing">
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

          <InteractiveSculpture
            theme={theme}
            modelType={modelType}
            onDraggingChange={setIsDraggingObject}
          />
          <ParticleNebula theme={theme} />

          {/* 360° Orbit Controls disabled momentarily while dragging/throwing the 3D object */}
          <OrbitControls
            enabled={!isDraggingObject}
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            rotateSpeed={0.85}
          />
        </Canvas>
      </WebGLErrorBoundary>

      {/* Subtle ambient depth vignette — pointer-events-none so drag passes right through */}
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
