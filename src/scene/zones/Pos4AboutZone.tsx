import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { ABOUT_PANELS, type AboutPanelData } from '../../data/services'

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
}: {
  panel: AboutPanelData
  position: [number, number, number]
  rotationY: number
  phase: number
}) {
  const groupRef = useRef<THREE.Group>(null)

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 720
    canvas.height = 880
    const ctx = canvas.getContext('2d')

    if (ctx) {
      // Smoked Obsidian Architectural Glass Surface
      const bg = ctx.createLinearGradient(0, 0, 720, 880)
      bg.addColorStop(0, '#0E121B')
      bg.addColorStop(1, '#080A0F')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, 720, 880)

      // Subtle architectural top rule
      ctx.fillStyle = '#D4AF37'
      ctx.fillRect(48, 46, 54, 4)

      // Index & Category
      ctx.font = '600 18px "JetBrains Mono", monospace'
      ctx.fillStyle = '#D4AF37'
      ctx.fillText(`${panel.index} // ${panel.category}`, 48, 92)

      // Editorial Title
      ctx.font = '700 42px "Space Grotesk", sans-serif'
      ctx.fillStyle = '#F8FAFC'
      const titleLines = wrapLines(ctx, panel.title, 624)
      let cursorY = 152
      titleLines.forEach((line) => {
        ctx.fillText(line, 48, cursorY)
        cursorY += 50
      })

      // Hairline Divider
      cursorY += 12
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.15)'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(48, cursorY)
      ctx.lineTo(672, cursorY)
      ctx.stroke()
      cursorY += 42

      // Summary Paragraph
      ctx.font = '400 22px "Inter", sans-serif'
      ctx.fillStyle = '#CBD5E1'
      const summaryLines = wrapLines(ctx, panel.summary, 624)
      summaryLines.forEach((line) => {
        ctx.fillText(line, 48, cursorY)
        cursorY += 34
      })

      cursorY += 32

      // Bullets
      panel.bullets.forEach((bullet) => {
        ctx.fillStyle = '#D4AF37'
        ctx.fillRect(48, cursorY - 12, 8, 8)
        ctx.font = '500 20px "Inter", sans-serif'
        ctx.fillStyle = '#E2E8F0'
        const bLines = wrapLines(ctx, bullet, 594)
        bLines.forEach((line, idx) => {
          ctx.fillText(line, 74, cursorY + idx * 30)
        })
        cursorY += bLines.length * 30 + 22
      })

      // Footer Telemetry Bar
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.14)'
      ctx.beginPath()
      ctx.moveTo(48, 804)
      ctx.lineTo(672, 804)
      ctx.stroke()

      ctx.font = '600 16px "JetBrains Mono", monospace'
      ctx.fillStyle = '#94A3B8'
      ctx.fillText(panel.footerTag, 48, 842)
      ctx.textAlign = 'right'
      ctx.fillStyle = '#D4AF37'
      ctx.fillText('RUANG ABOUT // POS 04', 672, 842)
      ctx.textAlign = 'left'
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [panel])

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
      {/* Titanium Glass Frame */}
      <mesh>
        <boxGeometry args={[2.55, 3.12, 0.07]} />
        <meshStandardMaterial color="#151923" metalness={0.86} roughness={0.24} />
      </mesh>
      {/* Subtle Champagne Perimeter Trim */}
      <mesh position={[0, 0, -0.005]}>
        <boxGeometry args={[2.6, 3.17, 0.03]} />
        <meshStandardMaterial
          color="#D4AF37"
          emissive="#D4AF37"
          emissiveIntensity={0.35}
        />
      </mesh>
      {/* Crisp Editorial Typography Surface */}
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[2.45, 3.02]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  )
}

export function Pos4AboutZone() {
  const layout: { pos: [number, number, number]; rotY: number }[] = [
    { pos: [-2.85, 0.1, 0.55], rotY: 0.24 },
    { pos: [0, 0.2, 0], rotY: 0 },
    { pos: [2.85, 0.1, 0.55], rotY: -0.24 },
  ]

  return (
    <group position={[-18, 7.6, -118.5]}>
      {/* Calm Gallery Lighting for Ruang About */}
      <pointLight position={[0, 3.8, 4.2]} intensity={16} distance={20} color="#F8FAFC" />
      <pointLight position={[0, -1.6, 2.5]} intensity={8} distance={14} color="#D4AF37" />

      {/* Minimalist Architectural Pedestal Floor */}
      <mesh position={[0, -2.9, 2]}>
        <boxGeometry args={[10.5, 0.12, 6.2]} />
        <meshStandardMaterial color="#11151E" metalness={0.82} roughness={0.3} />
      </mesh>

      {/* Three Floating Glassmorphic About Monoliths */}
      {ABOUT_PANELS.map((panel, idx) => (
        <AboutMonolithPanel
          key={panel.id}
          panel={panel}
          position={layout[idx].pos}
          rotationY={layout[idx].rotY}
          phase={idx * 1.4}
        />
      ))}
    </group>
  )
}
