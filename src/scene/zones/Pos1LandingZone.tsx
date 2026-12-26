import { useMemo } from 'react'
import {
  buildHybrid360Placements,
  getProjectByGalleryId,
} from '../../data/projects'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { FloatingCard360 } from '../components/FloatingCard360'
import { ZoneKineticProps } from '../components/ZoneKineticProps'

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
    <group position={[0, 1.7, -54]}>
      {/* Grand Open Stage Lighting (Weightless — No Floor Platform) */}
      <pointLight position={[0, 7.2, 0]} intensity={isLight ? 28 : 22} distance={38} color="#FFFFFF" />
      <pointLight position={[0, -2.5, 0]} intensity={12} distance={24} color="#38BDF8" />

      {/* Contextual Kinetic 3D Sculptures Orbiting Pos 1 */}
      <ZoneKineticProps themeId="pos1-clinic" isLight={isLight} />

      {/* 360° Non-Overlapping Floating Showcase Cards */}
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
