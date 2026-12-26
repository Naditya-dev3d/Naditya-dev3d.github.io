import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { FREELANCE_TIERS, TECH_STACK_GROUPS } from '../../data/services'
import { usePortfolioStore } from '../../store/usePortfolioStore'

function createTechStackTexture(isLight: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 760
  canvas.height = 860
  const ctx = canvas.getContext('2d')

  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 760, 860)
    if (isLight) {
      bg.addColorStop(0, '#FFFFFF')
      bg.addColorStop(1, '#F0F9FF')
    } else {
      bg.addColorStop(0, '#0D1726')
      bg.addColorStop(1, '#08101C')
    }
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, 760, 860)

    ctx.fillStyle = isLight ? '#0284C7' : '#38BDF8'
    ctx.fillRect(46, 44, 52, 4)

    ctx.font = '600 17px "JetBrains Mono", monospace'
    ctx.fillStyle = isLight ? '#0284C7' : '#38BDF8'
    ctx.fillText('CLUSTER 01 // ENGINEERING ARSENAL', 46, 88)

    ctx.font = '700 40px "Space Grotesk", sans-serif'
    ctx.fillStyle = isLight ? '#0F172A' : '#F8FAFC'
    ctx.fillText('Core Tech Stack', 46, 144)

    let y = 200
    TECH_STACK_GROUPS.forEach((group) => {
      ctx.font = '600 16px "JetBrains Mono", monospace'
      ctx.fillStyle = isLight ? '#0891B2' : '#22D3EE'
      ctx.fillText(`${group.code} — ${group.category.toUpperCase()}`, 46, y)
      y += 22

      let x = 46
      group.items.forEach((item) => {
        ctx.font = '500 17px "JetBrains Mono", monospace'
        const tw = ctx.measureText(item).width
        const bw = tw + 26
        if (x + bw > 714) {
          x = 46
          y += 44
        }
        ctx.fillStyle = isLight
          ? 'rgba(2, 132, 199, 0.08)'
          : 'rgba(56, 189, 248, 0.08)'
        ctx.fillRect(x, y, bw, 34)
        ctx.strokeStyle = isLight
          ? 'rgba(2, 132, 199, 0.25)'
          : 'rgba(56, 189, 248, 0.22)'
        ctx.lineWidth = 1
        ctx.strokeRect(x, y, bw, 34)
        ctx.fillStyle = isLight ? '#0F172A' : '#E2E8F0'
        ctx.fillText(item, x + 13, y + 23)
        x += bw + 10
      })

      y += 66
    })

    ctx.strokeStyle = isLight
      ? 'rgba(2, 132, 199, 0.2)'
      : 'rgba(56, 189, 248, 0.18)'
    ctx.beginPath()
    ctx.moveTo(46, 796)
    ctx.lineTo(714, 796)
    ctx.stroke()

    ctx.font = '600 15px "JetBrains Mono", monospace'
    ctx.fillStyle = isLight ? '#475569' : '#94A3B8'
    ctx.fillText('PRODUCTION GRADE • 60 FPS • ZERO LOCK-IN', 46, 834)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

function createFreelanceOfferTexture(isLight: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 760
  canvas.height = 860
  const ctx = canvas.getContext('2d')

  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 760, 860)
    if (isLight) {
      bg.addColorStop(0, '#FFFFFF')
      bg.addColorStop(1, '#E0F2FE')
    } else {
      bg.addColorStop(0, '#0E1C2D')
      bg.addColorStop(1, '#08101C')
    }
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, 760, 860)

    ctx.fillStyle = isLight ? '#06B6D4' : '#22D3EE'
    ctx.fillRect(46, 44, 52, 4)

    ctx.font = '600 17px "JetBrains Mono", monospace'
    ctx.fillStyle = isLight ? '#0284C7' : '#22D3EE'
    ctx.fillText('CLUSTER 02 // FREELANCE OFFER', 46, 88)

    ctx.font = '700 40px "Space Grotesk", sans-serif'
    ctx.fillStyle = isLight ? '#0F172A' : '#F8FAFC'
    ctx.fillText('Service Packages', 46, 144)

    let y = 196
    FREELANCE_TIERS.forEach((tier) => {
      ctx.fillStyle = tier.popular
        ? isLight
          ? 'rgba(2, 132, 199, 0.12)'
          : 'rgba(6, 182, 212, 0.14)'
        : isLight
          ? 'rgba(241, 245, 249, 0.85)'
          : 'rgba(56, 189, 248, 0.05)'
      ctx.fillRect(46, y, 668, 126)
      ctx.strokeStyle = tier.popular
        ? isLight
          ? 'rgba(2, 132, 199, 0.6)'
          : 'rgba(34, 211, 238, 0.55)'
        : isLight
          ? 'rgba(15, 23, 42, 0.12)'
          : 'rgba(56, 189, 248, 0.18)'
      ctx.lineWidth = 1.5
      ctx.strokeRect(46, y, 668, 126)

      ctx.font = '600 15px "JetBrains Mono", monospace'
      ctx.fillStyle = isLight ? '#0284C7' : '#38BDF8'
      ctx.fillText(`${tier.tier}  •  ${tier.timeline.toUpperCase()}`, 68, y + 30)

      ctx.font = '700 24px "Space Grotesk", sans-serif'
      ctx.fillStyle = isLight ? '#0F172A' : '#F8FAFC'
      ctx.fillText(tier.name, 68, y + 64)

      ctx.font = '600 21px "JetBrains Mono", monospace'
      ctx.fillStyle = isLight ? '#0369A1' : '#22D3EE'
      ctx.fillText(tier.priceIDR, 68, y + 100)

      ctx.textAlign = 'right'
      ctx.font = '500 14px "JetBrains Mono", monospace'
      ctx.fillStyle = isLight ? '#475569' : '#94A3B8'
      ctx.fillText(tier.complexity, 692, y + 30)
      ctx.textAlign = 'left'

      y += 144
    })

    ctx.font = '600 15px "JetBrains Mono", monospace'
    ctx.fillStyle = isLight ? '#0284C7' : '#22D3EE'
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

  const theme = usePortfolioStore((s) => s.theme)
  const lang = usePortfolioStore((s) => s.lang)
  const currentPos = usePortfolioStore((s) => s.currentPos)
  const activeBranch = usePortfolioStore((s) => s.activeBranch)
  const selectedProject = usePortfolioStore((s) => s.selectedProject)
  const isServicesModalOpen = usePortfolioStore((s) => s.isServicesModalOpen)
  const setServicesModalOpen = usePortfolioStore((s) => s.setServicesModalOpen)
  const isLight = theme === 'light'

  const techTexture = useMemo(() => createTechStackTexture(isLight), [isLight])
  const offerTexture = useMemo(() => createFreelanceOfferTexture(isLight), [isLight])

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

  return (
    <group position={[18, 6.1, -87.5]} rotation={[0, Math.PI, 0]}>
      <pointLight position={[0, 4.5, 4.8]} intensity={isLight ? 22 : 18} distance={26} color="#FFFFFF" />
      <pointLight position={[3, 0.5, 3.5]} intensity={12} distance={18} color="#38BDF8" />

      <mesh position={[0, -2.9, 1.5]}>
        <boxGeometry args={[12.8, 0.14, 7.2]} />
        <meshStandardMaterial
          color={isLight ? '#FFFFFF' : '#101A2B'}
          metalness={isLight ? 0.2 : 0.84}
          roughness={isLight ? 0.25 : 0.28}
        />
      </mesh>

      <mesh ref={archRingRef} position={[0, 0.3, -1.8]}>
        <torusGeometry args={[3.4, 0.036, 16, 96]} />
        <meshStandardMaterial
          color={isLight ? '#06B6D4' : '#22D3EE'}
          emissive={isLight ? '#06B6D4' : '#22D3EE'}
          emissiveIntensity={isLight ? 0.55 : 0.75}
        />
      </mesh>

      {/* LEFT CLUSTER: TECH STACK */}
      <group position={[-2.75, 0.15, 0.25]} rotation={[0, 0.16, 0]}>
        <mesh>
          <boxGeometry args={[3.18, 3.58, 0.08]} />
          <meshStandardMaterial
            color={isLight ? '#E0F2FE' : '#111C2D'}
            metalness={isLight ? 0.28 : 0.85}
            roughness={isLight ? 0.22 : 0.24}
          />
        </mesh>
        <mesh position={[0, 0, -0.005]}>
          <boxGeometry args={[3.24, 3.64, 0.03]} />
          <meshStandardMaterial
            color={isLight ? '#38BDF8' : '#38BDF8'}
            emissive="#0284C7"
            emissiveIntensity={0.25}
          />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[3.06, 3.46]} />
          <meshBasicMaterial map={techTexture} toneMapped={false} />
        </mesh>
      </group>

      {/* RIGHT CLUSTER: FREELANCE OFFER */}
      <group position={[2.75, 0.15, 0.25]} rotation={[0, -0.16, 0]}>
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
          <meshStandardMaterial
            color={isLight ? '#E0F2FE' : '#101F33'}
            metalness={isLight ? 0.3 : 0.86}
            roughness={isLight ? 0.22 : 0.22}
          />
        </mesh>
        <mesh position={[0, 0, -0.005]}>
          <boxGeometry args={[3.24, 3.64, 0.03]} />
          <meshStandardMaterial
            color="#06B6D4"
            emissive="#06B6D4"
            emissiveIntensity={offerHovered ? 1.2 : 0.4}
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
              <span className="hud-capsule-inner block rounded-full px-5 py-2.5 font-mono text-xs font-semibold tracking-wider whitespace-nowrap uppercase">
                {lang === 'id'
                  ? 'Booking / Lihat Paket Lengkap ↗'
                  : 'Book Project / View Packages ↗'}
              </span>
            </button>
          </Html>
        )}
      </group>
    </group>
  )
}
