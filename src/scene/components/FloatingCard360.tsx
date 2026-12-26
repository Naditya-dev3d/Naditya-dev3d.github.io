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
  isLight: boolean
) {
  const padX = 28
  const topY = 74
  const bodyH = h - 148
  const bodyW = w - padX * 2
  const accent = isLight ? '#0284C7' : '#22D3EE'
  const accentSoft = isLight ? '#06B6D4' : '#38BDF8'

  const grad = ctx.createLinearGradient(0, 0, w, h)
  if (isLight) {
    grad.addColorStop(0, '#FFFFFF')
    grad.addColorStop(1, '#E0F2FE')
  } else {
    grad.addColorStop(0, '#0C1422')
    grad.addColorStop(1, '#102036')
  }
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)

  ctx.strokeStyle = isLight ? 'rgba(2, 132, 199, 0.12)' : 'rgba(56, 189, 248, 0.1)'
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
  ctx.strokeStyle = isLight ? 'rgba(2, 132, 199, 0.35)' : 'rgba(56, 189, 248, 0.3)'
  ctx.fillStyle = isLight ? 'rgba(2, 132, 199, 0.08)' : 'rgba(56, 189, 248, 0.08)'
  ctx.lineWidth = 1.6

  if (variant === 'clinic') {
    ctx.fillRect(padX + 12, topY + 12, bodyW * 0.52, bodyH * 0.42)
    ctx.fillStyle = accent
    ctx.fillRect(padX + 24, topY + 30, 120, 10)
    ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.35)' : 'rgba(226, 232, 240, 0.4)'
    ctx.fillRect(padX + 24, topY + 50, 180, 6)
    ctx.fillRect(padX + 24, topY + 64, 150, 6)
    ctx.strokeRect(padX + bodyW * 0.58, topY + 12, bodyW * 0.38, bodyH * 0.42)
    for (let i = 0; i < 3; i++) {
      const cw = (bodyW - 44) / 3
      ctx.strokeRect(padX + 12 + i * (cw + 10), topY + bodyH * 0.6, cw, bodyH * 0.34)
    }
  } else if (variant === 'fintech') {
    const cardW = 240
    const cardH = 144
    const cx = padX + 24
    const cy = topY + (bodyH - cardH) / 2
    const cardGrad = ctx.createLinearGradient(cx, cy, cx + cardW, cy + cardH)
    cardGrad.addColorStop(0, isLight ? 'rgba(2, 132, 199, 0.25)' : 'rgba(56, 189, 248, 0.28)')
    cardGrad.addColorStop(1, isLight ? 'rgba(6, 182, 212, 0.12)' : 'rgba(6, 182, 212, 0.08)')
    ctx.fillStyle = cardGrad
    ctx.fillRect(cx, cy, cardW, cardH)
    ctx.strokeStyle = accent
    ctx.strokeRect(cx, cy, cardW, cardH)
    ctx.fillStyle = accentSoft
    ctx.fillRect(cx + 20, cy + 26, 36, 24)
    for (let i = 0; i < 6; i++) {
      const bh = 30 + ((i * 27) % 110)
      ctx.fillStyle = i === 4 ? accent : isLight ? 'rgba(2, 132, 199, 0.25)' : 'rgba(56, 189, 248, 0.22)'
      ctx.fillRect(padX + 300 + i * 38, topY + bodyH - 28 - bh, 22, bh)
    }
  } else if (variant === 'scrollytelling') {
    const cx = w / 2
    const cy = topY + bodyH / 2
    ctx.strokeStyle = accent
    ctx.beginPath()
    ctx.arc(cx, cy, 88, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = isLight ? 'rgba(6, 182, 212, 0.18)' : 'rgba(34, 211, 238, 0.16)'
    ctx.fillRect(cx - 34, cy - 58, 68, 126)
    ctx.strokeRect(cx - 34, cy - 58, 68, 126)
    ctx.fillStyle = accent
    ctx.fillRect(cx - 18, cy - 82, 36, 24)
  } else if (variant === 'sanctuary') {
    ctx.strokeStyle = accentSoft
    ctx.beginPath()
    ctx.arc(w * 0.72, topY + 62, 28, 0, Math.PI * 2)
    ctx.stroke()
    ctx.strokeRect(padX + 36, topY + 76, 260, 118)
    ctx.strokeRect(padX + 180, topY + 46, 210, 148)
    ctx.fillStyle = isLight ? 'rgba(6, 182, 212, 0.16)' : 'rgba(56, 189, 248, 0.15)'
    ctx.fillRect(padX + 36, topY + 194, bodyW - 72, 32)
  } else if (variant === 'brutalist') {
    for (let i = 0; i < 4; i++) {
      const inset = i * 32
      ctx.strokeStyle = i === 3 ? accent : isLight ? 'rgba(2, 132, 199, 0.28)' : 'rgba(226, 232, 240, 0.25)'
      ctx.strokeRect(
        padX + 60 + inset,
        topY + 16 + inset * 0.65,
        bodyW - 120 - inset * 2,
        bodyH - 32 - inset * 1.3
      )
    }
  } else {
    const cell = 24
    const ox = padX + 42
    const oy = topY + 34
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        ctx.fillStyle =
          (r + c) % 2 === 0
            ? isLight
              ? 'rgba(2, 132, 199, 0.2)'
              : 'rgba(56, 189, 248, 0.2)'
            : isLight
              ? 'rgba(241, 245, 249, 0.9)'
              : 'rgba(15, 23, 42, 0.6)'
        ctx.fillRect(ox + c * cell, oy + r * cell, cell, cell)
      }
    }
    ctx.strokeStyle = accent
    ctx.strokeRect(ox, oy, cell * 8, cell * 8)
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
        isLight
      )

      // Top HUD bar
      ctx.fillStyle = isLight ? 'rgba(240, 249, 255, 0.94)' : 'rgba(7, 11, 18, 0.88)'
      ctx.fillRect(0, 0, canvas.width, 58)
      ctx.strokeStyle = isLight ? 'rgba(2, 132, 199, 0.22)' : 'rgba(56, 189, 248, 0.2)'
      ctx.beginPath()
      ctx.moveTo(0, 58)
      ctx.lineTo(canvas.width, 58)
      ctx.stroke()

      ctx.font = '600 16px "JetBrains Mono", monospace'
      ctx.fillStyle = isLight ? '#0284C7' : '#22D3EE'
      ctx.fillText(placement.slide.code, 26, 36)

      ctx.font = '500 14px "JetBrains Mono", monospace'
      ctx.fillStyle = isLight ? '#475569' : '#94A3B8'
      ctx.fillText(project.complexity.toUpperCase(), 116, 36)

      ctx.textAlign = 'right'
      ctx.fillStyle = isLight ? '#0F172A' : '#E2E8F0'
      ctx.fillText(placement.slide.metricLabel, canvas.width - 26, 36)
      ctx.textAlign = 'left'

      // Bottom caption bar
      ctx.fillStyle = isLight ? 'rgba(255, 255, 255, 0.96)' : 'rgba(7, 11, 18, 0.92)'
      ctx.fillRect(0, canvas.height - 68, canvas.width, 68)
      ctx.strokeStyle = isLight ? 'rgba(2, 132, 199, 0.2)' : 'rgba(56, 189, 248, 0.18)'
      ctx.beginPath()
      ctx.moveTo(0, canvas.height - 68)
      ctx.lineTo(canvas.width, canvas.height - 68)
      ctx.stroke()

      ctx.font = '700 20px "Space Grotesk", sans-serif'
      ctx.fillStyle = isLight ? '#0F172A' : '#F8FAFC'
      ctx.fillText(placement.slide.title, 26, canvas.height - 36)

      ctx.font = '400 13px "Inter", sans-serif'
      ctx.fillStyle = isLight ? '#475569' : '#94A3B8'
      ctx.fillText(placement.slide.subtitle, 26, canvas.height - 15)

      ctx.textAlign = 'right'
      ctx.font = '600 12px "JetBrains Mono", monospace'
      ctx.fillStyle = isLight ? '#0284C7' : '#22D3EE'
      ctx.fillText('INSPECT ↗', canvas.width - 26, canvas.height - 26)
      ctx.textAlign = 'left'
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [project, placement.slide, isLight])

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

  const rimColor = hovered
    ? isLight
      ? '#06B6D4'
      : '#22D3EE'
    : isLight
      ? '#38BDF8'
      : '#0284C7'

  return (
    <group
      ref={groupRef}
      position={placement.position}
      rotation={placement.rotation}
      scale={placement.scale}
    >
      {/* Frame Chassis */}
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
          color={isLight ? '#E0F2FE' : '#111C2D'}
          metalness={isLight ? 0.3 : 0.85}
          roughness={isLight ? 0.25 : 0.28}
        />
      </mesh>

      {/* Luminous Blue/Cyan Perimeter Rim */}
      <mesh position={[0, 0, -0.005]}>
        <boxGeometry args={[2.47, 1.63, 0.03]} />
        <meshStandardMaterial
          color={rimColor}
          emissive={rimColor}
          emissiveIntensity={hovered ? 1.15 : isLight ? 0.3 : 0.45}
          roughness={0.2}
        />
      </mesh>

      {/* Crisp UI Preview Face */}
      <mesh position={[0, 0, 0.034]}>
        <planeGeometry args={[2.32, 1.49]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  )
}
