import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { FREELANCE_TIERS, TECH_STACK_GROUPS } from '../../data/services'
import { usePortfolioStore } from '../../store/usePortfolioStore'

function createTechStackTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 760
  canvas.height = 860
  const ctx = canvas.getContext('2d')

  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 760, 860)
    bg.addColorStop(0, '#0D1119')
    bg.addColorStop(1, '#07090D')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, 760, 860)

    ctx.fillStyle = '#E2E8F0'
    ctx.fillRect(46, 44, 52, 4)

    ctx.font = '600 17px "JetBrains Mono", monospace'
    ctx.fillStyle = '#94A3B8'
    ctx.fillText('CLUSTER 01 // ENGINEERING ARSENAL', 46, 88)

    ctx.font = '700 40px "Space Grotesk", sans-serif'
    ctx.fillStyle = '#F8FAFC'
    ctx.fillText('Core Tech Stack', 46, 144)

    let y = 200
    TECH_STACK_GROUPS.forEach((group) => {
      ctx.font = '600 16px "JetBrains Mono", monospace'
      ctx.fillStyle = '#D4AF37'
      ctx.fillText(`${group.code} — ${group.category.toUpperCase()}`, 46, y)
      y += 22

      // Draw crisp pill badges in two rows
      let x = 46
      group.items.forEach((item) => {
        ctx.font = '500 17px "JetBrains Mono", monospace'
        const tw = ctx.measureText(item).width
        const bw = tw + 26
        if (x + bw > 714) {
          x = 46
          y += 44
        }
        ctx.fillStyle = 'rgba(226, 232, 240, 0.06)'
        ctx.fillRect(x, y, bw, 34)
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.18)'
        ctx.lineWidth = 1
        ctx.strokeRect(x, y, bw, 34)
        ctx.fillStyle = '#E2E8F0'
        ctx.fillText(item, x + 13, y + 23)
        x += bw + 10
      })

      y += 66
    })

    ctx.strokeStyle = 'rgba(226, 232, 240, 0.14)'
    ctx.beginPath()
    ctx.moveTo(46, 796)
    ctx.lineTo(714, 796)
    ctx.stroke()

    ctx.font = '600 15px "JetBrains Mono", monospace'
    ctx.fillStyle = '#94A3B8'
    ctx.fillText('PRODUCTION GRADE • 60 FPS • ZERO LOCK-IN', 46, 834)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

function createFreelanceOfferTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 760
  canvas.height = 860
  const ctx = canvas.getContext('2d')

  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 760, 860)
    bg.addColorStop(0, '#12110E')
    bg.addColorStop(1, '#08090D')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, 760, 860)

    ctx.fillStyle = '#D4AF37'
    ctx.fillRect(46, 44, 52, 4)

    ctx.font = '600 17px "JetBrains Mono", monospace'
    ctx.fillStyle = '#D4AF37'
    ctx.fillText('CLUSTER 02 // FREELANCE OFFER', 46, 88)

    ctx.font = '700 40px "Space Grotesk", sans-serif'
    ctx.fillStyle = '#F8FAFC'
    ctx.fillText('Service Packages', 46, 144)

    let y = 196
    FREELANCE_TIERS.forEach((tier) => {
      ctx.fillStyle = tier.popular
        ? 'rgba(212, 175, 55, 0.11)'
        : 'rgba(226, 232, 240, 0.04)'
      ctx.fillRect(46, y, 668, 126)
      ctx.strokeStyle = tier.popular
        ? 'rgba(212, 175, 55, 0.55)'
        : 'rgba(226, 232, 240, 0.14)'
      ctx.lineWidth = 1.5
      ctx.strokeRect(46, y, 668, 126)

      ctx.font = '600 15px "JetBrains Mono", monospace'
      ctx.fillStyle = '#D4AF37'
      ctx.fillText(`${tier.tier}  •  ${tier.timeline.toUpperCase()}`, 68, y + 30)

      ctx.font = '700 24px "Space Grotesk", sans-serif'
      ctx.fillStyle = '#F8FAFC'
      ctx.fillText(tier.name, 68, y + 64)

      ctx.font = '600 21px "JetBrains Mono", monospace'
      ctx.fillStyle = '#E5C158'
      ctx.fillText(tier.priceIDR, 68, y + 100)

      ctx.textAlign = 'right'
      ctx.font = '500 14px "JetBrains Mono", monospace'
      ctx.fillStyle = '#94A3B8'
      ctx.fillText(tier.complexity, 692, y + 30)
      ctx.textAlign = 'left'

      y += 144
    })

    ctx.font = '600 15px "JetBrains Mono", monospace'
    ctx.fillStyle = '#E5C158'
    ctx.fillText('CLICK PANEL OR BUTTON BELOW TO OPEN FULL BOOKING HUB ↗', 46, 834)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

export function Pos5TechOfferZone() {
  const archRingRef = useRef<THREE.Mesh>(null)
  const [offerHovered, setOfferHovered] = useState(false)

  const currentPos = usePortfolioStore((s) => s.currentPos)
  const activeBranch = usePortfolioStore((s) => s.activeBranch)
  const selectedProject = usePortfolioStore((s) => s.selectedProject)
  const isServicesModalOpen = usePortfolioStore((s) => s.isServicesModalOpen)
  const setServicesModalOpen = usePortfolioStore((s) => s.setServicesModalOpen)

  const techTexture = useMemo(() => createTechStackTexture(), [])
  const offerTexture = useMemo(() => createFreelanceOfferTexture(), [])

  useEffect(() => {
    return () => {
      techTexture.dispose()
      offerTexture.dispose()
    }
  }, [techTexture, offerTexture])

  useEffect(() => {
    if (!offerHovered) return
    const prev = document.body.style.cursor
    document.body.style.cursor = 'pointer'
    return () => {
      document.body.style.cursor = prev
    }
  }, [offerHovered])

  useFrame((_, delta) => {
    if (archRingRef.current) {
      archRingRef.current.rotation.z += delta * 0.14
    }
  })

  const showCtaHtml =
    currentPos === 5 &&
    activeBranch === null &&
    selectedProject === null &&
    !isServicesModalOpen

  // Positioned at (16, 5.1, -85.5), rotated PI around Y so front faces -Z toward camera at (16, 5.0, -94) looking +Z!
  return (
    <group position={[16, 5.1, -85.5]} rotation={[0, Math.PI, 0]}>
      <pointLight position={[0, 3.8, 4.5]} intensity={18} distance={22} color="#F8FAFC" />
      <pointLight position={[3, 0.5, 3.5]} intensity={12} distance={16} color="#D4AF37" />

      {/* Architectural Floor Plinth */}
      <mesh position={[0, -2.9, 1.5]}>
        <boxGeometry args={[11.2, 0.14, 6.5]} />
        <meshStandardMaterial color="#121620" metalness={0.85} roughness={0.28} />
      </mesh>

      {/* Central Return Transit Halo Ring (guides Infinite Loop back to Pos 0) */}
      <mesh ref={archRingRef} position={[0, 0.2, -1.6]}>
        <torusGeometry args={[2.9, 0.03, 16, 96]} />
        <meshStandardMaterial
          color="#D4AF37"
          emissive="#D4AF37"
          emissiveIntensity={0.65}
        />
      </mesh>

      {/* LEFT CLUSTER (visitor's left in local -X after 180° rotation): TECH STACK MATRIX */}
      <group position={[-2.55, 0.15, 0.25]} rotation={[0, 0.16, 0]}>
        <mesh>
          <boxGeometry args={[3.18, 3.58, 0.08]} />
          <meshStandardMaterial color="#151923" metalness={0.86} roughness={0.24} />
        </mesh>
        <mesh position={[0, 0, -0.005]}>
          <boxGeometry args={[3.24, 3.64, 0.03]} />
          <meshStandardMaterial
            color="#94A3B8"
            emissive="#94A3B8"
            emissiveIntensity={0.25}
          />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[3.06, 3.46]} />
          <meshBasicMaterial map={techTexture} toneMapped={false} />
        </mesh>
      </group>

      {/* RIGHT CLUSTER (visitor's right in local +X): FREELANCE OFFER & BOOKING */}
      <group position={[2.55, 0.15, 0.25]} rotation={[0, -0.16, 0]}>
        <mesh
          onPointerOver={(e) => {
            e.stopPropagation()
            setOfferHovered(true)
          }}
          onPointerOut={() => setOfferHovered(false)}
          onClick={(e) => {
            e.stopPropagation()
            setServicesModalOpen(true)
          }}
        >
          <boxGeometry args={[3.18, 3.58, 0.08]} />
          <meshStandardMaterial color="#181611" metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0, -0.005]}>
          <boxGeometry args={[3.24, 3.64, 0.03]} />
          <meshStandardMaterial
            color="#D4AF37"
            emissive="#D4AF37"
            emissiveIntensity={offerHovered ? 1.2 : 0.45}
          />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[3.06, 3.46]} />
          <meshBasicMaterial map={offerTexture} toneMapped={false} />
        </mesh>

        {showCtaHtml && (
          <Html position={[0, -2.25, 0.25]} center zIndexRange={[20, 0]} distanceFactor={10}>
            <button
              id="pos5-open-freelance-btn"
              type="button"
              onClick={() => setServicesModalOpen(true)}
              className="hud-capsule cursor-pointer rounded-full transition-transform hover:scale-105 active:scale-95"
            >
              <span className="hud-capsule-inner block rounded-full px-5 py-2.5 font-mono text-xs font-semibold tracking-wider whitespace-nowrap text-[#E5C158] uppercase">
                Book Project / View Full Packages ↗
              </span>
            </button>
          </Html>
        )}
      </group>
    </group>
  )
}
