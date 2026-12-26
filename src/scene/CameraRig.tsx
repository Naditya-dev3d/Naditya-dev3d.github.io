import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { BranchId, WaypointPos } from '../data/projects'
import { usePortfolioStore } from '../store/usePortfolioStore'

export const ZONE_ANCHORS = {
  pos0: new THREE.Vector3(0, 1.6, 0),
  pos1: new THREE.Vector3(0, 1.6, -28),
  pos2: new THREE.Vector3(-18, 9.5, -52),
  pos3: new THREE.Vector3(-18, 18.0, -80),
  pos4: new THREE.Vector3(-18, 7.5, -110),
  pos5: new THREE.Vector3(16, 5.0, -94),
} as const

export interface BranchChamberConfig {
  id: BranchId
  parentPos: 2 | 3
  portalPosition: [number, number, number]
  center: [number, number, number]
  initialYaw: number
}

export const BRANCH_CHAMBERS: Record<BranchId, BranchChamberConfig> = {
  'pos2-left': {
    id: 'pos2-left',
    parentPos: 2,
    portalPosition: [-22.2, 9.5, -60.5],
    center: [-35, 9.5, -66],
    initialYaw: 0,
  },
  'pos2-right': {
    id: 'pos2-right',
    parentPos: 2,
    portalPosition: [-13.8, 9.5, -60.5],
    center: [-1, 9.5, -66],
    initialYaw: 0,
  },
  'pos3-sanctuary': {
    id: 'pos3-sanctuary',
    parentPos: 3,
    portalPosition: [-23.2, 18.0, -89],
    center: [-37, 18.0, -95],
    initialYaw: 0,
  },
  'pos3-neural': {
    id: 'pos3-neural',
    parentPos: 3,
    portalPosition: [-18.0, 18.8, -90],
    center: [-18, 27.5, -95],
    initialYaw: 0,
  },
  'pos3-game': {
    id: 'pos3-game',
    parentPos: 3,
    portalPosition: [-12.8, 18.0, -89],
    center: [1, 18.0, -95],
    initialYaw: 0,
  },
}

// Precomputed piecewise Cubic Bezier segments (Segment 0 is strictly straight -Z!)
const CURVE_1_TO_2 = new THREE.CubicBezierCurve3(
  ZONE_ANCHORS.pos1.clone(),
  new THREE.Vector3(0, 2.6, -38),
  new THREE.Vector3(-14, 9.5, -44),
  ZONE_ANCHORS.pos2.clone()
)

const CURVE_2_TO_3 = new THREE.CubicBezierCurve3(
  ZONE_ANCHORS.pos2.clone(),
  new THREE.Vector3(-18, 13.0, -62),
  new THREE.Vector3(-18, 18.0, -70),
  ZONE_ANCHORS.pos3.clone()
)

const CURVE_3_TO_4 = new THREE.CubicBezierCurve3(
  ZONE_ANCHORS.pos3.clone(),
  new THREE.Vector3(-18, 18.0, -94),
  new THREE.Vector3(-18, 7.5, -101),
  ZONE_ANCHORS.pos4.clone()
)

const CURVE_4_TO_5 = new THREE.CubicBezierCurve3(
  ZONE_ANCHORS.pos4.clone(),
  new THREE.Vector3(-18, 7.2, -98), // Backs up along +Z first
  new THREE.Vector3(8, 5.0, -102),
  ZONE_ANCHORS.pos5.clone()
)

const CURVE_5_TO_0 = new THREE.CubicBezierCurve3(
  ZONE_ANCHORS.pos5.clone(),
  new THREE.Vector3(18, 4.0, -45),
  new THREE.Vector3(0, 1.6, 14),
  ZONE_ANCHORS.pos0.clone()
)

// Exact target orientations (yaw=0 faces -Z; yaw=PI faces +Z for Pos 5 180° turn)
const QUAT_NEG_Z = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0, 'YXZ'))
const QUAT_POS_Z = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI, 0, 'YXZ'))
const QUAT_TURN_LEFT = new THREE.Quaternion().setFromEuler(
  new THREE.Euler(0.08, 0.34, 0, 'YXZ')
)
const QUAT_ASCEND_3 = new THREE.Quaternion().setFromEuler(
  new THREE.Euler(0.14, 0, 0, 'YXZ')
)
const QUAT_DESCEND_4 = new THREE.Quaternion().setFromEuler(
  new THREE.Euler(-0.18, 0, 0, 'YXZ')
)
const QUAT_LOOP_RETURN = new THREE.Quaternion().setFromEuler(
  new THREE.Euler(0, Math.PI * 0.5, 0, 'YXZ')
)

function smoothstep(x: number): number {
  const c = THREE.MathUtils.clamp(x, 0, 1)
  return c * c * (3 - 2 * c)
}

function sampleMainPath(
  tNorm: number,
  outPos: THREE.Vector3,
  outQuat: THREE.Quaternion,
  isNarrowPortrait: boolean
) {
  const scaled = tNorm * 6
  const seg = Math.min(Math.floor(scaled), 5)
  const local = scaled - seg
  const eased = smoothstep(local)

  if (seg === 0) {
    // POS 0 -> POS 1: STRICT PURE STRAIGHT -Z (X === 0, Y === 1.6, zero deviation)
    outPos.set(0, 1.6, THREE.MathUtils.lerp(0, -28, eased))
    outQuat.copy(QUAT_NEG_Z)
  } else if (seg === 1) {
    // POS 1 -> POS 2: Rise vertically + gentle curve left
    CURVE_1_TO_2.getPoint(eased, outPos)
    if (local < 0.5) {
      outQuat.copy(QUAT_NEG_Z).slerp(QUAT_TURN_LEFT, smoothstep(local * 2))
    } else {
      outQuat.copy(QUAT_TURN_LEFT).slerp(QUAT_NEG_Z, smoothstep((local - 0.5) * 2))
    }
  } else if (seg === 2) {
    // POS 2 -> POS 3: Rise higher + glide forward
    CURVE_2_TO_3.getPoint(eased, outPos)
    if (local < 0.5) {
      outQuat.copy(QUAT_NEG_Z).slerp(QUAT_ASCEND_3, smoothstep(local * 2))
    } else {
      outQuat.copy(QUAT_ASCEND_3).slerp(QUAT_NEG_Z, smoothstep((local - 0.5) * 2))
    }
  } else if (seg === 3) {
    // POS 3 -> POS 4: Glide forward + descend to Ruang About
    CURVE_3_TO_4.getPoint(eased, outPos)
    if (local < 0.5) {
      outQuat.copy(QUAT_NEG_Z).slerp(QUAT_DESCEND_4, smoothstep(local * 2))
    } else {
      outQuat.copy(QUAT_DESCEND_4).slerp(QUAT_NEG_Z, smoothstep((local - 0.5) * 2))
    }
  } else if (seg === 4) {
    // POS 4 -> POS 5: Back up + smooth 180° rotation to face +Z
    CURVE_4_TO_5.getPoint(eased, outPos)
    outQuat.copy(QUAT_NEG_Z).slerp(QUAT_POS_Z, eased)
  } else {
    // POS 5 -> POS 0: Seamless Infinite Loop return to entrance
    CURVE_5_TO_0.getPoint(eased, outPos)
    if (local < 0.45) {
      outQuat.copy(QUAT_POS_Z).slerp(QUAT_LOOP_RETURN, smoothstep(local / 0.45))
    } else {
      outQuat.copy(QUAT_LOOP_RETURN).slerp(QUAT_NEG_Z, smoothstep((local - 0.45) / 0.55))
    }
  }

  // Subtle pullback on narrow portrait viewports near Pos 4 & Pos 5 so wide panels fit cleanly
  if (isNarrowPortrait) {
    const dist4 = Math.abs(tNorm - 4 / 6)
    const dist5 = Math.abs(tNorm - 5 / 6)
    if (dist4 < 0.08) {
      const weight = 1 - dist4 / 0.08
      outPos.z += 2.2 * weight
    } else if (dist5 < 0.08) {
      const weight = 1 - dist5 / 0.08
      outPos.z -= 2.2 * weight
    }
  }
}

export function CameraRig() {
  const { camera, size, gl } = useThree()

  // Unbounded continuous scroll accumulators for glitch-free Infinite Loop
  const rawScrollRef = useRef(0)
  const smoothScrollRef = useRef(0)

  // Pointer & 360° drag look state
  const pointerNormRef = useRef({ x: 0, y: 0 })
  const isDraggingRef = useRef(false)
  const lastDragRef = useRef({ x: 0, y: 0 })
  const freeLookYawRef = useRef(0)
  const branchYawRef = useRef(0)
  const branchPitchRef = useRef(0)
  const prevBranchRef = useRef<BranchId | null>(null)
  const touchStartRef = useRef({ x: 0, y: 0 })

  // Scratch math objects (zero per-frame allocations)
  const desiredPosRef = useRef(new THREE.Vector3())
  const desiredQuatRef = useRef(new THREE.Quaternion())
  const offsetQuatRef = useRef(new THREE.Quaternion())
  const scratchEulerRef = useRef(new THREE.Euler(0, 0, 0, 'YXZ'))

  const jumpRequest = usePortfolioStore((s) => s.jumpRequest)
  const setScrollTelemetry = usePortfolioStore((s) => s.setScrollTelemetry)

  // Handle HUD Waypoint jump clicks via shortest wrap-around path
  useEffect(() => {
    if (!jumpRequest) return
    const targetT = jumpRequest.pos / 6
    const currentBase = Math.floor(rawScrollRef.current)
    const currentFrac = rawScrollRef.current - currentBase
    let delta = targetT - currentFrac
    if (delta > 0.5) delta -= 1
    if (delta < -0.5) delta += 1
    rawScrollRef.current += delta
    freeLookYawRef.current = 0
  }, [jumpRequest])

  // Global Wheel, Touch, Pointer Drag, and Keyboard Navigation Listeners
  useEffect(() => {
    const dom = gl.domElement

    const isInteractionBlocked = () => {
      const st = usePortfolioStore.getState()
      return st.selectedProject !== null || st.isServicesModalOpen || !st.isLoaded
    }

    const onWheel = (e: WheelEvent) => {
      if (isInteractionBlocked()) return
      e.preventDefault()

      const st = usePortfolioStore.getState()
      if (st.activeBranch) {
        // Inside 360° branch chamber: wheel gently orbits 360° view
        branchYawRef.current -= e.deltaY * 0.0022
        return
      }

      // Main spatial path virtual scroll (clamped delta for smooth trackpad & mouse wheel)
      const clampedDelta = THREE.MathUtils.clamp(e.deltaY, -140, 140)
      rawScrollRef.current += clampedDelta * 0.00055
    }

    const onPointerMove = (e: PointerEvent) => {
      pointerNormRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerNormRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1

      if (!isDraggingRef.current || isInteractionBlocked()) return
      const dx = e.clientX - lastDragRef.current.x
      const dy = e.clientY - lastDragRef.current.y
      lastDragRef.current.x = e.clientX
      lastDragRef.current.y = e.clientY

      const st = usePortfolioStore.getState()
      if (st.activeBranch) {
        branchYawRef.current += dx * 0.0055
        branchPitchRef.current = THREE.MathUtils.clamp(
          branchPitchRef.current + dy * 0.0032,
          -0.32,
          0.32
        )
      } else {
        freeLookYawRef.current += dx * 0.0045
      }
    }

    const onPointerDown = (e: PointerEvent) => {
      if (isInteractionBlocked()) return
      if (e.target !== dom) return
      isDraggingRef.current = true
      lastDragRef.current.x = e.clientX
      lastDragRef.current.y = e.clientY
    }

    const onPointerUp = () => {
      isDraggingRef.current = false
    }

    const onTouchStart = (e: TouchEvent) => {
      if (isInteractionBlocked() || e.touches.length === 0) return
      if (e.target !== dom) return
      touchStartRef.current.x = e.touches[0].clientX
      touchStartRef.current.y = e.touches[0].clientY
    }

    const onTouchMove = (e: TouchEvent) => {
      if (isInteractionBlocked() || e.touches.length === 0) return
      if (e.target !== dom) return
      const dx = e.touches[0].clientX - touchStartRef.current.x
      const dy = e.touches[0].clientY - touchStartRef.current.y
      touchStartRef.current.x = e.touches[0].clientX
      touchStartRef.current.y = e.touches[0].clientY

      const st = usePortfolioStore.getState()
      if (st.activeBranch) {
        branchYawRef.current += dx * 0.0065
        branchPitchRef.current = THREE.MathUtils.clamp(
          branchPitchRef.current + dy * 0.0035,
          -0.32,
          0.32
        )
      } else {
        // Vertical swipe scrolls waypoints, horizontal swipe looks around
        rawScrollRef.current -= dy * 0.0012
        freeLookYawRef.current += dx * 0.004
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      const st = usePortfolioStore.getState()
      if (st.selectedProject !== null || st.isServicesModalOpen || !st.isLoaded) return

      if (st.activeBranch) {
        if (e.key === 'ArrowLeft') branchYawRef.current += 0.35
        if (e.key === 'ArrowRight') branchYawRef.current -= 0.35
        return
      }

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault()
        rawScrollRef.current += 1 / 6
        freeLookYawRef.current = 0
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        rawScrollRef.current -= 1 / 6
        freeLookYawRef.current = 0
      } else if (e.key === 'ArrowLeft') {
        freeLookYawRef.current += 0.35
      } else if (e.key === 'ArrowRight') {
        freeLookYawRef.current -= 0.35
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [gl])

  // Dynamic responsive FOV based on viewport aspect ratio
  useEffect(() => {
    const persp = camera as THREE.PerspectiveCamera
    if (!persp.isPerspectiveCamera) return
    const aspect = size.width / Math.max(size.height, 1)
    const targetFov =
      aspect >= 1.15
        ? 48
        : THREE.MathUtils.clamp(48 + (1.15 - aspect) * 28, 48, 66)
    if (Math.abs(persp.fov - targetFov) > 0.25) {
      persp.fov = targetFov
      persp.updateProjectionMatrix()
    }
  }, [camera, size.width, size.height])

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const st = usePortfolioStore.getState()
    const isNarrowPortrait = size.width / Math.max(size.height, 1) < 0.85

    // Reset branch look orientation cleanly upon entering a new branch
    if (st.activeBranch !== prevBranchRef.current) {
      if (st.activeBranch) {
        branchYawRef.current = BRANCH_CHAMBERS[st.activeBranch].initialYaw
        branchPitchRef.current = 0
      } else {
        freeLookYawRef.current = 0
      }
      prevBranchRef.current = st.activeBranch
    }

    if (st.activeBranch) {
      // SUB-BRANCH FLY-IN & 360° CHAMBER LOOK MODE
      const chamber = BRANCH_CHAMBERS[st.activeBranch]
      desiredPosRef.current.set(
        chamber.center[0],
        chamber.center[1],
        chamber.center[2]
      )
      camera.position.lerp(desiredPosRef.current, 1 - Math.exp(-4.2 * delta))

      const parallaxYaw = -pointerNormRef.current.x * 0.08
      const parallaxPitch = pointerNormRef.current.y * 0.05
      scratchEulerRef.current.set(
        branchPitchRef.current + parallaxPitch,
        branchYawRef.current + parallaxYaw,
        0,
        'YXZ'
      )
      desiredQuatRef.current.setFromEuler(scratchEulerRef.current)
      camera.quaternion.slerp(desiredQuatRef.current, 1 - Math.exp(-6.5 * delta))
      return
    }

    // MAIN PATH: Damped unbounded interpolation + seamless Infinite Loop normalization
    smoothScrollRef.current = THREE.MathUtils.damp(
      smoothScrollRef.current,
      rawScrollRef.current,
      4.8,
      delta
    )

    // Normalize both unbounded accumulators together when they share the same integer wrap
    if (
      Math.abs(smoothScrollRef.current) >= 1 &&
      Math.floor(smoothScrollRef.current) === Math.floor(rawScrollRef.current)
    ) {
      const whole = Math.floor(smoothScrollRef.current)
      smoothScrollRef.current -= whole
      rawScrollRef.current -= whole
    }

    const tNorm = ((smoothScrollRef.current % 1) + 1) % 1
    const nearestPos = (Math.round(tNorm * 6) % 6) as WaypointPos

    // Gently recenter free-look yaw while actively scrolling between waypoints
    const scrollVelocity = Math.abs(rawScrollRef.current - smoothScrollRef.current)
    if (scrollVelocity > 0.008 && !isDraggingRef.current) {
      freeLookYawRef.current = THREE.MathUtils.damp(
        freeLookYawRef.current,
        0,
        5.0,
        delta
      )
    }

    sampleMainPath(tNorm, desiredPosRef.current, desiredQuatRef.current, isNarrowPortrait)

    // Apply subtle mouse parallax + optional 360° free-look yaw (zero X/Y position deviation on Pos 0->1!)
    const parallaxYaw = -pointerNormRef.current.x * 0.045
    const parallaxPitch = pointerNormRef.current.y * 0.028
    scratchEulerRef.current.set(
      parallaxPitch,
      freeLookYawRef.current + parallaxYaw,
      0,
      'YXZ'
    )
    offsetQuatRef.current.setFromEuler(scratchEulerRef.current)
    desiredQuatRef.current.multiply(offsetQuatRef.current)

    camera.position.lerp(desiredPosRef.current, 1 - Math.exp(-8.0 * delta))
    camera.quaternion.slerp(desiredQuatRef.current, 1 - Math.exp(-8.0 * delta))

    setScrollTelemetry(tNorm, nearestPos)
  })

  return null
}
