import { Component, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

type Theme = 'dark' | 'light'

class AmbientErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    return this.state.hasError ? null : this.props.children
  }
}

interface FloatingShape {
  position: [number, number, number]
  scale: number
  speed: number
  kind: 'octa' | 'torus' | 'ico'
  accent: 'primary' | 'secondary'
}

const FLOATING_SHAPES: FloatingShape[] = [
  { position: [-6.4, 2.2, -3.5], scale: 0.72, speed: 0.35, kind: 'octa', accent: 'primary' },
  { position: [6.8, -0.8, -4.2], scale: 0.85, speed: 0.28, kind: 'torus', accent: 'secondary' },
  { position: [-5.8, -4.2, -3.8], scale: 0.65, speed: 0.4, kind: 'ico', accent: 'secondary' },
  { position: [6.2, -6.4, -3.2], scale: 0.78, speed: 0.32, kind: 'octa', accent: 'primary' },
  { position: [-6.6, -9.2, -4.0], scale: 0.9, speed: 0.26, kind: 'torus', accent: 'primary' },
  { position: [6.5, -11.5, -3.6], scale: 0.68, speed: 0.38, kind: 'ico', accent: 'secondary' },
]

function ScrollReactiveField({ theme }: { theme: Theme }) {
  const groupRef = useRef<THREE.Group>(null)
  const pointsRef = useRef<THREE.Points>(null)
  const shapeRefs = useRef<(THREE.Mesh | null)[]>([])
  const scrollRatioRef = useRef(0)
  const pointerRef = useRef({ x: 0, y: 0 })
  const isLight = theme === 'light'

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      )
      scrollRatioRef.current = window.scrollY / maxScroll
    }
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  const { positions, colors } = useMemo(() => {
    const count = 650
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    const c1 = new THREE.Color(isLight ? '#0F3D91' : '#00F0FF')
    const c2 = new THREE.Color(isLight ? '#4C1D95' : '#7B61FF')
    const c3 = new THREE.Color(isLight ? '#475569' : '#CBD5E1')

    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 19.19) * 43758.5453
      const s2 = Math.sin(i * 53.71) * 43758.5453
      const s3 = Math.sin(i * 91.37) * 43758.5453
      const r1 = s1 - Math.floor(s1)
      const r2 = s2 - Math.floor(s2)
      const r3 = s3 - Math.floor(s3)

      pos[i * 3] = (r1 - 0.5) * 20
      pos[i * 3 + 1] = 4 - r2 * 20
      pos[i * 3 + 2] = -2 - r3 * 8

      const pick = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3
      col[i * 3] = pick.r
      col[i * 3 + 1] = pick.g
      col[i * 3 + 2] = pick.b
    }

    return { positions: pos, colors: col }
  }, [isLight])

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    const scrollY = scrollRatioRef.current * 11.5

    if (groupRef.current) {
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        scrollY,
        Math.min(delta * 4, 0.14)
      )
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointerRef.current.x * 0.08,
        Math.min(delta * 2, 0.08)
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointerRef.current.y * 0.05,
        Math.min(delta * 2, 0.08)
      )
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.015
    }

    shapeRefs.current.forEach((mesh, idx) => {
      if (!mesh) return
      const cfg = FLOATING_SHAPES[idx]
      mesh.rotation.x += delta * cfg.speed
      mesh.rotation.y += delta * cfg.speed * 0.8
      mesh.position.y =
        cfg.position[1] + Math.sin(t * cfg.speed * 2 + idx) * 0.25
    })
  })

  const primaryColor = isLight ? '#0F3D91' : '#00F0FF'
  const secondaryColor = isLight ? '#4C1D95' : '#7B61FF'

  return (
    <group ref={groupRef}>
      {/* Floating Procedural 3D Geometric Accents along left/right depth margins */}
      {FLOATING_SHAPES.map((shape, idx) => {
        const color = shape.accent === 'primary' ? primaryColor : secondaryColor
        return (
          <mesh
            key={idx}
            ref={(el) => {
              shapeRefs.current[idx] = el
            }}
            position={shape.position}
            scale={shape.scale}
          >
            {shape.kind === 'octa' && <octahedronGeometry args={[1, 0]} />}
            {shape.kind === 'torus' && <torusGeometry args={[0.9, 0.18, 14, 48]} />}
            {shape.kind === 'ico' && <icosahedronGeometry args={[0.95, 0]} />}
            <meshBasicMaterial
              color={color}
              wireframe
              transparent
              opacity={isLight ? 0.26 : 0.22}
            />
          </mesh>
        )
      })}

      {/* Drifting 3D Particle Nebula */}
      <points ref={pointsRef} key={theme}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={isLight ? 0.048 : 0.036}
          vertexColors
          transparent
          opacity={isLight ? 0.45 : 0.5}
          sizeAttenuation
          depthWrite={false}
          blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}

export function AmbientSpace3D({ theme }: { theme: Theme }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <AmbientErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 8], fov: 48 }}
          gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        >
          <ScrollReactiveField theme={theme} />
        </Canvas>
      </AmbientErrorBoundary>
    </div>
  )
}
