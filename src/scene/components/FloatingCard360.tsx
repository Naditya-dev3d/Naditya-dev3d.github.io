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

function drawThematicWireframe(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  variant: WireframeVariant,
  accent: string
) {
  const padX = 28
  const topY = 74
  const bodyH = h - 148
  const bodyW = w - padX * 2

  // Subtle architectural background gradient per theme
  const grad = ctx.createLinearGradient(0, 0, w, h)
  if (variant === 'clinic') {
    grad.addColorStop(0, '#131822')
    grad.addColorStop(1, '#1A2230')
  } else if (variant === 'fintech') {
    grad.addColorStop(0, '#0C0F17')
    grad.addColorStop(1, '#1A1710')
  } else if (variant === 'scrollytelling') {
    grad.addColorStop(0, '#121014')
    grad.addColorStop(1, '#1E1912')
  } else if (variant === 'sanctuary') {
    grad.addColorStop(0, '#111417')
    grad.addColorStop(1, '#1C1A16')
  } else if (variant === 'brutalist') {
    grad.addColorStop(0, '#0B0C0E')
    grad.addColorStop(1, '#16181D')
  } else {
    grad.addColorStop(0, '#0D1018')
    grad.addColorStop(1, '#161B26')
  }
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)

  // Hairline architectural grid inside preview area
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.06)'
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

  // Thematic wireframe composition
  ctx.save()
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.22)'
  ctx.fillStyle = 'rgba(226, 232, 240, 0.06)'
  ctx.lineWidth = 1.5

  if (variant === 'clinic') {
    // Clean editorial landing wireframe: bright header bar + hero split + 3 service cards
    ctx.fillStyle = 'rgba(248, 250, 252, 0.09)'
    ctx.fillRect(padX + 12, topY + 12, bodyW * 0.52, bodyH * 0.42)
    ctx.fillStyle = accent
    ctx.fillRect(padX + 24, topY + 30, 120, 10)
    ctx.fillStyle = 'rgba(226, 232, 240, 0.4)'
    ctx.fillRect(padX + 24, topY + 50, 180, 6)
    ctx.fillRect(padX + 24, topY + 64, 150, 6)
    ctx.strokeRect(padX + bodyW * 0.58, topY + 12, bodyW * 0.38, bodyH * 0.42)
    for (let i = 0; i < 3; i++) {
      const cw = (bodyW - 44) / 3
      ctx.strokeRect(padX + 12 + i * (cw + 10), topY + bodyH * 0.6, cw, bodyH * 0.34)
    }
  } else if (variant === 'fintech') {
    // Luxury metallic card silhouette + telemetry chart lines
    const cardW = 240
    const cardH = 144
    const cx = padX + 24
    const cy = topY + (bodyH - cardH) / 2
    const cardGrad = ctx.createLinearGradient(cx, cy, cx + cardW, cy + cardH)
    cardGrad.addColorStop(0, 'rgba(212, 175, 55, 0.28)')
    cardGrad.addColorStop(1, 'rgba(200, 208, 220, 0.08)')
    ctx.fillStyle = cardGrad
    ctx.fillRect(cx, cy, cardW, cardH)
    ctx.strokeStyle = accent
    ctx.strokeRect(cx, cy, cardW, cardH)
    ctx.fillStyle = accent
    ctx.fillRect(cx + 20, cy + 26, 36, 24)
    ctx.fillStyle = 'rgba(248, 250, 252, 0.5)'
    ctx.fillRect(cx + 20, cy + 96, 140, 7)
    // Right telemetry bars
    for (let i = 0; i < 6; i++) {
      const bh = 30 + ((i * 27) % 110)
      ctx.fillStyle = i === 4 ? accent : 'rgba(200, 208, 220, 0.22)'
      ctx.fillRect(padX + 300 + i * 38, topY + bodyH - 28 - bh, 22, bh)
    }
  } else if (variant === 'scrollytelling') {
    // Centered luxury vessel / bottle wireframe + orbital annotation lines
    const cx = w / 2
    const cy = topY + bodyH / 2
    ctx.strokeStyle = accent
    ctx.beginPath()
    ctx.arc(cx, cy, 88, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = 'rgba(229, 193, 88, 0.14)'
    ctx.fillRect(cx - 34, cy - 58, 68, 126)
    ctx.strokeRect(cx - 34, cy - 58, 68, 126)
    ctx.fillStyle = accent
    ctx.fillRect(cx - 18, cy - 82, 36, 24)
    // Callout lines
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.35)'
    ctx.beginPath()
    ctx.moveTo(cx + 42, cy - 30)
    ctx.lineTo(cx + 145, cy - 52)
    ctx.moveTo(cx - 42, cy + 22)
    ctx.lineTo(cx - 145, cy + 40)
    ctx.stroke()
  } else if (variant === 'sanctuary') {
    // Architectural villa perspective wireframe + solar arc
    ctx.strokeStyle = accent
    ctx.beginPath()
    ctx.arc(w * 0.72, topY + 62, 28, 0, Math.PI * 2)
    ctx.stroke()
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.32)'
    ctx.strokeRect(padX + 36, topY + 76, 260, 118)
    ctx.strokeRect(padX + 180, topY + 46, 210, 148)
    ctx.fillStyle = 'rgba(214, 185, 140, 0.14)'
    ctx.fillRect(padX + 36, topY + 194, bodyW - 72, 32)
  } else if (variant === 'brutalist') {
    // Perspective brutalist corridor frames
    for (let i = 0; i < 4; i++) {
      const inset = i * 32
      ctx.strokeStyle = i === 3 ? accent : 'rgba(226, 232, 240, 0.24)'
      ctx.strokeRect(
        padX + 60 + inset,
        topY + 16 + inset * 0.65,
        bodyW - 120 - inset * 2,
        bodyH - 32 - inset * 1.3
      )
    }
  } else {
    // Playable 8x8 chess / arena grid wireframe
    const cell = 24
    const ox = padX + 42
    const oy = topY + 34
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        ctx.fillStyle =
          (r + c) % 2 === 0
            ? 'rgba(226, 232, 240, 0.16)'
            : 'rgba(15, 23, 42, 0.5)'
        ctx.fillRect(ox + c * cell, oy + r * cell, cell, cell)
      }
    }
    ctx.strokeStyle = accent
    ctx.strokeRect(ox, oy, cell * 8, cell * 8)
    // Right HUD telemetry
    ctx.fillStyle = 'rgba(226, 232, 240, 0.1)'
    ctx.fillRect(ox + cell * 8 + 28, oy, 200, cell * 8)
    ctx.fillStyle = accent
    ctx.fillRect(ox + cell * 8 + 46, oy + 24, 120, 10)
    ctx.fillStyle = 'rgba(226, 232, 240, 0.35)'
    ctx.fillRect(ox + cell * 8 + 46, oy + 48, 155, 8)
    ctx.fillRect(ox + cell * 8 + 46, oy + 68, 130, 8)
  }
  ctx.restore()
}

export function FloatingCard360({ project, placement }: FloatingCard360Props) {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const pointerDownPos = useRef({ x: 0, y: 0 })
  const hoverOffsetRef = useRef(0)

  const openProjectModal = usePortfolioStore((s) => s.openProjectModal)

  // Memoized high-DPI thematic placeholder texture (ready for real screenshot swap later)
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 640
    canvas.height = 416
    const ctx = canvas.getContext('2d')
    if (ctx) {
      drawThematicWireframe(
        ctx,
        canvas.width,
        canvas.height,
        project.wireframeVariant,
        project.accentColor
      )

      // Top editorial HUD bar
      ctx.fillStyle = 'rgba(7, 8, 11, 0.84)'
      ctx.fillRect(0, 0, canvas.width, 58)
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.14)'
      ctx.beginPath()
      ctx.moveTo(0, 58)
      ctx.lineTo(canvas.width, 58)
      ctx.stroke()

      ctx.font = '600 16px "JetBrains Mono", monospace'
      ctx.fillStyle = project.accentColor
      ctx.fillText(placement.slide.code, 26, 36)

      ctx.font = '500 14px "JetBrains Mono", monospace'
      ctx.fillStyle = '#94A3B8'
      ctx.fillText(project.complexity.toUpperCase(), 116, 36)

      ctx.textAlign = 'right'
      ctx.fillStyle = '#E2E8F0'
      ctx.fillText(placement.slide.metricLabel, canvas.width - 26, 36)
      ctx.textAlign = 'left'

      // Bottom editorial caption bar
      ctx.fillStyle = 'rgba(7, 8, 11, 0.9)'
      ctx.fillRect(0, canvas.height - 68, canvas.width, 68)
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.14)'
      ctx.beginPath()
      ctx.moveTo(0, canvas.height - 68)
      ctx.lineTo(canvas.width, canvas.height - 68)
      ctx.stroke()

      ctx.font = '700 20px "Space Grotesk", sans-serif'
      ctx.fillStyle = '#F8FAFC'
      ctx.fillText(placement.slide.title, 26, canvas.height - 36)

      ctx.font = '400 13px "Inter", sans-serif'
      ctx.fillStyle = '#94A3B8'
      ctx.fillText(placement.slide.subtitle, 26, canvas.height - 15)

      ctx.textAlign = 'right'
      ctx.font = '600 12px "JetBrains Mono", monospace'
      ctx.fillStyle = project.accentColor
      ctx.fillText('INSPECT ↗', canvas.width - 26, canvas.height - 26)
      ctx.textAlign = 'left'
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [project, placement.slide])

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

  // Compute local forward vector for smooth hover push toward visitor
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
      hovered ? 0.36 : 0,
      7.5,
      delta
    )

    groupRef.current.position.set(
      placement.position[0] + forwardDir.x * hoverOffsetRef.current,
      placement.position[1] + floatY + forwardDir.y * hoverOffsetRef.current,
      placement.position[2] + forwardDir.z * hoverOffsetRef.current
    )

    const targetScale = placement.scale * (hovered ? 1.055 : 1.0)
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

  return (
    <group
      ref={groupRef}
      position={placement.position}
      rotation={placement.rotation}
      scale={placement.scale}
    >
      {/* Brushed Titanium Architectural Frame Chassis */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
      >
        <boxGeometry args={[2.42, 1.58, 0.06]} />
        <meshStandardMaterial
          color="#161B24"
          metalness={0.86}
          roughness={0.26}
        />
      </mesh>

      {/* Subtle Glowing Architectural Rim */}
      <mesh position={[0, 0, -0.005]}>
        <boxGeometry args={[2.47, 1.63, 0.03]} />
        <meshStandardMaterial
          color={hovered ? '#E5C158' : project.accentColor}
          emissive={hovered ? '#E5C158' : project.accentColor}
          emissiveIntensity={hovered ? 1.25 : 0.35}
          roughness={0.2}
        />
      </mesh>

      {/* Front Preview Plane (CanvasTexture placeholder ready for screenshot swap) */}
      <mesh position={[0, 0, 0.034]}>
        <planeGeometry args={[2.32, 1.49]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  )
}
