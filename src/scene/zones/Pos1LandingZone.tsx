import { useMemo } from 'react'
import {
  buildHybrid360Placements,
  getProjectByGalleryId,
} from '../../data/projects'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { FloatingCard360 } from '../components/FloatingCard360'

export function Pos1LandingZone() {
  const theme = usePortfolioStore((s) => s.theme)
  const isLight = theme === 'light'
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
      {/* Grand Open Stage Lighting */}
      <pointLight position={[0, 6.2, 0]} intensity={isLight ? 28 : 22} distance={32} color="#FFFFFF" />
      <pointLight position={[0, -1.8, 0]} intensity={12} distance={20} color="#38BDF8" />

      {/* Wide Architectural Stage Platform */}
      <mesh position={[0, -2.86, 0]}>
        <cylinderGeometry args={[10.5, 11.2, 0.14, 64]} />
        <meshStandardMaterial
          color={isLight ? '#FFFFFF' : '#111C2D'}
          metalness={isLight ? 0.2 : 0.78}
          roughness={isLight ? 0.28 : 0.3}
        />
      </mesh>
      <mesh position={[0, -2.78, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[10.2, 0.03, 12, 96]} />
        <meshStandardMaterial
          color={isLight ? '#0284C7' : '#38BDF8'}
          emissive={isLight ? '#0284C7' : '#38BDF8'}
          emissiveIntensity={isLight ? 0.5 : 0.75}
        />
      </mesh>

      {/* Grand Overhead Halo Ring */}
      <mesh position={[0, 5.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[7.8, 0.04, 14, 96]} />
        <meshStandardMaterial
          color={isLight ? '#06B6D4' : '#22D3EE'}
          emissive={isLight ? '#06B6D4' : '#22D3EE'}
          emissiveIntensity={isLight ? 0.55 : 0.9}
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
