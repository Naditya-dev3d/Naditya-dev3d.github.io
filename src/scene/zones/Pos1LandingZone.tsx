import { useMemo } from 'react'
import {
  buildHybrid360Placements,
  getProjectByGalleryId,
} from '../../data/projects'
import { FloatingCard360 } from '../components/FloatingCard360'

export function Pos1LandingZone() {
  const project = useMemo(() => getProjectByGalleryId('pos1'), [])
  const placements = useMemo(
    () =>
      buildHybrid360Placements(project.slides, 101, {
        keepCorridorClear: true,
      }),
    [project.slides]
  )

  return (
    <group position={[0, 1.7, -28]}>
      {/* Clean, Bright Architectural Open Stage Lighting */}
      <pointLight position={[0, 5.2, 0]} intensity={24} distance={24} color="#F8FAFC" />
      <pointLight position={[0, -1.8, 0]} intensity={10} distance={16} color="#E2E8F0" />

      {/* Circular Architectural Stage Platform */}
      <mesh position={[0, -2.86, 0]}>
        <cylinderGeometry args={[8.8, 9.2, 0.12, 64]} />
        <meshStandardMaterial
          color="#161C26"
          metalness={0.75}
          roughness={0.32}
        />
      </mesh>
      <mesh position={[0, -2.79, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[8.6, 0.025, 12, 96]} />
        <meshStandardMaterial
          color="#E2E8F0"
          emissive="#E2E8F0"
          emissiveIntensity={0.45}
        />
      </mesh>

      {/* Overhead Halo Light Ring */}
      <mesh position={[0, 4.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[6.2, 0.03, 12, 96]} />
        <meshStandardMaterial
          color="#F8FAFC"
          emissive="#F8FAFC"
          emissiveIntensity={0.95}
        />
      </mesh>

      {/* 360° Hybrid-Layout Floating Showcase Cards */}
      {placements.map((placement) => (
        <FloatingCard360
          key={placement.slide.id}
          project={project}
          placement={placement}
        />
      ))}
    </group>
  )
}
