import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ABOUT_PANELS, type AboutPanelData } from '../../data/services'
import { usePortfolioStore } from '../../store/usePortfolioStore'

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let current = ''

  for (const word of words) {
    const test = current ? `${current} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current)
      current = word
    } else {
      current = test
    }
  }
  if (current) lines.push(current)
  return lines
}

function AboutMonolithPanel({
  panel,
  position,
  rotationY,
  phase,
  isLight,
}: {
  panel: AboutPanelData
  position: [number, number, number]
  rotationY: number
  phase: number
  isLight: boolean
}) {
  const groupRef = useRef<THREE.Group>(null)

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 720
    canvas.height = 880
    const ctx = canvas.getContext('2d')

    if (ctx) {
      const bg = ctx.createLinearGradient(0, 0, 720, 880)
      if (isLight) {
        bg.addColorStop(0, '#FFFFFF')
        bg.addColorStop(1, '#F0F9FF')
      } else {
        bg.addColorStop(0, '#0E192A')
        bg.addColorStop(1, '#08101C')
      }
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, 720, 880)

      ctx.fillStyle = isLight ? '#0284C7' : '#22D3EE'
      ctx.fillRect(48, 46, 54, 4)

      ctx.font = '600 18px "JetBrains Mono", monospace'
      ctx.fillStyle = isLight ? '#0284C7' : '#38BDF8'
      ctx.fillText(`${panel.index} // ${panel.category}`, 48, 92)

      ctx.font = '700 42px "Space Grotesk", sans-serif'
      ctx.fillStyle = isLight ? '#0F172A' : '#F8FAFC'
      const titleLines = wrapLines(ctx, panel.title, 624)
      let cursorY = 152
      titleLines.forEach((line) => {
        ctx.fillText(line, 48, cursorY)
        cursorY += 50
      })

      cursorY += 12
      ctx.strokeStyle = isLight
        ? 'rgba(2, 132, 199, 0.2)'
        : 'rgba(56, 189, 248, 0.18)'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(48, cursorY)
      ctx.lineTo(672, cursorY)
      ctx.stroke()
      cursorY += 42

      ctx.font = '400 22px "Inter", sans-serif'
      ctx.fillStyle = isLight ? '#334155' : '#CBD5E1'
      const summaryLines = wrapLines(ctx, panel.summary, 624)
      summaryLines.forEach((line) => {
        ctx.fillText(line, 48, cursorY)
        cursorY += 34
      })

      cursorY += 32

      panel.bullets.forEach((bullet) => {
        ctx.fillStyle = isLight ? '#06B6D4' : '#22D3EE'
        ctx.fillRect(48, cursorY - 12, 8, 8)
        ctx.font = '500 20px "Inter", sans-serif'
        ctx.fillStyle = isLight ? '#0F172A' : '#E2E8F0'
        const bLines = wrapLines(ctx, bullet, 594)
        bLines.forEach((line, idx) => {
          ctx.fillText(line, 74, cursorY + idx * 30)
        })
        cursorY += bLines.length * 30 + 22
      })

      ctx.strokeStyle = isLight
        ? 'rgba(2, 132, 199, 0.2)'
        : 'rgba(56, 189, 248, 0.18)'
      ctx.beginPath()
      ctx.moveTo(48, 804)
      ctx.lineTo(672, 804)
      ctx.stroke()

      ctx.font = '600 16px "JetBrains Mono", monospace'
      ctx.fillStyle = isLight ? '#475569' : '#94A3B8'
      ctx.fillText(panel.footerTag, 48, 842)
      ctx.textAlign = 'right'
      ctx.fillStyle = isLight ? '#0284C7' : '#38BDF8'
      ctx.fillText('RUANG ABOUT // POS 04', 672, 842)
      ctx.textAlign = 'left'
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [panel, isLight])

  useEffect(() => {
    return () => texture.dispose()
  }, [texture])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    groupRef.current.position.y = position[1] + Math.sin(t * 0.75 + phase) * 0.08
  })

  return (
    <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>
      <mesh>
        <boxGeometry args={[2.55, 3.12, 0.07]} />
        <meshStandardMaterial
          color={isLight ? '#E0F2FE' : '#111C2D'}
          metalness={isLight ? 0.28 : 0.85}
          roughness={isLight ? 0.22 : 0.24}
        />
      </mesh>
      <mesh position={[0, 0, -0.005]}>
        <boxGeometry args={[2.6, 3.17, 0.03]} />
        <meshStandardMaterial
          color={isLight ? '#0284C7' : '#38BDF8'}
          emissive={isLight ? '#06B6D4' : '#38BDF8'}
          emissiveIntensity={isLight ? 0.25 : 0.45}
        />
      </mesh>
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[2.45, 3.02]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  )
}

export function Pos4AboutZone() {
  const theme = usePortfolioStore((s) => s.theme)
  const isLight = theme === 'light'

  const layout: { pos: [number, number, number]; rotY: number }[] = [
    { pos: [-3.15, 0.1, 0.6], rotY: 0.24 },
    { pos: [0, 0.2, 0], rotY: 0 },
    { pos: [3.15, 0.1, 0.6], rotY: -0.24 },
  ]

  return (
    <group position={[-24, 10.6, -146.5]}>
      <pointLight position={[0, 4.5, 4.5]} intensity={isLight ? 20 : 16} distance={26} color="#FFFFFF" />
      <pointLight position={[0, -1.6, 2.5]} intensity={10} distance={18} color="#38BDF8" />

      <mesh position={[0, -2.9, 2]}>
        <boxGeometry args={[12.5, 0.14, 7.2]} />
        <meshStandardMaterial
          color={isLight ? '#FFFFFF' : '#101A2B'}
          metalness={isLight ? 0.2 : 0.82}
          roughness={isLight ? 0.25 : 0.3}
        />
      </mesh>

      {ABOUT_PANELS.map((panel, idx) => (
        <AboutMonolithPanel
          key={panel.id}
          panel={panel}
          position={layout[idx].pos}
          rotationY={layout[idx].rotY}
          phase={idx * 1.4}
          isLight={isLight}
        />
      ))}
    </group>
  )
}
