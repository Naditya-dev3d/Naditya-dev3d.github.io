import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { WaypointPos } from '../../data/projects'
import { usePortfolioStore } from '../../store/usePortfolioStore'

interface ZoneFocusGroupProps {
  waypoint: WaypointPos
  children: React.ReactNode
}

/**
 * Circular distance on a [0, 1) loop between current scroll progress and a waypoint.
 */
function circularDist(a: number, b: number): number {
  const diff = Math.abs(a - b) % 1
  return Math.min(diff, 1 - diff)
}

/**
 * Progressive reveal & strict spatial isolation per waypoint:
 * - While standing at Pos N, distant waypoints stay completely hidden (clean, focused canvas).
 * - As the visitor travels toward Pos N, the zone smoothly scales & settles into view.
 */
export function ZoneFocusGroup({ waypoint, children }: ZoneFocusGroupProps) {
  const groupRef = useRef<THREE.Group>(null)
  const revealRef = useRef(waypoint === 0 ? 1 : 0)
  const targetT = waypoint / 6

  useFrame((_, rawDelta) => {
    const group = groupRef.current
    if (!group) return
    const dt = Math.min(rawDelta, 0.05)
    const st = usePortfolioStore.getState()

    let isTargetVisible = false
    let targetReveal = 0

    if (st.activeBranch !== null) {
      // Keep only the parent zone of the currently active branch visible
      const branchParent =
        st.activeBranch.startsWith('pos2-')
          ? 2
          : st.activeBranch.startsWith('pos3-')
            ? 3
            : st.activeBranch.startsWith('pos5-')
              ? 5
              : -1
      isTargetVisible = waypoint === branchParent
      targetReveal = isTargetVisible ? 1 : 0
    } else {
      const dist = circularDist(st.scrollProgress, targetT)
      // Full clarity within ~0.075 of waypoint, smooth reveal/hide between 0.075 and 0.145
      if (dist <= 0.075) {
        targetReveal = 1
      } else if (dist < 0.145) {
        const normalized = 1 - (dist - 0.075) / 0.07
        targetReveal = normalized * normalized * (3 - 2 * normalized)
      } else {
        targetReveal = 0
      }
      isTargetVisible = targetReveal > 0.005 || revealRef.current > 0.01
    }

    revealRef.current = THREE.MathUtils.damp(
      revealRef.current,
      targetReveal,
      7.5,
      dt
    )

    if (!isTargetVisible && revealRef.current <= 0.01) {
      group.visible = false
      return
    }

    group.visible = true
    // Subtle organic scale settle as the zone materializes into view
    const scale = 0.9 + revealRef.current * 0.1
    group.scale.setScalar(scale)
  })

  return (
    <group ref={groupRef} visible={waypoint === 0}>
      {children}
    </group>
  )
}
