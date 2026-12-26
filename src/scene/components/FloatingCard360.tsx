import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import type {
  CardPlacement360,
  ShowcaseProject,
  WireframeVariant,
} from '../../data/projects'
import { usePortfolioStore } from '../../store/usePortfolioStore'

interface FloatingCard360Props {
  project: ShowcaseProject
  placement: CardPlacement360
}

interface CardThemePalette {
  bgStart: string
  bgEnd: string
  bannerStart: string
  bannerEnd: string
  accent: string
  accentSecondary: string
  gridLine: string
  badgeBg: string
  badgeText: string
}

const VARIANT_PALETTES: Record<WireframeVariant, CardThemePalette> = {
  clinic: {
    bgStart: '#FFFFFF',
    bgEnd: '#ECFDF5',
    bannerStart: '#059669',
    bannerEnd: '#0D9488',
    accent: '#059669',
    accentSecondary: '#14B8A6',
    gridLine: 'rgba(5, 150, 105, 0.12)',
    badgeBg: '#D1FAE5',
    badgeText: '#065F46',
  },
  fintech: {
    bgStart: '#FFFFFF',
    bgEnd: '#EEF2FF',
    bannerStart: '#3730A3',
    bannerEnd: '#4F46E5',
    accent: '#4F46E5',
    accentSecondary: '#D97706',
    gridLine: 'rgba(79, 70, 229, 0.12)',
    badgeBg: '#E0E7FF',
    badgeText: '#3730A3',
  },
  scrollytelling: {
    bgStart: '#FFFFFF',
    bgEnd: '#FFF1F2',
    bannerStart: '#BE123C',
    bannerEnd: '#E11D48',
    accent: '#E11D48',
    accentSecondary: '#F59E0B',
    gridLine: 'rgba(225, 29, 72, 0.11)',
    badgeBg: '#FFE4E6',
    badgeText: '#9F1239',
  },
  sanctuary: {
    bgStart: '#FFFFFF',
    bgEnd: '#FFF7ED',
    bannerStart: '#C2410C',
    bannerEnd: '#EA580C',
    accent: '#EA580C',
    accentSecondary: '#0D9488',
    gridLine: 'rgba(234, 88, 12, 0.11)',
    badgeBg: '#FFEDD5',
    badgeText: '#9A3412',
  },
  brutalist: {
    bgStart: '#FFFFFF',
    bgEnd: '#F5F3FF',
    bannerStart: '#1D4ED8',
    bannerEnd: '#6D28D9',
    accent: '#6D28D9',
    accentSecondary: '#2563EB',
    gridLine: 'rgba(109, 40, 217, 0.12)',
    badgeBg: '#EDE9FE',
    badgeText: '#5B21B6',
  },
  game: {
    bgStart: '#FFFFFF',
    bgEnd: '#FDF4FF',
    bannerStart: '#A21CAF',
    bannerEnd: '#0284C7',
    accent: '#C026D3',
    accentSecondary: '#0284C7',
    gridLine: 'rgba(192, 38, 211, 0.12)',
    badgeBg: '#FAE8FF',
    badgeText: '#86198F',
  },
}

function drawThematicWireframe(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  variant: WireframeVariant
) {
  const pal = VARIANT_PALETTES[variant]
  const padX = 28
  const topY = 72
  const bodyH = h - 154
  const bodyW = w - padX * 2

  // Bright, crisp studio background unique to each project variant
  const grad = ctx.createLinearGradient(0, 0, w, h)
  grad.addColorStop(0, pal.bgStart)
  grad.addColorStop(1, pal.bgEnd)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)

  // Subtle tinted architectural grid
  ctx.strokeStyle = pal.gridLine
  ctx.lineWidth = 1
  for (let x = padX; x <= padX + bodyW; x += 48) {
    ctx.beginPath()
    ctx.moveTo(x, topY)
    ctx.lineTo(x, topY + bodyH)
    ctx.stroke()
  }
  for (let y = topY; y <= topY + bodyH; y += 40) {
    ctx.beginPath()
    ctx.moveTo(padX, y)
    ctx.lineTo(padX + bodyW, y)
    ctx.stroke()
  }

  ctx.save()
  ctx.lineWidth = 2

  if (variant === 'clinic') {
    const heroGrad = ctx.createLinearGradient(padX + 12, topY + 12, padX + bodyW * 0.56, topY + bodyH * 0.52)
    heroGrad.addColorStop(0, pal.bannerStart)
    heroGrad.addColorStop(1, pal.bannerEnd)
    ctx.fillStyle = heroGrad
    ctx.fillRect(padX + 12, topY + 12, bodyW * 0.52, bodyH * 0.48)
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(padX + 28, topY + 34, 150, 12)
    ctx.fillStyle = 'rgba(255,255,255,0.75)'
    ctx.fillRect(padX + 28, topY + 58, 200, 7)
    ctx.fillRect(padX + 28, topY + 74, 160, 7)

    ctx.fillStyle = '#FFFFFF'
    ctx.strokeStyle = pal.accent
    ctx.fillRect(padX + bodyW * 0.58, topY + 12, bodyW * 0.38, bodyH * 0.48)
    ctx.strokeRect(padX + bodyW * 0.58, topY + 12, bodyW * 0.38, bodyH * 0.48)
    ctx.fillStyle = pal.accentSecondary
    ctx.beginPath()
    ctx.arc(padX + bodyW * 0.77, topY + 12 + bodyH * 0.24, 34, 0, Math.PI * 2)
    ctx.fill()

    for (let i = 0; i < 3; i++) {
      const cw = (bodyW - 44) / 3
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(padX + 12 + i * (cw + 10), topY + bodyH * 0.65, cw, bodyH * 0.31)
      ctx.strokeStyle = pal.accent
      ctx.strokeRect(padX + 12 + i * (cw + 10), topY + bodyH * 0.65, cw, bodyH * 0.31)
      ctx.fillStyle = pal.accent
      ctx.fillRect(padX + 24 + i * (cw + 10), topY + bodyH * 0.74, cw * 0.55, 8)
    }
  } else if (variant === 'fintech') {
    const cardW = 250
    const cardH = 152
    const cx = padX + 20
    const cy = topY + (bodyH - cardH) / 2
    const cardGrad = ctx.createLinearGradient(cx, cy, cx + cardW, cy + cardH)
    cardGrad.addColorStop(0, pal.bannerStart)
    cardGrad.addColorStop(1, pal.bannerEnd)
    ctx.fillStyle = cardGrad
    ctx.fillRect(cx, cy, cardW, cardH)
    ctx.fillStyle = pal.accentSecondary
    ctx.fillRect(cx + 22, cy + 28, 42, 28)
    ctx.fillStyle = 'rgba(255,255,255,0.85)'
    ctx.fillRect(cx + 22, cy + 104, 150, 10)

    for (let i = 0; i < 6; i++) {
      const bh = 38 + ((i * 29) % 116)
      ctx.fillStyle = i === 4 ? pal.accentSecondary : pal.accent
      ctx.fillRect(padX + 305 + i * 40, topY + bodyH - 26 - bh, 24, bh)
    }
  } else if (variant === 'scrollytelling') {
    const cx = w / 2
    const cy = topY + bodyH / 2
    ctx.fillStyle = pal.badgeBg
    ctx.beginPath()
    ctx.arc(cx, cy, 96, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = pal.accent
    ctx.beginPath()
    ctx.arc(cx, cy, 96, 0, Math.PI * 2)
    ctx.stroke()

    const bottleGrad = ctx.createLinearGradient(cx - 38, cy - 60, cx + 38, cy + 68)
    bottleGrad.addColorStop(0, pal.bannerStart)
    bottleGrad.addColorStop(1, pal.bannerEnd)
    ctx.fillStyle = bottleGrad
    ctx.fillRect(cx - 38, cy - 54, 76, 124)
    ctx.fillStyle = pal.accentSecondary
    ctx.fillRect(cx - 20, cy - 82, 40, 28)
  } else if (variant === 'sanctuary') {
    ctx.fillStyle = pal.accent
    ctx.beginPath()
    ctx.arc(w * 0.76, topY + 56, 30, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#FFFFFF'
    ctx.strokeStyle = pal.accent
    ctx.fillRect(padX + 36, topY + 76, 260, 114)
    ctx.strokeRect(padX + 36, topY + 76, 260, 114)
    ctx.fillStyle = pal.bannerStart
    ctx.fillRect(padX + 180, topY + 46, 220, 144)
    ctx.fillStyle = pal.accentSecondary
    ctx.fillRect(padX + 36, topY + 194, bodyW - 72, 34)
  } else if (variant === 'brutalist') {
    for (let i = 0; i < 4; i++) {
      const inset = i * 32
      ctx.strokeStyle = i === 3 ? pal.accent : pal.accentSecondary
      ctx.lineWidth = i === 3 ? 3 : 2
      ctx.strokeRect(
        padX + 60 + inset,
        topY + 16 + inset * 0.65,
        bodyW - 120 - inset * 2,
        bodyH - 32 - inset * 1.3
      )
    }
    ctx.fillStyle = pal.accent
    ctx.fillRect(w / 2 - 44, topY + bodyH / 2 - 22, 88, 44)
  } else {
    const cell = 24
    const ox = padX + 42
    const oy = topY + 26
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        ctx.fillStyle =
          (r + c) % 2 === 0 ? pal.accent : '#FFFFFF'
        ctx.fillRect(ox + c * cell, oy + r * cell, cell, cell)
      }
    }
    ctx.strokeStyle = pal.accentSecondary
    ctx.lineWidth = 3
    ctx.strokeRect(ox, oy, cell * 8, cell * 8)

    ctx.fillStyle = pal.bannerEnd
    ctx.fillRect(ox + cell * 8 + 34, oy + 20, 210, 56)
    ctx.fillStyle = pal.accent
    ctx.fillRect(ox + cell * 8 + 34, oy + 96, 160, 42)
  }
  ctx.restore()
}

export function FloatingCard360({ project, placement }: FloatingCard360Props) {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const pointerDownPos = useRef({ x: 0, y: 0 })
  const hoverOffsetRef = useRef(0)

  const theme = usePortfolioStore((s) => s.theme)
  const openProjectModal = usePortfolioStore((s) => s.openProjectModal)
  const isLight = theme === 'light'
  const palette = VARIANT_PALETTES[project.wireframeVariant]

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 960
    canvas.height = 624
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.save()
      ctx.scale(1.5, 1.5)
      const w = 640
      const h = 416

      drawThematicWireframe(ctx, w, h, project.wireframeVariant)

      // Top High-Contrast Branded Bar
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(0, 0, w, 58)
      ctx.fillStyle = palette.accent
      ctx.fillRect(0, 0, w, 5)
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.12)'
      ctx.beginPath()
      ctx.moveTo(0, 58)
      ctx.lineTo(w, 58)
      ctx.stroke()

      // Code badge pill
      ctx.fillStyle = palette.badgeBg
      ctx.fillRect(20, 17, 74, 26)
      ctx.font = '700 14px "JetBrains Mono", monospace'
      ctx.fillStyle = palette.badgeText
      ctx.fillText(placement.slide.code, 30, 35)

      ctx.font = '600 13px "JetBrains Mono", monospace'
      ctx.fillStyle = '#475569'
      ctx.fillText(project.complexity.toUpperCase(), 110, 35)

      ctx.textAlign = 'right'
      ctx.font = '700 14px "JetBrains Mono", monospace'
      ctx.fillStyle = '#0F172A'
      ctx.fillText(placement.slide.metricLabel, w - 24, 35)
      ctx.textAlign = 'left'

      // Bottom High-Contrast Caption Bar
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(0, h - 78, w, 78)
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.12)'
      ctx.beginPath()
      ctx.moveTo(0, h - 78)
      ctx.lineTo(w, h - 78)
      ctx.stroke()

      ctx.font = '700 22px "Space Grotesk", sans-serif'
      ctx.fillStyle = '#0F172A'
      ctx.fillText(placement.slide.title, 24, h - 42)

      ctx.font = '500 14px "Inter", sans-serif'
      ctx.fillStyle = '#475569'
      ctx.fillText(placement.slide.subtitle, 24, h - 18)

      ctx.textAlign = 'right'
      ctx.font = '700 13px "JetBrains Mono", monospace'
      ctx.fillStyle = palette.accent
      ctx.fillText('INSPECT ↗', w - 24, h - 30)
      ctx.textAlign = 'left'
      ctx.restore()
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return tex
  }, [project, placement.slide, palette])

  useEffect(() => {
    return () => {
      texture.dispose()
    }
  }, [texture])

  useEffect(() => {
    if (!hovered) return
    const prev = document.body.style.cursor
    document.body.style.cursor = 'pointer'
    return () => {
      document.body.style.cursor = prev
    }
  }, [hovered])

  const forwardDir = useMemo(() => {
    const v = new THREE.Vector3(0, 0, 1)
    const euler = new THREE.Euler(
      placement.rotation[0],
      placement.rotation[1],
      placement.rotation[2]
    )
    v.applyEuler(euler).normalize()
    return v
  }, [placement.rotation])

  useFrame((state, delta) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    const floatY = Math.sin(t * 0.85 + placement.floatPhase) * 0.08

    hoverOffsetRef.current = THREE.MathUtils.damp(
      hoverOffsetRef.current,
      hovered ? 0.65 : 0,
      7.5,
      delta
    )

    groupRef.current.position.set(
      placement.position[0] + forwardDir.x * hoverOffsetRef.current,
      placement.position[1] + floatY + forwardDir.y * hoverOffsetRef.current,
      placement.position[2] + forwardDir.z * hoverOffsetRef.current
    )

    const targetScale = placement.scale * (hovered ? 1.045 : 1.0)
    const nextScale = THREE.MathUtils.damp(
      groupRef.current.scale.x,
      targetScale,
      8,
      delta
    )
    groupRef.current.scale.setScalar(nextScale)
  })

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    pointerDownPos.current = { x: e.clientX, y: e.clientY }
  }

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    const dist = Math.hypot(
      e.clientX - pointerDownPos.current.x,
      e.clientY - pointerDownPos.current.y
    )
    if (dist > 7) return
    openProjectModal(project, placement.slideIndex)
  }

  const rimColor = hovered ? palette.accent : isLight ? palette.accent : '#38BDF8'

  return (
    <group
      ref={groupRef}
      position={placement.position}
      rotation={placement.rotation}
      scale={placement.scale}
    >
      {/* Extra-Large Architectural Porcelain Frame Chassis */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
      >
        <boxGeometry args={[5.8, 3.76, 0.1]} />
        <meshStandardMaterial
          color={isLight ? '#FFFFFF' : '#111C2D'}
          metalness={isLight ? 0.12 : 0.8}
          roughness={isLight ? 0.2 : 0.28}
        />
      </mesh>

      {/* Vivid Per-Project Accent Perimeter Rim */}
      <mesh position={[0, 0, -0.012]}>
        <boxGeometry args={[5.92, 3.88, 0.045]} />
        <meshStandardMaterial
          color={rimColor}
          emissive={rimColor}
          emissiveIntensity={hovered ? 0.9 : isLight ? 0.22 : 0.45}
          roughness={0.22}
        />
      </mesh>

      {/* Extra-Large High-Contrast UI Screenshot Face */}
      <mesh position={[0, 0, 0.056]}>
        <planeGeometry args={[5.62, 3.6]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  )
}
