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

function LuxuryMetallicCardSculpture() {
  const cardRef = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    if (!cardRef.current) return
    cardRef.current.rotation.y += delta * 0.35
    cardRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.7) * 0.14
  })

  return (
    <Float speed={1.4} floatIntensity={0.25}>
      <group ref={cardRef} position={[0, -1.65, -2.4]}>
        {/* Brushed Titanium Luxury Card */}
        <mesh>
          <boxGeometry args={[1.9, 1.18, 0.06]} />
          <meshStandardMaterial color="#1A1F2B" metalness={0.92} roughness={0.18} />
        </mesh>
        {/* Gold EMV Chip Accent */}
        <mesh position={[-0.55, 0.12, 0.036]}>
          <boxGeometry args={[0.3, 0.22, 0.01]} />
          <meshStandardMaterial
            color="#D4AF37"
            metalness={0.95}
            roughness={0.15}
            emissive="#D4AF37"
            emissiveIntensity={0.35}
          />
        </mesh>
        {/* Hairline Champagne Border */}
        <mesh position={[0, 0, -0.005]}>
          <boxGeometry args={[1.95, 1.23, 0.03]} />
          <meshStandardMaterial
            color="#D4AF37"
            emissive="#D4AF37"
            emissiveIntensity={0.45}
          />
        </mesh>
      </group>
    </Float>
  )
}

function PerfumeVesselSculpture() {
  const vesselRef = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (!vesselRef.current) return
    vesselRef.current.rotation.y += delta * 0.32
  })

  return (
    <Float speed={1.5} floatIntensity={0.28}>
      <group ref={vesselRef} position={[0, -1.55, -2.4]}>
        {/* Refractive Glass Flacon Body */}
        <mesh>
          <boxGeometry args={[0.92, 1.28, 0.56]} />
          <meshPhysicalMaterial
            color="#E8DFC8"
            transmission={0.9}
            ior={1.52}
            thickness={1.4}
            roughness={0.07}
            clearcoat={1}
          />
        </mesh>
        {/* Inner Amber Essence Core */}
        <mesh position={[0, -0.08, 0]}>
          <boxGeometry args={[0.72, 0.96, 0.38]} />
          <meshStandardMaterial
            color="#D4AF37"
            emissive="#B8860B"
            emissiveIntensity={0.4}
            roughness={0.2}
          />
        </mesh>
        {/* Brushed Champagne Cap */}
        <mesh position={[0, 0.84, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.38, 32]} />
          <meshStandardMaterial color="#E5C158" metalness={0.92} roughness={0.16} />
        </mesh>
      </group>
    </Float>
  )
}

export function Pos2InteractiveZone() {
  const leftProject = useMemo(() => getProjectByGalleryId('pos2-left'), [])
  const rightProject = useMemo(() => getProjectByGalleryId('pos2-right'), [])

  const leftPlacements = useMemo(
    () => buildHybrid360Placements(leftProject.slides, 202),
    [leftProject.slides]
  )
  const rightPlacements = useMemo(
    () => buildHybrid360Placements(rightProject.slides, 209),
    [rightProject.slides]
  )

  const leftBranch = BRANCH_CHAMBERS['pos2-left']
  const rightBranch = BRANCH_CHAMBERS['pos2-right']

  return (
    <group>
      {/* LEVEL 2 JUNCTION LIGHTING & BIFURCATION ARCHITECTURE */}
      <group position={[-18, 9.5, -52]}>
        <pointLight position={[0, 4.5, -4]} intensity={16} distance={24} color="#F8FAFC" />
        <pointLight position={[-5, 1, -8]} intensity={10} distance={18} color="#D4AF37" />
        <pointLight position={[5, 1, -8]} intensity={10} distance={18} color="#E5C158" />

        {/* Junction Platform Disc */}
        <mesh position={[0, -2.85, -3]}>
          <cylinderGeometry args={[7.2, 7.6, 0.14, 48]} />
          <meshStandardMaterial color="#131822" metalness={0.82} roughness={0.3} />
        </mesh>
      </group>

      {/* Dual Interactive Branch Portals at Pos 2 */}
      <SpatialPortalNode
        branchId="pos2-left"
        parentPos={2}
        position={leftBranch.portalPosition}
        badge="CABANG KIRI • TEMA 01"
        title="Fintech & Corporate Luxury"
        subtitle="3D Metallic Card & Executive Product Configurator"
        accentColor="#D4AF37"
      />
      <SpatialPortalNode
        branchId="pos2-right"
        parentPos={2}
        position={rightBranch.portalPosition}
        badge="CABANG KANAN • TEMA 02"
        title="3D Product Scrollytelling"
        subtitle="Refractive Perfume, Skincare & Commercial F&B"
        accentColor="#E5C158"
      />

      {/* LEFT BRANCH 360° CHAMBER (Fintech & Corporate Luxury) */}
      <group position={leftBranch.center}>
        <pointLight position={[0, 4.2, 0]} intensity={18} distance={22} color="#F8FAFC" />
        <pointLight position={[0, -1.5, 0]} intensity={10} distance={16} color="#D4AF37" />
        <mesh position={[0, -2.85, 0]}>
          <cylinderGeometry args={[9.0, 9.4, 0.12, 56]} />
          <meshStandardMaterial color="#11151E" metalness={0.85} roughness={0.28} />
        </mesh>
        <LuxuryMetallicCardSculpture />
        {leftPlacements.map((placement) => (
          <FloatingCard360
            key={placement.slide.id}
            project={leftProject}
            placement={placement}
          />
        ))}
      </group>

      {/* RIGHT BRANCH 360° CHAMBER (3D Product Scrollytelling) */}
      <group position={rightBranch.center}>
        <pointLight position={[0, 4.2, 0]} intensity={18} distance={22} color="#FFFBEB" />
        <pointLight position={[0, -1.5, 0]} intensity={10} distance={16} color="#E5C158" />
        <mesh position={[0, -2.85, 0]}>
          <cylinderGeometry args={[9.0, 9.4, 0.12, 56]} />
          <meshStandardMaterial color="#141318" metalness={0.82} roughness={0.28} />
        </mesh>
        <PerfumeVesselSculpture />
        {rightPlacements.map((placement) => (
          <FloatingCard360
            key={placement.slide.id}
            project={rightProject}
            placement={placement}
          />
        ))}
      </group>
    </group>
  )
}
