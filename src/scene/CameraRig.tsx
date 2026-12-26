import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { BranchId, WaypointPos } from '../data/projects'
import { usePortfolioStore } from '../store/usePortfolioStore'

export const ZONE_ANCHORS = {
  pos0: new THREE.Vector3(0, 1.6, 0),
  pos1: new THREE.Vector3(0, 1.6, -54),
  pos2: new THREE.Vector3(-42, 22.0, -96),
  pos3: new THREE.Vector3(-42, 46.0, -148),
  pos4: new THREE.Vector3(-42, 18.0, -228),
  pos5: new THREE.Vector3(34, 10.0, -152),
} as const

export interface BranchChamberConfig {
  id: BranchId
  parentPos: 2 | 3 | 5
  portalPosition: [number, number, number]
  portalRotationY: number
  center: [number, number, number]
  initialYaw: number
}

export const BRANCH_CHAMBERS: Record<BranchId, BranchChamberConfig> = {
  // POS 2: Dual Branches at exact 90° LEFT and 90° RIGHT of visitor (-42, 22.0, -96) facing -Z
  'pos2-left': {
    id: 'pos2-left',
    parentPos: 2,
    portalPosition: [-54, 22.0, -96],
    portalRotationY: Math.PI / 2,
    center: [-76, 22.0, -96],
    initialYaw: Math.PI / 2,
  },
  'pos2-right': {
    id: 'pos2-right',
    parentPos: 2,
    portalPosition: [-30, 22.0, -96],
    portalRotationY: -Math.PI / 2,
    center: [-8, 22.0, -96],
    initialYaw: -Math.PI / 2,
  },
  // POS 3: Triple Spatial Themes at -90° LEFT (A), +90° RIGHT (D), and 180° BEHIND (S) of visitor (-42, 46.0, -148) facing -Z
  // Directly ahead (-Z) is reserved cleanly for the lowered Pos 3 floating explanation!
  'pos3-sanctuary': {
    id: 'pos3-sanctuary',
    parentPos: 3,
    portalPosition: [-55, 46.0, -148],
    portalRotationY: Math.PI / 2,
    center: [-78, 46.0, -148],
    initialYaw: Math.PI / 2,
  },
  'pos3-neural': {
    id: 'pos3-neural',
    parentPos: 3,
    portalPosition: [-29, 46.0, -148],
    portalRotationY: -Math.PI / 2,
    center: [-6, 46.0, -148],
    initialYaw: -Math.PI / 2,
  },
  'pos3-game': {
    id: 'pos3-game',
    parentPos: 3,
    portalPosition: [-42, 46.0, -135],
    portalRotationY: Math.PI,
    center: [-42, 46.0, -112],
    initialYaw: Math.PI,
  },
  // POS 5: Camera sits at (34, 10.0, -152) facing +Z (yaw = PI)
  // Visitor's LEFT is +X; Visitor's RIGHT is -X
  'pos5-tech': {
    id: 'pos5-tech',
    parentPos: 5,
    portalPosition: [46, 10.0, -150],
    portalRotationY: -Math.PI / 2,
    center: [68, 10.0, -150],
    initialYaw: -Math.PI / 2,
  },
  'pos5-services': {
    id: 'pos5-services',
    parentPos: 5,
    portalPosition: [22, 10.0, -150],
    portalRotationY: Math.PI / 2,
    center: [0, 10.0, -150],
    initialYaw: Math.PI / 2,
  },
}

// Segment 1 (Pos 1 -> Pos 2): Rises HIGH vertically first, then sweeps decisively LEFT (-X)
const CURVE_1_TO_2 = new THREE.CubicBezierCurve3(
  ZONE_ANCHORS.pos1.clone(),
  new THREE.Vector3(0, 20.0, -64),
  new THREE.Vector3(-32, 22.0, -76),
  ZONE_ANCHORS.pos2.clone()
)

// Segment 2 (Pos 2 -> Pos 3): Sharp vertical CLIMB straight UP first, then sharp surge FORWARD (-Z)
const CURVE_2_TO_3 = new THREE.CubicBezierCurve3(
  ZONE_ANCHORS.pos2.clone(),
  new THREE.Vector3(-42, 45.5, -100),
  new THREE.Vector3(-42, 46.0, -124),
  ZONE_ANCHORS.pos3.clone()
)

// Segment 3 (Pos 3 -> Pos 4): Clear Level 3 forward in open sky, THEN glide smoothly down to Pos 4
const CURVE_3_TO_4 = new THREE.CubicBezierCurve3(
  ZONE_ANCHORS.pos3.clone(),
  new THREE.Vector3(-42, 46.5, -196),
  new THREE.Vector3(-42, 32.0, -220),
  ZONE_ANCHORS.pos4.clone()
)

// Segment 4 (Pos 4 -> Pos 5): Glide up along +Z in open sky then sweep right & rotate 180° to face +Z
const CURVE_4_TO_5 = new THREE.CubicBezierCurve3(
  ZONE_ANCHORS.pos4.clone(),
  new THREE.Vector3(-42, 18.0, -198),
  new THREE.Vector3(20, 11.0, -194),
  ZONE_ANCHORS.pos5.clone()
)

// Segment 5 (Pos 5 -> Pos 0): Wide, open-air portal return sweep cleanly bypassing all zones
const CURVE_5_TO_0 = new THREE.CubicBezierCurve3(
  ZONE_ANCHORS.pos5.clone(),
  new THREE.Vector3(76, 18.0, -86),
  new THREE.Vector3(36, 9.0, 28),
  ZONE_ANCHORS.pos0.clone()
)

const QUAT_NEG_Z = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0, 'YXZ'))
const QUAT_POS_Z = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI, 0, 'YXZ'))
const QUAT_TURN_LEFT = new THREE.Quaternion().setFromEuler(
  new THREE.Euler(0.16, 0.36, 0, 'YXZ')
)
const QUAT_CLIMB_SHARP = new THREE.Quaternion().setFromEuler(
  new THREE.Euler(0.28, 0, 0, 'YXZ')
)
const QUAT_DESCEND_4 = new THREE.Quaternion().setFromEuler(
  new THREE.Euler(-0.22, 0, 0, 'YXZ')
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
    // POS 0 -> POS 1: STRICT PURE STRAIGHT -Z (X === 0, Y === 1.6)
    outPos.set(0, 1.6, THREE.MathUtils.lerp(0, -54, eased))
    outQuat.copy(QUAT_NEG_Z)
  } else if (seg === 1) {
    // POS 1 -> POS 2: High vertical rise + sweeping curve left
    CURVE_1_TO_2.getPoint(eased, outPos)
    if (local < 0.5) {
      outQuat.copy(QUAT_NEG_Z).slerp(QUAT_TURN_LEFT, smoothstep(local * 2))
    } else {
      outQuat.copy(QUAT_TURN_LEFT).slerp(QUAT_NEG_Z, smoothstep((local - 0.5) * 2))
    }
  } else if (seg === 2) {
    // POS 2 -> POS 3: Sharp climb UP, then sharp forward surge
    CURVE_2_TO_3.getPoint(eased, outPos)
    if (local < 0.48) {
      outQuat.copy(QUAT_NEG_Z).slerp(QUAT_CLIMB_SHARP, smoothstep(local / 0.48))
    } else {
      outQuat.copy(QUAT_CLIMB_SHARP).slerp(QUAT_NEG_Z, smoothstep((local - 0.48) / 0.52))
    }
  } else if (seg === 3) {
    // POS 3 -> POS 4: Forward then descend to Ruang About
    CURVE_3_TO_4.getPoint(eased, outPos)
    if (local < 0.5) {
      outQuat.copy(QUAT_NEG_Z).slerp(QUAT_DESCEND_4, smoothstep(local * 2))
    } else {
      outQuat.copy(QUAT_DESCEND_4).slerp(QUAT_NEG_Z, smoothstep((local - 0.5) * 2))
    }
  } else if (seg === 4) {
    // POS 4 -> POS 5: Back up + 180° rotation
    CURVE_4_TO_5.getPoint(eased, outPos)
    outQuat.copy(QUAT_NEG_Z).slerp(QUAT_POS_Z, eased)
  } else {
    // POS 5 -> POS 0: Seamless Infinite Loop
    CURVE_5_TO_0.getPoint(eased, outPos)
    if (local < 0.45) {
      outQuat.copy(QUAT_POS_Z).slerp(QUAT_LOOP_RETURN, smoothstep(local / 0.45))
    } else {
      outQuat.copy(QUAT_LOOP_RETURN).slerp(QUAT_NEG_Z, smoothstep((local - 0.45) / 0.55))
    }
  }

  if (isNarrowPortrait) {
    const dist4 = Math.abs(tNorm - 4 / 6)
    const dist5 = Math.abs(tNorm - 5 / 6)
    if (dist4 < 0.08) {
      outPos.z += 2.6 * (1 - dist4 / 0.08)
    } else if (dist5 < 0.08) {
      outPos.z -= 2.6 * (1 - dist5 / 0.08)
    }
  }
}

export function CameraRig() {
  const { camera, size, gl } = useThree()

  const rawScrollRef = useRef(0)
  const smoothScrollRef = useRef(0)

  const pointerNormRef = useRef({ x: 0, y: 0 })
  const isDraggingRef = useRef(false)
  const lastDragRef = useRef({ x: 0, y: 0 })
  const freeLookYawRef = useRef(0)
  const branchYawRef = useRef(0)
  const branchPitchRef = useRef(0)
  const prevBranchRef = useRef<BranchId | null>(null)
  const prevPosRef = useRef<WaypointPos>(0)
  const recenterPendingRef = useRef(false)
  const touchStartRef = useRef({ x: 0, y: 0 })

  const desiredPosRef = useRef(new THREE.Vector3())
  const desiredQuatRef = useRef(new THREE.Quaternion())
  const offsetQuatRef = useRef(new THREE.Quaternion())
  const scratchEulerRef = useRef(new THREE.Euler(0, 0, 0, 'YXZ'))

  const jumpRequest = usePortfolioStore((s) => s.jumpRequest)
  const scrubRequest = usePortfolioStore((s) => s.scrubRequest)
  const setScrollTelemetry = usePortfolioStore((s) => s.setScrollTelemetry)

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
    recenterPendingRef.current = true
  }, [jumpRequest])

  useEffect(() => {
    if (!scrubRequest) return
    const currentBase = Math.floor(rawScrollRef.current)
    rawScrollRef.current = currentBase + scrubRequest.t
    freeLookYawRef.current = 0
    recenterPendingRef.current = true
  }, [scrubRequest])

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
        if (st.enable360) {
          branchYawRef.current -= e.deltaY * 0.0022 * st.lookSensitivity
        }
        return
      }

      const clampedDelta = THREE.MathUtils.clamp(e.deltaY, -140, 140)
      rawScrollRef.current += clampedDelta * 0.00055
    }

    const onPointerMove = (e: PointerEvent) => {
      pointerNormRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerNormRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1

      if (!isDraggingRef.current || isInteractionBlocked()) return
      const st = usePortfolioStore.getState()
      if (!st.enable360) return
      recenterPendingRef.current = false
      const dx = e.clientX - lastDragRef.current.x
      const dy = e.clientY - lastDragRef.current.y
      lastDragRef.current.x = e.clientX
      lastDragRef.current.y = e.clientY

      const sens = st.lookSensitivity
      if (st.activeBranch) {
        branchYawRef.current += dx * 0.0055 * sens
        branchPitchRef.current = THREE.MathUtils.clamp(
          branchPitchRef.current + dy * 0.0032 * sens,
          -0.32,
          0.32
        )
      } else {
        freeLookYawRef.current += dx * 0.0045 * sens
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
      const sens = st.lookSensitivity
      if (st.activeBranch) {
        if (!st.enable360) return
        branchYawRef.current += dx * 0.0065 * sens
        branchPitchRef.current = THREE.MathUtils.clamp(
          branchPitchRef.current + dy * 0.0035 * sens,
          -0.32,
          0.32
        )
      } else {
        rawScrollRef.current -= dy * 0.0012
        if (st.enable360) {
          recenterPendingRef.current = false
          freeLookYawRef.current += dx * 0.0045 * sens
        }
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return
      }

      const st = usePortfolioStore.getState()
      if (st.selectedProject !== null || st.isServicesModalOpen || !st.isLoaded) return

      const lower = e.key.toLowerCase()

      if (st.activeBranch) {
        if (e.code === 'Space' || e.key === ' ') {
          e.preventDefault()
          st.exitBranch()
        } else if (st.enable360 && (e.key === 'ArrowLeft' || lower === 'a')) {
          branchYawRef.current += 0.35
        } else if (st.enable360 && (e.key === 'ArrowRight' || lower === 'd')) {
          branchYawRef.current -= 0.35
        }
        return
      }

      // Desktop A / D / W shortcuts for entering junction branches directly
      if (lower === 'a') {
        if (st.currentPos === 2) {
          e.preventDefault()
          st.enterBranch('pos2-left')
          return
        }
        if (st.currentPos === 3) {
          e.preventDefault()
          st.enterBranch('pos3-sanctuary')
          return
        }
        if (st.currentPos === 5) {
          e.preventDefault()
          st.enterBranch('pos5-tech')
          return
        }
        if (st.enable360) {
          recenterPendingRef.current = false
          freeLookYawRef.current += 0.35
        }
        return
      }

      if (lower === 'd') {
        if (st.currentPos === 2) {
          e.preventDefault()
          st.enterBranch('pos2-right')
          return
        }
        if (st.currentPos === 3) {
          e.preventDefault()
          st.enterBranch('pos3-neural')
          return
        }
        if (st.currentPos === 5) {
          e.preventDefault()
          st.enterBranch('pos5-services')
          return
        }
        if (st.enable360) {
          recenterPendingRef.current = false
          freeLookYawRef.current -= 0.35
        }
        return
      }

      if (lower === 's' && st.currentPos === 3) {
        e.preventDefault()
        st.enterBranch('pos3-game')
        return
      }

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault()
        rawScrollRef.current += 1 / 6
        recenterPendingRef.current = true
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        rawScrollRef.current -= 1 / 6
        recenterPendingRef.current = true
      } else if (e.key === 'ArrowLeft' && st.enable360) {
        recenterPendingRef.current = false
        freeLookYawRef.current += 0.35
      } else if (e.key === 'ArrowRight' && st.enable360) {
        recenterPendingRef.current = false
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

  useEffect(() => {
    const persp = camera as THREE.PerspectiveCamera
    if (!persp.isPerspectiveCamera) return
    const aspect = size.width / Math.max(size.height, 1)
    const targetFov =
      aspect >= 1.15
        ? 50
        : THREE.MathUtils.clamp(50 + (1.15 - aspect) * 24, 50, 68)
    if (Math.abs(persp.fov - targetFov) > 0.25) {
      persp.fov = targetFov
      persp.updateProjectionMatrix()
    }
  }, [camera, size.width, size.height])

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const st = usePortfolioStore.getState()
    const isNarrowPortrait = size.width / Math.max(size.height, 1) < 0.85

    if (st.activeBranch !== prevBranchRef.current) {
      if (st.activeBranch) {
        branchYawRef.current = BRANCH_CHAMBERS[st.activeBranch].initialYaw
        branchPitchRef.current = 0
      } else {
        freeLookYawRef.current = 0
        recenterPendingRef.current = true
      }
      prevBranchRef.current = st.activeBranch
    }

    if (st.activeBranch) {
      const chamber = BRANCH_CHAMBERS[st.activeBranch]
      // When 360° toggle is OFF, smoothly return & lock to default view (first placeholder)
      if (!st.enable360) {
        branchYawRef.current = THREE.MathUtils.damp(
          branchYawRef.current,
          chamber.initialYaw,
          7.5,
          delta
        )
        branchPitchRef.current = THREE.MathUtils.damp(
          branchPitchRef.current,
          0,
          7.5,
          delta
        )
      }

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

    smoothScrollRef.current = THREE.MathUtils.damp(
      smoothScrollRef.current,
      rawScrollRef.current,
      4.6,
      delta
    )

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

    // Whenever transitioning into a new Pos (0..5), ALWAYS recenter camera cleanly
    // to that Pos's default forward view before the visitor drags to look around.
    if (nearestPos !== prevPosRef.current) {
      prevPosRef.current = nearestPos
      recenterPendingRef.current = true
    }

    // When 360° toggle is OFF, always smoothly return & lock to default forward view (placeholder #1)
    const scrollVelocity = Math.abs(rawScrollRef.current - smoothScrollRef.current)
    if (
      !st.enable360 ||
      ((recenterPendingRef.current || scrollVelocity > 0.006) && !isDraggingRef.current)
    ) {
      freeLookYawRef.current = THREE.MathUtils.damp(
        freeLookYawRef.current,
        0,
        7.5,
        delta
      )
      if (Math.abs(freeLookYawRef.current) < 0.002) {
        freeLookYawRef.current = 0
        if (scrollVelocity <= 0.006 && st.enable360) {
          recenterPendingRef.current = false
        }
      }
    }

    sampleMainPath(tNorm, desiredPosRef.current, desiredQuatRef.current, isNarrowPortrait)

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
