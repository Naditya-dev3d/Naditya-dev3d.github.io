import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { usePortfolioStore } from '../../store/usePortfolioStore'

interface FloatingOrbNode {
  pos: [number, number, number]
  scale: number
  speed: number
  phase: number
  kind: 'octa' | 'icosa' | 'ring'
  colorLight: string
  colorDark: string
}

export function AmbientEnvironment() {
  const dustRef = useRef<THREE.Points>(null)
  const floatersRef = useRef<THREE.Group>(null)
  const theme = usePortfolioStore((s) => s.theme)
  const isLight = theme === 'light'

  // Weightless floating atmospheric motes spanning the expanded open-sky 3D expanse
  const { positions, colors } = useMemo(() => {
    const count = 900
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    const cSky = new THREE.Color(isLight ? '#38BDF8' : '#38BDF8')
    const cCyan = new THREE.Color(isLight ? '#06B6D4' : '#22D3EE')
    const cIndigo = new THREE.Color(isLight ? '#818CF8' : '#A78BFA')
    const cSoft = new THREE.Color(isLight ? '#94A3B8' : '#CBD5E1')

    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453
      const s2 = Math.sin(i * 78.233) * 43758.5453
      const s3 = Math.sin(i * 45.164) * 43758.5453
      const r1 = s1 - Math.floor(s1)
      const r2 = s2 - Math.floor(s2)
      const r3 = s3 - Math.floor(s3)

      pos[i * 3] = -105 + r1 * 210
      pos[i * 3 + 1] = -12 + r2 * 82
      pos[i * 3 + 2] = 35 - r3 * 310

      const pick =
        i % 5 === 0
          ? cIndigo
          : i % 3 === 0
            ? cCyan
            : i % 2 === 0
              ? cSky
              : cSoft
      col[i * 3] = pick.r
      col[i * 3 + 1] = pick.g
      col[i * 3 + 2] = pick.b
    }

    return { positions: pos, colors: col }
  }, [isLight])

  // Weightless aerial 3D sculptures & translucent orbital rings scattered along the flight path
  // so flying between Pos 0 -> Pos 5 feels alive, modern, and genuinely airborne (zero floors!)
  const aerialNodes = useMemo<FloatingOrbNode[]>(() => {
    const paletteLight = ['#0EA5E9', '#6366F1', '#14B8A6', '#F43F5E', '#8B5CF6']
    const paletteDark = ['#38BDF8', '#818CF8', '#2DD4BF', '#FB7185', '#A78BFA']
    const kinds: FloatingOrbNode['kind'][] = ['octa', 'ring', 'icosa']

    const seeds: [number, number, number][] = [
      // Along Pos 0 -> Pos 1 flight corridor (outside center sightline)
      [-14, 7.5, -18],
      [15, -2.5, -24],
      [-16, -3.5, -36],
      [14, 9.0, -40],
      // Along Pos 1 -> Pos 2 ascent
      [-14, 15.5, -66],
      [-32, 8.5, -76],
      [-8, 22.0, -82],
      // Along Pos 2 -> Pos 3 high climb
      [-58, 34.0, -112],
      [-26, 36.5, -124],
      [-56, 52.0, -138],
      // Along Pos 3 -> Pos 4 open-sky descent
      [-60, 32.0, -186],
      [-24, 29.0, -198],
      [-58, 12.0, -212],
      // Along Pos 4 -> Pos 5 sweep
      [-6, 16.5, -192],
      [18, 20.0, -176],
      [48, 18.0, -130],
      // Along Pos 5 -> Pos 0 portal return sky arc
      [56, 16.0, -88],
      [44, 11.0, -34],
      [26, 8.5, 10],
    ]

    return seeds.map((pos, idx) => ({
      pos,
      scale: 0.75 + (idx % 4) * 0.35,
      speed: 0.25 + (idx % 3) * 0.12,
      phase: idx * 1.15,
      kind: kinds[idx % kinds.length],
      colorLight: paletteLight[idx % paletteLight.length],
      colorDark: paletteDark[idx % paletteDark.length],
    }))
  }, [])

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    if (dustRef.current) {
      dustRef.current.rotation.y += delta * 0.0022
    }
    if (floatersRef.current) {
      floatersRef.current.children.forEach((child, idx) => {
        const node = aerialNodes[idx]
        if (!node) return
        child.position.y = node.pos[1] + Math.sin(t * node.speed + node.phase) * 0.85
        child.rotation.x += delta * 0.14 * (idx % 2 === 0 ? 1 : -1)
        child.rotation.y += delta * 0.18
      })
    }
  })

  return (
    <group>
      {/* Weightless Drifting Aerial 3D Polyhedra & Sky Rings */}
      <group ref={floatersRef}>
        {aerialNodes.map((node, idx) => {
          const color = isLight ? node.colorLight : node.colorDark
          return (
            <group key={idx} position={node.pos} scale={node.scale}>
              {node.kind === 'octa' && (
                <mesh>
                  <octahedronGeometry args={[1.05, 0]} />
                  <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={isLight ? 0.18 : 0.45}
                    roughness={0.22}
                    metalness={0.35}
                    transparent
                    opacity={isLight ? 0.42 : 0.55}
                    wireframe={idx % 2 === 0}
                  />
                </mesh>
              )}
              {node.kind === 'icosa' && (
                <mesh>
                  <icosahedronGeometry args={[0.92, 0]} />
                  <meshPhysicalMaterial
                    color={isLight ? '#FFFFFF' : color}
                    emissive={color}
                    emissiveIntensity={isLight ? 0.22 : 0.4}
                    roughness={0.12}
                    metalness={0.2}
                    transparent
                    opacity={isLight ? 0.5 : 0.48}
                  />
                </mesh>
              )}
              {node.kind === 'ring' && (
                <mesh rotation={[Math.PI / 3, idx * 0.4, 0]}>
                  <torusGeometry args={[1.65, 0.035, 14, 64]} />
                  <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={isLight ? 0.35 : 0.75}
                    transparent
                    opacity={isLight ? 0.55 : 0.65}
                  />
                </mesh>
              )}
            </group>
          )
        })}
      </group>

      {/* Open-Sky Atmospheric Star/Light Motes */}
      <points ref={dustRef} key={theme}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={isLight ? 0.08 : 0.095}
          vertexColors
          transparent
          opacity={isLight ? 0.48 : 0.62}
          sizeAttenuation
          depthWrite={false}
          blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}
