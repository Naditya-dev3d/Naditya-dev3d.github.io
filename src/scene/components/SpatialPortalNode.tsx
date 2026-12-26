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
  badge: string
  title: string
  subtitle: string
  accentColor?: string
}

export function SpatialPortalNode({
  branchId,
  parentPos,
  position,
  badge,
  title,
  subtitle,
  accentColor = '#D4AF37',
}: SpatialPortalNodeProps) {
  const outerRingRef = useRef<THREE.Mesh>(null)
  const innerRingRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  const currentPos = usePortfolioStore((s) => s.currentPos)
  const activeBranch = usePortfolioStore((s) => s.activeBranch)
  const selectedProject = usePortfolioStore((s) => s.selectedProject)
  const isServicesModalOpen = usePortfolioStore((s) => s.isServicesModalOpen)
  const enterBranch = usePortfolioStore((s) => s.enterBranch)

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

  return (
    <group position={position}>
      {/* Outer Brushed Titanium Portal Ring */}
      <mesh
        ref={outerRingRef}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
        onClick={handleEnter}
      >
        <torusGeometry args={[1.65, 0.055, 20, 96]} />
        <meshStandardMaterial
          color="#C8D0DC"
          metalness={0.88}
          roughness={0.22}
          emissive={hovered ? accentColor : '#1E293B'}
          emissiveIntensity={hovered ? 0.8 : 0.2}
        />
      </mesh>

      {/* Inner Champagne-Gold Precision Ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.36, 0.024, 16, 80]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={hovered ? 1.45 : 0.75}
          metalness={0.75}
          roughness={0.2}
        />
      </mesh>

      {/* Translucent Refractive Portal Threshold Disc */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
        onClick={handleEnter}
      >
        <circleGeometry args={[1.32, 48]} />
        <meshPhysicalMaterial
          color="#0F141D"
          transmission={0.72}
          roughness={0.12}
          ior={1.45}
          thickness={0.4}
          transparent
          opacity={hovered ? 0.52 : 0.32}
        />
      </mesh>

      {/* Architectural Pedestal Base */}
      <mesh position={[0, -2.05, 0]}>
        <cylinderGeometry args={[0.95, 1.15, 0.14, 32]} />
        <meshStandardMaterial color="#141923" metalness={0.85} roughness={0.28} />
      </mesh>

      {/* Distance & Modal-Gated Interactive Portal HUD Card */}
      {showHtml && (
        <Html
          position={[0, -2.35, 0.2]}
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
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] text-[#D4AF37] uppercase">
              <span>{badge}</span>
              <span className="transition-transform group-hover:translate-x-0.5">
                ENTER →
              </span>
            </div>
            <div className="mt-1 font-display text-sm font-semibold text-[#F8FAFC]">
              {title}
            </div>
            <div className="mt-0.5 text-[11px] leading-snug text-slate-400">
              {subtitle}
            </div>
          </button>
        </Html>
      )}
    </group>
  )
}
