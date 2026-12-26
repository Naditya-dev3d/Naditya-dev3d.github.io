import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import type { BranchId, WaypointPos } from '../../data/projects'
import { usePortfolioStore } from '../../store/usePortfolioStore'

interface SpatialPortalNodeProps {
  branchId: BranchId
  parentPos: WaypointPos
  position: [number, number, number]
  rotationY?: number
  scale?: number
  badge: string
  title: string
  subtitle: string
  accentColor?: string
}

interface PortalPreviewStyle {
  accent: string
  secondary: string
  bgEnd: string
  highlights: string[]
  shortcut: string
}

const PORTAL_STYLES: Record<BranchId, PortalPreviewStyle> = {
  'pos2-left': {
    accent: '#4F46E5',
    secondary: '#D97706',
    bgEnd: '#EEF2FF',
    highlights: ['Brushed Titanium 3D Card', 'PBR Material Configurator', 'Executive 60 FPS Showcase'],
    shortcut: 'PRESS [ A ] OR CLICK TO ENTER',
  },
  'pos2-right': {
    accent: '#E11D48',
    secondary: '#F59E0B',
    bgEnd: '#FFF1F2',
    highlights: ['Refractive 3D Product Glass', 'Scroll-Choreographed Motion', 'Flagship Brand Presentation'],
    shortcut: 'PRESS [ D ] OR CLICK TO ENTER',
  },
  'pos3-sanctuary': {
    accent: '#EA580C',
    secondary: '#0D9488',
    bgEnd: '#FFF7ED',
    highlights: ['Interactive 3D Villa Tour', 'Real-Time Day/Night Lighting', 'Spatial Property Experience'],
    shortcut: 'PRESS [ A ] OR CLICK TO ENTER',
  },
  'pos3-neural': {
    accent: '#6D28D9',
    secondary: '#2563EB',
    bgEnd: '#F5F3FF',
    highlights: ['Brutalist 3D Tech Hall', 'Monolith Spatial Showcase', 'High-Contrast WebGL Motion'],
    shortcut: 'PRESS [ D ] OR CLICK TO ENTER',
  },
  'pos3-game': {
    accent: '#C026D3',
    secondary: '#0284C7',
    bgEnd: '#FDF4FF',
    highlights: ['Playable 3D Chess & Arena', 'Interactive Browser Physics', 'Zero-Install WebGL Gaming'],
    shortcut: 'PRESS [ S ] OR CLICK TO ENTER',
  },
  'pos5-tech': {
    accent: '#0284C7',
    secondary: '#06B6D4',
    bgEnd: '#F0F9FF',
    highlights: ['React 19, TypeScript & Vite', 'Three.js, R3F & PBR Shaders', 'AI-Accelerated Workflow'],
    shortcut: 'PRESS [ A ] OR CLICK TO ENTER',
  },
  'pos5-services': {
    accent: '#059669',
    secondary: '#0284C7',
    bgEnd: '#ECFDF5',
    highlights: ['4 Clear Service Tiers', 'Transparent IDR & USD Pricing', '100% Source Code & 3x Revisions'],
    shortcut: 'PRESS [ D ] OR CLICK TO ENTER',
  },
}

export function SpatialPortalNode({
  branchId,
  position,
  rotationY = 0,
  scale = 1,
  badge,
  title,
  subtitle,
}: SpatialPortalNodeProps) {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  const theme = usePortfolioStore((s) => s.theme)
  const enterBranch = usePortfolioStore((s) => s.enterBranch)
  const isLight = theme === 'light'
  const style = PORTAL_STYLES[branchId]

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1120
    canvas.height = 720
    const ctx = canvas.getContext('2d')
    if (ctx) {
      const w = canvas.width
      const h = canvas.height

      // Crisp bright editorial studio backdrop (or sleek dark slate in Dark Mode)
      const grad = ctx.createLinearGradient(0, 0, w, h)
      if (isLight) {
        grad.addColorStop(0, '#FFFFFF')
        grad.addColorStop(1, style.bgEnd)
      } else {
        grad.addColorStop(0, '#0E1729')
        grad.addColorStop(1, '#09101D')
      }
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)

      // Top branded color bar
      const topGrad = ctx.createLinearGradient(0, 0, w, 0)
      topGrad.addColorStop(0, style.accent)
      topGrad.addColorStop(1, style.secondary)
      ctx.fillStyle = topGrad
      ctx.fillRect(0, 0, w, 14)

      // Decorative visual teaser graphic on the right side
      ctx.save()
      ctx.globalAlpha = isLight ? 0.14 : 0.22
      ctx.fillStyle = style.accent
      ctx.beginPath()
      ctx.arc(w - 190, h / 2 - 20, 170, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = style.secondary
      ctx.beginPath()
      ctx.arc(w - 110, h / 2 + 80, 110, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // Subtle architectural wireframe accents on right teaser
      ctx.strokeStyle = style.accent
      ctx.lineWidth = 2.5
      ctx.strokeRect(w - 310, 140, 220, 290)
      ctx.strokeStyle = style.secondary
      ctx.strokeRect(w - 270, 180, 140, 210)

      // Left content column
      const leftX = 64

      // Badge pill
      ctx.font = '700 22px "JetBrains Mono", monospace'
      ctx.fillStyle = style.accent
      ctx.fillText(badge, leftX, 92)

      // Main bold title
      ctx.font = '700 56px "Space Grotesk", sans-serif'
      ctx.fillStyle = isLight ? '#0F172A' : '#F8FAFC'
      ctx.fillText(title, leftX, 174)

      // Subtitle
      ctx.font = '500 26px "Inter", sans-serif'
      ctx.fillStyle = isLight ? '#475569' : '#CBD5E1'
      ctx.fillText(subtitle, leftX, 226)

      // Divider
      ctx.strokeStyle = isLight ? 'rgba(15,23,42,0.12)' : 'rgba(255,255,255,0.14)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(leftX, 266)
      ctx.lineTo(w - 360, 266)
      ctx.stroke()

      // Convincing preview highlights of what's inside
      let y = 328
      style.highlights.forEach((item) => {
        ctx.fillStyle = style.accent
        ctx.beginPath()
        ctx.arc(leftX + 10, y - 9, 7, 0, Math.PI * 2)
        ctx.fill()

        ctx.font = '600 26px "Inter", sans-serif'
        ctx.fillStyle = isLight ? '#1E293B' : '#E2E8F0'
        ctx.fillText(item, leftX + 34, y)
        y += 58
      })

      // Prominent ENTER CTA pill at bottom-left
      const ctaGrad = ctx.createLinearGradient(leftX, 556, leftX + 410, 628)
      ctaGrad.addColorStop(0, style.accent)
      ctaGrad.addColorStop(1, style.secondary)
      ctx.fillStyle = ctaGrad
      ctx.fillRect(leftX, 556, 430, 74)

      ctx.font = '700 24px "JetBrains Mono", monospace'
      ctx.fillStyle = '#FFFFFF'
      ctx.fillText('ENTER EXPERIENCE  →', leftX + 42, 602)

      // Shortcut caption on bottom-right
      ctx.textAlign = 'right'
      ctx.font = '600 20px "JetBrains Mono", monospace'
      ctx.fillStyle = isLight ? '#64748B' : '#94A3B8'
      ctx.fillText(style.shortcut, w - 64, 602)
      ctx.textAlign = 'left'
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return tex
  }, [badge, title, subtitle, style, isLight])

  useEffect(() => {
    return () => texture.dispose()
  }, [texture])

  useEffect(() => {
    if (!hovered) return
    const prev = document.body.style.cursor
    document.body.style.cursor = 'pointer'
    return () => {
      document.body.style.cursor = prev
    }
  }, [hovered])

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const targetScale = scale * (hovered ? 1.055 : 1.0)
    const next = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 8, delta)
    groupRef.current.scale.setScalar(next)
  })

  const handleEnter = (e?: ThreeEvent<MouseEvent>) => {
    e?.stopPropagation()
    enterBranch(branchId)
  }

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={[0, rotationY, 0]}
      scale={scale}
    >
      <Float speed={1.35} rotationIntensity={0.03} floatIntensity={0.22}>
        {/* Large Floating Showcase Preview Gateway (Zero Circle / Zero Floor Pedestal) */}
        <mesh
          onPointerOver={(e) => {
            e.stopPropagation()
            setHovered(true)
          }}
          onPointerOut={() => setHovered(false)}
          onClick={handleEnter}
        >
          <boxGeometry args={[6.4, 4.12, 0.12]} />
          <meshStandardMaterial
            color={isLight ? '#FFFFFF' : '#111C2D'}
            metalness={isLight ? 0.12 : 0.78}
            roughness={0.2}
          />
        </mesh>

        {/* Luminous Branded Accent Rim */}
        <mesh position={[0, 0, -0.015]}>
          <boxGeometry args={[6.56, 4.28, 0.05]} />
          <meshStandardMaterial
            color={style.accent}
            emissive={style.accent}
            emissiveIntensity={hovered ? 1.1 : isLight ? 0.28 : 0.55}
            roughness={0.2}
          />
        </mesh>

        {/* Crisp High-Contrast Preview Face */}
        <mesh position={[0, 0, 0.068]}>
          <planeGeometry args={[6.24, 3.96]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      </Float>
    </group>
  )
}
