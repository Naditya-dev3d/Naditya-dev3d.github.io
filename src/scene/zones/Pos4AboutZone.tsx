import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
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

// Distinct, lively accent colors per chapter so Pos 4 never feels monotonous or stiff
const ABOUT_ACCENTS = [
  { primary: '#059669', secondary: '#14B8A6' }, // Emerald Teal
  { primary: '#4F46E5', secondary: '#818CF8' }, // Royal Indigo
  { primary: '#E11D48', secondary: '#F59E0B' }, // Rose Amber
  { primary: '#0284C7', secondary: '#06B6D4' }, // Azure Cyan
]

function FloatingAboutChapter({
  panel,
  accentIdx,
  position,
  rotationY,
  phase,
  isLight,
}: {
  panel: AboutPanelData
  accentIdx: number
  position: [number, number, number]
  rotationY: number
  phase: number
  isLight: boolean
}) {
  const groupRef = useRef<THREE.Group>(null)
  const palette = ABOUT_ACCENTS[accentIdx % ABOUT_ACCENTS.length]

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 920
    canvas.height = 680
    const ctx = canvas.getContext('2d')

    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const ink = isLight ? '#0F172A' : '#F8FAFC'
      const bodyInk = isLight ? '#334155' : '#CBD5E1'

      // Large translucent numeral watermark floating behind title for editorial depth
      ctx.font = '800 160px "Space Grotesk", sans-serif'
      ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.045)' : 'rgba(255, 255, 255, 0.04)'
      ctx.fillText(panel.index, 24, 154)

      // Crisp pill tag
      ctx.fillStyle = palette.primary
      ctx.fillRect(36, 42, 34, 6)

      ctx.font = '700 20px "JetBrains Mono", monospace'
      ctx.fillStyle = palette.primary
      ctx.fillText(panel.category.toUpperCase(), 84, 52)

      // Punchy, direct floating title
      ctx.font = '700 54px "Space Grotesk", sans-serif'
      ctx.fillStyle = ink
      const titleLines = wrapLines(ctx, panel.title, 820)
      let y = 128
      titleLines.forEach((line) => {
        ctx.fillText(line, 36, y)
        y += 62
      })

      // Crisp short summary (straightforward & scannable)
      y += 14
      ctx.font = '500 26px "Inter", sans-serif'
      ctx.fillStyle = bodyInk
      const summaryLines = wrapLines(ctx, panel.summary, 820)
      summaryLines.slice(0, 3).forEach((line) => {
        ctx.fillText(line, 36, y)
        y += 38
      })

      // Colored accent dots + crisp one-line key points
      y += 28
      panel.bullets.slice(0, 3).forEach((bullet) => {
        ctx.fillStyle = palette.secondary
        ctx.beginPath()
        ctx.arc(46, y - 9, 6, 0, Math.PI * 2)
        ctx.fill()

        ctx.font = '600 24px "Inter", sans-serif'
        ctx.fillStyle = ink
        const bLines = wrapLines(ctx, bullet, 780)
        bLines.forEach((bLine) => {
          ctx.fillText(bLine, 68, y)
          y += 34
        })
        y += 14
      })
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return tex
  }, [panel, palette, isLight])

  useEffect(() => {
    return () => texture.dispose()
  }, [texture])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    groupRef.current.position.y = position[1] + Math.sin(t * 0.7 + phase) * 0.22
  })

  return (
    <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>
      <mesh>
        <planeGeometry args={[6.4, 4.72]} />
        <meshBasicMaterial
          map={texture}
          transparent
          alphaTest={0.01}
          side={THREE.DoubleSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

export function Pos4AboutZone() {
  const theme = usePortfolioStore((s) => s.theme)
  const isLight = theme === 'light'

  // Organic, widely scattered 360° aerial constellation (varied heights, distances & angles — zero stiffness!)
  const scatteredPanels = useMemo(() => {
    const layout = [
      { angleDeg: 0, radius: 9.8, y: 0.65 },
      { angleDeg: -72, radius: 11.2, y: -0.55 },
      { angleDeg: 78, radius: 10.6, y: 1.15 },
      { angleDeg: 175, radius: 10.8, y: -0.25 },
    ]
    const dummy = new THREE.Object3D()

    return ABOUT_PANELS.map((panel, idx) => {
      const cfg = layout[idx % layout.length]
      const rad = THREE.MathUtils.degToRad(cfg.angleDeg)
      const x = Math.sin(rad) * cfg.radius
      const z = -Math.cos(rad) * cfg.radius
      dummy.position.set(x, cfg.y, z)
      dummy.lookAt(0, cfg.y * 0.2, 0)
      return {
        panel,
        accentIdx: idx,
        position: [x, cfg.y, z] as [number, number, number],
        rotationY: dummy.rotation.y,
        phase: idx * 1.45,
      }
    })
  }, [])

  return (
    <group position={[-42, 18.0, -228]}>
      {/* Pure Open-Sky Lighting — Zero Floor Platform */}
      <pointLight
        position={[0, 6.5, 0]}
        intensity={isLight ? 24 : 18}
        distance={36}
        color="#FFFFFF"
      />
      <pointLight
        position={[0, -3.0, 0]}
        intensity={12}
        distance={26}
        color="#38BDF8"
      />

      {/* Delicate Aerial Accent Orbs Floating Around the About Constellation */}
      <Float speed={1.2} floatIntensity={0.45}>
        <mesh position={[-5.2, 3.2, -6.5]}>
          <octahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial
            color="#4F46E5"
            emissive="#4F46E5"
            emissiveIntensity={0.35}
            wireframe
          />
        </mesh>
        <mesh position={[5.6, -2.2, -5.8]}>
          <icosahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#059669"
            emissive="#14B8A6"
            emissiveIntensity={0.35}
            wireframe
          />
        </mesh>
      </Float>

      {/* Straightforward, Scattered, Vivid Floating Typography Chapters */}
      {scatteredPanels.map((item) => (
        <FloatingAboutChapter
          key={item.panel.id}
          panel={item.panel}
          accentIdx={item.accentIdx}
          position={item.position}
          rotationY={item.rotationY}
          phase={item.phase}
          isLight={isLight}
        />
      ))}
    </group>
  )
}
