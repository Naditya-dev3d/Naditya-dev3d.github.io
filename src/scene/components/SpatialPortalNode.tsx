import { useEffect, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import type { BranchId, WaypointPos } from '../../data/projects'
import { usePortfolioStore } from '../../store/usePortfolioStore'

interface SpatialPortalNodeProps {
  branchId: BranchId
  parentPos: WaypointPos
  position: [number, number, number]
  rotationY?: number
  badge: string
  title: string
  subtitle: string
  accentColor?: string
}

export function SpatialPortalNode({
  branchId,
  parentPos,
  position,
  rotationY = 0,
  badge,
  title,
  subtitle,
}: SpatialPortalNodeProps) {
  const outerRingRef = useRef<THREE.Mesh>(null)
  const innerRingRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  const theme = usePortfolioStore((s) => s.theme)
  const currentPos = usePortfolioStore((s) => s.currentPos)
  const activeBranch = usePortfolioStore((s) => s.activeBranch)
  const selectedProject = usePortfolioStore((s) => s.selectedProject)
  const isServicesModalOpen = usePortfolioStore((s) => s.isServicesModalOpen)
  const enterBranch = usePortfolioStore((s) => s.enterBranch)
  const isLight = theme === 'light'

  const showHtml =
    currentPos === parentPos &&
    activeBranch === null &&
    selectedProject === null &&
    !isServicesModalOpen

  useEffect(() => {
    if (!hovered) return
    const prev = document.body.style.cursor
    document.body.style.cursor = 'pointer'
    return () => {
      document.body.style.cursor = prev
    }
  }, [hovered])

  useFrame((_, delta) => {
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * (hovered ? 0.65 : 0.22)
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * (hovered ? 0.85 : 0.32)
    }
  })

  const handleEnter = (e?: ThreeEvent<MouseEvent>) => {
    e?.stopPropagation()
    enterBranch(branchId)
  }

  const blueAccent = isLight ? '#0284C7' : '#38BDF8'
  const cyanAccent = isLight ? '#06B6D4' : '#22D3EE'

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Outer Grand Portal Ring */}
      <mesh
        ref={outerRingRef}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
        onClick={handleEnter}
      >
        <torusGeometry args={[1.78, 0.065, 22, 96]} />
        <meshStandardMaterial
          color={isLight ? '#FFFFFF' : '#BAE6FD'}
          metalness={isLight ? 0.45 : 0.85}
          roughness={0.18}
          emissive={hovered ? cyanAccent : blueAccent}
          emissiveIntensity={hovered ? 0.9 : 0.25}
        />
      </mesh>

      {/* Inner Cyan Precision Ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.45, 0.028, 16, 80]} />
        <meshStandardMaterial
          color={cyanAccent}
          emissive={cyanAccent}
          emissiveIntensity={hovered ? 1.3 : 0.7}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>

      {/* Sealed Luminous Portal Threshold Disc (Hides Chamber Until Entered) */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
        onClick={handleEnter}
      >
        <circleGeometry args={[1.44, 48]} />
        <meshStandardMaterial
          color={isLight ? '#E0F2FE' : '#0B1A2E'}
          emissive={hovered ? cyanAccent : blueAccent}
          emissiveIntensity={hovered ? 0.52 : isLight ? 0.16 : 0.3}
          roughness={0.18}
          metalness={0.25}
        />
      </mesh>

      {/* Pedestal Base */}
      <mesh position={[0, -2.15, 0]}>
        <cylinderGeometry args={[1.05, 1.25, 0.14, 32]} />
        <meshStandardMaterial
          color={isLight ? '#E0F2FE' : '#111C2D'}
          metalness={isLight ? 0.3 : 0.85}
          roughness={0.28}
        />
      </mesh>

      {showHtml && (
        <Html
          position={[0, -2.45, 0.2]}
          center
          zIndexRange={[20, 0]}
          distanceFactor={12}
        >
          <button
            id={`portal-btn-${branchId}`}
            type="button"
            onClick={() => enterBranch(branchId)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="hud-glass hud-glass-interactive group w-56 cursor-pointer rounded-xl px-4 py-3 text-left"
          >
            <div
              className={`flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase ${
                isLight ? 'text-sky-700' : 'text-cyan-400'
              }`}
            >
              <span>{badge}</span>
              <span className="transition-transform group-hover:translate-x-0.5">
                ENTER →
              </span>
            </div>
            <div
              className={`mt-1 font-display text-sm font-semibold ${
                isLight ? 'text-slate-900' : 'text-slate-50'
              }`}
            >
              {title}
            </div>
            <div
              className={`mt-0.5 text-[11px] leading-snug ${
                isLight ? 'text-slate-600' : 'text-slate-400'
              }`}
            >
              {subtitle}
            </div>
          </button>
        </Html>
      )}
    </group>
  )
}
