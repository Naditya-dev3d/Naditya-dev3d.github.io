import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

export type KineticThemeId =
  | 'pos1-clinic'
  | 'pos2-fintech'
  | 'pos2-scrollytelling'
  | 'pos3-sanctuary'
  | 'pos3-neural'
  | 'pos3-game'
  | 'pos4-about'
  | 'pos5-tech'
  | 'pos5-services'

interface PropPlacement {
  pos: [number, number, number]
  scale: number
  speed: number
  phase: number
  variant: number
}

interface KineticPalette {
  primary: string
  secondary: string
  metallic: string
  glass: string
}

const KINETIC_PALETTES: Record<KineticThemeId, KineticPalette> = {
  'pos1-clinic': {
    primary: '#0284C7',
    secondary: '#06B6D4',
    metallic: '#38BDF8',
    glass: '#E0F2FE',
  },
  'pos2-fintech': {
    primary: '#2563EB',
    secondary: '#06B6D4',
    metallic: '#38BDF8',
    glass: '#DBEAFE',
  },
  'pos2-scrollytelling': {
    primary: '#0EA5E9',
    secondary: '#14B8A6',
    metallic: '#22D3EE',
    glass: '#CFFAFE',
  },
  'pos3-sanctuary': {
    primary: '#0284C7',
    secondary: '#0D9488',
    metallic: '#38BDF8',
    glass: '#E0F2FE',
  },
  'pos3-neural': {
    primary: '#3B82F6',
    secondary: '#06B6D4',
    metallic: '#60A5FA',
    glass: '#E0E7FF',
  },
  'pos3-game': {
    primary: '#0284C7',
    secondary: '#22D3EE',
    metallic: '#38BDF8',
    glass: '#E0F2FE',
  },
  'pos4-about': {
    primary: '#0284C7',
    secondary: '#06B6D4',
    metallic: '#38BDF8',
    glass: '#E0F2FE',
  },
  'pos5-tech': {
    primary: '#2563EB',
    secondary: '#06B6D4',
    metallic: '#38BDF8',
    glass: '#DBEAFE',
  },
  'pos5-services': {
    primary: '#0284C7',
    secondary: '#14B8A6',
    metallic: '#22D3EE',
    glass: '#CFFAFE',
  },
}

/**
 * Renders rich, smoothly animated, context-matched kinetic 3D sculptures around
 * the upper & lower peripheral orbits of any Pos or branch chamber — zero overlap
 * with center text or 360° cards!
 */
export function ZoneKineticProps({
  themeId,
  isLight,
}: {
  themeId: KineticThemeId
  isLight: boolean
}) {
  const orbitGroupRef = useRef<THREE.Group>(null)
  const itemsRef = useRef<THREE.Group>(null)
  const pal = KINETIC_PALETTES[themeId]

  // 12 well-balanced upper & lower peripheral 3D positions (never blocking center eye-level cards/text!)
  const placements = useMemo<PropPlacement[]>(() => {
    const count = 12
    const arr: PropPlacement[] = []
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + 0.22
      const isUpper = i % 2 === 0
      const radius = isUpper ? 9.8 + (i % 3) * 2.2 : 8.6 + (i % 3) * 2.1
      const y = isUpper ? 4.2 + (i % 3) * 1.15 : -3.9 - (i % 3) * 0.95
      arr.push({
        pos: [Math.cos(angle) * radius, y, Math.sin(angle) * radius],
        scale: 0.72 + (i % 3) * 0.22,
        speed: 0.45 + (i % 4) * 0.14,
        phase: i * 1.05,
        variant: i % 4,
      })
    }
    return arr
  }, [])

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05)
    const t = state.clock.getElapsedTime()

    if (orbitGroupRef.current) {
      orbitGroupRef.current.rotation.y += dt * 0.045
    }

    if (itemsRef.current) {
      itemsRef.current.children.forEach((child, idx) => {
        const p = placements[idx]
        if (!p) return
        child.position.y = p.pos[1] + Math.sin(t * p.speed + p.phase) * 0.55
        child.rotation.y += dt * (0.32 + (idx % 3) * 0.14) * (idx % 2 === 0 ? 1 : -1)
        child.rotation.x += dt * 0.18 * (idx % 2 === 0 ? 1 : -1)
      })
    }
  })

  return (
    <group ref={orbitGroupRef}>
      {/* Upper & Lower Delicate Kinetic Orbital Rings framing the whole chamber */}
      <mesh position={[0, 5.8, 0]} rotation={[Math.PI / 2 + 0.06, 0, 0]}>
        <torusGeometry args={[12.5, 0.025, 14, 128]} />
        <meshStandardMaterial
          color={pal.metallic}
          metalness={0.88}
          roughness={0.18}
          emissive={pal.metallic}
          emissiveIntensity={isLight ? 0.15 : 0.45}
          transparent
          opacity={0.62}
        />
      </mesh>
      <mesh position={[0, -5.2, 0]} rotation={[Math.PI / 2 - 0.06, 0, 0]}>
        <torusGeometry args={[11.2, 0.022, 14, 128]} />
        <meshStandardMaterial
          color={pal.primary}
          metalness={0.7}
          roughness={0.2}
          emissive={pal.primary}
          emissiveIntensity={isLight ? 0.18 : 0.45}
          transparent
          opacity={0.48}
        />
      </mesh>

      {/* 12 Contextual Kinetic Sculptures */}
      <group ref={itemsRef}>
        {placements.map((item, idx) => (
          <group key={idx} position={item.pos} scale={item.scale}>
            <ContextualSculpture
              themeId={themeId}
              variant={item.variant}
              pal={pal}
              isLight={isLight}
            />
          </group>
        ))}
      </group>
    </group>
  )
}

function ContextualSculpture({
  themeId,
  variant,
  pal,
  isLight,
}: {
  themeId: KineticThemeId
  variant: number
  pal: KineticPalette
  isLight: boolean
}) {
  // 1. POS 1 — Clinic & Modern Commercial Landing Page (Precision Plus, Capsules, UI Wireframes)
  if (themeId === 'pos1-clinic') {
    if (variant === 0) {
      return (
        <group>
          <mesh>
            <boxGeometry args={[1.1, 0.28, 0.28]} />
            <meshStandardMaterial color={pal.primary} metalness={0.4} roughness={0.22} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.28, 1.1, 0.28]} />
            <meshStandardMaterial color={pal.primary} metalness={0.4} roughness={0.22} />
          </mesh>
          <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
            <torusGeometry args={[0.85, 0.025, 12, 48]} />
            <meshStandardMaterial color={pal.metallic} metalness={0.9} roughness={0.16} />
          </mesh>
        </group>
      )
    }
    if (variant === 1) {
      return (
        <mesh rotation={[0.4, 0.3, 0.5]}>
          <capsuleGeometry args={[0.32, 0.65, 12, 24]} />
          <meshPhysicalMaterial
            color={pal.glass}
            transmission={0.75}
            roughness={0.08}
            ior={1.45}
            thickness={0.8}
          />
        </mesh>
      )
    }
  }

  // 2. POS 2 LEFT — Fintech & Corporate Luxury (Coins, Crystal Vaults, Gimbal Rings)
  if (themeId === 'pos2-fintech') {
    if (variant === 0) {
      return (
        <group>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.68, 0.68, 0.14, 36]} />
            <meshStandardMaterial color={pal.metallic} metalness={0.92} roughness={0.14} />
          </mesh>
          <mesh rotation={[0, Math.PI / 4, 0]}>
            <torusGeometry args={[0.92, 0.025, 12, 48]} />
            <meshStandardMaterial color={pal.primary} metalness={0.7} roughness={0.2} />
          </mesh>
        </group>
      )
    }
    if (variant === 1) {
      return (
        <group>
          <mesh position={[-0.36, -0.15, 0]}>
            <boxGeometry args={[0.22, 0.55, 0.22]} />
            <meshStandardMaterial color={pal.primary} metalness={0.65} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <boxGeometry args={[0.22, 0.95, 0.22]} />
            <meshStandardMaterial color={pal.metallic} metalness={0.88} roughness={0.16} />
          </mesh>
          <mesh position={[0.36, 0.22, 0]}>
            <boxGeometry args={[0.22, 1.3, 0.22]} />
            <meshStandardMaterial color={pal.secondary} metalness={0.78} roughness={0.18} />
          </mesh>
        </group>
      )
    }
  }

  // 3. POS 2 RIGHT — 3D Product Scrollytelling (Glass Droplets, Botanical Halos, Perfume Gems)
  if (themeId === 'pos2-scrollytelling') {
    if (variant === 0) {
      return (
        <group>
          <mesh>
            <sphereGeometry args={[0.52, 28, 28]} />
            <meshPhysicalMaterial
              color={pal.glass}
              transmission={0.82}
              roughness={0.05}
              ior={1.52}
              thickness={1.2}
              clearcoat={1}
            />
          </mesh>
          <mesh rotation={[1.1, 0.4, 0]}>
            <torusGeometry args={[0.88, 0.028, 14, 64]} />
            <meshStandardMaterial color={pal.metallic} metalness={0.92} roughness={0.14} />
          </mesh>
        </group>
      )
    }
  }

  // 4. POS 3 SANCTUARY — Architecture & Villa (Cantilevered Beams, Sundial Arcs)
  if (themeId === 'pos3-sanctuary') {
    if (variant === 0) {
      return (
        <group>
          <mesh position={[0, -0.2, 0]}>
            <boxGeometry args={[1.2, 0.14, 0.7]} />
            <meshStandardMaterial color={pal.primary} roughness={0.35} metalness={0.2} />
          </mesh>
          <mesh position={[0.18, 0.18, 0]}>
            <boxGeometry args={[0.85, 0.14, 0.55]} />
            <meshStandardMaterial color={isLight ? '#FAF6EE' : '#E2E8F0'} roughness={0.25} />
          </mesh>
          <mesh position={[-0.25, 0.0, 0]}>
            <boxGeometry args={[0.35, 0.52, 0.35]} />
            <meshStandardMaterial color={pal.secondary} metalness={0.45} roughness={0.2} />
          </mesh>
        </group>
      )
    }
  }

  // 5. POS 3 NEURAL — Brutalist Tech (Nested Wireframe Cubes & Glowing Core)
  if (themeId === 'pos3-neural') {
    if (variant === 0) {
      return (
        <group>
          <mesh>
            <boxGeometry args={[0.68, 0.68, 0.68]} />
            <meshStandardMaterial color={pal.primary} metalness={0.75} roughness={0.22} />
          </mesh>
          <mesh rotation={[0.45, 0.45, 0]}>
            <boxGeometry args={[1.05, 1.05, 1.05]} />
            <meshStandardMaterial color={pal.secondary} wireframe />
          </mesh>
        </group>
      )
    }
  }

  // 6. POS 3 GAME — Playable 3D Games & Chess (Sculpted Chess Pawn / Rook / D20 Dice)
  if (themeId === 'pos3-game') {
    if (variant === 0) {
      return (
        <group>
          <mesh position={[0, -0.4, 0]}>
            <cylinderGeometry args={[0.38, 0.46, 0.18, 24]} />
            <meshStandardMaterial color={pal.metallic} metalness={0.85} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.18, 0.32, 0.72, 24]} />
            <meshStandardMaterial color={pal.primary} metalness={0.65} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.54, 0]}>
            <sphereGeometry args={[0.24, 24, 24]} />
            <meshStandardMaterial color={pal.secondary} metalness={0.75} roughness={0.16} />
          </mesh>
        </group>
      )
    }
    if (variant === 1) {
      return (
        <mesh>
          <icosahedronGeometry args={[0.58, 0]} />
          <meshStandardMaterial
            color={pal.primary}
            metalness={0.6}
            roughness={0.2}
            emissive={pal.primary}
            emissiveIntensity={0.22}
          />
        </mesh>
      )
    }
  }

  // 7. POS 4 ABOUT & POS 5 TECH — Kinetic Mini-Gyroscopes & Atomic Orbitals
  if (themeId === 'pos4-about' || themeId === 'pos5-tech') {
    if (variant === 0) {
      return (
        <group>
          <mesh>
            <sphereGeometry args={[0.26, 24, 24]} />
            <meshStandardMaterial color={pal.primary} metalness={0.82} roughness={0.18} />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[0.76, 0.024, 12, 48]} />
            <meshStandardMaterial color={pal.metallic} metalness={0.9} roughness={0.15} />
          </mesh>
          <mesh rotation={[-Math.PI / 3, Math.PI / 3, 0]}>
            <torusGeometry args={[0.76, 0.024, 12, 48]} />
            <meshStandardMaterial color={pal.secondary} metalness={0.7} roughness={0.2} />
          </mesh>
        </group>
      )
    }
  }

  // 8. POS 5 SERVICES — Ascending Golden Tiers & Faceted Guarantee Medallions
  if (themeId === 'pos5-services') {
    if (variant === 0) {
      return (
        <group>
          <mesh position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.62, 0.68, 0.16, 6]} />
            <meshStandardMaterial color={pal.primary} metalness={0.88} roughness={0.16} />
          </mesh>
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.42, 0.48, 0.16, 6]} />
            <meshStandardMaterial color={pal.metallic} metalness={0.85} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0.32, 0]}>
            <octahedronGeometry args={[0.28, 0]} />
            <meshStandardMaterial color={pal.secondary} metalness={0.65} roughness={0.18} />
          </mesh>
        </group>
      )
    }
  }

  // Shared high-craft kinetic fallback sculptures (variants 1, 2, 3) — TorusKnot, Faceted Gem, Gimbal Cage
  if (variant === 2) {
    return (
      <Float speed={1.5} floatIntensity={0.2}>
        <mesh>
          <torusKnotGeometry args={[0.42, 0.12, 80, 16, 2, 3]} />
          <meshStandardMaterial
            color={pal.metallic}
            metalness={0.9}
            roughness={0.16}
            emissive={pal.primary}
            emissiveIntensity={isLight ? 0.12 : 0.28}
          />
        </mesh>
      </Float>
    )
  }

  if (variant === 3) {
    return (
      <group>
        <mesh>
          <octahedronGeometry args={[0.46, 0]} />
          <meshPhysicalMaterial
            color={pal.glass}
            transmission={0.78}
            roughness={0.08}
            ior={1.5}
            thickness={0.9}
          />
        </mesh>
        <mesh rotation={[0.5, 0.5, 0]}>
          <octahedronGeometry args={[0.68, 0]} />
          <meshStandardMaterial color={pal.primary} wireframe />
        </mesh>
      </group>
    )
  }

  return (
    <group>
      <mesh>
        <dodecahedronGeometry args={[0.44, 0]} />
        <meshStandardMaterial
          color={pal.secondary}
          metalness={0.68}
          roughness={0.2}
        />
      </mesh>
      <mesh rotation={[1.2, 0.3, 0]}>
        <torusGeometry args={[0.78, 0.022, 12, 48]} />
        <meshStandardMaterial color={pal.metallic} metalness={0.9} roughness={0.15} />
      </mesh>
    </group>
  )
}
