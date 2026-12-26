import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import {
  buildHybrid360Placements,
  getProjectByGalleryId,
} from '../../data/projects'
import { BRANCH_CHAMBERS } from '../CameraRig'
import { FloatingCard360 } from '../components/FloatingCard360'
import { SpatialPortalNode } from '../components/SpatialPortalNode'

function SanctuaryVillaSculpture() {
  const sunLightRef = useRef<THREE.PointLight>(null)
  const villaRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    if (villaRef.current) {
      villaRef.current.rotation.y += delta * 0.16
    }
    // Real-time Day-to-Night lighting cycle demonstration
    if (sunLightRef.current) {
      const cycle = (Math.sin(t * 0.45) + 1) * 0.5
      sunLightRef.current.position.set(
        Math.cos(t * 0.45) * 4.5,
        1.5 + cycle * 3.5,
        -2.2
      )
      sunLightRef.current.intensity = 6 + cycle * 16
      sunLightRef.current.color.setHSL(0.1 - cycle * 0.02, 0.45, 0.65 + cycle * 0.25)
    }
  })

  return (
    <group>
      <pointLight ref={sunLightRef} position={[2, 4, -2]} distance={22} />
      <group ref={villaRef} position={[0, -2.05, -2.5]}>
        {/* Modern Tropical Villa Slab & Infinity Pool */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.8, 0.14, 1.9]} />
          <meshStandardMaterial color="#1C2028" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[-0.45, 0.48, -0.15]}>
          <boxGeometry args={[1.55, 0.82, 1.1]} />
          <meshStandardMaterial color="#D6B98C" metalness={0.35} roughness={0.55} />
        </mesh>
        <mesh position={[0.35, 0.92, -0.05]}>
          <boxGeometry args={[2.1, 0.1, 1.35]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.7} roughness={0.25} />
        </mesh>
        {/* Warm Interior Glass Glow */}
        <mesh position={[0.45, 0.44, 0.15]}>
          <boxGeometry args={[0.92, 0.65, 0.72]} />
          <meshPhysicalMaterial
            color="#FDE68A"
            emissive="#D97706"
            emissiveIntensity={0.45}
            transmission={0.6}
            roughness={0.12}
          />
        </mesh>
      </group>
    </group>
  )
}

function BrutalistMonolithSculpture() {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y -= delta * 0.22
    }
  })

  return (
    <Float speed={1.1} floatIntensity={0.2}>
      <group ref={groupRef} position={[0, -1.55, -2.5]}>
        <mesh>
          <boxGeometry args={[1.15, 1.85, 1.15]} />
          <meshStandardMaterial color="#14161B" metalness={0.75} roughness={0.38} />
        </mesh>
        <mesh scale={[1.28, 1.28, 1.28]}>
          <boxGeometry args={[1.15, 1.85, 1.15]} />
          <meshStandardMaterial
            color="#94A3B8"
            emissive="#94A3B8"
            emissiveIntensity={0.35}
            wireframe
          />
        </mesh>
      </group>
    </Float>
  )
}

function GameArenaSculpture() {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.35
    }
  })

  return (
    <Float speed={1.4} floatIntensity={0.22}>
      <group ref={groupRef} position={[0, -1.75, -2.4]}>
        {/* Sculpted Chess King / Telemetry Emblem */}
        <mesh position={[0, -0.35, 0]}>
          <cylinderGeometry args={[0.85, 1.0, 0.16, 32]} />
          <meshStandardMaterial color="#161B26" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.24, 0.45, 0.98, 24]} />
          <meshStandardMaterial color="#C8D0DC" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.85, 0]}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial
            color="#D4AF37"
            emissive="#D4AF37"
            emissiveIntensity={0.85}
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>
      </group>
    </Float>
  )
}

export function Pos3SpatialZone() {
  const sanctuaryProject = useMemo(
    () => getProjectByGalleryId('pos3-sanctuary'),
    []
  )
  const neuralProject = useMemo(() => getProjectByGalleryId('pos3-neural'), [])
  const gameProject = useMemo(() => getProjectByGalleryId('pos3-game'), [])

  const sanctuaryPlacements = useMemo(
    () => buildHybrid360Placements(sanctuaryProject.slides, 301),
    [sanctuaryProject.slides]
  )
  const neuralPlacements = useMemo(
    () => buildHybrid360Placements(neuralProject.slides, 307),
    [neuralProject.slides]
  )
  const gamePlacements = useMemo(
    () => buildHybrid360Placements(gameProject.slides, 313),
    [gameProject.slides]
  )

  const sanctuaryBranch = BRANCH_CHAMBERS['pos3-sanctuary']
  const neuralBranch = BRANCH_CHAMBERS['pos3-neural']
  const gameBranch = BRANCH_CHAMBERS['pos3-game']

  return (
    <group>
      {/* LEVEL 3 SPATIAL WEB ATRIUM */}
      <group position={[-18, 18.0, -80]}>
        <pointLight position={[0, 5.5, -5]} intensity={18} distance={28} color="#F8FAFC" />
        <mesh position={[0, -2.9, -4]}>
          <cylinderGeometry args={[8.4, 8.9, 0.16, 56]} />
          <meshStandardMaterial color="#12161F" metalness={0.84} roughness={0.28} />
        </mesh>
      </group>

      {/* 3 Spatial Theme Portals */}
      <SpatialPortalNode
        branchId="pos3-sanctuary"
        parentPos={3}
        position={sanctuaryBranch.portalPosition}
        badge="TEMA 01 • SPATIAL"
        title="Sanctuary Architecture"
        subtitle="Tur Vila 3D & Transisi Siang-Malam Real-Time"
        accentColor="#D6B98C"
      />
      <SpatialPortalNode
        branchId="pos3-neural"
        parentPos={3}
        position={neuralBranch.portalPosition}
        badge="TEMA 02 • SPATIAL"
        title="Neural Core / Brutalist"
        subtitle="Lorong Pameran Teknologi, Game & Industrial"
        accentColor="#CBD5E1"
      />
      <SpatialPortalNode
        branchId="pos3-game"
        parentPos={3}
        position={gameBranch.portalPosition}
        badge="TEMA 03 • PLAYABLE"
        title="Game Apps"
        subtitle="Simulasi Interaktif & Catur 3D Langsung di Browser"
        accentColor="#D4AF37"
      />

      {/* THEME 1 CHAMBER: SANCTUARY ARCHITECTURE */}
      <group position={sanctuaryBranch.center}>
        <mesh position={[0, -2.85, 0]}>
          <cylinderGeometry args={[9.0, 9.4, 0.12, 56]} />
          <meshStandardMaterial color="#141310" metalness={0.75} roughness={0.35} />
        </mesh>
        <SanctuaryVillaSculpture />
        {sanctuaryPlacements.map((placement) => (
          <FloatingCard360
            key={placement.slide.id}
            project={sanctuaryProject}
            placement={placement}
          />
        ))}
      </group>

      {/* THEME 2 CHAMBER: NEURAL CORE / BRUTALIST EXHIBIT */}
      <group position={neuralBranch.center}>
        <pointLight position={[0, 4.5, 0]} intensity={18} distance={24} color="#E2E8F0" />
        <mesh position={[0, -2.85, 0]}>
          <cylinderGeometry args={[9.0, 9.4, 0.12, 56]} />
          <meshStandardMaterial color="#0D0E12" metalness={0.85} roughness={0.3} />
        </mesh>
        <BrutalistMonolithSculpture />
        {neuralPlacements.map((placement) => (
          <FloatingCard360
            key={placement.slide.id}
            project={neuralProject}
            placement={placement}
          />
        ))}
      </group>

      {/* THEME 3 CHAMBER: PLAYABLE WEB GAME APPS */}
      <group position={gameBranch.center}>
        <pointLight position={[0, 4.5, 0]} intensity={18} distance={24} color="#F8FAFC" />
        <pointLight position={[0, -1.5, 0]} intensity={10} distance={16} color="#D4AF37" />
        <mesh position={[0, -2.85, 0]}>
          <cylinderGeometry args={[9.0, 9.4, 0.12, 56]} />
          <meshStandardMaterial color="#11151E" metalness={0.86} roughness={0.26} />
        </mesh>
        <GameArenaSculpture />
        {gamePlacements.map((placement) => (
          <FloatingCard360
            key={placement.slide.id}
            project={gameProject}
            placement={placement}
          />
        ))}
      </group>
    </group>
  )
}
