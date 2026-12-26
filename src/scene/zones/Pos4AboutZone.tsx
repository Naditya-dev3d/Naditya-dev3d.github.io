import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { ABOUT_PANELS } from '../../data/services'
import { usePortfolioStore } from '../../store/usePortfolioStore'
import { ZoneKineticProps } from '../components/ZoneKineticProps'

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

// Bright Modern Blue & Cyan Accents for Pos 4 multi-depth floating fragments
const FRAGMENT_ACCENTS = ['#0284C7', '#06B6D4', '#2563EB', '#0EA5E9']

function FloatingFragmentPlane({
  eyebrow,
  headline,
  body,
  accent,
  position,
  rotationY,
  size,
  phase,
  isLight,
}: {
  eyebrow: string
  headline: string
  body?: string
  accent: string
  position: [number, number, number]
  rotationY: number
  size: [number, number]
  phase: number
  isLight: boolean
}) {
  const ref = useRef<THREE.Group>(null)

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 880
    canvas.height = body ? 420 : 280
    const ctx = canvas.getContext('2d')

    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const ink = isLight ? '#0F172A' : '#F0F9FF'
      const muted = isLight ? '#475569' : '#CBD5E1'

      // Minimal horizontal azure/cyan accent dash
      ctx.fillStyle = accent
      ctx.fillRect(24, 34, 42, 5)

      ctx.font = '700 20px "JetBrains Mono", monospace'
      ctx.fillStyle = accent
      ctx.fillText(eyebrow.toUpperCase(), 80, 44)

      ctx.font = '700 48px "Space Grotesk", sans-serif'
      ctx.fillStyle = ink
      const hLines = wrapLines(ctx, headline, 820)
      let y = 114
      hLines.forEach((line) => {
        ctx.fillText(line, 24, y)
        y += 56
      })

      if (body) {
        y += 12
        ctx.font = '500 25px "Inter", sans-serif'
        ctx.fillStyle = muted
        const bLines = wrapLines(ctx, body, 820)
        bLines.slice(0, 4).forEach((line) => {
          ctx.fillText(line, 24, y)
          y += 38
        })
      }
    }

    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return tex
  }, [eyebrow, headline, body, accent, isLight])

  useEffect(() => {
    return () => texture.dispose()
  }, [texture])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.position.y =
      position[1] + Math.sin(state.clock.getElapsedTime() * 0.65 + phase) * 0.24
  })

  return (
    <group ref={ref} position={position} rotation={[0, rotationY, 0]}>
      <mesh>
        <planeGeometry args={size} />
        <meshBasicMaterial
          map={texture}
          transparent
          alphaTest={0.01}
          side={THREE.FrontSide}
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

  // Break every About chapter into TWO separate floating 3D planes at different depths,
  // heights, and angles — using exact Math.atan2(-x, -z) so text is NEVER mirrored!
  const fragments = useMemo(() => {
    const baseAngles = [0, -90, 90, 180]
    const items: {
      key: string
      eyebrow: string
      headline: string
      body?: string
      accent: string
      position: [number, number, number]
      rotationY: number
      size: [number, number]
      phase: number
    }[] = []

    ABOUT_PANELS.forEach((panel, idx) => {
      const accent = FRAGMENT_ACCENTS[idx % FRAGMENT_ACCENTS.length]
      const deg = baseAngles[idx % baseAngles.length]
      const rad = THREE.MathUtils.degToRad(deg)

      // Fragment A: Bold Floating Headline + Core Summary (upper, straight ahead of viewer)
      const hR = 9.8
      const hY = 1.55
      const hx = Math.sin(rad) * hR
      const hz = -Math.cos(rad) * hR
      items.push({
        key: `${panel.id}-head`,
        eyebrow: `${panel.index} · ${panel.category}`,
        headline: panel.title,
        body: panel.summary,
        accent,
        position: [hx, hY, hz],
        rotationY: Math.atan2(-hx, -hz),
        size: [5.8, 2.78],
        phase: idx * 1.4,
      })

      // Fragment B: Detached Floating Key Highlights (lower, slightly deeper for 3D parallax, still straight & easy to read)
      const dR = 11.2
      const dY = -1.35
      const dx = Math.sin(rad) * dR
      const dz = -Math.cos(rad) * dR
      items.push({
        key: `${panel.id}-detail`,
        eyebrow: `${panel.index} · KEY HIGHLIGHTS`,
        headline: panel.bullets[0] ?? panel.title,
        body: panel.bullets.slice(1, 3).join('  •  '),
        accent,
        position: [dx, dY, dz],
        rotationY: Math.atan2(-dx, -dz),
        size: [5.6, 2.68],
        phase: idx * 1.4 + 2.1,
      })
    })

    return items
  }, [])

  return (
    <group position={[-42, 18.0, -228]}>
      {/* Bright Open-Sky Lighting — Zero Floor */}
      <pointLight
        position={[0, 6.5, 0]}
        intensity={isLight ? 26 : 18}
        distance={36}
        color="#FFFFFF"
      />
      <pointLight
        position={[0, -3.0, 0]}
        intensity={12}
        distance={26}
        color="#22D3EE"
      />

      {/* Contextual Kinetic 3D Mini-Gyroscopes & Orbitals Framing Pos 4 */}
      <ZoneKineticProps themeId="pos4-about" isLight={isLight} />

      {/* Sculptural Aerial Accents Floating Between the Multi-Depth Fragments */}
      <Float speed={1.2} floatIntensity={0.45}>
        <mesh position={[-5.4, 3.4, -7.2]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#0284C7"
            emissive="#0284C7"
            emissiveIntensity={0.32}
            wireframe
          />
        </mesh>
        <mesh position={[5.8, -2.4, -6.2]}>
          <icosahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color="#06B6D4"
            emissive="#06B6D4"
            emissiveIntensity={0.38}
            wireframe
          />
        </mesh>
      </Float>

      {/* 8 Multi-Depth Scattered Floating Typography Fragments */}
      {fragments.map((frag) => (
        <FloatingFragmentPlane
          key={frag.key}
          eyebrow={frag.eyebrow}
          headline={frag.headline}
          body={frag.body}
          accent={frag.accent}
          position={frag.position}
          rotationY={frag.rotationY}
          size={frag.size}
          phase={frag.phase}
          isLight={isLight}
        />
      ))}
    </group>
  )
}
